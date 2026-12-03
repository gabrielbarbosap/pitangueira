import type { Post } from "../tipos";
import { A, Destaque, H2, Lista, Ordenada, P } from "../ui";

export const orcamentoDeObra: Post = {
  slug: "como-fazer-orcamento-de-obra",
  titulo: "Como fazer o orçamento de uma obra: guia passo a passo",
  resumo:
    "Aprenda a montar o orçamento de obra do zero: escopo, quantitativos, preços, BDI e teto — e como mantê-lo vivo do início ao fim da obra.",
  data: "2026-11-17",
  categoria: "Orçamento",
  palavraChave: "orçamento de obra",
  leituraMin: 7,
  corpo: (
    <>
      <P>
        O <strong>orçamento de obra</strong> é o documento que decide se a obra fecha no azul ou no vermelho. Mais do que
        uma lista de preços, ele é o mapa do que vai ser feito, quanto vai custar e em que ordem o dinheiro entra e sai.
        Feito com cuidado, ele vira a sua ferramenta de controle durante toda a obra. Feito às pressas, vira a origem de
        todos os “não previ isso”.
      </P>
      <P>
        Neste guia você vê um passo a passo prático para montar um orçamento confiável — serve tanto para quem orça em
        planilha quanto para quem usa um sistema.
      </P>

      <H2>1. Defina o escopo antes de qualquer número</H2>
      <P>
        Nenhum preço faz sentido sem escopo claro. Antes de orçar, liste tudo o que a obra inclui (e, igualmente
        importante, o que ela <em>não</em> inclui). Um escopo mal definido é o que gera aditivos, discussões com o
        cliente e margem corroída.
      </P>
      <Lista>
        <li>Separe a obra em etapas (demolição, estrutura, hidráulica, elétrica, revestimentos, acabamentos…).</li>
        <li>Descreva o padrão de acabamento esperado em cada ambiente — é o que mais muda o preço.</li>
        <li>Anote premissas e exclusões (ex.: “não inclui mobiliário solto”).</li>
      </Lista>

      <H2>2. Levante os quantitativos</H2>
      <P>
        Com o escopo em mãos, meça as quantidades a partir do projeto: m² de piso, m² de parede, pontos elétricos,
        metros de tubulação. Quantitativo errado é a causa número um de orçamento furado — vale conferir duas vezes os
        itens de maior peso.
      </P>

      <H2>3. Monte os preços por composição</H2>
      <P>
        Em vez de “chutar” o valor de um serviço, monte-o por <strong>composição</strong>: material + mão de obra +
        equipamento. Assim, quando um insumo muda de preço, você sabe exatamente o impacto. Reaproveitar composições
        entre obras é o que faz o próximo orçamento sair em horas, não em dias.
      </P>
      <Destaque>
        Guarde seus preços e composições num catálogo reutilizável. Cada obra nova parte dele e fica mais rápida — e
        mais consistente — de orçar.
      </Destaque>

      <H2>4. Aplique BDI e margem com consciência</H2>
      <P>
        O custo direto não é o preço final. Sobre ele entram os custos indiretos e o seu lucro, normalmente via BDI
        (Benefícios e Despesas Indiretas). Não existe um número mágico: ele depende do porte da obra, do risco e da sua
        estrutura. O erro comum é esquecer custos indiretos (administração, deslocamento, impostos) e “descobrir” depois
        que a margem evaporou.
      </P>

      <H2>5. Defina um teto e trabalhe com folga</H2>
      <P>
        Estabeleça um teto de orçamento com o cliente e acompanhe o quanto ainda há de folga a cada item lançado. Uma
        reserva para imprevistos (contingência) não é desperdício — é o que separa o profissional do amador quando
        aparece a surpresa embaixo do piso.
      </P>

      <H2>6. Mantenha o orçamento vivo</H2>
      <P>
        O maior erro não é montar o orçamento errado — é deixá-lo congelado. Preço de insumo muda, o cliente pede
        alteração, um serviço rende diferente do previsto. Se o orçamento não é atualizado, no fim do mês ninguém sabe
        quanto já foi gasto nem quanto falta. Marque o que foi <strong>feito</strong> e o que foi <strong>pago</strong>,
        e deixe o total, o saldo e o avanço se atualizarem sozinhos.
      </P>

      <H2>Planilha ou sistema?</H2>
      <P>
        A planilha é um ótimo começo e dá conta de uma obra pequena. O problema aparece quando a obra cresce ou você
        toca várias ao mesmo tempo: versões diferentes, fórmulas quebradas e a eterna dúvida de qual arquivo é o certo.
        Falamos mais sobre isso em{" "}
        <A href="/blog/planilha-de-obra-limites">até onde a planilha de obra vai</A>. Se já chegou nesse ponto, vale
        conhecer os <A href="/planos">planos da Pitangueira</A>, onde o orçamento vira o controle vivo da obra e o
        cliente acompanha por um código.
      </P>
    </>
  ),
};
