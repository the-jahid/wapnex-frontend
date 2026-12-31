/** The blog's posts, in the order the index shows them. Their text is in src/app/(main)/blog/_posts. */
export const blog = {
  path: "/blog",
  title: "WhatsApp AI guides for small businesses",
  description:
    "Short answers on using AI on WhatsApp for clinics, salons, real estate, restaurants, trades, shops and schools, plus bookings, leads, costs and Meta's AI.",
};

/** `cta` is the heading of the sign-up panel under the post, when it should name the reader's business. */
export const posts = [
  {
    slug: "meta-business-agent-pricing",
    title: "Meta Business Agent pricing: is it free on WhatsApp?",
    seoTitle: "Meta Business Agent pricing: is it free on WhatsApp?",
    description:
      "Meta Business Agent is free up to a limit Meta doesn’t publish. See the Meta One plan prices, the API cost per message and how to get AI replies with no limit.",
    answer:
      "Meta Business Agent is free in the WhatsApp Business app until you reach a limit, and Meta doesn’t publish how many replies that is. After that you wait for the limit to refresh or pay for a Meta One plan, from $14.99 a month. On the WhatsApp Business API, Meta charges $2 per million tokens, about 4 to 5 cents a message. If you want AI replies without a limit, Wapnex is free on the number you already use, with no Meta API key.",
    category: "Pricing",
    published: "2026-12-31",
    updated: "2026-12-31",
    cover: "Meta One plans from $14.99 to $499 a month next to a robot offering AI replies for $0 with no limit",
    cta: "Get AI replies on WhatsApp with no limit, 100% free",
  },
  {
    slug: "whatsapp-appointment-booking",
    title: "WhatsApp appointment booking: 4 free ways to set it up",
    seoTitle: "WhatsApp appointment booking: 4 free ways to set it up",
    description:
      "Take bookings on WhatsApp for free with an AI agent, a Google Calendar link or both. Steps, a reminder rule and messages to confirm, move and refill visits.",
    answer:
      "You can take appointments on WhatsApp for free in two main ways. Send a booking link, such as Google Calendar’s free booking page, and the customer picks a time. Or let an AI agent answer the question, collect the service, day and time, and send you the request to confirm. Wapnex does the second one free on your existing number, with no Meta API key, and can send a reminder the day before. You can also combine them, so the AI answers first and then sends your link.",
    category: "Bookings",
    published: "2026-12-31",
    updated: "2026-12-31",
    cover: "A customer asks for a dog groom on Friday, the AI collects the details, and the booking request waits for a yes",
    cta: "Take bookings on WhatsApp with AI, 100% free",
  },
  {
    slug: "ai-receptionist-for-salons",
    title: "Free AI receptionist for salons: answer clients while your hands are full",
    seoTitle: "Free AI receptionist for salons, nail bars and spas",
    description:
      "Let AI answer your salon’s WhatsApp: prices, opening hours and appointment requests, day and night. Free setup, instructions to copy and a price comparison.",
    answer:
      "An AI receptionist answers clients while you’re cutting, colouring or doing nails. It shares prices and opening hours, asks what you need to know before an appointment and sends you the request to confirm. Most charge every month: Fresha’s costs $29.95 per location for messages and GlossGenius’s costs $50, both on top of their plans. Wapnex is free and works on the WhatsApp number your clients already message, with no Meta API key. It doesn’t answer phone calls.",
    category: "Salons",
    published: "2026-12-31",
    updated: "2026-12-31",
    cover: "A client asks about balayage at 9:40 PM, and the AI sends the appointment request with a photo to the stylist",
    cta: "Make your salon’s AI receptionist, 100% free",
  },
  {
    slug: "whatsapp-business-multiple-users",
    title: "WhatsApp Business with multiple users: how to share one number",
    seoTitle: "WhatsApp Business multiple users: how to share one number",
    description:
      "Up to five devices can share a WhatsApp Business number for free, and 10 with a paid plan. Set-up steps, house rules to copy and how AI can cut the workload.",
    answer:
      "Yes, several people can use one WhatsApp Business number. The free app works on one phone and up to four linked devices, such as computers or a second phone, and everyone sees the same chats. Up to 10 devices, with chats assigned by name, needs a paid Meta Verified or Meta One plan. If you only need more people because there are too many messages, let AI answer the routine ones. Wapnex does that free, uses one linked place and sends each request to the right person.",
    category: "Teams",
    published: "2026-12-31",
    updated: "2026-12-31",
    cover: "One WhatsApp number shared by a phone, two computers and a robot that sends orders and problems to the right person",
    cta: "Let AI answer the routine messages, 100% free",
  },
  {
    slug: "n8n-whatsapp-ai-agent",
    title: "n8n WhatsApp AI agent: what it costs, what breaks and a no-code way",
    seoTitle: "n8n WhatsApp AI agent: cost, setup and a free no-code way",
    description:
      "An n8n WhatsApp AI agent needs a Meta app, the paid API and a server or plan. See the monthly cost, five things that break it and a free way with a QR code.",
    answer:
      "You can build a WhatsApp AI agent in n8n, but it isn’t free to run. You need a Meta app on the WhatsApp Business API, an AI model, and n8n on your own server or on n8n Cloud, from €20 a month billed yearly. Meta also charges for replies after the first 1,000 a month. Choose n8n if a message has to start a long workflow. If you want AI to answer customers, Wapnex does it free: scan a QR code, with no Meta API key, and let it call n8n only when it needs data.",
    category: "Automation",
    published: "2026-12-31",
    updated: "2026-12-31",
    cover: "Five n8n workflow steps from a Meta app to an AI model, next to a robot and the single QR code that replaces them",
    cta: "Skip the workflow and get a free WhatsApp AI agent",
  },
  {
    slug: "free-wati-alternative",
    title: "Free WATI alternative: what 10 WhatsApp tools really give you for $0",
    seoTitle: "Free WATI alternative: 10 WhatsApp AI tools compared",
    description:
      "WATI has no free plan. See what AiSensy, Interakt, ManyChat, Tidio and others include for $0, what AI replies cost, and which one is free with no limit.",
    answer:
      "WATI has no free plan, only a 7-day trial, and its cheapest plan is $49 a month billed yearly, before Meta’s message fees. Most rivals that say “free” leave something out: AiSensy charges extra for its AI agent, ManyChat’s free plan doesn’t include WhatsApp and Tidio gives you 50 AI conversations once. If you mainly want AI to answer your customers, Wapnex is free on your existing number, with no Meta API key and no limit on replies.",
    category: "Comparison",
    published: "2026-12-26",
    updated: "2026-12-26",
    cover: "A checklist of “free” WhatsApp tools where a 7-day trial, paid AI and no WhatsApp are crossed off, and Wapnex is $0 with no limit",
    cta: "Answer every WhatsApp message with AI, 100% free",
  },
  {
    slug: "whatsapp-business-ai-agent-not-showing",
    title: "WhatsApp Business AI agent not showing? Why, and what to do",
    seoTitle: "WhatsApp Business AI agent not showing? How to fix it",
    description:
      "No AI agent under Tools? Meta offers it only to some businesses. Four things to check, how to ask for access and how to get free AI replies on WhatsApp today.",
    answer:
      "If there is no AI agent under Tools in your WhatsApp Business app, Meta hasn’t offered it to your business yet. WhatsApp says Meta Business Agent is “only available in limited countries to select businesses”, and that this isn’t a problem with your account. You can ask for updates, but there is no date. To get AI replies today, link your number to a free AI agent such as Wapnex with a QR code. There is no waitlist and you need no Meta API key.",
    category: "WhatsApp Business",
    published: "2026-12-26",
    updated: "2026-12-31",
    cover: "A Tools menu with a question mark where the AI agent should be, and a robot offering to answer customers today",
    cta: "Get your WhatsApp AI agent today, 100% free",
  },
  {
    slug: "automate-whatsapp-business-messages-free",
    title: "How to automate WhatsApp Business messages for free",
    seoTitle: "How to automate WhatsApp Business messages for free",
    description:
      "Set up WhatsApp Business greeting, away and quick replies, then add free AI that answers real questions. Steps, templates to copy and what needs the paid API.",
    answer:
      "The WhatsApp Business app has three free automations: a greeting message for new chats, an away message for when you’re closed, and quick replies you pick by typing “/”. They send the same text to everyone and never read the question. To answer real questions, take orders and follow up without typing, add an AI agent. Wapnex does this free on the number you already use, with no Meta API key and no limit on replies.",
    category: "Automation",
    published: "2026-12-26",
    updated: "2026-12-26",
    cover: "A question at 9:15 PM answered by an AI agent, above switches with AI replies on and greeting and away messages off",
    cta: "Automate your WhatsApp replies, 100% free",
  },
  {
    slug: "whatsapp-lead-generation-ai",
    title: "WhatsApp lead generation with AI: from ad click to qualified lead",
    seoTitle: "WhatsApp lead generation with AI: free setup and templates",
    description:
      "Turn ad clicks and links into WhatsApp leads. The first message to use, questions that show who will buy, a follow-up rule and a calculator for missed chats.",
    answer:
      "To generate leads on WhatsApp, give people one tap to message you (an ad that clicks to WhatsApp, a wa.me link or a QR code), answer within minutes, ask three or four questions that show who is ready to buy, and follow up once with those who go quiet. An AI agent can do everything after the tap, day and night, and send you only the leads that fit. Wapnex does this free on your existing number, with no Meta API key, so you pay only for your ads.",
    category: "Leads",
    published: "2026-12-26",
    updated: "2026-12-26",
    cover: "An ad for a trip to Bali opens a chat, the AI asks for the date, and the owner gets a hot lead with the budget",
    cta: "Qualify your WhatsApp leads with AI, 100% free",
  },
  {
    slug: "ai-receptionist-for-tradesmen",
    title: "Free AI receptionist for tradesmen: win the job while you’re on another",
    seoTitle: "Free AI receptionist for tradesmen, plumbers, electricians",
    description:
      "Let AI answer WhatsApp enquiries while you’re on a job. It asks for the postcode and photos and sends you the details. Free setup, scripts and price comparison.",
    answer:
      "An AI receptionist answers new enquiries while you’re on a job, asks for the postcode, the problem and photos, and sends you a short summary. Most of them answer phone calls and cost from £29 a month. Wapnex works on WhatsApp instead, and it’s free: customers message your normal number, the AI replies in seconds with no Meta API key needed, and you confirm the jobs you want. It doesn’t answer phone calls, so use your voicemail greeting to send missed callers to WhatsApp.",
    category: "Trades",
    published: "2026-12-26",
    updated: "2026-12-26",
    cover: "A robot in a hard hat answers a customer’s photo of a leak and sends the job request to the plumber’s WhatsApp",
    cta: "Make your free AI receptionist for WhatsApp",
  },
  {
    slug: "whatsapp-ai-receptionist-for-clinics",
    title: "How to set up a free WhatsApp AI receptionist for your clinic",
    seoTitle: "Free WhatsApp AI receptionist for clinics and doctors",
    description:
      "Let AI answer your clinic’s WhatsApp 24/7: timings, fees, doctors and appointment requests. What to automate, what it must never say, and a prompt to copy.",
    answer:
      "A WhatsApp AI receptionist answers the questions your front desk gets all day, such as timings, fees, which doctor is in and how to find you, and collects appointment requests with the patient’s name, age and preferred time. Your staff confirm the slot. It must never diagnose or suggest medicines, and it should hand emergencies and complaints to a person. With Wapnex you can set one up for free on your clinic’s existing number by scanning a QR code, with no Meta API key.",
    category: "Clinics",
    published: "2026-12-21",
    updated: "2026-12-21",
    cover: "A patient asks a clinic on WhatsApp for an appointment, and the AI sends the request to the front desk",
    cta: "Make your clinic’s WhatsApp AI receptionist, 100% free",
  },
  {
    slug: "whatsapp-ai-agent-for-real-estate",
    title: "WhatsApp AI agent for real estate: reply to every lead in seconds",
    seoTitle: "WhatsApp AI agent for real estate: free setup and templates",
    description:
      "Answer property enquiries on WhatsApp in seconds, day and night. The questions that qualify buyers, brochure sending, follow-up rules and copy-paste templates.",
    answer:
      "A WhatsApp AI agent for real estate replies to a property enquiry within seconds, asks what you would ask (buy or rent, area, budget, size, when they want to move and how they will pay), sends the brochure or floor plan and passes serious buyers to you with their details. Speed matters: Harvard Business Review found that firms that tried to contact a lead within an hour were nearly 7 times as likely to qualify it as firms that waited an hour longer. Wapnex does this free on your existing number, with no Meta API key.",
    category: "Real estate",
    published: "2026-12-21",
    updated: "2026-12-21",
    cover: "A late-night property enquiry on WhatsApp answered in seconds, next to the lead details the agent receives",
    cta: "Make your real estate WhatsApp AI agent, 100% free",
  },
  {
    slug: "whatsapp-ordering-system-for-restaurants",
    title: "WhatsApp ordering system for restaurants: no commission on direct orders",
    seoTitle: "WhatsApp ordering system for restaurants: 0% commission",
    description:
      "Delivery apps keep 15 to 30% of each order. See what Zomato, Swiggy, Uber Eats and DoorDash charge, work out your commission and take direct orders on WhatsApp.",
    answer:
      "A WhatsApp ordering system lets regular customers order from your restaurant in a chat. The AI sends the menu, takes the items, address and payment method, reads the order back and saves it once the customer says yes. Delivery apps keep about 15 to 30% of each order they bring you, while a direct WhatsApp order pays no commission, though you deliver it yourself. Wapnex does this free on your restaurant’s own number, with no Meta API key.",
    category: "Restaurants",
    published: "2026-12-21",
    updated: "2026-12-21",
    cover: "A biryani order taken on WhatsApp next to a bill where the delivery app’s 25% commission is crossed out",
    cta: "Take direct orders on WhatsApp with AI, 100% free",
  },
  {
    slug: "whatsapp-ai-agent-for-ecommerce",
    title: "WhatsApp AI agent for e-commerce: answer buyers and take orders 24/7",
    seoTitle: "WhatsApp AI agent for e-commerce: free for online sellers",
    description:
      "Sell on WhatsApp without typing every reply. The AI answers price, size and delivery questions, reads screenshots and voice notes, and takes COD orders, free.",
    answer:
      "A WhatsApp AI agent for an online store answers what buyers ask before they order, such as price, sizes, stock, delivery time and cash on delivery, from your own product list. It sends product photos, understands screenshots and voice notes, takes the order with a full address and saves it once the buyer confirms. You check the payment and ship. Wapnex does this free on your existing WhatsApp number, with no Meta API key and no limit on replies.",
    category: "E-commerce",
    published: "2026-12-21",
    updated: "2026-12-21",
    cover: "A buyer sends a product screenshot asking the price, and the AI replies with the price, sizes and cash on delivery",
    cta: "Make your store’s WhatsApp AI agent, 100% free",
  },
  {
    slug: "whatsapp-chatbot-for-schools-and-coaching",
    title: "WhatsApp chatbot for schools and coaching centres: answer every enquiry",
    seoTitle: "WhatsApp chatbot for education: admission enquiries, free",
    description:
      "Parents ask about fees, batches and timings at all hours. A free WhatsApp AI answers from your prospectus, sends the brochure and never promises ranks.",
    answer:
      "A WhatsApp chatbot for a school or coaching centre answers what parents and students ask before they enrol, such as fees, batches, timings, eligibility and location, from your own prospectus. It sends the brochure, collects the student’s details for a counselling call or campus visit, and follows up with families who went quiet. It must never promise ranks or marks, which India’s 2024 coaching guidelines forbid. Wapnex does this free on your existing number, with no Meta API key.",
    category: "Education",
    published: "2026-12-21",
    updated: "2026-12-21",
    cover: "A parent asks about NEET course fees on WhatsApp, and the AI replies with the fee, the start date and the brochure",
    cta: "Make your admissions WhatsApp chatbot, 100% free",
  },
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

/** "21 December 2026", or in the reader's language, such as pt-BR: "21 de dezembro de 2026". */
export function formatDate(date: string, locale = "en-GB") {
  return new Date(date).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}
