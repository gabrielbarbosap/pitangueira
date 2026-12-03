import type { Post } from "../tipos";
import { A, Destaque, H2, Lista, P } from "../ui";

export const gestaoCelular: Post = {
  slug: "gestao-de-obras-pelo-celular",
  titulo: "Gestão de obras pelo celular: o que você precisa no canteiro",
  resumo:
    "No canteiro, quem manda é o celular. Veja o que não pode faltar num app de gestão de obras para registrar, orçar e cobrar de qualquer lugar.",
  data: "2026-12-03",
  categoria: "Gestão",
  palavraChave: "gestão de obras pelo celular",
  leituraMin: 5,
  corpo: (
    <>
      <P>
        O escritório do arquiteto e do mestre de obra não é mais só a mesa — é a obra, o carro, a visita. Por isso a{" "}
        <strong>gestão de obras pelo celular</strong> deixou de ser luxo: o que não dá para registrar na hora, no lugar,
        acaba se perdendo. Mas nem toda ferramenta funciona bem na palma da mão. Veja o que realmente importa.
      </P>

      <H2>Registrar na hora, onde a coisa acontece</H2>
      <P>
        A informação mais valiosa é a que você captura no momento: a foto do serviço recém-feito, a ocorrência do
        fornecedor que atrasou, a medição que mudou. Se for preciso “anotar para passar a limpo depois”, metade se perde.
        Um bom app deixa você lançar isso em segundos, direto do canteiro.
      </P>

      <H2>Ver a obra inteira numa tela</H2>
      <P>
        No celular, espaço é curto. O que você precisa ver rápido: quanto já foi executado, quanto foi pago e o que está
        atrasado — por etapa. Nada de rolar planilha gigante com os dedos. Falamos sobre os limites da planilha em{" "}
        <A href="/blog/planilha-de-obra-limites">até onde a planilha de obra vai</A>.
      </P>

      <H2>Cobrar e falar com o cliente de qualquer lugar</H2>
      <P>
        Terminou uma etapa na visita? O ideal é já gerar a cobrança ali, com a sua marca, e enviar pelo WhatsApp com o
        texto pronto. E o cliente deve conseguir acompanhar pelo próprio celular, sem instalar nada. Veja como{" "}
        <A href="/blog/como-cobrar-cliente-na-obra">cobrar sem desgaste</A>.
      </P>
      <Destaque>
        A regra do canteiro: se não cabe no celular e não funciona com uma mão, não vai ser usado. Mobilidade de
        verdade é o que garante que o registro realmente aconteça.
      </Destaque>

      <H2>O que não pode faltar num app de obra</H2>
      <Lista>
        <li>Orçamento que se atualiza sozinho conforme você marca o que foi feito e pago.</li>
        <li>Linha do tempo com foto, data e autor de cada registro.</li>
        <li>Acesso do cliente por um código, sem cadastro.</li>
        <li>Cobrança em PDF com a sua marca e PIX.</li>
        <li>Funcionar bem em tela pequena, de verdade — não uma versão “espremida” do site.</li>
      </Lista>

      <H2>Tudo num só lugar</H2>
      <P>
        A <A href="/planos">Pitangueira</A> foi pensada para o celular: orçamento vivo, andamento, cobrança e o cliente
        acompanhando por um código — do canteiro, com uma mão. Comece pelo{" "}
        <A href="/blog/como-fazer-orcamento-de-obra">orçamento</A> e vá levando a obra inteira no bolso.
      </P>
    </>
  ),
};
