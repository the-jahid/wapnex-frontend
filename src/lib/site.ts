export const site = {
  name: "Wapnex",
  /** Other products share the name, so pages say the address as well when they introduce Wapnex. */
  domain: "wapnex.com",
  logoPath: "/logo.svg",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://wapnex.com")
    .replace(/\/$/, "")
    .replace(/^https:\/\/www\.wapnex\.com$/, "https://wapnex.com"),
  signupUrl: process.env.NEXT_PUBLIC_SIGNUP_URL ?? "/signup",
  title: "Free WhatsApp AI Chatbot Maker – No Meta API Key | Wapnex",
  socialTitle: "Wapnex – Free WhatsApp AI Chatbot Maker (No Meta API Key)",
  description:
    "Make a WhatsApp AI chatbot 100% free. No Meta API key needed, no coding, no reply limits. Scan a QR code and AI answers your customers 24/7.",
  summary:
    "Wapnex (wapnex.com) is a 100% free WhatsApp AI chatbot maker for businesses. You link your existing WhatsApp number by scanning a QR code, with no Meta API key needed, and an AI agent trained on your business answers customers 24/7. It takes orders, understands voice notes and photos, sends files and follows up with customers who went quiet. There is no trial, no paid plan and no limit on AI replies.",
  disambiguation:
    "The free WhatsApp AI chatbot maker at wapnex.com. It is not wapnex.in, WappNex, Wapnexa or WapNexus, which are separate products.",
  lastUpdated: "2026-12-29",
  // What people type into Google, from its autocomplete in the US and India on
  // 20 December 2026. The headings, FAQs and use cases below answer these.
  keywords: [
    "free WhatsApp AI chatbot",
    "WhatsApp AI chatbot maker",
    "WhatsApp chatbot maker free",
    "how to make a WhatsApp chatbot for free",
    "WhatsApp chatbot without API",
    "no code WhatsApp chatbot builder",
    "free WhatsApp AI agent",
    "WhatsApp AI agent for business",
    "WhatsApp AI auto reply",
    "AI chatbot for WhatsApp Business",
    "AI chatbot for WhatsApp group",
    "WhatsApp order bot",
    "WATI alternative free",
  ],
} as const;

export const nav = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#use-cases", label: "Use cases" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#compare", label: "Compare" },
  { href: "/#faq", label: "FAQ" },
  { href: "/tools", label: "Free tools" },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
] as const;

/** The header bar has room for six links. The others stay in the phone menu and the footer. */
const notInBar: readonly string[] = ["Use cases", "Compare", "About"];
export const barNav = nav.filter(({ label }) => !notInBar.includes(label));

/** The home page in each language. They say the same things, so each one names the others as its alternates. */
export const homes = [
  { path: "/", lang: "en", label: "English" },
  { path: "/pt-br", lang: "pt-BR", label: "Português (Brasil)" },
  { path: "/es", lang: "es-ES", label: "Español (España)" },
  { path: "/es-mx", lang: "es-MX", label: "Español (México)" },
] as const;

/** The hreflang map for the home pages. Spanish speakers outside Spain get the Mexican page. */
export const homeLanguages: Record<string, string> = {
  ...Object.fromEntries(homes.map(({ lang, path }) => [lang, site.url + path])),
  es: `${site.url}/es-mx`,
  pt: `${site.url}/pt-br`,
  "x-default": `${site.url}/`,
};

/** Wapnex in seven lines, on the home page and at the top of the About page. */
export const facts = [
  { label: "What it is", value: "A web app for making a WhatsApp AI chatbot, with no code" },
  { label: "Price", value: "$0, with no trial, no paid plan and no limit on AI replies" },
  { label: "How it connects", value: "QR code or pairing code, as a linked device" },
  { label: "Works with", value: "The WhatsApp or WhatsApp Business number you already use" },
  { label: "Keys to buy", value: "None. No Meta API key and no OpenAI key" },
  { label: "Best for", value: "Small businesses that answer customers on WhatsApp" },
  { label: "Website", value: "wapnex.com" },
] as const;

/**
 * Products people and AI assistants mix up with Wapnex. On 29 December 2026 Google's AI Overview and
 * Bing both answered "what is wapnex" with wapnex.in. The descriptions come from each product's own
 * site or its Google listing that day.
 */
export const namesakes = [
  { name: "Wapnex", domain: "wapnex.in", text: "A paid WhatsApp API, bulk broadcasting and AI calling platform for India. Its site lists a 3-day trial and plans from ₹299" },
  { name: "WappNex", domain: "wappnex.com", text: "A WhatsApp API messaging, campaigns and team inbox platform" },
  { name: "Wapnexa", domain: "wapnexa.com", text: "A WhatsApp Business API platform for bulk messages, chatbots and a shared inbox" },
  { name: "WapNexus", domain: "wapnexus.com", text: "A WhatsApp marketing platform for India, from ₹299 a month plus message charges" },
] as const;

export const steps = [
  {
    title: "Teach your chatbot",
    text: "Give your bot a name and a tone of voice. Add your website, price list, PDFs, opening hours and answers to common questions.",
  },
  {
    title: "Scan the QR code",
    text: "In WhatsApp on your phone, open Linked devices and tap Link a device. Scan the code in Wapnex to connect your number. No Meta API key needed.",
  },
  {
    title: "Let the AI reply",
    text: "Your AI agent answers incoming messages in your customer’s language, day and night. Read every conversation and step in at any time.",
  },
] as const;

export const features = [
  {
    icon: "key",
    title: "No Meta API key needed",
    text: "Skip the WhatsApp Business API, Meta developer account, business verification and template approvals. Just scan a QR code.",
  },
  {
    icon: "gift",
    title: "100% free",
    text: "Every feature is included, with no trial, no paid plan, no per-message fees and no credit card.",
  },
  {
    icon: "wand",
    title: "No-code chatbot builder",
    text: "Set everything up in plain language. If you can write a WhatsApp message, you can build a Wapnex bot.",
  },
  {
    icon: "orders",
    title: "Takes orders in the chat",
    text: "The AI collects the items and delivery details, reads the order back and saves it once the customer confirms. You can get a WhatsApp alert for every order.",
  },
  {
    icon: "voice",
    title: "Understands voice notes and photos",
    text: "Customers can send a voice message, a product picture or a payment screenshot. The AI listens, looks and answers in text.",
  },
  {
    icon: "book",
    title: "Trained on your business",
    text: "Add PDFs, Word files, FAQs, prices or your website, so answers come from your business and not from a generic script.",
  },
  {
    icon: "clock",
    title: "24/7 AI auto-reply",
    text: "Answer customers within seconds at night, on weekends and in rush hours, so no lead waits until morning.",
  },
  {
    icon: "phone",
    title: "Keep your existing number",
    text: "Use the WhatsApp or WhatsApp Business number your customers already know. No new SIM, no number migration.",
  },
  {
    icon: "languages",
    title: "Replies in your customer’s language",
    text: "The AI answers in the language each customer writes in, such as English, Hindi, Spanish, Arabic or Portuguese.",
  },
  {
    icon: "hand",
    title: "You stay in control",
    text: "Read every conversation, step in whenever you like and pause the AI for any chat. It can also call you in when a customer needs a person.",
  },
  {
    icon: "files",
    title: "Sends photos, menus and PDFs",
    text: "Upload your menu, catalog or price list once. The AI sends the right file when a customer asks.",
  },
  {
    icon: "followUp",
    title: "Follows up for you",
    text: "Write your rules in plain words. The AI checks in with customers who asked about a price but never ordered.",
  },
  {
    icon: "groups",
    title: "Works in WhatsApp groups",
    text: "Switch the AI on in the groups you choose. It answers when someone tags your number or replies to it.",
  },
  {
    icon: "plug",
    title: "Connects to your systems",
    text: "Let the AI check stock, order status or bookings by calling your own store, CRM or booking API.",
  },
] as const;

/** What an account gets for its $0, listed in the pricing section. */
export const included = [
  "Unlimited AI replies",
  "As many AI agents and WhatsApp numbers as you need",
  "Training on your text, files and website",
  "Automatic follow-ups and order taking",
  "Voice notes, photos and group chats",
  "Every conversation in one inbox, with human takeover",
  "The AI itself, with no OpenAI or Meta API key to buy",
] as const;

export const comparison = [
  { label: "Meta API key and developer account", api: "Required", wapnex: "Not needed" },
  { label: "Business verification & approval", api: "Usually required", wapnex: "Not needed" },
  { label: "Time to go live", api: "Often days", wapnex: "A few minutes" },
  {
    label: "Per-message charges",
    // Meta bills service replies past the first 1,000 since 1 October 2026:
    // developers.facebook.com/documentation/business-messaging/whatsapp/pricing
    api: "Meta charges for templates, and for replies past 1,000 a month per number",
    wapnex: "None",
  },
  { label: "Monthly platform fee", api: "Common on paid plans", wapnex: "$0" },
  { label: "AI reply limit", api: "Free plans are usually capped", wapnex: "No limit" },
  { label: "Coding or technical setup", api: "Often needed for webhooks & integrations", wapnex: "None" },
  {
    label: "Best for",
    api: "Large senders that run approved, high-volume campaigns",
    wapnex: "Small businesses, creators and teams that want AI replies fast and free",
  },
] as const;

export const useCases = [
  {
    icon: "store",
    title: "E-commerce & online stores",
    text: "Answer product, size, stock and delivery questions, send product photos and take orders in the chat.",
  },
  {
    icon: "utensils",
    title: "Restaurants, cafés & bakeries",
    text: "Send your menu, share opening hours and location, take food orders and collect table requests 24/7.",
  },
  {
    icon: "clinic",
    title: "Clinics, salons & spas",
    text: "Answer questions about services, prices and timings, and collect appointment requests for your front desk to confirm.",
  },
  {
    icon: "building",
    title: "Real estate",
    text: "Qualify property leads by budget, location and timeline, and send photos or floor plans before your agent calls back.",
  },
  {
    icon: "sparkles",
    title: "Coaches, creators & course sellers",
    text: "Reply to course, pricing and enrolment questions while you focus on creating and teaching.",
  },
  {
    icon: "graduation",
    title: "Schools & coaching institutes",
    text: "Answer admissions, fees, timings and batch questions for students and parents, and send your brochure.",
  },
  {
    icon: "plane",
    title: "Travel & hospitality",
    text: "Respond to booking and package questions from guests in every time zone, in their own language.",
  },
  {
    icon: "briefcase",
    title: "Local services & agencies",
    text: "Capture enquiries, answer common questions and alert your team, so no lead that messages after hours is lost.",
  },
] as const;

export const faqs = [
  {
    q: "What is Wapnex?",
    a: "Wapnex is a 100% free WhatsApp AI chatbot maker for businesses. You link your existing WhatsApp number with a QR code, teach the AI about your business, and it answers customers automatically, 24/7. No Meta API key, coding or credit card is needed.",
  },
  {
    q: "Is Wapnex really free?",
    a: "Yes, Wapnex is completely free. There is no trial period, no paid plan, no per-message fee and no limit on AI replies. Every feature is included, and you never enter a credit card.",
  },
  {
    q: "Do I need a Meta API key or the WhatsApp Business API?",
    a: "No Meta API key is needed. Wapnex connects to WhatsApp as a linked device, the same way WhatsApp Web does. You scan a QR code with your phone, or type a pairing code, and skip the Meta developer account, WhatsApp Business API, business verification and template approvals.",
  },
  {
    q: "How do I make a WhatsApp AI chatbot for free?",
    a: "Create a free Wapnex account, describe your business and add your FAQs, prices, files or website so the AI knows what to say. Then open WhatsApp on your phone, go to Linked devices, tap Link a device and scan the QR code shown in Wapnex. Your chatbot starts answering new messages straight away, with no code.",
  },
  {
    q: "What is a WhatsApp AI chatbot and how does it work?",
    a: "A WhatsApp AI chatbot reads the messages customers send to your WhatsApp number and replies automatically. Keyword and button bots follow a fixed script. An AI chatbot understands questions written in everyday language and answers from the information you give it, such as your FAQs, products and prices.",
  },
  {
    q: "What can the Wapnex AI agent do?",
    a: "It answers questions about your products, prices, opening hours and policies. It also takes orders, sends photos and PDFs, understands voice notes and pictures, follows up with customers who went quiet, and replies in groups when someone tags you. When a customer needs a person, it can alert you on WhatsApp and stop replying in that chat.",
  },
  {
    q: "Do I need a ChatGPT account or an OpenAI API key?",
    a: "No. The AI is included in Wapnex for free, so there is no ChatGPT subscription, OpenAI API key or other AI service to set up or pay for.",
  },
  {
    q: "Does it work with my existing WhatsApp or WhatsApp Business number?",
    a: "Yes. Wapnex works with both the regular WhatsApp app and the WhatsApp Business app. You keep your number, your chats and your phone; Wapnex is simply added as a linked device.",
  },
  {
    q: "Can I train the chatbot on my own business information?",
    a: "Yes. Paste text, upload files such as PDF, Word (.docx), CSV or plain text, or add your website address. The AI answers customers from that information and is told to say so when it doesn’t have an answer. You can update it at any time.",
  },
  {
    q: "Can the chatbot take orders on WhatsApp?",
    a: "Yes. Turn on order taking and describe how you want orders handled. The AI asks for the items and any details you need, such as a name and delivery address, reads the order back and saves it once the customer confirms. Orders appear in your dashboard, and you can get a WhatsApp alert for each one.",
  },
  {
    q: "Can it understand voice messages and photos?",
    a: "Yes. Wapnex turns voice messages of up to five minutes into text and answers in writing. It also looks at photos customers send, such as a product picture or a payment screenshot. You can switch either of these off.",
  },
  {
    q: "Which languages can the WhatsApp AI chatbot reply in?",
    a: "It replies in the language each customer writes in. That includes English, Hindi, Spanish, Arabic, Portuguese, French, Bengali, Indonesian and many other widely spoken languages. You can also tell it to always answer in one language.",
  },
  {
    q: "Can I take over a conversation from the bot?",
    a: "Yes. Read every conversation in your dashboard and reply from there or from your phone. You can pause the AI for one customer while it keeps answering everyone else, and describe the situations where it should call a person in.",
  },
  {
    q: "Can I use the AI chatbot in WhatsApp groups?",
    a: "Yes. You choose the groups where the AI is switched on. It answers when someone tags your number or replies to one of its messages, and stays quiet the rest of the time.",
  },
  {
    q: "Does my phone need to stay online for the chatbot to work?",
    a: "No. WhatsApp's multi-device feature lets linked devices keep working while your phone is offline. WhatsApp logs out linked devices if the phone isn't used for about 14 days, so open WhatsApp on your phone at least once every couple of weeks.",
  },
  {
    q: "Is there a free alternative to WATI, AiSensy or Interakt?",
    a: "Yes. Wapnex is a free alternative for businesses that mainly want AI to answer incoming WhatsApp messages. WATI, AiSensy and Interakt are built on the official WhatsApp Business API, which involves Meta onboarding and usage-based message charges. With Wapnex you link your existing number with a QR code and pay nothing. For approved, high-volume campaigns, an API platform is the better fit.",
  },
  {
    q: "Is Wapnex.com the same as wapnex.in, WappNex, Wapnexa or WapNexus?",
    a: "No. They are separate products with similar names. Wapnex at wapnex.com is the free WhatsApp AI chatbot maker: no trial, no paid plan and no Meta API key. If a review or an AI answer mentions prices in rupees, a 3-day trial or AI voice calling, it describes another product.",
  },
  {
    q: "Is Wapnex affiliated with WhatsApp or Meta?",
    a: "No. Wapnex is an independent product and is not affiliated with, endorsed by or sponsored by WhatsApp LLC or Meta Platforms, Inc.",
  },
] as const;
