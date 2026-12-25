import { IfoodCalculator } from "../_parts/ifood-calculator";
import { Conversa, Copiar, Note, Path, Steps, Table, TesteGratis, type PostContent } from "../_parts/pt";

export const delivery: PostContent = {
  sections: [
    {
      id: "taxas-do-ifood",
      title: "Quanto o iFood cobra do restaurante em 2026",
      content: (
        <>
          <Table
            caption="Taxas do iFood para restaurantes em 2026, pelas tabelas publicadas"
            head={["Plano", "Comissão", "Pagamento pelo app", "Mensalidade"]}
            rows={[
              ["Plano Básico (o restaurante entrega)", "12%", "3,2%", "R$ 110 nos meses acima de R$ 1.800 em vendas"],
              ["Plano Entrega (entregador do iFood)", "23%", "3,2% (um dos guias cita 3,5%)", "R$ 150 nos meses acima de R$ 1.800 em vendas"],
            ]}
          />
          <p>
            Num pedido de R$ 60 pago pelo app, o Plano Básico fica com R$ 9,12 (12% de comissão mais 3,2%) e o Plano
            Entrega com R$ 15,72 (23% mais 3,2%). Promoções que o restaurante banca e anúncios dentro do app são à parte.
          </p>
          <Note title="Confira o seu contrato.">
            As páginas de planos do iFood não puderam ser lidas durante esta pesquisa. Os valores acima vêm de guias de
            2026 que citam a tabela do iFood. A taxa do seu restaurante, que pode variar por região e categoria, está no
            contrato, no Portal do Parceiro.
          </Note>
        </>
      ),
    },
    {
      id: "calculadora",
      title: "Calculadora: quanto você paga ao iFood por mês",
      content: (
        <>
          <p>
            Coloque os números do seu restaurante. A comissão já vem com a taxa de tabela do plano escolhido, e você pode
            trocar pela do seu contrato.
          </p>
          <IfoodCalculator />
        </>
      ),
    },
    {
      id: "estrategia",
      title: "iFood para clientes novos, WhatsApp para quem volta",
      content: (
        <>
          <p>
            O iFood traz cliente novo, e para muitos restaurantes vale a pena continuar lá. O dinheiro está em quem já
            conhece a sua comida e pede toda semana: esse cliente pode pedir direto, sem comissão. E o brasileiro já
            compra pelo WhatsApp. Entre os usuários que falam com empresas pelo app, 63% consideram o canal adequado para
            comprar produtos e serviços, segundo o Panorama Mobile Time/Opinion Box de fevereiro de 2025.
          </p>
          <ul>
            <li>Coloque o link do seu WhatsApp na bio do Instagram, no Perfil da Empresa no Google e no cardápio do balcão.</li>
            <li>Dê um motivo para pedir direto, como entrega grátis no bairro ou um brinde no pedido pelo WhatsApp.</li>
            <li>Mande um cartão com o número junto com os pedidos que você já recebe direto.</li>
            <li>Antes de colocar folhetos nos pedidos que vieram pelo app, confira as regras do seu contrato com ele.</li>
          </ul>
          <p>
            O gargalo é atender. Na hora do jantar ninguém tem mão livre para responder 40 conversas, e cliente que espera
            volta para o app. É aí que entra o robô.
          </p>
        </>
      ),
    },
    {
      id: "exemplo",
      title: "Exemplo: pedido de pizza meio a meio pelo WhatsApp",
      content: (
        <>
          <Conversa
            label="Exemplo de conversa com uma pizzaria"
            lines={[
              { who: "Rafael", text: "Boa noite, manda o cardápio?" },
              { who: "Pizzaria Forno Bom", ai: true, text: "Boa noite, Rafael! Aqui está o cardápio. Hoje entregamos até 23h30." },
              { who: "Pizzaria Forno Bom", ai: true, text: "📄 Cardapio-Forno-Bom.pdf" },
              { who: "Rafael", text: "Quero uma grande meia calabresa meia quatro queijos com borda de catupiry e uma coca 2 litros" },
              { who: "Pizzaria Forno Bom", ai: true, text: "Ótima escolha! Qual o endereço de entrega, com o bairro? E vai pagar com Pix, cartão na entrega ou dinheiro?" },
              { who: "Rafael", text: "Rua das Flores, 120, apto 32, Vila Mariana. Dinheiro, troco pra 100" },
              { who: "Pizzaria Forno Bom", ai: true, text: "Confere o pedido:\n1 pizza grande meia calabresa, meia quatro queijos, borda de catupiry: R$ 74,00\n1 Coca-Cola 2 L: R$ 14,00\nEntrega na Vila Mariana: R$ 6,00\nTotal: R$ 94,00, em dinheiro, troco para R$ 100.\nRua das Flores, 120, apto 32. Posso confirmar?" },
              { who: "Rafael", text: "Pode" },
              { who: "Pizzaria Forno Bom", ai: true, text: "Pedido confirmado! Fica pronto em 40 a 50 minutos. Obrigado, Rafael!" },
            ]}
          />
          <p>
            O pedido aparece no painel do Wapnex e chega como aviso no WhatsApp da cozinha. Nenhuma comissão foi paga.
          </p>
        </>
      ),
    },
    {
      id: "como-montar",
      title: "Como montar o robô de pedidos do seu delivery, grátis",
      content: (
        <>
          <Steps>
            <li>Crie uma conta grátis no Wapnex e conecte o número do delivery lendo o QR code, como no WhatsApp Web. Não precisa de chave de API da Meta.</li>
            <li>Em <Path>Knowledge Base</Path> (base de conhecimento), coloque o cardápio com preços, tamanhos, sabores, bordas e adicionais, os bairros com a taxa de entrega de cada um, o horário, o tempo médio e as formas de pagamento.</li>
            <li>Em <Path>Images & Files</Path>, envie o cardápio em PDF ou foto e diga para mandar quando pedirem o cardápio.</li>
            <li>No cartão <Path>Take Order</Path>, ligue a coleta de pedidos, cole as instruções abaixo e informe o WhatsApp que recebe cada pedido.</li>
            <li>Ligue <Path>Reply to voice messages</Path>, porque muita gente faz o pedido por áudio, e <Path>Read photos</Path> para receber o comprovante do Pix.</li>
            <li>Faça um pedido de teste do seu celular antes de divulgar o número.</li>
          </Steps>
          <Copiar title="Instruções para pedidos de delivery">
            {`Você atende os pedidos da [Nome do delivery] pelo WhatsApp.
Quando pedirem o cardápio, mande o arquivo do cardápio. Use só os itens, preços e bairros da base de conhecimento.
Monte o pedido com o cliente: itens, tamanho, sabores ([regra da meio a meio, por exemplo: cobra o sabor mais caro]), adicionais e observações.
Pergunte o endereço completo com bairro e calcule a taxa de entrega daquele bairro. Se o bairro não estiver na lista, diga que não entregamos lá e ofereça a retirada.
Pergunte a forma de pagamento: Pix, cartão na entrega ou dinheiro. No dinheiro, pergunte se precisa de troco e para quanto. No Pix, mande a chave [chave] e diga que a cozinha confere o comprovante.
Antes de salvar, leia o pedido inteiro de volta, com cada item, a taxa de entrega e o total, e só salve depois que o cliente disser que está certo.
Fora do horário [horário], diga quando voltamos a abrir e não aceite pedidos.`}
          </Copiar>
          <TesteGratis>
            Receba pedidos diretos no WhatsApp mesmo no pico do jantar, sem pagar comissão. O Wapnex é 100% grátis, sem
            chave de API da Meta e sem limite de respostas.
          </TesteGratis>
        </>
      ),
    },
    {
      id: "modelos",
      title: "Modelos de mensagem para delivery no WhatsApp",
      content: (
        <>
          <Copiar title="Boas-vindas com o cardápio">
            {`Comece toda conversa nova com: "Olá, [nome]! Bem-vindo à [Nome do delivery]. Já te mando o cardápio de hoje. Pode pedir por aqui mesmo, por texto ou áudio, que eu monto o pedido para você."`}
          </Copiar>
          <Copiar title="Mensagem de saiu para entrega (para a equipe mandar)">
            {`[Nome], seu pedido saiu para entrega agora e chega em cerca de [x] minutos. Pagamento: [forma]. Bom apetite!`}
          </Copiar>
          <Copiar title="Regra de follow-up para quem pediu o cardápio e não fechou">
            {`Se a pessoa pediu o cardápio durante o nosso horário e não fez pedido em 1 hora, mande uma única mensagem perguntando se ficou alguma dúvida sobre o cardápio ou a entrega.
Não mande nada fora do horário de funcionamento e não escreva de novo para quem não respondeu.`}
          </Copiar>
          <Copiar title="Regra de follow-up para clientes que pararam de pedir">
            {`Se o último pedido confirmado nesta conversa foi há mais de 30 dias, mande uma única mensagem curta e simpática, num dia de semana entre 17h e 19h, dizendo que sentimos falta e contando a novidade do cardápio [novidade].
Não mande para quem pediu para não receber mensagens.`}
          </Copiar>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Quanto o iFood cobra do restaurante?",
      a: "Pelas tabelas de 2026 publicadas por sites do setor, 12% de comissão no Plano Básico e 23% no Plano Entrega, mais cerca de 3,2% sobre pedidos pagos pelo app e mensalidade de R$ 110 ou R$ 150 nos meses acima de R$ 1.800 em vendas. A taxa exata do seu restaurante está no contrato.",
    },
    {
      q: "Pedido pelo WhatsApp paga taxa?",
      a: "O WhatsApp não cobra comissão sobre pedidos que o restaurante recebe direto. Com o Wapnex o robô de pedidos também é grátis. Você paga só as tarifas do seu meio de pagamento, como a maquininha.",
    },
    {
      q: "O robô calcula a taxa de entrega por bairro?",
      a: "Sim. Coloque na base de conhecimento a lista de bairros com a taxa de cada um, e o robô soma a taxa certa ao total antes de confirmar o pedido.",
    },
    {
      q: "O robô entende pedido por áudio?",
      a: "Sim. O Wapnex transcreve áudios de até cinco minutos, monta o pedido e lê tudo de volta por escrito para o cliente confirmar.",
    },
    {
      q: "Preciso sair do iFood para usar pedidos pelo WhatsApp?",
      a: "Não. Muitos restaurantes usam os dois: o iFood para conquistar clientes novos e o WhatsApp para os clientes que já conhecem a casa e pedem sempre.",
    },
    {
      q: "Quanto custa um robô de WhatsApp para delivery?",
      a: "Com o Wapnex, nada. É 100% grátis, sem teste, sem plano pago, sem chave de API da Meta e sem limite de respostas.",
    },
  ],
  sources: [
    { title: "MenuAqui: Taxa do iFood 2026, quanto o iFood cobra do restaurante", url: "https://menuaqui.com.br/blog/taxa-do-ifood" },
    { title: "Brendi: Planos do iFood e taxas em 2026, guia para restaurantes", url: "https://brendi.com.br/blog/planos-ifood-taxas-2026/" },
    { title: "Panorama Mobile Time/Opinion Box: Assistentes de IA e mensageria no Brasil (fevereiro de 2025)", url: "https://pesquisas.mobiletime.com.br/download/35729/" },
  ],
};
