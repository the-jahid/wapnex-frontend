/** The blog's posts, in the order the index shows them. Their text is in src/app/(main)/blog/_posts. */
export const blog = {
  path: "/blog",
  title: "WhatsApp AI guides for small businesses",
  description:
    "Short answers on using AI on WhatsApp: take orders, add AI to groups, turn off Meta's agent, use ChatGPT and work out chatbot costs, with sources.",
};

export const posts = [
  {
    slug: "take-orders-on-whatsapp",
    title: "How to take orders on WhatsApp without the Orders tab",
    seoTitle: "How to take orders on WhatsApp without the Orders tab",
    description:
      "WhatsApp is removing order tools from its Business app. See what to save before 28 December 2026 and three free ways to keep taking orders in chat.",
    answer:
      "Customers can still browse your WhatsApp catalog and send you a cart as a message, and you confirm the items, price and delivery in the chat. What is going away is the Orders tab and its buttons, which WhatsApp started removing from the Business app on 15 November 2026. To avoid writing every order down by hand, share an order form, or use a free AI agent that collects the order and saves it once the customer says yes.",
    category: "Orders",
    published: "2026-12-20",
    updated: "2026-12-20",
    cover: "A WhatsApp chat where an AI agent confirms a cake order, next to the saved order ticket",
  },
  {
    slug: "turn-off-ai-in-whatsapp-business",
    title: "How to turn off the AI in WhatsApp Business",
    seoTitle: "How to turn off AI in WhatsApp Business: pause or delete it",
    description:
      "Stop Meta Business Agent replying to your customers. Android and iPhone steps to pause it, remove it from one chat or delete it, and what each one changes.",
    answer:
      "In the WhatsApp Business app, tap Tools > Meta Business Agent > Response settings. On Android tap Disconnect AI, on iPhone tap Delete your AI agent. Then choose Pause AI replies to stop it answering new chats, or Disconnect and delete my AI to remove it completely. You can only do this on your phone, not in WhatsApp Web.",
    category: "WhatsApp Business",
    published: "2026-12-20",
    updated: "2026-12-20",
    cover: "A settings screen with AI replies paused, and a person answering the customer instead",
  },
  {
    slug: "whatsapp-chatbot-cost",
    title: "How much does a WhatsApp chatbot cost? Fees for 2026 and 2027",
    seoTitle: "How much does a WhatsApp chatbot cost? 2026 and 2027 fees",
    description:
      "Meta has charged for chatbot replies after the first 1,000 a month since October 2026. Check the rate for 47 markets, use the calculator and compare plans.",
    answer:
      "A chatbot on the official WhatsApp Business API usually means three bills: Meta's message fee, a platform plan and the AI usage. Since 1 October 2026 Meta charges for each chatbot reply after the first 1,000 a month per phone number, from under $0.001 in Türkiye to $0.055 in Germany. Well-known platforms start at about $55 a month on top of that. Wapnex costs $0, because it links your existing number instead of using the API.",
    category: "Pricing",
    published: "2026-12-20",
    updated: "2026-12-20",
    cover: "A receipt for 5,000 WhatsApp chatbot replies: the first 1,000 are free and 4,000 are charged",
  },
  {
    slug: "chatgpt-on-whatsapp",
    title: "Can you still use ChatGPT on WhatsApp?",
    seoTitle: "ChatGPT on WhatsApp: where it works now and what to use",
    description:
      "ChatGPT left WhatsApp on 15 January 2026 and is back only for EEA and Türkiye numbers. Check if yours works, and how to get AI replies for your customers.",
    answer:
      "Yes, but only with some phone numbers. OpenAI ended ChatGPT on WhatsApp after 15 January 2026 and has since brought it back for numbers from the European Economic Area and Türkiye. Everywhere else you need the ChatGPT app or website. ChatGPT also only talks to you: to have AI answer your customers on WhatsApp, you need an AI agent linked to your business number.",
    category: "ChatGPT",
    published: "2026-12-20",
    updated: "2026-12-20",
    cover: "A chat asking whether ChatGPT works on WhatsApp, with a list of the regions where it does",
  },
  {
    slug: "add-ai-bot-to-whatsapp-group",
    title: "How to add an AI bot to a WhatsApp group",
    seoTitle: "How to add an AI bot to a WhatsApp group: 3 ways compared",
    description:
      "Compare Meta AI, the WhatsApp Groups API and a free AI agent on your own number: who can use each, what it reads, and how to make it answer only when tagged.",
    answer:
      "There are three ways. You can add Meta AI as a member where it is available, but it is a general assistant and not trained on your business. Developers can build a bot with Meta's Groups API, which needs an Official Business Account and allows 8 people per group. Or you can link your own number to a free AI agent such as Wapnex, switch it on for the groups you choose, and it answers when someone tags your number.",
    category: "Groups",
    published: "2026-12-20",
    updated: "2026-12-20",
    cover: "A WhatsApp group where someone tags a bakery and its AI agent answers the question",
  },
] as const;

export type Post = (typeof posts)[number];

export const postPath = (post: Post) => `${blog.path}/${post.slug}`;
/** 1600 × 840, also the picture shown when the post is shared. */
export const coverPath = (post: Post) => `${blog.path}/${post.slug}.jpg`;

export function findPost(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function formatDate(date: string) {
  return new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
