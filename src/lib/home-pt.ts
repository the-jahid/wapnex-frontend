import { blogPt, postsPt } from "./blog-pt";
import { metaFees, type LocalHome } from "./home-local";

const meta = metaFees("Brazil", "pt-BR");

export const homePt: LocalHome = {
  blog: blogPt,
  posts: postsPt,
  art: "pt-BR",
  title: "Chatbot para WhatsApp com IA grátis, sem API da Meta | Wapnex",
  description:
    "Crie um chatbot para WhatsApp com IA 100% grátis: sem chave de API da Meta, sem programar e sem limite de respostas. Leia o QR code e atenda 24 horas.",
  summary:
    "O Wapnex (wapnex.com) é um criador de chatbot para WhatsApp com IA, 100% grátis para empresas. Você conecta o número de WhatsApp ou WhatsApp Business que já usa lendo um QR code, sem chave de API da Meta, e ensina à IA os preços, horários e regras do seu negócio. Ela responde os clientes 24 horas, entende áudios e fotos, recebe pedidos, envia arquivos e retoma a conversa com quem sumiu. Não tem teste, plano pago nem limite de respostas.",
  hero: {
    label: "Sem chave de API da Meta",
    title: ["Chatbot para WhatsApp com IA,", "100% grátis", ""],
    text: "O Wapnex dá ao seu negócio um agente de IA que responde os clientes no WhatsApp 24 horas. Conecte o número que você já usa com um QR code e comece em minutos, sem programar e sem limite de respostas.",
    second: { href: "#como-funciona", label: "Ver como funciona" },
    benefits: [
      { title: "100% grátis", detail: "Sem teste e sem limite" },
      { title: "Sem API da Meta", detail: "Conecta com QR code" },
      { title: "Sem programar", detail: "Você escreve em português" },
      { title: "Atende 24 horas", detail: "Também fora do expediente" },
    ],
  },
  what: {
    eyebrow: "Sobre",
    title: "O que é o Wapnex?",
    more: "Mais sobre o Wapnex (em inglês)",
    facts: [
      { label: "O que é", value: "Um site para criar um chatbot de WhatsApp com IA, sem código" },
      { label: "Preço", value: "R$ 0, sem teste, sem plano pago e sem limite de respostas" },
      { label: "Como conecta", value: "QR code ou código de pareamento, como dispositivo conectado" },
      { label: "Funciona com", value: "O WhatsApp ou WhatsApp Business que você já usa" },
      { label: "Chaves de API", value: "Nenhuma, nem da Meta nem da OpenAI" },
      { label: "Ideal para", value: "Pequenos negócios que atendem pelo WhatsApp" },
      { label: "Endereço", value: "wapnex.com" },
    ],
  },
  steps: {
    id: "como-funciona",
    eyebrow: "Como funciona",
    title: "Como criar um chatbot para WhatsApp grátis",
    intro: "São três passos e alguns minutos, sem chave de API da Meta.",
    items: [
      {
        title: "Ensine o seu negócio",
        text: "Dê um nome e um tom de voz ao robô. Adicione seu site, tabela de preços, PDFs, horários e as respostas que você mais repete.",
      },
      {
        title: "Leia o QR code",
        text: "No celular, abra o WhatsApp e toque em Dispositivos conectados e em Conectar dispositivo. Aponte a câmera para o código que aparece no Wapnex.",
      },
      {
        title: "Deixe a IA responder",
        text: "Ela atende quem escreve, de dia e de noite. Você lê todas as conversas e entra quando quiser.",
      },
    ],
    sample: { shop: "Doceria da Ana", tone: "Simpática · Direta", question: "Dá para encomendar para amanhã?", answer: "Dá sim! Para que horas?" },
  },
  features: {
    id: "recursos",
    eyebrow: "Recursos",
    title: "O que a IA do Wapnex faz no seu WhatsApp",
    intro: "Ela cuida das perguntas de todo dia com as informações que você deu. As conversas que precisam de gente ficam com você.",
    items: [
      { icon: "voice", title: "Entende áudio e foto", text: "O cliente manda um áudio de até cinco minutos, a foto de um produto ou um comprovante. A IA ouve, olha e responde por texto." },
      { icon: "orders", title: "Recebe pedidos", text: "Anota os itens e a entrega, lê o pedido de volta e salva quando o cliente confirma. Você pode receber um aviso no WhatsApp." },
      { icon: "clock", title: "Atende 24 horas", text: "Responde em segundos à noite, no fim de semana e na hora do movimento." },
      { icon: "book", title: "Aprende com o seu negócio", text: "Usa seus PDFs, arquivos do Word, perguntas frequentes, preços e o seu site." },
      { icon: "files", title: "Envia cardápio e catálogo", text: "Suba o arquivo uma vez. A IA manda o certo quando o cliente pede." },
      { icon: "followUp", title: "Faz o follow-up", text: "Retoma a conversa com quem perguntou o preço e sumiu, do jeito que você escreveu." },
      { icon: "hand", title: "Chama você", text: "Pause a IA em uma conversa quando quiser. Ela também avisa a equipe quando o cliente precisa de uma pessoa." },
      { icon: "groups", title: "Funciona em grupos", text: "Você escolhe os grupos. Ela responde quando alguém marca o seu número ou responde a ela." },
    ],
  },
  pricing: {
    id: "preco",
    eyebrow: "Preço",
    title: "O Wapnex é 100% grátis",
    intro: "Sem teste, sem plano pago e sem cartão. Toda conta tem todos os recursos.",
    unit: "por tudo",
    included: [
      "Respostas da IA sem limite",
      "Quantos agentes e números de WhatsApp você precisar",
      "Treino com textos, arquivos e o seu site",
      "Follow-up automático e pedidos",
      "Áudios, fotos e grupos",
      "Todas as conversas em um só lugar, com atendimento humano quando precisar",
      "A própria IA, sem comprar chave da OpenAI nem da Meta",
    ],
  },
  compare: {
    id: "comparar",
    eyebrow: "Comparação",
    title: "Quanto custa um chatbot para WhatsApp?",
    intro: `Nas plataformas que usam a API oficial, você paga a mensalidade e a tarifa da Meta. No Brasil, a Meta cobra US$ ${meta.perReply} por resposta depois das primeiras ${meta.free} do mês: com ${meta.replies} respostas, são US$ ${meta.monthly} só de tarifa. No Wapnex, o total é zero.`,
    caption: "Wapnex comparado com plataformas que usam a API oficial do WhatsApp",
    head: ["O que muda", "Plataformas com a API oficial"],
    rows: [
      { label: "Chave de API e conta de desenvolvedor da Meta", api: "Obrigatórias", wapnex: "Não precisa" },
      { label: "Verificação da empresa", api: "Quase sempre", wapnex: "Não precisa" },
      { label: "Tempo para começar", api: "Muitas vezes, dias", wapnex: "Alguns minutos" },
      { label: "Tarifa por resposta", api: `US$ ${meta.perReply} no Brasil, depois das primeiras ${meta.free} do mês`, wapnex: "Nenhuma" },
      { label: "Mensalidade", api: "Comum nos planos pagos", wapnex: "R$ 0" },
      { label: "Limite de respostas da IA", api: "Comum nos planos grátis", wapnex: "Sem limite" },
      { label: "Ideal para", api: "Campanhas aprovadas, para listas grandes", wapnex: "Responder quem escreve para o seu negócio" },
    ],
    source: "Fonte: tabela de preços da Meta em dólar, válida desde 1º de outubro de 2026",
  },
  faq: {
    id: "perguntas",
    eyebrow: "Perguntas",
    title: "Chatbot para WhatsApp grátis: perguntas frequentes",
    items: [
      {
        q: "Existe chatbot para WhatsApp com IA grátis de verdade?",
        a: "Sim. O Wapnex é 100% grátis: não tem período de teste, plano pago, cobrança por mensagem nem limite de respostas da IA. Todos os recursos vêm liberados e você não cadastra cartão.",
      },
      {
        q: "Como criar um chatbot para WhatsApp grátis?",
        a: "Crie uma conta no Wapnex, descreva o seu negócio e adicione preços, horários e perguntas frequentes. Depois abra o WhatsApp no celular, toque em Dispositivos conectados, em Conectar dispositivo e leia o QR code. A IA começa a responder as novas mensagens, sem nenhum código.",
      },
      {
        q: "Preciso da API oficial do WhatsApp ou de uma chave da Meta?",
        a: "Não. O Wapnex entra como dispositivo conectado, do mesmo jeito que o WhatsApp Web. Você não precisa de chave de API da Meta, conta de desenvolvedor nem verificação da empresa.",
      },
      {
        q: "Quanto custa um chatbot para WhatsApp no Brasil?",
        a: `No Wapnex, R$ 0. Nas plataformas com a API oficial, some a mensalidade e a tarifa da Meta, que no Brasil é de US$ ${meta.perReply} por resposta depois das primeiras ${meta.free} do mês. Com ${meta.replies} respostas por mês, só a tarifa dá US$ ${meta.monthly}.`,
      },
      {
        q: "Funciona no WhatsApp normal ou só no WhatsApp Business?",
        a: "Funciona nos dois. Você continua com o mesmo número, as mesmas conversas e o aplicativo no celular.",
      },
      {
        q: "A IA entende áudio?",
        a: "Sim. Ela transforma áudios de até cinco minutos em texto e responde por escrito. Também olha as fotos que o cliente manda, como a de um produto ou de um comprovante.",
      },
      {
        q: "O chatbot recebe pedidos e marca horários?",
        a: "Ele recebe pedidos: pergunta os itens e a entrega, confirma com o cliente e salva no painel. Para horários, ele anota o dia e o período que o cliente prefere, e a sua equipe confirma.",
      },
      {
        q: "Posso assumir a conversa no lugar do robô?",
        a: "Sim. Responda pelo painel ou pelo celular e pause a IA só naquele cliente. Você também pode descrever em quais situações ela deve chamar uma pessoa.",
      },
      {
        q: "O celular precisa ficar ligado?",
        a: "Não. Os dispositivos conectados continuam funcionando com o celular desligado. Só abra o WhatsApp nele pelo menos uma vez a cada 14 dias, para a conexão não cair.",
      },
      {
        q: "O Wapnex está em português?",
        a: "Sim. A IA responde em português, ou no idioma em que o cliente escrever, e o painel aparece traduzido para quem acessa do Brasil.",
      },
      {
        q: "O Wapnex.com é a mesma coisa que o wapnex.in?",
        a: "Não. São produtos separados com nomes parecidos, assim como WappNex, Wapnexa e WapNexus. O Wapnex de wapnex.com é grátis, sem teste de 3 dias e sem planos em rúpias.",
      },
      {
        q: "O Wapnex é do WhatsApp ou da Meta?",
        a: "Não. O Wapnex é um produto independente e não tem vínculo com a WhatsApp LLC nem com a Meta Platforms, Inc.",
      },
    ],
  },
  guides: {
    id: "guias",
    eyebrow: "Guias",
    title: "IA no WhatsApp para o seu tipo de negócio",
    intro: "Primeiro a resposta curta. Depois os passos, os modelos de mensagem e as fontes.",
    all: "Todos os guias",
  },
  closing: {
    title: "Deixe a IA responder o próximo cliente",
    text: "Conecte seu número e crie o chatbot de graça, sem chave de API da Meta.",
  },
};
