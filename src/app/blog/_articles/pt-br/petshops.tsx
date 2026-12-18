import { CopyText } from "../../copy-text";

export const petshops = [
  {
    id: "servicos",
    title: "Como separar os pedidos de banho e tosa de dois pets?",
    content: (
      <>
        <p>
          “Tem banho pros dois amanhã? A menor precisa de tosa também.” Quem atende no balcão talvez
          conheça os dois cães pelo nome. Para o chatbot, é melhor usar um nome por linha e perguntar
          qual deles vai fazer cada serviço. Isso evita que uma correção para um pet altere o pedido do
          outro.
        </p>
        <p>
          Comece pelo cadastro de serviços do pet shop no Wapnex. Descreva o que está incluído no banho,
          quais modalidades de tosa a equipe oferece e quando o valor depende de avaliação presencial. Se
          o preço muda conforme o porte ou a pelagem, indique como a loja define cada categoria.
        </p>
        <ul>
          <li><strong>Por pet.</strong> Nome, espécie, serviço solicitado e apenas as características necessárias para consultar a tabela da loja.</li>
          <li><strong>Para o atendimento.</strong> Dia, período desejado e se os pets precisam ficar prontos juntos.</li>
          <li><strong>Para o transporte.</strong> Bairro, sentido da viagem e quantidade de animais em cada trecho.</li>
        </ul>
      </>
    ),
  },
  {
    id: "transporte",
    title: "Como explicar o preço do leva e traz?",
    content: (
      <>
        <p>
          Neste exemplo, um pet shop de Curitiba cobra R$ 12 por trecho no bairro Água Verde. Dois pets
          da mesma casa podem viajar juntos pelo mesmo preço se a equipe confirmar espaço no veículo. Uma
          ida e uma volta custariam R$ 24 no total nessas condições.
        </p>
        <blockquote>
          <p><strong>Tutora</strong> — Queria banho amanhã de manhã pra Mel e pro Bento. A Mel precisa de tosa higiênica também. Vocês buscam no Água Verde?</p>
          <p><strong>Assistente</strong> — Atendemos o Água Verde. Você quer que a gente busque os dois e leve os dois de volta?</p>
          <p><strong>Tutora</strong> — Busca os dois, mas eu pego o Bento na saída do trabalho. Só a Mel volta com vocês.</p>
          <p><strong>Assistente</strong> — A Mel vai tomar banho e fazer tosa higiênica. O Bento vai só tomar banho. A equipe busca os dois e leva a Mel de volta. Você busca o Bento na loja. Se os dois puderem vir juntos, a estimativa de transporte é R$ 24. A que horas você consegue buscar o Bento?</p>
        </blockquote>
        <p>
          O preço indicado cobre somente o transporte. A equipe ainda precisa conferir os serviços, a
          rota e se o horário de retirada do Bento combina com o funcionamento da loja.
        </p>
      </>
    ),
  },
  {
    id: "prompt",
    title: "Como criar um chatbot para pet shop no WhatsApp?",
    content: (
      <>
        <p>
          Crie o assistente no Wapnex e adicione os serviços e as regras de transporte do seu pet shop.
          Conecte o número que os tutores já usam pelo código QR. Antes de ativar as respostas, complete
          as informações entre colchetes.
        </p>
        <CopyText lang="pt-br">{`Você é o assistente virtual do [pet shop]. Pergunte o nome de cada pet e qual serviço o tutor deseja para cada um. Se a pessoa disser “o menor” e houver dúvida, confirme o nome antes de atualizar o pedido.

Para o leva e traz, verifique o bairro, quem vai na busca e quem volta no veículo. Use [tabela de transporte] e indique se a cobrança é por animal ou por trecho. Separe o transporte do preço dos serviços.

Resuma o pedido por pet, com dia e período. Para preço sob avaliação, confirmação de horário ou rota, indique [contato da equipe]. Não faça orientações veterinárias.`}</CopyText>
      </>
    ),
  },
  {
    id: "teste",
    title: "Como testar uma mudança no agendamento?",
    content: (
      <>
        <p>
          Depois da conversa de exemplo, envie “Mudei de ideia, vou buscar os dois”. O resumo correto
          mantém os serviços de cada animal e a busca dos dois pela manhã. Só a volta da Mel sai do
          pedido. A nova estimativa de transporte cai para R$ 12 se os dois viajarem juntos.
        </p>
        <p>
          Se a equipe já tiver confirmado a rota, um atendente deve assumir a conversa e verificar a
          alteração com o motorista. O resumo atualizado ajuda a conferir exatamente o que mudou.
        </p>
      </>
    ),
  },
];
