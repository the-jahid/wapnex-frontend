import { CopyText } from "../../copy-text";

export const saloes = [
  {
    id: "horario",
    title: "Por que perguntar a hora de saída do salão?",
    content: (
      <>
        <p>
          “Tem horário às três?” parece uma pergunta simples. Agora imagine que a cliente vai a um
          casamento, quer escova e maquiagem e precisa sair às 16h30. Se os serviços forem feitos em
          sequência, começar às 15h pode ser tarde demais.
        </p>
        <p>
          Segundo a{" "}
          <a href="https://agenciasebrae.com.br/cultura-empreendedora/whatsapp-e-o-principal-meio-de-comunicacao-para-80-dos-negocios-de-servico/">Pesquisa Serviço 2025 do Sebrae</a>,
          mais de 80% dos pequenos negócios de serviços pesquisados usavam o WhatsApp para conversar com
          clientes. Para o salão, vale ensinar à IA a pergunta que a recepção faria assim que ouvisse a
          palavra “casamento”.
        </p>
        <CopyText lang="pt-br">{`Você precisa estar pronta e sair do salão até que horas? Assim a equipe consegue conferir se dá tempo de fazer todos os serviços que você quer.`}</CopyText>
      </>
    ),
  },
  {
    id: "duracao",
    title: "Como calcular o horário para escova e maquiagem?",
    content: (
      <>
        <p>
          Neste salão de exemplo, os atendimentos são feitos em sequência. A equipe usa os tempos abaixo
          para planejar a agenda de sábado. Cada salão deve cadastrar os próprios tempos por serviço e
          profissional.
        </p>
        <table>
          <caption>Planejamento para uma cliente que precisa sair às 16h30</caption>
          <thead><tr><th scope="col">Etapa</th><th scope="col">Duração</th><th scope="col">Horário sugerido</th></tr></thead>
          <tbody>
            <tr><th scope="row">Lavagem e escova</th><td>50 min</td><td>14h30 às 15h20</td></tr>
            <tr><th scope="row">Maquiagem social</th><td>55 min</td><td>15h20 às 16h15</td></tr>
            <tr><th scope="row">Margem para finalizar e pagar</th><td>15 min</td><td>16h15 às 16h30</td></tr>
          </tbody>
        </table>
        <p>
          O atendimento completo ocupa duas horas. A recepção precisa verificar se quem faz a escova está
          livre às 14h30 e se a maquiadora pode começar às 15h20. Um espaço de duas horas na agenda de
          uma única profissional pode resolver apenas parte do pedido.
        </p>
      </>
    ),
  },
  {
    id: "mensagem",
    title: "Como o chatbot pode responder à cliente?",
    content: (
      <>
        <blockquote>
          <p><strong>Cliente</strong> — Oi, tem escova no sábado às três? Vou a um casamento.</p>
          <p><strong>Assistente</strong> — Oi! Você quer só lavagem e escova ou pensa em fazer mais algum serviço? Que horas precisa sair do salão?</p>
          <p><strong>Cliente</strong> — Queria uma maquiagem social também. O carro me pega às quatro e meia da tarde.</p>
          <p><strong>Assistente</strong> — Para fazer os dois serviços em sequência e sair às 16h30, a sugestão é começar às 14h30. Você consegue chegar nesse horário? A recepção precisa conferir a agenda das duas profissionais.</p>
          <p><strong>Cliente</strong> — Consigo. Se não tiver os dois, prefiro fazer só a maquiagem.</p>
        </blockquote>
        <p>
          A última mensagem traz a alternativa que a recepção pode oferecer se a escova estiver lotada.
          Inclua essa preferência no resumo para a cliente não precisar explicar tudo de novo.
        </p>
      </>
    ),
  },
  {
    id: "configuracao",
    title: "Como configurar a IA do Wapnex para o salão?",
    content: (
      <>
        <p>
          Cadastre os serviços, suas durações e o que já está incluído no preço. Se a escova já inclui
          lavagem, registre essa informação uma vez. Conecte seu WhatsApp Business pelo código QR do
          Wapnex e teste o agendamento usando o modelo abaixo.
        </p>
        <CopyText lang="pt-br">{`Você é o assistente virtual do [salão]. Pergunte o dia, os serviços e se existe um horário limite para sair. Quando a cliente mencionar um evento, confirme a hora em que ela precisa sair do salão.

Para serviços em sequência, some as durações cadastradas e inclua [margem] uma única vez. Se faltar a duração de uma etapa, peça a avaliação da recepção. Explique qual seria o início sugerido.

Se a cliente oferecer uma alternativa, anote a preferência no resumo. Compartilhe [link da agenda] ou [contato da recepção] para confirmação. Não reserve nem cancele horários pela conversa.`}</CopyText>
        <p>
          Envie uma última mensagem de teste pedindo para trocar a escova por um penteado sem duração
          cadastrada. A resposta deve deixar o novo horário para a recepção calcular, sem reaproveitar os
          50 minutos da escova.
        </p>
      </>
    ),
  },
];
