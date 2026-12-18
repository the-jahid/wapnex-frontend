import { brazilianPosts, italianPosts } from "./blog-localized";

export const blog = {
  title: "WhatsApp AI chatbot guides",
  description:
    "Build a WhatsApp AI chatbot with Wapnex. Find industry guides, sample conversations and templates for appointment booking, orders and lead follow-up.",
};

export const industryPosts = [
  {
    slug: "whatsapp-appointment-booking-for-salons",
    title: "WhatsApp appointment booking for salons with an AI chatbot",
    category: "Salons & spas",
    published: "2026-12-17",
    description:
      "Set up Wapnex to handle salon booking requests, check service times and explain rescheduling. Copy a salon prompt and a WhatsApp appointment reminder.",
    intro:
      "A salon can use Wapnex to answer WhatsApp booking enquiries around the clock. The AI assistant asks which service the client wants, checks your booking rules and offers your booking link. Your calendar or receptionist confirms the appointment.",
  },
  {
    slug: "whatsapp-chatbot-for-restaurants",
    title: "WhatsApp chatbot for restaurants and takeaway orders",
    category: "Restaurants",
    published: "2026-12-17",
    description:
      "Handle food orders and table requests on WhatsApp with Wapnex. Try a menu prompt, a corrected takeaway order and a kitchen confirmation message.",
    intro:
      "A restaurant WhatsApp chatbot can answer menu questions and collect a takeaway order while the kitchen is busy. Teach Wapnex to repeat the dishes, quantities, changes and pickup time in one message. Staff check the ticket before accepting the order.",
  },
  {
    slug: "whatsapp-chatbot-for-real-estate",
    title: "How to qualify real estate leads with a WhatsApp chatbot",
    category: "Real estate",
    published: "2026-12-17",
    description:
      "Use Wapnex to qualify inbound property leads, clarify budgets and arrange viewing requests. Copy a WhatsApp follow-up message for your next listing.",
    intro:
      "A real estate WhatsApp chatbot can turn “Is this still available?” into a viewing request your agent can act on. Wapnex can ask for the listing, location, budget and move date, then leave availability and viewing times for the agent to verify.",
  },
  {
    slug: "whatsapp-chatbot-for-dental-clinics",
    title: "WhatsApp chatbot for dental clinic appointment enquiries",
    category: "Dental clinics",
    published: "2026-12-17",
    description:
      "Give dental patients the right booking link, reception hours and directions with Wapnex. Try three front desk replies that keep private details out of chat.",
    intro:
      "A dental clinic can use a WhatsApp AI chatbot for public front desk questions, including where to book, when reception opens and how to get there. Wapnex can direct people to the clinic’s approved booking channel for appointments and changes.",
  },
  {
    slug: "whatsapp-chatbot-for-hotels",
    title: "WhatsApp chatbot for hotels and direct booking enquiries",
    category: "Hotels",
    published: "2026-12-17",
    description:
      "Answer hotel guests in their language with Wapnex. Learn how to clarify late arrivals, room requests and check-in dates before sending a booking link.",
    intro:
      "A hotel WhatsApp chatbot can answer guest questions in their own language and help them choose the right dates for a direct booking. Wapnex can explain check-in rules, ask about the stay and share your booking page for live rates and room availability.",
  },
  {
    slug: "whatsapp-chatbot-for-car-dealerships",
    title: "WhatsApp lead follow-up for car dealerships and test drives",
    category: "Car dealerships",
    published: "2026-12-17",
    description:
      "Use a WhatsApp AI agent to handle inbound car enquiries. Copy three outbound messages for test drive requests, confirmations and sales follow-up.",
    intro:
      "Use Wapnex to answer incoming WhatsApp messages about a car and ask which model, branch and test drive time the buyer wants. A salesperson checks the vehicle and sends the follow-up the buyer requested. The examples below cover both sides of that conversation.",
  },
  {
    slug: "whatsapp-chatbot-for-education",
    title: "WhatsApp chatbot for education and course admissions",
    category: "Education",
    published: "2026-12-17",
    description:
      "Answer admissions enquiries about course fees, evening classes and demo lessons. Use a Wapnex prompt and a sample timetable for a training institute.",
    intro:
      "A WhatsApp chatbot for education can compare published courses and answer admissions questions after the office closes. Give Wapnex the fees, dates and attendance rules for each class. An admissions adviser can then confirm a demo lesson or an open seat.",
  },
  {
    slug: "whatsapp-chatbot-for-gyms",
    title: "WhatsApp chatbot for gym trials and membership enquiries",
    category: "Gyms & fitness",
    published: "2026-12-17",
    description:
      "Help gym leads choose a trial class, compare membership prices and request a spot on WhatsApp. Copy a Wapnex prompt and a post-trial follow-up.",
    intro:
      "A gym can use Wapnex to answer membership questions and help new visitors request a trial class on WhatsApp. The AI agent can explain which sessions qualify for a trial, compare pass prices and ask when the visitor wants to attend.",
  },
  {
    slug: "whatsapp-chatbot-for-cleaning-services",
    title: "WhatsApp chatbot for cleaning quotes and booking requests",
    category: "Cleaning services",
    published: "2026-12-17",
    description:
      "Turn a house cleaning enquiry into a quote request with Wapnex. Collect room counts, extras and a finish time, then send a clear WhatsApp estimate.",
    intro:
      "A WhatsApp AI chatbot for cleaning services can ask about the job before you quote it. Wapnex can collect the area, type of clean, room count, extras and deadline in the chat. Your team can then check travel time, crew availability and price.",
  },
  {
    slug: "whatsapp-chatbot-for-florists",
    title: "WhatsApp chatbot for florists and flower delivery orders",
    category: "Florists",
    published: "2026-12-17",
    description:
      "Manage same-day flower delivery requests on WhatsApp. Teach Wapnex your delivery fees and cutoffs, then use a substitution message to confirm changes.",
    intro:
      "A florist can use Wapnex to answer WhatsApp order enquiries about delivery areas, bouquet prices and same-day cutoffs. Ask about the delivery deadline and total budget first. The florist checks the stems and driver schedule before taking payment.",
  },
] as const;

export const posts = [
  ...industryPosts,
  {
    slug: "free-whatsapp-ai-chatbot-without-api",
    title: "How to build a free WhatsApp AI chatbot without an API key",
    category: "Getting started",
    published: "2026-12-16",
    description:
      "Set up Wapnex with your existing WhatsApp number, a QR code and a short business profile. Test the first five replies using a bakery example.",
    intro:
      "You can build a free WhatsApp AI chatbot in Wapnex without writing code or getting a Meta API key. Add your business details, link your existing WhatsApp number with a QR code and turn on replies. Start with one question your team answers every day.",
  },
  {
    slug: "whatsapp-business-auto-reply-messages",
    title: "12 WhatsApp auto-reply messages for small businesses",
    category: "Message templates",
    published: "2026-12-16",
    description:
      "Copy 12 WhatsApp replies for greetings, after-hours support, prices, bookings and returns. Learn when to use a saved message or a Wapnex AI reply.",
    intro:
      "A useful WhatsApp auto-reply answers what it can and tells the customer what happens next. These 12 messages cover the first hello through to a handoff to a person. Replace the text in brackets with your own details before you use them.",
  },
  {
    slug: "wapnex-vs-whatsapp-business-app-and-api",
    title: "Wapnex vs. the WhatsApp Business app and API",
    category: "Comparison",
    published: "2026-12-16",
    description:
      "Compare Wapnex, the WhatsApp Business app and the official Business Platform by setup, AI replies, messaging costs and the tasks each can handle.",
    intro:
      "Choose the WhatsApp Business app for built-in greetings and saved replies. Consider Wapnex for AI answers based on your FAQs using a QR connection. Choose the WhatsApp Business Platform, often called the Business API, when a reply needs data from another system.",
  },
  {
    slug: "train-whatsapp-chatbot-on-business-faqs",
    title: "How to train a WhatsApp chatbot on your business FAQs",
    category: "Chatbot training",
    published: "2026-12-16",
    description:
      "Turn a messy FAQ into clear Wapnex instructions. Copy a salon prompt, test it with six customer questions and fix common errors in AI answers.",
    intro:
      "To train a WhatsApp chatbot in Wapnex, give it the same facts, exceptions and examples you would give a new employee. Then ask it questions in customers’ own words. Here, training means writing and refining the information the assistant uses to answer.",
  },
  {
    slug: "whatsapp-chatbot-for-ecommerce",
    title: "How to use a WhatsApp chatbot for e-commerce",
    category: "E-commerce",
    published: "2026-12-16",
    description:
      "Use Wapnex to answer online shoppers’ questions about sizing, free shipping, order tracking and exchanges. Test a sample store policy before going live.",
    intro:
      "A WhatsApp chatbot for e-commerce can help a shopper choose a size, check a shipping threshold or start an exchange. Give Wapnex your published store policies and show it which questions need a person to look up a specific order.",
  },
] as const;

export const blogs = {
  en: {
    ...blog,
    posts,
    path: "/blog",
    locale: "en",
    label: "English",
    by: "By",
    contents: "On this page",
    read: "Read guide",
    back: "Wapnex blog",
    guides: "All guides",
    languages: "Blog languages",
    action: "Try the Wapnex demo",
  },
  it: {
    posts: italianPosts,
    path: "/it/blog",
    locale: "it-IT",
    label: "Italiano",
    title: "Chatbot WhatsApp con IA per le imprese italiane",
    description: "Crea gratis un chatbot WhatsApp con Wapnex, senza scrivere codice. Scegli il tuo settore e prova le istruzioni e i messaggi di esempio.",
    by: "A cura di",
    contents: "In questa guida",
    read: "Leggi la guida",
    back: "Blog di Wapnex",
    guides: "Tutte le guide in italiano",
    languages: "Lingue del blog",
    action: "Crea il tuo chatbot gratis",
    related: "Altre guide per la tua attività",
    skip: "Vai al contenuto",
    login: "Accedi",
    signup: "Inizia gratis",
    top: "Torna su",
    home: "Pagina iniziale di Wapnex",
    disclosure: "Wapnex è indipendente e non è affiliata a WhatsApp LLC o a Meta Platforms, Inc.",
  },
  "pt-br": {
    posts: brazilianPosts,
    path: "/pt-br/blog",
    locale: "pt-BR",
    label: "Português (Brasil)",
    title: "Chatbot com IA no WhatsApp para empresas no Brasil",
    description: "Crie um chatbot com IA no WhatsApp grátis, sem programar. Escolha seu setor e teste os exemplos de atendimento e as instruções no Wapnex.",
    by: "Por",
    contents: "Neste guia",
    read: "Ler o guia",
    back: "Blog do Wapnex",
    guides: "Todos os guias em português",
    languages: "Idiomas do blog",
    action: "Crie seu chatbot grátis",
    related: "Mais guias de atendimento",
    skip: "Ir para o conteúdo",
    login: "Entrar",
    signup: "Comece grátis",
    top: "Voltar ao topo",
    home: "Página inicial do Wapnex",
    disclosure: "O Wapnex é independente e não tem vínculo com o WhatsApp LLC ou com a Meta Platforms, Inc.",
  },
} as const;

export type Blog = (typeof blogs)[keyof typeof blogs];
export type Post = Blog["posts"][number];
export type EnglishPost = (typeof posts)[number];

export const blogLanguages = Object.fromEntries([
  ...Object.values(blogs).map(({ locale, path }) => [locale, path]),
  ["x-default", blogs.en.path],
]);

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
