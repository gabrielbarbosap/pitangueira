import "server-only";
import { createHash } from "node:crypto";

/**
 * Conversions API (CAPI) da Meta: envia conversões pelo SERVIDOR, direto do webhook do Stripe. É o complemento do Pixel
 * do navegador — captura o que o navegador perde (quem recusa cookies de 1ª parte do Pixel, bloqueador de anúncio,
 * Safari/ITP, aba fechada) e usa o momento real confirmado pelo Stripe (assinatura em teste / fatura paga).
 *
 * Sem dependências (mesmo estilo de `stripe.ts`/`firebaseAdmin.ts`): fala com a Graph API por `fetch`.
 *
 * Config por ambiente:
 *   META_CAPI_TOKEN             token de acesso da Conversions API (Gerenciador de Eventos → Pixel → Conversions API).
 *   NEXT_PUBLIC_META_PIXEL_ID   o mesmo ID do Pixel (reaproveitado; no servidor também é legível).
 *   META_CAPI_TEST_EVENT_CODE   (opcional) código do "Testar eventos" para validar sem contar em produção.
 *
 * Sem token ou sem Pixel, não faz nada (silencioso, como o resto do rastreamento). NUNCA lança: medir não pode derrubar
 * o webhook. LGPD: quem chama só envia com consentimento (ver o webhook); e-mail/external_id vão com hash SHA-256.
 */

const GRAPH_VERSION = "v21.0";

/** Hash SHA-256 (hex) do valor normalizado (minúsculas, sem espaços nas pontas). Vazio → undefined. */
function hash(valor?: string | null): string | undefined {
  const s = (valor ?? "").trim().toLowerCase();
  if (!s) return undefined;
  return createHash("sha256").update(s).digest("hex");
}

export interface UsuarioCapi {
  /** E-mail cru; vai com hash. */
  email?: string;
  /** Nosso identificador do usuário (uid); vai com hash. */
  externalId?: string;
  /** Cookie `_fbp` do navegador (não é hasheado). */
  fbp?: string;
  /** Cookie `_fbc` / clique do anúncio (não é hasheado). */
  fbc?: string;
  /** IP do cliente no momento da ação (não é hasheado). */
  ip?: string;
  /** User-Agent do cliente no momento da ação (não é hasheado). */
  userAgent?: string;
}

export interface EventoCapi {
  /** Nome do evento padrão da Meta: "StartTrial", "Purchase", etc. */
  nome: string;
  /** ID do evento para DEDUPLICAÇÃO com o evento do navegador (mesmo `event_id` dos dois lados). */
  eventId: string;
  /** URL onde a ação aconteceu (opcional). */
  urlOrigem?: string;
  usuario: UsuarioCapi;
  /** custom_data (ex.: { currency: "BRL", value: 49.99 }). */
  dados?: Record<string, unknown>;
  /** Epoch em segundos; padrão: agora. */
  quando?: number;
}

/** Envia um evento à Conversions API. Resolve sempre (loga falhas, nunca lança). */
export async function enviarEventoCapi(e: EventoCapi): Promise<void> {
  const token = process.env.META_CAPI_TOKEN;
  const pixel = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  if (!token || !pixel) return; // não configurado: silencioso

  const u = e.usuario;
  const userData: Record<string, unknown> = {};
  const em = hash(u.email);
  if (em) userData.em = [em];
  const ext = hash(u.externalId);
  if (ext) userData.external_id = [ext];
  if (u.fbp) userData.fbp = u.fbp;
  if (u.fbc) userData.fbc = u.fbc;
  if (u.ip) userData.client_ip_address = u.ip;
  if (u.userAgent) userData.client_user_agent = u.userAgent;

  const payload: Record<string, unknown> = {
    data: [
      {
        event_name: e.nome,
        event_time: e.quando ?? Math.floor(Date.now() / 1000),
        event_id: e.eventId,
        action_source: "website",
        ...(e.urlOrigem ? { event_source_url: e.urlOrigem } : {}),
        user_data: userData,
        ...(e.dados ? { custom_data: e.dados } : {}),
      },
    ],
  };
  const teste = process.env.META_CAPI_TEST_EVENT_CODE;
  if (teste) payload.test_event_code = teste;

  try {
    const r = await fetch(`https://graph.facebook.com/${GRAPH_VERSION}/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    if (!r.ok) {
      const t = await r.text().catch(() => "");
      console.error("CAPI Meta recusou o evento:", e.nome, r.status, t.slice(0, 300));
    }
  } catch (err) {
    console.error("CAPI Meta: falha de rede ao enviar", e.nome, err);
  }
}
