import type { Post } from "../tipos";
import { A, Destaque, H2, Lista, P } from "../ui";

export const planilhaLimites: Post = {
  slug: "planilha-de-obra-limites",
  titulo: "Planilha de obra: até onde ela vai (e quando começa a atrapalhar)",
  resumo:
    "A planilha de obra resolve no começo, mas trava quando a operação cresce. Veja os sinais de que ela virou gargalo e o que usar no lugar.",
  data: "2026-11-30",
  categoria: "Gestão",
  palavraChave: "planilha de obra",
  leituraMin: 6,
  corpo: (
    <>
      <P>
        Quase todo escritório começa com uma <strong>planilha de obra</strong> — e faz sentido. Ela é flexível, gratuita
        e você já sabe usar. Para a primeira obra, dá conta. O problema não é a planilha em si; é o ponto em que a
        operação cresce e ela deixa de ajudar e passa a atrapalhar.
      </P>

      <H2>O que a planilha faz bem</H2>
      <Lista>
        <li>Montar um orçamento inicial e fazer contas rápidas.</li>
        <li>Começar sem custo e sem depender de ninguém.</li>
        <li>Adaptar colunas do jeito que você quiser.</li>
      </Lista>
      <P>
        Se você toca uma obra por vez e trabalha sozinho, talvez a planilha ainda seja suficiente — e tudo bem. Vale até
        ler nosso <A href="/blog/como-fazer-orcamento-de-obra">guia de orçamento de obra</A> para tirar o máximo dela.
      </P>

      <H2>Os sinais de que ela virou gargalo</H2>
      <P>Preste atenção nestes sintomas — eles aparecem quase sempre na mesma ordem:</P>
      <Lista>
        <li>
          <strong>Várias versões do mesmo arquivo:</strong> uma no notebook, outra no celular, outra no e-mail. Ninguém
          sabe qual é a verdadeira.
        </li>
        <li>
          <strong>Fórmula quebrada:</strong> alguém arrastou uma célula e o total ficou errado por semanas.
        </li>
        <li>
          <strong>“Quanto já gastei?” sem resposta rápida:</strong> você abre três abas para responder o cliente.
        </li>
        <li>
          <strong>O cliente não enxerga nada:</strong> a planilha é sua; ele depende de você para qualquer notícia.
        </li>
        <li>
          <strong>Nada tem histórico:</strong> não dá para saber quem mudou o quê, nem quando.
        </li>
      </Lista>
      <Destaque>
        Regra prática: no dia em que você tem medo de mexer na planilha para não quebrar algo, ela já virou um risco — e
        não uma ferramenta.
      </Destaque>

      <H2>O que muda com um sistema de gestão de obras</H2>
      <P>
        Um sistema feito para obras resolve justamente o que a planilha não alcança: uma única versão sempre
        atualizada, o total e o saldo se recalculando sozinhos, histórico com data e autor, e o cliente acompanhando por
        conta própria. Você deixa de gastar tempo mantendo o arquivo e passa a gastar tempo tocando a obra.
      </P>

      <H2>A transição é mais simples do que parece</H2>
      <P>
        O receio de migrar costuma ser maior que o trabalho real. Na <A href="/planos">Pitangueira</A> você cola a
        planilha que já tem e começa a partir dela — o orçamento vira o controle vivo da obra, o cliente acompanha por um
        código e a cobrança sai com a sua marca. Se quiser mobilidade, veja também{" "}
        <A href="/blog/gestao-de-obras-pelo-celular">gestão de obras pelo celular</A>.
      </P>
    </>
  ),
};
