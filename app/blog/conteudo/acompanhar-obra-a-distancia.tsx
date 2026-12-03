import type { Post } from "../tipos";
import { A, Destaque, H2, Lista, P } from "../ui";

export const acompanharObra: Post = {
  slug: "acompanhar-obra-a-distancia",
  titulo: "Como acompanhar a obra à distância e manter o cliente informado",
  resumo:
    "Visitas, fotos e aprovações espalhadas no WhatsApp? Veja como fazer o acompanhamento de obra de forma organizada — e deixar o cliente tranquilo.",
  data: "2026-11-21",
  categoria: "Gestão",
  palavraChave: "acompanhamento de obra",
  leituraMin: 6,
  corpo: (
    <>
      <P>
        Fazer o <strong>acompanhamento de obra</strong> à distância é parte do trabalho de todo arquiteto e engenheiro
        hoje. São várias frentes ao mesmo tempo, clientes que querem notícias e uma rotina que não cabe em visitas
        diárias. O problema raramente é falta de informação — é informação espalhada: foto num grupo, valor em outro,
        aprovação perdida lá no alto da conversa.
      </P>
      <P>Dá para acompanhar de longe sem perder o controle. O segredo é registrar no lugar certo, não no improviso.</P>

      <H2>Por que o WhatsApp sozinho não dá conta</H2>
      <P>
        O WhatsApp é ótimo para conversar, mas péssimo para guardar. Seis meses depois, achar “aquela foto do contrapiso”
        ou “a mensagem em que o cliente aprovou o porcelanato” vira garimpo. E o que não está registrado de forma clara,
        mais cedo ou mais tarde, vira discussão.
      </P>

      <H2>Registre a obra numa linha do tempo</H2>
      <P>
        Em vez de deixar tudo solto, registre o andamento numa linha do tempo: cada novidade, visita, ocorrência e
        vistoria viram um item com data e autor. Isso resolve três coisas de uma vez:
      </P>
      <Lista>
        <li>Você tem o histórico da obra organizado, sem depender da memória.</li>
        <li>O cliente acompanha sozinho, sem ficar perguntando “e aí, como está?”.</li>
        <li>Fica registrado quem fez o quê e quando — proteção para os dois lados.</li>
      </Lista>

      <H2>Deixe o cliente acompanhar sem fricção</H2>
      <P>
        Quanto mais fácil for para o cliente ver o andamento, menos ele cobra. O ideal é que ele entre e veja a obra sem
        precisar instalar nada nem criar conta. Na Pitangueira, por exemplo, o cliente abre um link e digita um código:
        acompanha a linha do tempo, pede visitas e vê as cobranças — tudo identificado com nome e horário.
      </P>
      <Destaque>
        Cliente informado cobra menos e confia mais. Transparência no acompanhamento é uma das formas mais baratas de
        passar profissionalismo.
      </Destaque>

      <H2>Padronize o que você registra</H2>
      <P>
        Crie um pequeno ritual: ao visitar (ou receber fotos da equipe), registre o avanço da etapa, uma foto e uma
        observação curta. Ocorrências (um atraso de fornecedor, uma alteração pedida) entram com status. No fim do mês,
        esse registro vira um relatório pronto — e o <A href="/blog/como-cobrar-cliente-na-obra">momento da cobrança</A>{" "}
        fica muito mais tranquilo, porque está tudo comprovado.
      </P>

      <H2>Menos tempo respondendo, mais tempo projetando</H2>
      <P>
        Organizar o acompanhamento não é burocracia — é o que te devolve tempo. Quando o cliente tem onde olhar, você
        para de repetir as mesmas respostas e foca no que importa. Veja como a{" "}
        <A href="/planos">Pitangueira</A> reúne orçamento, andamento e cobrança num só lugar, com o cliente acompanhando
        por um código.
      </P>
    </>
  ),
};
