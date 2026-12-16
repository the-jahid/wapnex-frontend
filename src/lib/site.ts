export const site = {
  name: "Wapnex",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://wapnex.com")
    .replace(/\/$/, "")
    .replace(/^https:\/\/www\.wapnex\.com$/, "https://wapnex.com"),
  signupUrl: process.env.NEXT_PUBLIC_SIGNUP_URL ?? "/signup",
  title: "Free WhatsApp AI Chatbot Maker – No Meta API, No Code | Wapnex",
  socialTitle: "Wapnex – Free WhatsApp AI Chatbot Maker (No Meta API, No Code)",
  description:
    "Create a free WhatsApp AI chatbot in minutes. Link your number with a QR code — no Meta API key, no business verification, no coding. AI auto-replies 24/7.",
  summary:
    "Wapnex is a free, no-code platform for building AI chatbots on WhatsApp without the Meta WhatsApp Business API. You link your existing WhatsApp number by scanning a QR code, teach the AI about your business, and it replies to customers automatically, 24/7.",
  lastUpdated: "2026-12-16",
  keywords: [
    "WhatsApp AI chatbot",
    "WhatsApp AI chatbot maker",
    "WhatsApp chatbot builder",
    "free WhatsApp chatbot",
    "WhatsApp chatbot without API",
    "WhatsApp bot without Meta API",
    "no-code WhatsApp chatbot",
    "WhatsApp AI auto reply",
    "WhatsApp auto responder AI",
    "ChatGPT for WhatsApp",
    "AI chatbot for WhatsApp Business",
    "WhatsApp chatbot for small business",
    "WhatsApp AI agent",
    "WATI alternative free",
  ],
} as const;

export const nav = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#use-cases", label: "Use cases" },
  { href: "/#compare", label: "Compare" },
  { href: "/#faq", label: "FAQ" },
  { href: "/blog", label: "Blog" },
] as const;

export const steps = [
  {
    title: "Teach your chatbot",
    text: "Give your bot a name and a tone of voice. Add your website, products, opening hours and answers to common questions.",
  },
  {
    title: "Scan the QR code",
    text: "In WhatsApp on your phone, open Linked devices and tap Link a device. Scan the code in Wapnex to connect your number.",
  },
  {
    title: "Turn on auto-replies",
    text: "Your AI assistant replies to incoming messages in your customer’s language. Read every conversation and step in at any time.",
  },
] as const;

export const features = [
  {
    icon: "key",
    title: "No Meta API key needed",
    text: "Skip the WhatsApp Business API, Meta developer setup, business verification and template approvals. Connect with a QR code instead.",
  },
  {
    icon: "gift",
    title: "100% free",
    text: "Build and run your WhatsApp AI chatbot without a subscription, per-message fees or a credit card.",
  },
  {
    icon: "wand",
    title: "No-code chatbot builder",
    text: "Set everything up in plain language. If you can write a WhatsApp message, you can build a Wapnex bot.",
  },
  {
    icon: "book",
    title: "Trained on your business",
    text: "Teach the AI your FAQs, products, prices and policies so answers are accurate and on-brand — not generic bot replies.",
  },
  {
    icon: "clock",
    title: "24/7 AI auto-reply",
    text: "Answer customers instantly at night, on weekends and in rush hours, so no lead waits and no message is missed.",
  },
  {
    icon: "phone",
    title: "Keep your existing number",
    text: "Use the WhatsApp or WhatsApp Business number your customers already know. No new SIM, no number migration.",
  },
  {
    icon: "languages",
    title: "Replies in any language",
    text: "The AI understands and replies in the language your customer writes in — English, Hindi, Spanish, Arabic, Portuguese and more.",
  },
  {
    icon: "hand",
    title: "You stay in control",
    text: "See every conversation, step in whenever you like, and pause the bot for any chat with one click.",
  },
] as const;

export const comparison = [
  { label: "Meta API key / developer account", api: "Required", wapnex: "Not needed" },
  { label: "Business verification & approval", api: "Usually required", wapnex: "Not needed" },
  { label: "Time to go live", api: "Often days", wapnex: "A few minutes" },
  { label: "Per-message charges", api: "Meta fees, often plus provider markup", wapnex: "None" },
  { label: "Monthly platform fee", api: "Common on paid plans", wapnex: "Free" },
  { label: "Coding or technical setup", api: "Often needed for webhooks & integrations", wapnex: "None — fully no-code" },
  {
    label: "Best for",
    api: "Large, high-volume senders that need official Meta compliance",
    wapnex: "Small businesses, creators and teams that want AI replies fast and free",
  },
] as const;

export const useCases = [
  {
    icon: "store",
    title: "E-commerce & online stores",
    text: "Answer product, size, stock and delivery questions and share order and return policies instantly.",
  },
  {
    icon: "utensils",
    title: "Restaurants, cafés & bakeries",
    text: "Share the menu, opening hours and location, and handle table-booking and order enquiries 24/7.",
  },
  {
    icon: "clinic",
    title: "Clinics, salons & spas",
    text: "Handle appointment questions, services, prices and timings without tying up your front desk.",
  },
  {
    icon: "building",
    title: "Real estate",
    text: "Qualify property leads with budget, location and timeline questions before your agent calls back.",
  },
  {
    icon: "sparkles",
    title: "Coaches, creators & course sellers",
    text: "Reply to course, pricing and enrolment questions while you focus on creating and teaching.",
  },
  {
    icon: "graduation",
    title: "Schools & coaching institutes",
    text: "Answer admissions, fees, timings and batch questions for students and parents.",
  },
  {
    icon: "plane",
    title: "Travel & hospitality",
    text: "Respond to booking, package and availability questions from customers in every time zone.",
  },
  {
    icon: "briefcase",
    title: "Local services & agencies",
    text: "Capture enquiries, share quotes and FAQs, and never lose a lead that messages after hours.",
  },
] as const;

export const faqs = [
  {
    q: "What is a WhatsApp AI chatbot?",
    a: "A WhatsApp AI chatbot is software that reads the messages customers send to your WhatsApp number and replies automatically using artificial intelligence. Unlike old keyword or button bots, an AI chatbot understands questions written in natural language and answers from the information you give it, such as your FAQs, products and prices.",
  },
  {
    q: "Is Wapnex really free?",
    a: "Yes. Wapnex is free to use. You can create a WhatsApp AI chatbot, connect your number and let it reply to customers without a subscription, per-message fees or a credit card.",
  },
  {
    q: "Can I make a WhatsApp chatbot without the WhatsApp Business API or a Meta API key?",
    a: "Yes. Wapnex connects to WhatsApp as a linked device — the same way WhatsApp Web works — by scanning a QR code with your phone. You don't need a Meta developer account, a WhatsApp Business API key, business verification or an approved provider.",
  },
  {
    q: "How do I create a WhatsApp AI chatbot for free without coding?",
    a: "Sign up for Wapnex, describe your business and add your FAQs, products or website so the AI knows what to say. Then open WhatsApp on your phone, go to Linked devices → Link a device, and scan the QR code shown in Wapnex. Your chatbot starts replying to incoming messages straight away — no code required.",
  },
  {
    q: "Does it work with my existing WhatsApp or WhatsApp Business number?",
    a: "Yes. Wapnex works with both the regular WhatsApp app and the WhatsApp Business app. You keep your number, your chats and your phone; Wapnex is simply added as a linked device.",
  },
  {
    q: "Can I train the chatbot on my own business information?",
    a: "Yes. Add your FAQs, product and service details, prices, opening hours, policies or website content, and the AI uses that information to answer customers accurately. Update it any time and the bot uses the new information right away.",
  },
  {
    q: "Which languages can the WhatsApp AI chatbot reply in?",
    a: "The AI detects the language a customer writes in and replies in the same language. It handles English, Hindi, Spanish, Arabic, Portuguese, French, Indonesian and many other widely spoken languages.",
  },
  {
    q: "Can I take over a conversation from the bot?",
    a: "Yes. You can read every conversation, reply yourself from your phone whenever you want, and pause the AI for a specific chat so a human can take over.",
  },
  {
    q: "Does my phone need to stay online for the chatbot to work?",
    a: "No. WhatsApp's multi-device feature lets linked devices keep working while your phone is offline. WhatsApp logs out linked devices if the phone isn't used for about 14 days, so open WhatsApp on your phone at least once every couple of weeks.",
  },
  {
    q: "Is it safe? Can my WhatsApp number get banned?",
    a: "Wapnex connects through WhatsApp's linked-device feature rather than Meta's official Business API, so it is not an official Meta product. WhatsApp can restrict any number that sends spam or bulk unsolicited messages, whatever tool is used. To keep your number healthy, use the bot to reply to people who message you first, don't send mass promotional messages, and follow WhatsApp's Terms of Service. If you need officially approved, high-volume broadcast messaging, the WhatsApp Business API is the better fit.",
  },
  {
    q: "How is Wapnex different from WATI, AiSensy or Interakt?",
    a: "WATI, AiSensy and Interakt are built on the official WhatsApp Business API, which involves Meta onboarding, business verification and usage-based messaging charges. Wapnex skips the API entirely: you link your existing number with a QR code and use the AI chatbot for free. It is a simple, free alternative for small businesses that mainly want AI to answer incoming WhatsApp messages.",
  },
  {
    q: "Is Wapnex affiliated with WhatsApp or Meta?",
    a: "No. Wapnex is an independent product and is not affiliated with, endorsed by or sponsored by WhatsApp LLC or Meta Platforms, Inc.",
  },
] as const;
