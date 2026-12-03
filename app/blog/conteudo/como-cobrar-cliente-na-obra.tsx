import type { Post } from "../tipos";
import { A, Destaque, H2, Lista, Ordenada, P } from "../ui";

export const cobrarCliente: Post = {
  slug: "como-cobrar-cliente-na-obra",
  titulo: "Como cobrar o cliente da obra sem desgaste (PIX, PDF e honorários)",
  resumo:
    "Cobrança de obra não precisa ser constrangedora. Veja como cobrar com clareza, documento profissional e previsibilidade — e receber em dia.",
  data: "2026-11-26",
  categoria: "Cobrança",
  palavraChave: "cobrança de obra",
  leituraMin: 6,
  corpo: (
    <>
      <P>
        Falar de dinheiro é a parte que mais trava bons profissionais. Mas a <strong>cobrança de obra</strong> só vira
        desgaste quando é improvisada: uma mensagem solta no WhatsApp, um valor sem detalhamento, uma data que ninguém
        combinou. Com um processo claro, cobrar deixa de ser constrangedor e passa a ser só mais uma etapa — e você
        recebe em dia.
      </P>

      <H2>Cobre com base no que foi feito</H2>
      <P>
        A cobrança fica muito mais fácil quando está ligada ao andamento. Se o cliente acompanha a obra e vê o que foi
        executado, a conta não é surpresa. É por isso que{" "}
        <A href="/blog/acompanhar-obra-a-distancia">acompanhar a obra de forma organizada</A> e cobrar bem andam juntos:
        quando o avanço está registrado, a cobrança é só a consequência natural.
      </P>

      <H2>Monte uma cobrança profissional</H2>
      <P>Uma boa cobrança tem quatro elementos:</P>
      <Ordenada>
        <li>
          <strong>Detalhamento:</strong> o que está sendo cobrado (itens do orçamento e extras), sem “pacote fechado”
          sem explicação.
        </li>
        <li>
          <strong>Documento com a sua marca:</strong> um PDF com logo e dados do escritório passa seriedade e evita
          dúvidas.
        </li>
        <li>
          <strong>Forma de pagamento clara:</strong> chave PIX, dados e valor, tudo no mesmo lugar.
        </li>
        <li>
          <strong>Vencimento combinado:</strong> data acordada antes, não jogada na hora.
        </li>
      </Ordenada>
      <Destaque>
        Documento profissional não é vaidade: ele reduz questionamento, acelera o pagamento e faz o escritório pequeno
        parecer do tamanho do que entrega.
      </Destaque>

      <H2>Separe honorários de custos da obra</H2>
      <P>
        Misturar os seus honorários com os custos de material e mão de obra é receita para confusão. Trate-os como
        coisas diferentes: honorários em parcelas, com vencimentos e baixa quando o cliente paga; custos da obra na
        cobrança da própria obra. Assim você sabe, a qualquer momento, o que ainda há a receber de cada frente.
      </P>

      <H2>Crie previsibilidade</H2>
      <P>
        Cobrança reativa (só quando falta dinheiro) desgasta a relação. Previsível, ela vira rotina. Tenha à vista o que
        vence nos próximos dias, o que já venceu e a previsão dos próximos meses. Com isso, você cobra no tempo certo —
        sem perseguir o cliente e sem deixar dinheiro na mesa.
      </P>

      <H2>Automatize o chato, revise o importante</H2>
      <P>
        O ideal é o sistema montar a cobrança (com os itens, o PIX e o PDF) e você só revisar e enviar — nada sai sozinho
        no seu lugar. Na <A href="/planos">Pitangueira</A>, a cobrança da obra e os honorários ficam no mesmo lugar do
        orçamento e do andamento, com PDF da sua marca e envio pelo WhatsApp com o texto já pronto.
      </P>
    </>
  ),
};
