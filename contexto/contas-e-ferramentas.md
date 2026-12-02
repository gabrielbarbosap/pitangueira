# Contas e ferramentas

> IDs públicos ficam aqui (aparecem no HTML do site, não são segredo). **Chaves secretas
> nunca entram neste arquivo** — ficam nas variáveis de ambiente da Vercel. Dados legais
> (CPF, e-mail de suporte, foro) ficam em `lib/empresa.ts`.

## Site e ambientes

- **Produção**: https://www.pitangueira.app (também responde em `pitangueira-ten.vercel.app`).
- **Rotas públicas**: `/` (landing), `/planos`, `/campanha` (landing de tráfego pago),
  `/docs` (documentação do usuário), `/termos`.
- **Deploy**: Vercel, projeto **pitangueira** (`gabrielbarbosaps-projects`). **Push na `main` → deploy de produção automático.** Variáveis de ambiente novas exigem redeploy.
- **Repositório**: GitHub `gabrielbarbosap/pitangueira` (trabalha direto na `main`).

## Redes sociais

- **Instagram**: @pitangueiraapp — perfil profissional, foto e bio prontos. Link na bio: www.pitangueira.app.
- **Facebook**: página criada (URL a confirmar e anotar aqui). Vale vincular ao Instagram no Meta Business Suite.

## Ferramentas de criação de conteúdo (Conteúdo/Anúncios)

- **Skills de criação** instaladas em `.claude/skills/` (reels, carrosséis, motion). Grátis, menos `reels-sem-aparecer`, que exige **Higgsfield** (pago, ~15–60 créditos/reel).
- **Toolchain local** (PC do Gabriel, Windows): Node 22, Playwright 1.65, ffmpeg/ffprobe 9.1, Python 3.12.10, `npx hyperframes`. Suficiente pra renderizar carrosséis e reels grátis.
- **ElevenLabs** — conta do Gabriel no **plano gratuito**, usada p/ gerar **voz (narração)** de reels. ⚠️ Conferir termos do plano free quanto a uso comercial/atribuição antes de postar na marca.
- **Higgsfield** (pago) e **MiniMax H3** (pago): só se optarmos por geração de imagem/voz/vídeo por IA — exigem chave do Gabriel e mostrar custo antes.

## Rastreamento e análise

- **Google Analytics 4 (GA4)** — ID da métrica: `G-K06JDX4G9X` (env `NEXT_PUBLIC_GA_ID`).
  Propriedade "Pitangueira" (Brasil/Recife, BRL) na conta de Gabriel.
- **Pixel da Meta** — ID: `1160050627002685` (env `NEXT_PUBLIC_META_PIXEL_ID`). Gerenciador de Eventos da Meta.
  Eventos padrão no navegador: `PageView`, `ViewContent` (/planos), `InitiateCheckout` (abriu o checkout),
  `StartTrial` (início do teste, na tela de retorno). Além dos eventos custom em `lib/analytics.ts` (buffer em /admin).
- **Conversions API da Meta (CAPI)** — envio de conversões pelo **servidor**, direto do webhook do Stripe
  (`lib/servidor/metaCapi.ts`): `StartTrial` (assinatura em teste) e `Purchase` (1ª fatura paga, com valor em BRL).
  Deduplica com o navegador pelo `event_id` (`trial_<session_id>` / id da fatura). E-mail/uid vão com **hash**;
  `fbp`/`fbc`/IP/User-Agent vêm da hora do checkout (guardados na metadata do Stripe). **Só envia com consentimento.**
  - ⏳ **PENDENTE do Gabriel**: gerar o **token do CAPI** (Gerenciador de Eventos → Pixel → Conversions API → gerar token)
    e cadastrá-lo na Vercel como `META_CAPI_TOKEN`. Sem o token, o servidor não envia nada (seguro). Opcional p/ testar:
    `META_CAPI_TEST_EVENT_CODE`. Também: **verificar o domínio** `pitangueira.app` no Business Manager e priorizar
    `StartTrial` no AEM. Ver passo a passo no registro de 2026-12-02.
- **Consentimento (LGPD)**: GA4 e Pixel **só carregam depois do "Aceitar"** no banner de cookies; o envio por CAPI
  (servidor) **também só acontece com consentimento**. Sem consentimento ou sem os IDs, nada de terceiros é enviado.
  Código: `app/components/Analytics.tsx`, `app/components/Consentimento.tsx`, `lib/consentimento.tsx`,
  `lib/analytics.ts` e `lib/servidor/metaCapi.ts`.
- **Google Search Console**: propriedade `https://www.pitangueira.app` **verificada** (meta tag
  `verification.google` no `app/layout.tsx`). **Sitemap enviado** (`/sitemap.xml`, 30 URLs).

## Pagamentos

- **Stripe** em modo **produção (live)**. Chaves e price IDs nas env da Vercel
  (`STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `STRIPE_PRICE_*`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`…).
  Integração dep-free em `lib/servidor/stripe.ts`; rotas em `app/api/assinatura/*`. Versão da API: `2026-03-25.dahlia`.
- **Métodos de pagamento**: **só cartão** por enquanto. O **PIX recorrente (Pix Automático) está PARADO** — foi ativado e desligado no mesmo dia (2026-12-01), porque a autorização do mandato foi recusada no teste ao vivo. No painel do Stripe, "Pagamentos recorrentes" do PIX está **desligado**. Para retomar, ver o registro de 2026-12-01 em `contexto/registro.md`.
- Dados legais do responsável (pessoa física, CPF): `lib/empresa.ts` (aparecem nos Termos, que são públicos).

## Stack técnica (resumo)

Next.js 16.4.6 (App Router, `cacheComponents`), React 19, TypeScript, Tailwind v4,
Firebase (auth + Firestore via camada REST admin dep-free) e Stripe (dep-free).
Detalhes e convenções: `AGENTS.md` e `README.md`. Antes de escrever código, leia os guias
do Next em `node_modules/next/dist/docs/`.

## Regras de segurança/privacidade

- Nunca comitar segredos (`.env.local`, chaves, tokens). Variáveis públicas usam prefixo `NEXT_PUBLIC_`.
- Login, 2FA e aceite de termos de terceiros (Meta, Google, Vercel) são **sempre do dono**, nunca do agente.
- Nada é publicado em rede social nem gasto em anúncio sem o "ok" explícito de Gabriel.
