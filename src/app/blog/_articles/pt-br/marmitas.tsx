import { CopyText } from "../../copy-text";

export const marmitas = [
  {
    id: "cardapio",
    title: "Como cadastrar o cardápio do dia no WhatsApp?",
    content: (
      <>
        <p>
          Comece por uma informação que muda todo dia na marmitaria. Até que horas a cozinha recebe
          pedidos para o almoço? No Wapnex, escreva a data de validade do cardápio, o horário de corte e
          o que a pessoa pode escolher em cada tamanho.
        </p>
        <p>
          Veja um exemplo de almoço em uma marmitaria de Belo Horizonte. Os valores e horários servem
          para testar a conversa. Substitua tudo pelo cardápio que a sua equipe acabou de conferir.
        </p>
        <CopyText lang="pt-br">{`Cardápio de 12 de março. Pedidos de almoço até as 11h. Marmita P por R$ 18 com uma proteína e um acompanhamento. Marmita G por R$ 24 com uma proteína e dois acompanhamentos.

Todas acompanham arroz e feijão. Hoje temos frango grelhado ou carne de panela. Para acompanhar, escolha entre couve, purê e abóbora.

Retirada no balcão sem taxa. Entrega no bairro Floresta por R$ 5 por endereço. Para outros bairros, consulte a equipe.`}</CopyText>
        <p>
          Se o frango acabar, atualize o texto na hora. Para mensagens recebidas no dia seguinte, ensine
          a IA a pedir que a pessoa aguarde o novo cardápio. Uma opção que sobrou na conversa de ontem
          pode confundir o pedido de hoje.
        </p>
      </>
    ),
  },
  {
    id: "pedido",
    title: "Como separar duas marmitas no mesmo pedido?",
    content: (
      <>
        <p>
          Dê um número a cada marmita e repita o tamanho junto com a proteína. Isso ajuda a cozinha a
          entender uma mensagem curta como “tira o feijão da pequena” mesmo depois de várias mudanças.
        </p>
        <blockquote>
          <p><strong>Cliente</strong> — Quero uma pequena de frango com couve e uma grande de carne com purê e abóbora. Entrega no Floresta.</p>
          <p><strong>Assistente</strong> — As duas vão para o mesmo endereço? Posso manter arroz e feijão nas duas?</p>
          <p><strong>Cliente</strong> — Isso, é uma entrega só. A pequena vai sem feijão. Troca a abóbora da grande por couve, por favor.</p>
          <p><strong>Assistente</strong> — Ficou assim. A P vai com frango, arroz e couve, sem feijão. A G vai com carne de panela, arroz, feijão, purê e couve. São R$ 42 pelas marmitas e R$ 5 pela entrega, total estimado de R$ 47. Está certo? A cozinha ainda vai confirmar o pedido e a previsão de entrega.</p>
        </blockquote>
        <p>
          A taxa de entrega entra uma vez porque a regra desta marmitaria é por endereço. Se o cliente
          pedir para mandar uma das marmitas para outro bairro, a equipe precisa conferir a segunda rota
          e recalcular o valor.
        </p>
      </>
    ),
  },
  {
    id: "configurar",
    title: "Como configurar o Wapnex para uma marmitaria?",
    content: (
      <>
        <p>
          Crie um assistente no Wapnex, cole o cardápio com a data e inclua as regras abaixo. No WhatsApp
          da empresa, abra Aparelhos conectados e leia o código QR. Ative as respostas automáticas e faça
          um pedido de teste antes do horário de pico.
        </p>
        <CopyText lang="pt-br">{`Você é o assistente virtual da [marmitaria]. Use o cardápio da data solicitada. Se estiver vencido ou se o horário de corte já passou, peça para consultar a cozinha em [contato].

Organize cada marmita por tamanho, proteína, acompanhamentos e itens retirados. Ao receber uma troca, atualize só a marmita indicada. Se houver dúvida, pergunte qual delas mudou.

Para entrega, pergunte o bairro e quantos endereços são. Use apenas as taxas cadastradas. Mostre o resumo e a estimativa. Consulte a equipe para confirmar disponibilidade, prazo e pagamento ou esclarecer dúvidas sobre ingredientes.`}</CopyText>
      </>
    ),
  },
  {
    id: "balcao",
    title: "Como passar o pedido para a cozinha?",
    content: (
      <>
        <p>
          O atendente lê o resumo no WhatsApp, confirma o que ainda está saindo e registra a comanda no
          processo que a cozinha já usa. Só então combina o endereço de entrega e o pagamento com o
          cliente.
        </p>
        <p>
          Antes de começar o turno, envie “quero a mesma de ontem”. Se o prato anterior não estiver claro
          na conversa, a resposta deve mostrar as opções do dia e perguntar qual a pessoa quer repetir.
        </p>
      </>
    ),
  },
];
