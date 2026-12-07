# Registro (diário entre sessões)

Mais recente no topo. Toda sessão acrescenta uma entrada ao concluir algo novo:
**data — sessão — o que foi feito — onde ficou** (commits, arquivos, contas).

---

## 2026-12-07 — Produto & Código — Teste grátis de 5 dias SEM cartão (mudança de modelo)
- **Mudança de regra de negócio:** antes o teste de 5 dias era DENTRO da assinatura do Stripe (precisava cadastrar cartão). Agora o teste é **antes do pagamento, sem cartão**: ao criar a conta, a pessoa usa tudo (recursos da Safra) por 5 dias; no fim do 5º dia, sem assinatura, o acesso é **bloqueado** (muro) até assinar.
- **`lib/planos.ts`:** `planoEfetivo` volta a usar `criadoEm` — sem documento de assinatura (conta nova), teste grátis por `criadoEm + 5 dias`; passou disso, `semAcesso`. Quem já teve assinatura (documento existe) NÃO ganha novo teste. O `emTeste` (trial "trialing" do Stripe) fica só por compatibilidade. Novo `testeGratis()`.
- **`lib/servidor/stripe.ts`:** removido `trial_period_days` do checkout — a assinatura **cobra na hora**.
- **`lib/plano.tsx`:** demo sem nada guardado = sem assinatura (null) → cai no teste grátis via primeira visita.
- **Conversão StartTrial** movida do fim do checkout (`RetornoTela`/webhook) para a **criação da conta** (`lib/auth.tsx`: e-mail e Google novo). RetornoTela virou só confirmação de pagamento; webhook não envia mais StartTrial (CAPI). **Publicidade:** o StartTrial agora é só navegador (Pixel), dispara no cadastro.
- **Textos** ajustados (sem "cartão cadastrado / cobrança começa depois"): `MuroAssinatura`, `PlanoConta` (durante o teste não há assinatura a "gerenciar" — mostra "Assinar um plano"), `Bloqueio` (FaixaPlano), `AssinarTela`, `PlanosTela`, landing, `/campanha`, doc `planos`.
- **Testes:** `e2e/planos.spec.ts` atualizado (novas asserções do teste via `criadoEm`; textos novos) — 8/8 unit + app (desktop/celular) ok. `e2e/ajudas.ts`: login dispensa o aviso de cookies (sobrepunha o botão no celular).

## 2026-12-07 — Produto & Código — Setup inicial de projeto (wizard com modelos)
- **Feature nova:** ao criar um projeto, o `ObraDialog` (botão "Novo projeto" na home) virou um **wizard de 2 passos**. Passo 1: escolher por onde começar (4 **modelos** prontos, "Começar do zero" ou "Partir de um projeto meu"). Passo 2: nome (sugerido pelo modelo), chave e teto.
- **Modelos** em `lib/modelos.ts` (dados puros): Reforma de apartamento (11 etapas/34 itens), Reforma de banheiro (9/23, ambiente "Banheiro"), Reforma de cozinha (8/20, ambiente "Cozinha"), Construção do zero (12/35). Geram itens com **valores zerados** (estrutura pronta; o arquiteto só ajusta quantidade e preço). `itensDoModelo(id)`, `contarModelo`, `getModelo`.
- **`criarObra`** (`lib/obras.tsx`) ganhou 3º parâmetro `modeloId?` (reaproveita o mecanismo `Clone`). Telemetria `projeto_criado` agora registra `origem: modelo:<id>`.
- **Animações** (dep-free, CSS em `app/globals.css`): `surge` (entrada dos cards, com stagger via animation-delay), `pop` (selo de check ao selecionar); respeitam `prefers-reduced-motion`.
- **Doc do produto:** `app/docs/conteudo/criar-projeto.tsx` atualizada (passo a passo do wizard + nova seção "Modelos prontos"). Tour da home (`Painel.tsx`) menciona os modelos.
- **Testado** no navegador (desktop + mobile) numa rota temporária, já removida. Build ok.

## 2026-12-07 — Conteúdo de redes sociais — Pacote semanal (semana ISO 50)
- Tarefa agendada `pitangueira-conteudo-semanal`. Tema: **"Dinheiro em dia"**; ângulo: "antes do recesso, cobre o que já foi feito".
- Gerados carrossel (6 slides) + legenda, roteiro de reel, story e e-mail. Entregues **só na conversa da tarefa** (não salvos em `marketing/`, nada publicado nem enviado).
- **Pendente:** revisão e publicação manual; conferir se o link da bio aponta para `/campanha`.
- **A conferir:** peças antigas (`carrossel-caderninho-pdf`, `carrossel-orcamento-fecha`, `carrossel-plataforma`) citam **parcelas** no documento de cobrança; a doc `/docs` (Cobrança da obra) lista só título, vencimento, chave PIX e observações. Parcelas aparecem na doc do Financeiro (honorários, planos Safra e Pomar).

## 2026-12-03 — Produto & Código — E-mail de contato dos Termos
- Trocado o e-mail de suporte/cancelamento em `lib/empresa.ts` de `gabriel@sistemap.com.br` para **`pitangueiraapp@gmail.com`** (aparece nos Termos de uso, que são públicos). As outras ocorrências do e-mail antigo são só da conta **demo** (lib/auth, lib/demo, e2e) — intocadas.

## 2026-12-03 — Produto & Código — Blog (feature + 5 posts de SEO)
- **Feature nova:** blog em `/blog` (índice) e `/blog/[slug]` (post), server-rendered, espelhando o padrão da documentação. Código em `app/blog/`: `tipos.ts`, `ui.tsx` (componentes de texto + `formatarData` + CTA), `layout.tsx`, `page.tsx` (índice), `[slug]/page.tsx` (generateStaticParams + generateMetadata + JSON-LD). Posts em `app/blog/conteudo/*.tsx`, registrados em `app/blog/posts.ts`.
- **5 posts de SEO** (um por palavra-chave, com links internos entre si e para /planos e /docs): orçamento de obra, acompanhamento de obra, cobrança de obra, planilha de obra (limites) e gestão de obras pelo celular.
- **SEO:** metadados + canonical por post, Open Graph `article`, JSON-LD `BlogPosting` (`lib/seo.ts` → `artigoJsonLd`) e `Blog` no índice; imagem de compartilhamento em `public/blog-og.png`; blog no `app/sitemap.ts` (índice + posts); link "Blog" no menu e no rodapé da landing.
- **Para adicionar um post:** novo arquivo em `app/blog/conteudo/` + import em `app/blog/posts.ts` (mais novo no topo). Entra sozinho no índice e no sitemap.

## 2026-12-02 — Publicidade & Código — Rastreamento de conversão para os anúncios (Pixel padrão + Conversions API)
- **Motivo:** a campanha precisa otimizar por "início do teste", mas esse evento não chegava à Meta — o Pixel só tinha
  `assinatura_iniciada` (checkout aberto, custom) e não havia Conversions API. Além disso tudo era `trackCustom`.
- **O que entrou (código, nesta sessão):**
  - **Eventos padrão da Meta no navegador** (`lib/analytics.ts` novo `trackPadrao`, com `eventID` p/ dedup):
    `ViewContent` em /planos (`PlanosTela.tsx`), `InitiateCheckout` ao abrir o checkout (`AssinarTela.tsx`),
    `StartTrial` na tela de retorno do checkout (`RetornoTela.tsx`, `event_id = trial_<session_id>`).
  - **Conversions API (servidor)** — novo `lib/servidor/metaCapi.ts` (dep-free, hash SHA-256 de e-mail/uid, nunca lança).
    Disparada do webhook do Stripe (`app/api/assinatura/webhook/route.ts`): **StartTrial** em `checkout.session.completed`
    quando a assinatura está `trialing` (dedup com o navegador pelo mesmo `event_id`); **Purchase** em `invoice.paid`/
    `invoice.payment_succeeded` com `amount_paid > 0` (valor em BRL; a fatura R$0 do início do teste é ignorada;
    dedup por `event_id` = id da fatura).
  - **Correspondência (match quality):** `AssinarTela` captura `_fbp`/`_fbc` (e monta `_fbc` do `fbclid` da URL se faltar)
    e manda no POST do checkout; a rota (`app/api/assinatura/checkout/route.ts`) lê IP (`x-forwarded-for`) e User-Agent;
    `lib/servidor/stripe.ts` guarda tudo na **metadata** da sessão e da assinatura para o webhook reenviar.
  - **LGPD:** os identificadores (fbp/fbc/IP/UA/e-mail) **só são guardados/enviados com consentimento** (`mkt_consent`);
    sem "Aceitar", nada é guardado nem enviado — igual ao Pixel/GA de hoje. Nota de transparência adicionada em
    `/docs` (privacidade, seção Cookies).
  - **Env:** novas `META_CAPI_TOKEN` e `META_CAPI_TEST_EVENT_CODE` em `.env.local.example` (reaproveita o Pixel ID).
- **Build:** `npm run build` e `npx tsc --noEmit` — CONFERIR no fim da sessão (ver status). Nada publicado/subido.
- **⏳ PENDENTE do Gabriel (painel, não dá por código):**
  1. **Gerar o token do CAPI**: Gerenciador de Eventos → Pixel `1160050627002685` → Configurações → Conversions API →
     "Gerar token de acesso". Cadastrar na **Vercel** como `META_CAPI_TOKEN` e **redeploy**.
  2. **Verificar o domínio** `pitangueira.app` no Business Manager e, na **Medição de Eventos Agregados (AEM)**,
     priorizar `StartTrial` como evento nº 1.
  3. **Validar** no "Testar eventos" (pode usar `META_CAPI_TEST_EVENT_CODE` temporário) que `StartTrial` e `Purchase`
     chegam e **deduplicam** (sem contar em dobro com o Pixel).
  4. Depois disso, trocar a campanha de **Tráfego** para **Conversões (início do teste = StartTrial)**.

## 2026-12-02 — Produto & Código — Cancelar plano durante o teste grátis
- **Bug corrigido:** o botão **"Gerenciar assinatura"** (Minha conta → "Seu plano", que abre o portal da Stripe para trocar/cancelar) só aparecia para assinante pagante (`origem === "assinatura"`). Durante o **teste grátis** (`origem === "teste"`) ele sumia — mas o texto do teste mandava "cancele antes em 'Gerenciar assinatura'". Quem estava no teste não achava onde cancelar antes da 1ª cobrança.
- **Ajuste:** `app/components/plano/PlanoConta.tsx` passa a mostrar o botão também no teste (`assinatura` **ou** `teste`). O portal da Stripe cancela normalmente uma assinatura em teste (só precisa do `stripeCustomerId`, que já existe no teste).

## 2026-12-01 — Produto & Código — PIX desabilitado por ora (retomar depois)
- Decisão do Gabriel: **deixar o PIX desabilitado por enquanto** e ajustar com calma depois.
- **Motivo:** no teste ao vivo, a autorização do mandato do Pix Automático foi recusada (`setup_attempt_failed` / `generic_decline`). A sessão de Checkout e a oferta do PIX funcionaram (o conserto do `amount_type` resolveu isso), mas a **aprovação do mandato no app do banco não foi concluída/aceita**. Falta investigar o fluxo de autorização — suspeita: o formulário **embutido** (Checkout Studio) confirma numa versão de cliente presa em `2026-03-25.dahlia` (anterior ao PIX recorrente); talvez precise de **Checkout hospedado** para o PIX.
- **O que fiz para desligar:** revertido `lib/servidor/stripe.ts` (API de volta para `2026-03-25.dahlia`, sem `mandate_options`); revertida a doc `/docs` (volta a só cartão); e **desligado "Pagamentos recorrentes" do PIX** no painel do Stripe. Checkout volta ao estado conhecido (só cartão).
- **Cartão segue normal.** Para RETOMAR o PIX: religar o recorrente no painel, rebumpar a API p/ ≥`2026-04-22.dahlia` e resolver a autorização do mandato (provável: Checkout hospedado p/ o PIX, ou cliente do Checkout Studio na versão nova).

## 2026-12-01 — Produto & Código — PIX na assinatura (Pix Automático)
- Ativado pagamento por **PIX recorrente** na assinatura (além do cartão), via **Pix Automático**.
- Código (`lib/servidor/stripe.ts`): versão da API Stripe 2026-03-25 → **2026-04-22.dahlia** (onde entrou o PIX recorrente) e `payment_method_options.pix.mandate_options` no Checkout (reference "Pitangueira <Plano>", amount = teto ~20% acima do valor do ciclo, amount_type `maximum`, payment_schedule `monthly`).
- Dashboard Stripe (produção): PIX já estava habilitado; **liguei "Pagamentos recorrentes"** no PIX.
- Paywall/webhook **não precisou mudar**: a janela de ~3 dias de processamento do PIX cai em `past_due` → status "atrasada" com carência até o fim do período → `planoEfetivo` mantém o acesso.
- Doc do usuário atualizada (`/docs` planos-e-assinatura: cartão ou Pix + nota do Pix Automático).
- **Observações/pendências:** cobrança do PIX não é instantânea (aviso do banco + ~3 dias, fica `processing`); `payment_schedule` fixo em "monthly" (serve pra mensal e anual, por ser a frequência máxima); **não tratamos `mandate.updated`** (revogação) — o acesso se ajusta sozinho pelo status da assinatura; **falta testar o fluxo ao vivo** (precisa de um banco BR com Pix).
- **Correção (mesmo dia):** o 1º deploy quebrou o checkout — em modo `subscription` a Stripe **não aceita** `mandate_options.amount/amount_type/payment_schedule` (ela deriva o mandato da própria assinatura). Removido o bloco `payment_method_options.pix` do Checkout; o PIX continua aparecendo (métodos dinâmicos) e o Stripe cuida do mandato. Checkout restaurado.

## 2026-12-02 — Publicidade — 1º reel de tráfego pago (criativo pronto)
- Plano completo da 1ª campanha paga em `marketing/anuncio-reel-trafego-pago.md` (objetivo, público, oferta, destino, mensuração, roteiro).
- **Decisões do Gabriel:** ângulo = "Largue a planilha + prejuízo"; objetivo = Tráfego→Conversões; oferta = teste grátis 5 dias (com cartão) → pitangueira.app.
- **Criativo produzido:** `marketing/reel-anuncio-trafego/` — reel 9:16 ~25,6s (lento/legível, capa branca), estrutura de anúncio: hook "SUA OBRA DÁ LUCRO?" → "A planilha não aguenta" → orçamento vivo → código do cliente → "Largue a planilha" → oferta + "Toque em Saiba mais". Feito copiando o `reel-produto-pitangueira/hf` e trocando os frames 01/02/06 (mantém áudio em sync); render via `npx hyperframes@0.9.99 render`, depois desacelerado 1.6× (ffmpeg). Entregáveis: `resultados/reel-anuncio.mp4` (+ `-orig.mp4`), `capa-reel.png` (branca "SUA OBRA DÁ LUCRO?"), `legenda.txt` (primary text + headline + CTA + UTM).
- **Locução adicionada** (a pedido do Gabriel): `resultados/reel-anuncio-voz.mp4` (versão final do anúncio, com voz). Voz neural grátis **Microsoft edge-tts** (`pt-BR-AntonioNeural`, rate +10%) — NÃO tinha chave da ElevenLabs, então usei edge-tts (instalar: `pip install edge-tts`; clips em `vo/vo-1..6.mp3`). Mix: música da trilha abaixada a 0.30 + VO a 1.1 alinhada às cenas (adelay) + alimiter, via ffmpeg. `reel-anuncio.mp4` (sem voz) segue como alternativa.
- **NÃO publicado/subido:** a campanha é o Gabriel quem sobe no Gerenciador (verba/billing são dele; a sessão não gasta em anúncio).

## 2026-12-02 — Conteúdo — 2 Reels publicados
- Publicados os **2 reels** que já estavam prontos (9:16, 16s, HyperFrames, sem rosto, "a interface narra"):
  1. **reel-produto-pitangueira** — "A obra inteira não cabe numa planilha" (orçamento vivo + código + cobrança). Payoff "Largue a planilha."
  2. **reel-codigo-cliente** — "E aí, como tá a obra?" → o cliente acompanha por um código. Payoff "Agora o cliente já sabe."
- MP4s em `marketing/reel-*/resultados/`; legendas (SEO + 6 hashtags) escritas agora em `legenda.txt` de cada. Confirmados frame a frame antes de postar (ffmpeg).
- No upload de reel: **escolher proporção 9:16** (NÃO 4:5) pra manter o vertical cheio; o Instagram publica como Reel ("Seu reel foi compartilhado").
- **CAPA do reel (importante):** o reel começa no hook escuro, então a miniatura padrão da grade fica **preta/feia**. Sempre definir a capa na etapa **"Editar" → "Foto da capa" → "Selecionar do computador"** (envia um PNG 1080×1920 no `file-input` oculto). Gerador: `scratchpad/render-reel-capas.mjs` + `reel-produto-pitangueira/_capa-reel.html`; PNGs em `marketing/reel-*/capa-reel.png`.
- Conferido: eram 2 reels distintos (não duplicou); pareciam iguais só porque as 2 miniaturas estavam pretas.
- **Feedback do Gabriel sobre capa de reel:** NÃO usar selo "REEL · 15s" nem "em X segundos" — a capa tem que ser **chamativa, com gancho que fala direto com o público**. Ganchos aprovados: produto = **"CHEGA DE PLANILHA"** / "A obra inteira num app só."; código = **"O CLIENTE TE LIGA DEMAIS?"** / "Ele acompanha a obra por um código."
- **REGRA: capa de reel é SEMPRE fundo BRANCO/claro** (não escuro). Ajuste em `_capa-reel.html` via `dark=0`.
- **REGRA: reel tem que ser mais LENTO**, com tempo pra ler o que está na tela. A trilha tem SFX/drop sincronizados nos cortes e NÃO há gerador de áudio no projeto — então desacelerar frame a frame quebraria o som. Solução usada: **desacelerar o reel inteiro uniformemente com ffmpeg** (`setpts=1.6*PTS` no vídeo + `atempo=0.625` no áudio, `-r 30`), mantendo vídeo e áudio em sync. 16s → ~25,6s. Original guardado em `resultados/*-orig.mp4`. Para refazer com outro fator, partir do `-orig.mp4`.
- Os reels foram repostados várias vezes até: capa branca + gancho + ritmo lento. Versão final no ar.
- Obs.: o campo **Nome** do perfil já aparece como "Pitangueira • Gestão de Obras" (pesquisável) — provavelmente ajustado pelo Gabriel no app.

## 2026-12-01 — Conteúdo — Reposts corrigidos + 4 posts novos + perfil
- **Reposts corrigidos (padrão centralizado), publicados no @pitangueiraapp:** "5 erros", "caderninho→PDF (AMADOR)" e "A plataforma (A OBRA INTEIRA)". Todos refeitos com composição centralizada e conferidos na grade (nada cortado). Legendas com corpo SEO + 6 hashtags.
  - Achado: alguns MP4s do caderninho tinham vindo **corrompidos** (slide-01 e slide-04: "moov atom not found" / 48 bytes). Sempre **conferir com ffprobe** antes de subir. Re-renderizados.
  - **Plataforma refeito:** removido o cabeçalho esquerda/direita (vazava na borda), telas do app centralizadas ≤760px (left/right ~170), slide-06 compactado (tirado o botão) pra não cobrir o rodapé. 8 vídeos em `marketing/carrossel-plataforma/resultados/`.
- **4 posts NOVOS criados e renderizados (vivos), prontos:**
  1. `carrossel-largue-planilha` — manifesto "Largue a planilha" (por que a planilha trava a obra). **PUBLICADO hoje.**
  2. `carrossel-codigo-cliente` — "O código do cliente" (diferencial: cliente acompanha sem cadastro). **Pronto, falta postar.**
  3. `carrossel-orcamento-fecha` — "O orçamento que fecha mais rápido" (dicas). **Pronto, falta postar.**
  4. `carrossel-reforma-custos` — "Os custos esquecidos da reforma". **Pronto, falta postar.**
  - Cada um: 7 slides (capa·hold·4 cards·payoff), padrão CARD centralizado, legenda SEO + 6 hashtags em `legenda.txt`, vídeos em `resultados/slide-01..07.mp4`.
  - **Gerador** dos slides a partir de uma spec JSON: `scratchpad/gera-carrossel.mjs` + `spec-*.json` (efêmero; o que vale são os HTML já escritos em cada `src/slides/`). Render: `cues` → `scripts/musica.py` → `render.mjs video all`, com `PLAYWRIGHT_DIR` apontando pro projeto 5-erros (tem o node_modules/playwright) e `PYTHONUTF8=1`.
- **Instagram (autorizado pelo Gabriel — "faça o que mais precisa"):** publicados TODOS os **7** carrosséis do lançamento. Grade final (topo→base): OS CUSTOS ESQUECIDOS · FECHA MAIS RÁPIDO · O CÓDIGO DO CLIENTE · LARGUE A PLANILHA · A OBRA INTEIRA (plataforma) · AMADOR (caderninho) · 5 ERROS. Todos centralizados, nada cortado, legendas com SEO + 6 hashtags. Perfil marca "7 posts".
  - "5 sinais" **reposto** (a pedido do Gabriel) — grade final com **8 posts**, topo→base: 5 SINAIS · OS CUSTOS ESQUECIDOS · FECHA MAIS RÁPIDO · O CÓDIGO DO CLIENTE · LARGUE A PLANILHA · A OBRA INTEIRA · AMADOR · 5 ERROS.
- **Perfil "bonito e organizado":** a GRADE agora está coesa e na marca (todos centralizados). Bio já boa (143/150), logo ok.
  - **Destaques:** capas branded prontas em `marketing/perfil-destaques/` (▶ Comece · R$ Orçamento · PDF Cobrança · { } Cliente, 1080×1920). **Não dá pra criar destaque pelo navegador:** o menu Criar web desta conta não tem "Story" e a lista de stories do "Novo destaque" vem vazia. Destaques (e o campo **Nome** pesquisável + **links** extras) só pelo **app do celular**.

## 2026-11-30 — Conteúdo — Correção de TAMANHO (centralizado) + repost
- Os 2 posts ("5 erros" e "5 sinais") foram **apagados** no Instagram (a pedido do Gabriel).
- Causa do problema: na GRADE o Instagram recorta pelas **laterais** (tile ~3:4); as palavras grandes encostavam na borda e cortavam. A zona segura anterior só cuidava de topo/rodapé.
- **PADRÃO DEFINITIVO DE TAMANHO:** composição **centralizada** (title/texto `text-align:center`, left/right ~130–150px), **títulos menores**; nada encosta nas bordas. Testado em 4:5, 1:1 e 3:4 — `marketing/carrossel-sinais-prejuizo/resultados/teste-tamanho.png` e `teste-corte-3x4.png`. Aplicar isso em TODO carrossel.
- **"5 sinais" reposto já corrigido** (confirmado na grade: nada cortado). Legenda com SEO + 6 hashtags.
- **Pendente:** refazer os outros carrosséis (5 erros, caderninho→PDF, plataforma) com a mesma centralização e repostar.

## 2026-11-30 — Conteúdo de redes sociais — 2º post publicado + ZONA SEGURA
- Publicado o 2º post do @pitangueiraapp: carrossel VIVO **"5 sinais de que a sua obra está dando prejuízo"** (8 vídeos) com **legenda SEO + 6 hashtags moderadas**. Confirmado no perfil (2 posts). Via navegador, autorizado pelo Gabriel.
- **PADRÃO NOVO — ZONA SEGURA (vale p/ todos os carrosséis daqui pra frente):** canvas 4:5 (1080×1350), mas cabeçalho, título, conteúdo e rodapé todos dentro do **quadrado central [y 135–1215]**, com margem lateral ~96px. Assim nada é cortado nem na miniatura/grade (corte 1:1). Projeto: `marketing/carrossel-sinais-prejuizo`. Comprovado com teste de corte 1:1 (`resultados/teste-corte-1x1.png`). Mecânica: `cab.style.top='172px'`, rodapé via `K.place(...,{base:1188})`, `cabMeio:' '` pra não vazar "NOME".
- Análise da home: post **aberto** fica perfeito (4:5, nada cortado); risco era só a miniatura — resolvido pela zona segura.
- SEO/legenda: legenda completa (texto + CTA) **e** hashtags; usar hashtags com moderação (~6).

## 2026-11-30 — Conteúdo de redes sociais — Pacote semanal (semana ISO 49)
- Tarefa agendada `pitangueira-conteudo-semanal`. Tema: **"O cliente acompanha a obra"**; ângulo: "a obra anda, mas quem não vê acha que parou".
- Gerados carrossel (6 slides) + legenda, roteiro de reel, story e e-mail. Entregues **só na conversa da tarefa** (não salvos em `marketing/`, nada publicado nem enviado).
- **Pendente:** revisão e publicação manual. Conferir o link da bio: o registrado é `www.pitangueira.app`, e o CTA do pacote aponta para `/campanha`.

## 2026-11-27 — Conteúdo de redes sociais — 1º POST PUBLICADO
- **Primeiro post do @pitangueiraapp publicado:** carrossel vivo "5 erros que estouram o orçamento" (9 vídeos) + legenda. Confirmado no perfil (1 post).
- Feito via navegador (Claude in Chrome), com a conta já logada e **autorização explícita do Gabriel** ("pode fazer"). Exceção pontual à regra "a sessão não publica" — autorizada pelo dono só para esta ação; o padrão segue sendo entregar pronto e o Gabriel postar.
- Perfil conferido: bio e link já estavam bons (não alterei). Nome pesquisável e links extras só editam pelo app no celular.

## 2026-11-26 — Conteúdo de redes sociais — Ajuste de perfil + plano do 1º post
- Guia em `marketing/instagram-perfil-e-primeiro-post.md`: otimização do perfil (nome pesquisável, bio ≤150, categoria, link, destaques) e plano do primeiro post.
- Recomendado estrear com o carrossel "5 erros do orçamento" (passo a passo de postagem + legenda prontos).
- A sessão NÃO loga nem publica: entrega pronto; Gabriel aplica o ajuste e posta. Capas de destaque podem ser criadas a pedido.

## 2026-11-26 — Conteúdo de redes sociais — Reel de recurso "O código do cliente"
- Reel vertical 9:16, 16s, em `marketing/reel-codigo-cliente/` (HyperFrames, reaproveitou telas/átomos do reel de produto).
- Foco no diferencial do acompanhamento: hook dos balões "e aí, como tá a obra?" → "Manda um código" → tela do código (ABC123) → linha do tempo preenchendo (drop) → soco "Agora o cliente já sabe" → lockup.
- Trilha + SFX sintetizados (pop de mensagem, dings da timeline, impacto no soco). check passou (0 erros).
- Entregue: `resultados/reel-codigo-cliente.mp4` (e `hf/renders/`), `CONCEITO.md`. **Pendente:** revisão e publicação manual.

## 2026-11-26 — Conteúdo de redes sociais — Carrossel VIVO "A plataforma" (panorama, telas)
- Carrossel-panorama institucional em `marketing/carrossel-plataforma/` (a pedido: mais diferenciais, tom profissional, **com telas do sistema**).
- 8 slides: capa, tese, e 5 recursos cada um com a tela recriada da UI real (orçamento vivo, andamento por etapa, cobrança em PDF, acompanhamento por código, app no celular) + payoff "TESTE GRÁTIS".
- Átomos de UI do app em `src/kit/app.css` (reaproveitável). Entregue: `resultados/estatico/*.png`, `resultados/slide-NN.mp4` (8 vivos, loop, −14 LUFS), `legenda.txt`, `folha.png`, `BRIEF.md`.
- Testes do vivo OK (quadro 0 = PNG, loop fecha). **Pendente:** revisão e publicação manual.
- Nota técnica: scripts Python do motor precisam de `PYTHONUTF8=1` quando há acento nos cues (ex.: "GRÁTIS").

## 2026-11-26 — Conteúdo de redes sociais — Carrossel VIVO "do caderninho ao PDF"
- 2º carrossel (cobrança profissional) em `marketing/carrossel-caderninho-pdf/`, mesmo motor/marca do 1º.
- 8 slides (teardown antes×depois: O Papel, O Detalhe, O Pagamento, O Registro) + virada + payoff → teste grátis.
- Entregue: `resultados/estatico/*.png`, `resultados/slide-NN.mp4` (8 vivos com SFX+música, loop, −14 LUFS), `legenda.txt`, `folha.png`, `BRIEF.md`.
- Testes do vivo OK (quadro 0 = PNG, loop fecha, 1080×1350 AAC). **Pendente:** revisão e publicação manual (subir os 8 MP4 na ordem, sem música por cima).

## 2026-11-26 — Conteúdo de redes sociais — Reel de produto "a interface narra"
- Reel vertical 9:16, 16s, em `marketing/reel-produto-pitangueira/` (skill `showreel-interface` + motor HyperFrames).
- UI do app recriada em código (telas de orçamento e do código do cliente, logo oficial); hook "obra na planilha" → orçamento vivo → código do cliente (drop) → soco "Largue a planilha" → lockup com teste grátis.
- Trilha + SFX sintetizados (numpy, 120 BPM, drop em 7,5s, −14 LUFS). Sem Higgsfield.
- `hyperframes check` passou (0 erros); restam avisos de safe zone (chips/etiquetas perto das bordas do Reels — ajustáveis se incomodar).
- Entregue: `resultados/reel-pitangueira.mp4` (e em `hf/renders/`), `CONCEITO.md`, cards em `resultados/card-*.png`.
- **Pendente:** revisão do Gabriel e publicação manual.

## 2026-11-26 — Conteúdo de redes sociais — Carrossel VIVO "5 erros do orçamento"
- Primeiro carrossel produzido (skill `criador-de-carrosseis-simples`) em `marketing/carrossel-5-erros-orcamento/`.
- 9 slides (capa · hold · 5 erros · virada · payoff), paleta da marca, sem rosto, **0 crédito Higgsfield**.
- Entregues: `resultados/estatico/slide-NN.png` (estáticos), `resultados/slide-NN.mp4` (9 vivos com SFX+música em loop, −14 LUFS), `resultados/preview-completo.mp4` (os 9 em sequência), `legenda.txt`, `folha.png`, `BRIEF.md`, `STORYBOARD.md`.
- Testes do vivo OK: quadro 0 = PNG (0 px), loop fecha (0 px), 1080×1350 + AAC 48kHz.
- **Pendente:** revisão do Gabriel e publicação manual (não publicamos nada). Pra postar no Instagram: subir os 9 MP4 na ordem, sem música do app por cima.

## 2026-11-25 — Conteúdo de redes sociais — Setup de criação (reels/carrossel)
- Instaladas 11 skills de criação em `.claude/skills/` (reels/carrossel/motion): `criador-de-carrosseis-simples`, `reels-sem-aparecer` (+4 atalhos), `showreel-interface`, `claude-video`, `motion-por-referencia`, `motion-3d-por-referencia`, `referencia`, `prompts-de-motion`, `motion-graphics`, `loop-de-design`, `reel`.
- Mapeado **grátis vs. pago**: só `reels-sem-aparecer` exige **Higgsfield** (pago). As demais rodam grátis; `showreel-interface`/`claude-video` fazem reel faceless narrado grátis usando **ElevenLabs (plano free do Gabriel)** p/ voz + trilha royalty-free.
- Toolchain de vídeo instalado no PC (winget): **ffmpeg/ffprobe 9.1** e **Python 3.12.10 + pip**. Já tinha Node 22, Playwright 1.65, git. `hyperframes` baixa no 1º `npx`.
- Rascunhados (em chat, ainda **não salvos em `marketing/`**): calendário editorial de 2 semanas + 3 primeiros posts. A revisar e salvar em `marketing/` quando aprovados.

## 2026-11-25 — Produto & Código
- Criada a pasta `contexto/` como fonte única de verdade e documentação entre sessões
  (README, produto-e-marca, contas-e-ferramentas, sessoes, este registro).
- Materiais de marketing salvos em `marketing/` (kit de posts, anúncios, avatar).
- Adicionada a regra "Contexto entre sessões (obrigatório)" no `AGENTS.md`.

## 2026-11-25 — Produto & Código — Google Search Console
- Propriedade `https://www.pitangueira.app` **verificada** via meta tag
  (`verification.google` em `app/layout.tsx`) e **sitemap enviado** (`/sitemap.xml`).
- Obs.: a verificação pela tag do Analytics não serve aqui, porque o GA só carrega após o consentimento.

## 2026-11-25 — Produto & Código — Rastreamento (GA4 + Pixel + LGPD)
- Banner de consentimento de cookies no rodapé (`app/components/Consentimento.tsx`, `lib/consentimento.tsx`).
- Carregador de GA4 e Pixel gated por consentimento + env (`app/components/Analytics.tsx`); eventos via `lib/analytics.ts`.
- Criados na Meta/Google e cadastrados na Vercel: **GA4 `G-K06JDX4G9X`** e **Pixel `1160050627002685`**.
- Mensagem do banner reescrita com foco no valor pra pessoa; botão "Só os essenciais".
- Verificado em produção: scripts só carregam após "Aceitar".

## 2026-11-24 — Produto & Código — Segurança
- Next.js atualizado **16.4.3 → 16.4.6** (correção de aviso de segurança). `experimental.agentUpgrade: "security"` no `next.config.ts`.

## 2026-11-24 — Produto & Código — SEO
- Metadados ricos (título, descrição, palavras-chave, Open Graph/Twitter, robots) em `app/layout.tsx`.
- `app/sitemap.ts`, `app/robots.ts`, `app/manifest.ts`; imagem de compartilhamento 1200×630 e ícones.
- Dados estruturados (Organização, WebSite, SoftwareApplication, FAQ) em `lib/seo.ts`.
- Landing passou a renderizar no HTML (SSR) em `app/page.tsx`; canonical por página.

## 2026-11-24 — Redes sociais
- Instagram **@pitangueiraapp** configurado: foto de perfil (marca), bio, link e conta profissional.
  (Sem posts e sem seguir ninguém, a pedido.) Página no Facebook criada por Gabriel.

## Antes (resumo)
- Produto no ar na Vercel (Next.js). Integração de assinaturas com Stripe (Checkout, portal, webhook),
  teste grátis de 5 dias com cartão, paywall por plano. Landing, /planos, /campanha, /docs, /termos.
