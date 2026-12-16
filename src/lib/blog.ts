export const blog = {
  title: "WhatsApp AI chatbot guides",
  description:
    "Practical guides from Wapnex for small businesses. Build a WhatsApp AI chatbot, write better auto-replies and test how it handles real customer questions.",
};

export const posts = [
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

export type Post = (typeof posts)[number];

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}
