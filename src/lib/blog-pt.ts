import type { StartLabels } from "@/components/account-actions";
import { localCoverPath, localPostPath, type LocalBlog, type LocalPost } from "./blog-local";

/** The words around the guides: header, footer, buttons and article frame. */
export const ptStart: StartLabels = { full: "Criar meu chatbot grátis", compact: "Comece grátis", short: "Criar conta", dashboard: "Painel" };

/**
 * The Brazilian Portuguese guides, in the order the index shows them. Their text is in
 * src/app/pt-br/blog/_posts. They are not translations of the English guides, so they have no
 * hreflang alternates: each answers searches people make in Brazil.
 */
export const blogPt: LocalBlog = {
  home: "/pt-br",
  path: "/pt-br/blog",
  lang: "pt-BR",
  ogLocale: "pt_BR",
  title: "Guias de IA no WhatsApp para negócios no Brasil",
  description:
    "Respostas curtas e práticas sobre usar IA no WhatsApp em escritórios de advocacia, clínicas odontológicas, clínicas de estética, delivery e academias, com fontes.",
  start: ptStart,
  words: {
    eyebrow: "Blog do Wapnex",
    intro: "Cada guia começa com a resposta curta. Depois vêm os passos, os modelos de mensagem e as fontes.",
    inEnglish: "Read our guides in English",
    breadcrumb: "Navegação estrutural",
    guides: "Guias",
    byline: "Pela equipe do Wapnex",
    updated: "Atualizado em",
    onThisPage: "Nesta página",
    answer: { id: "resposta-curta", title: "A resposta curta" },
    faq: { id: "perguntas", title: "Perguntas e respostas" },
    sources: { id: "fontes", title: "Fontes" },
    checked: "Conferidas em",
    cta: "Conecte seu número com um QR code. Sem chave de API da Meta, sem programação e sem limite de respostas.",
    next: "Continue lendo",
    notFound: "Página não encontrada",
  },
};

/** `keywords` are the searches the post answers, from Google's autocomplete in Brazil on 25 December 2026. */
export const postsPt = [
  {
    slug: "chatbot-whatsapp-para-advogados",
    title: "Chatbot no WhatsApp para advogados: o que a OAB permite e como montar grátis",
    seoTitle: "Chatbot WhatsApp para advogados: regras da OAB e modelo grátis",
    description:
      "A OAB permite chatbot para as primeiras dúvidas e para coletar documentos. Veja o que o robô pode dizer, o que é vedado e um script de atendimento para copiar.",
    answer:
      "Sim, advogados podem usar chatbot no WhatsApp. O Provimento 205/2021 da OAB permite o chatbot para facilitar a comunicação, responder às primeiras dúvidas de um potencial cliente e coletar dados e documentos, desde que ele não tire a pessoalidade do atendimento nem as decisões do advogado. Na prática, o robô faz a triagem (área, fatos, datas e documentos) e agenda a consulta, mas não dá parecer, não promete resultado e não usa honorários para atrair clientes. Com o Wapnex você monta isso grátis no número do escritório, sem chave de API da Meta.",
    category: "Advocacia",
    published: "2026-12-25",
    updated: "2026-12-25",
    cover: "Um cliente pergunta ao escritório no WhatsApp sobre uma demissão, e a IA responde com a triagem e a lista de documentos para a consulta",
    cta: "Monte o chatbot do seu escritório no WhatsApp, 100% grátis",
    keywords: [
      "chatbot whatsapp para advogados",
      "ia whatsapp para advogados",
      "automação whatsapp para advogados",
      "atendimento whatsapp advogado",
      "script atendimento whatsapp advogado",
      "mensagem de saudação para clientes whatsapp advogado",
      "chatbot para escritório de advocacia",
    ],
  },
  {
    slug: "secretaria-virtual-ia-para-dentistas",
    title: "Secretária virtual com IA para dentistas: agende e confirme consultas no WhatsApp",
    seoTitle: "Secretária virtual com IA para dentistas no WhatsApp, grátis",
    description:
      "A IA responde pacientes 24h, pede os dados do agendamento e confirma a consulta na véspera. Veja o que o Código de Ética Odontológica proíbe e modelos de mensagem.",
    answer:
      "Uma secretária virtual com IA para dentistas responde no WhatsApp da clínica o que os pacientes mais perguntam (horários, convênios aceitos, endereço e tratamentos), pede nome, motivo da consulta e melhor horário para a equipe confirmar o agendamento e manda o lembrete na véspera. Ela não diagnostica, não indica remédio e não faz promoção de preço, que o Código de Ética Odontológica proíbe na publicidade. Dor forte, inchaço, sangramento ou trauma vão direto para a equipe. Com o Wapnex isso é grátis no número que a clínica já usa, sem chave de API da Meta.",
    category: "Odontologia",
    published: "2026-12-25",
    updated: "2026-12-25",
    cover: "O lembrete de consulta odontológica no WhatsApp, a paciente responde 1 para confirmar e a agenda marca a consulta como confirmada",
    cta: "Crie a secretária virtual da sua clínica, 100% grátis",
    keywords: [
      "secretaria ia para dentistas",
      "ia para clínicas odontológicas",
      "chatbot para clínica odontológica",
      "agente de ia para dentistas",
      "ia para whatsapp dentista",
      "mensagem de confirmação de consulta odontológica",
      "confirmação de consulta whatsapp",
    ],
  },
  {
    slug: "ia-para-clinica-de-estetica-no-whatsapp",
    title: "IA para clínica de estética: responda o “quanto custa?” e agende avaliações no WhatsApp",
    seoTitle: "IA para clínica de estética no WhatsApp: atendimento grátis",
    description:
      "Quem pergunta o preço do botox às 23h quer resposta na hora. A IA responde valores, explica cada procedimento, agenda a avaliação e lembra quem sumiu.",
    answer:
      "Uma IA para clínica de estética atende o WhatsApp a qualquer hora: responde o “quanto custa?” com os valores ou faixas que você definiu, explica como funciona cada procedimento, tira dúvidas de preparo e pós, agenda a avaliação e lembra quem pediu preço e sumiu. Ela não indica tratamento, não promete resultado e passa para a equipe qualquer dúvida de saúde. O Brasil fez 3,1 milhões de procedimentos estéticos com cirurgiões plásticos em 2024, segundo a ISAPS, e quem responde primeiro sai na frente. Com o Wapnex isso é grátis, sem chave de API da Meta.",
    category: "Estética",
    published: "2026-12-25",
    updated: "2026-12-25",
    cover: "Uma cliente pergunta o preço da toxina botulínica às 23h, e a IA responde com o valor, as sessões e um horário de avaliação",
    cta: "Crie o atendimento com IA da sua clínica de estética, 100% grátis",
    keywords: [
      "ia para clínica de estética",
      "secretaria ia para clinica de estetica",
      "agente de ia para clinica de estetica",
      "chatbot para clinica de estetica",
      "atendimento clinica de estetica",
      "mensagem para clientes de estética",
    ],
  },
  {
    slug: "pedidos-pelo-whatsapp-sem-taxa-do-ifood",
    title: "Pedidos pelo WhatsApp com IA: quanto o seu delivery deixa de pagar ao iFood",
    seoTitle: "Taxa do iFood x pedido pelo WhatsApp: calculadora e robô grátis",
    description:
      "O iFood cobra de 12% a 23% de comissão, mais uma taxa sobre o pagamento online. Calcule quanto você paga e receba pedidos diretos no WhatsApp com IA, sem comissão.",
    answer:
      "Pelas tabelas de 2026 publicadas por sites do setor, o iFood cobra do restaurante 12% de comissão no Plano Básico (você entrega) e 23% no Plano Entrega, mais cerca de 3,2% sobre pedidos pagos pelo app e mensalidade de R$ 110 ou R$ 150 nos meses acima de R$ 1.800 em vendas. Pedido direto pelo WhatsApp não paga comissão. Um robô com IA manda o cardápio, monta o pedido com endereço, troco ou Pix, confirma tudo com o cliente e salva o pedido. Com o Wapnex isso é grátis no número do seu delivery, sem chave de API da Meta.",
    category: "Delivery",
    published: "2026-12-25",
    updated: "2026-12-25",
    cover: "Um pedido de pizza confirmado no WhatsApp, ao lado da nota em que a comissão do aplicativo aparece riscada",
    cta: "Receba pedidos pelo WhatsApp com IA, 100% grátis",
    keywords: [
      "taxa do ifood para restaurante",
      "quanto o ifood cobra do restaurante",
      "taxa do ifood 2026",
      "robo whatsapp para delivery",
      "chatbot whatsapp para delivery",
      "ia para atendimento delivery",
      "pizzaria pedido pelo whatsapp",
      "cardápio digital whatsapp grátis",
    ],
  },
  {
    slug: "ia-no-whatsapp-para-academia",
    title: "IA no WhatsApp para academias: responda preços, agende a aula experimental e traga alunos de volta",
    seoTitle: "IA no WhatsApp para academia: atendimento e alunos ausentes",
    description:
      "A IA responde planos, horários e modalidades 24h, agenda a aula experimental e faz o follow-up. Com modelos de mensagem para alunos ausentes, inativos e ex-alunos.",
    answer:
      "Uma IA no WhatsApp da academia responde na hora o que todo interessado pergunta (valor dos planos, horários, modalidades, taxa de matrícula e estacionamento), agenda a aula experimental e lembra quem fez a aula e não fechou. Para alunos ausentes ou inativos, você usa mensagens curtas e pessoais, sem pressão. O Brasil tem mais de 45 mil academias e 14,7 milhões de alunos, segundo a Health & Fitness Association, e quem pesquisa costuma perguntar preço em várias. Com o Wapnex isso é grátis no número da academia, sem chave de API da Meta.",
    category: "Academias",
    published: "2026-12-25",
    updated: "2026-12-25",
    cover: "Um interessado pergunta o preço da academia à noite, e a IA responde com os planos e agenda uma aula experimental",
    cta: "Crie o atendimento com IA da sua academia, 100% grátis",
    keywords: [
      "ia para whatsapp academia",
      "ia para atendimento academia",
      "chatbot para academia",
      "mensagem para alunos ausentes academia",
      "mensagem para alunos inativos academia",
      "mensagem para ex alunos de academia",
      "mensagem de boas vindas para alunos academia",
      "aula experimental academia como funciona",
    ],
  },
] as const satisfies readonly LocalPost[];

export type PostPt = (typeof postsPt)[number];

export const postPathPt = (post: PostPt) => localPostPath(blogPt, post);
export const coverPathPt = (post: PostPt) => localCoverPath(blogPt, post);

export function findPostPt(slug: string) {
  return postsPt.find((post) => post.slug === slug);
}

export const ptNav = [
  { href: "/pt-br#como-funciona", label: "Como funciona" },
  { href: "/pt-br#recursos", label: "Recursos" },
  { href: "/pt-br#preco", label: "Preço" },
  { href: "/pt-br#perguntas", label: "Perguntas" },
  { href: blogPt.path, label: "Guias" },
] as const;
