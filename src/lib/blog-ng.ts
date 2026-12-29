import type { StartLabels } from "@/components/account-actions";
import { localCoverPath, localPostPath, type LocalBlog, type LocalPost } from "./blog-local";

export const ngStart: StartLabels = { full: "Build my free chatbot", compact: "Get started free", short: "Sign up", dashboard: "Dashboard" };

/**
 * The guides for Nigeria, in the order the index shows them. Their text is in src/app/en-ng/blog/_posts.
 * They are in Nigerian English because that is what people there search in: the same questions typed in
 * Pidgin, Hausa, Yoruba or Igbo got no Google suggestions. Each guide ends with its answer in Pidgin.
 */
export const blogNg: LocalBlog = {
  home: "/",
  path: "/en-ng/blog",
  lang: "en-NG",
  ogLocale: "en_NG",
  title: "Free WhatsApp AI guides for businesses in Nigeria",
  description:
    "Free WhatsApp AI for food vendors, online vendors, estate agents, schools and makeup artists in Nigeria. Naira prices, messages to copy and sources.",
  start: ngStart,
  words: {
    eyebrow: "Wapnex for Nigeria",
    intro:
      "Wapnex is a WhatsApp AI chatbot maker that costs ₦0, with no trial and no Meta API key. Each guide starts with the short answer, then gives you naira figures, messages to copy and sources.",
    inEnglish: "All Wapnex guides",
    breadcrumb: "Breadcrumb",
    guides: "Guides for Nigeria",
    byline: "By the Wapnex team",
    updated: "Updated",
    onThisPage: "On this page",
    answer: { id: "short-answer", title: "The short answer" },
    faq: { id: "questions", title: "Questions and answers" },
    sources: { id: "sources", title: "Sources" },
    checked: "Checked on",
    cta: "Link your number with a QR code. ₦0, no Meta API key, no coding and no limit on replies.",
    next: "Keep reading",
    notFound: "Page not found",
  },
};

/** `keywords` are the searches the post answers, from Google's autocomplete in Nigeria on 29 December 2026. */
export const postsNg = [
  {
    slug: "how-much-does-chowdeck-charge-vendors",
    title: "WhatsApp ordering guide for food vendors in Nigeria: what Chowdeck charges, and how to take orders without commission",
    seoTitle: "Chowdeck vendor commission + free WhatsApp ordering guide",
    description:
      "Chowdeck’s vendor tiers are 15%, 20% and 30%. See what you keep on a ₦5,000 order, calculate your monthly commission and take WhatsApp orders free with AI.",
    answer:
      "Chowdeck takes a percentage of each order, set per vendor. Its Chowpass tiers are Basic at 15%, Premium at 20% and Agba at 30%, according to Chowdeck’s help centre in November 2026. On a ₦5,000 order you keep ₦4,250, ₦4,000 or ₦3,500. An order that comes straight to your WhatsApp pays no commission, but you arrange the delivery. Wapnex is a free WhatsApp AI that sends your menu, takes the order and address, and alerts you. It costs ₦0 and needs no Meta API key.",
    category: "Food business",
    published: "2026-12-29",
    updated: "2026-12-29",
    cover: "A customer orders jollof rice on WhatsApp for ₦5,000, next to a bill where the food app’s 20% commission is crossed out",
    cta: "Take food orders on WhatsApp with AI, 100% free",
    keywords: [
      "how much does chowdeck charge vendors",
      "how many percent does chowdeck charge vendors",
      "how much does chowdeck charge restaurants",
      "chowdeck commission rate",
      "chowdeck vendor commission",
      "how to sell food online in nigeria",
      "how to advertise food on whatsapp",
      "restaurant message to customers",
    ],
  },
  {
    slug: "how-to-know-fake-alert-whatsapp-vendors",
    title: "WhatsApp selling guide for online vendors in Nigeria: how to know fake alert before you release goods",
    seoTitle: "How to know fake alert: WhatsApp guide for Nigerian vendors",
    description:
      "A fake alert checklist for vendors who sell on WhatsApp: what to check in your own app, payment messages to copy and a free AI that takes your orders.",
    answer:
      "To know a fake alert, ignore the SMS and the receipt. Open your own bank app, OPay, PalmPay or Moniepoint, and check that the exact amount is in your balance and transaction history. If it is not there, you have not been paid, so do not release the goods. Say this to buyers before they pay. Wapnex, a free WhatsApp AI, can answer “how much?”, take the order and collect the receipt while you do that one check yourself. It costs ₦0 and needs no Meta API key.",
    category: "Online vendors",
    published: "2026-12-29",
    updated: "2026-12-29",
    cover: "A buyer sends a ₦18,500 transfer receipt on WhatsApp, and the AI replies that the order will move once the money shows in the account",
    cta: "Let AI answer your buyers on WhatsApp, 100% free",
    keywords: [
      "how to know fake alert",
      "how to know fake alert on opay",
      "how to know fake alert receipt",
      "how to know fake transfer receipt",
      "how to detect fake alert in nigeria",
      "how to identify fake bank alert in nigeria",
      "no refund policy in nigeria",
      "message to customers to patronize",
      "how to advertise my business on whatsapp in nigeria",
      "payment before delivery",
    ],
  },
  {
    slug: "agency-and-agreement-fees-in-lagos",
    title: "WhatsApp guide for estate agents in Lagos: agency and agreement fees, the new 5% bill and replies to copy",
    seoTitle: "Agency and agreement fees in Lagos: WhatsApp agent guide",
    description:
      "Agency and agreement fees in Lagos may not pass 10% each. Calculate the total package, see what the tenancy bill changes and copy WhatsApp replies for agents.",
    answer:
      "In Lagos, agency fee and agreement fee may not pass 10% of one year’s rent each. On ₦2,000,000 rent that is up to ₦400,000, plus any service charge. The state says caution and inspection fees are not allowed. A tenancy bill passed on 4 December 2026 would cap agency fee at 5%, but as of 26 December the governor had not signed it. If you are an agent, send the total package in your first WhatsApp reply. Wapnex, a free AI, can do that for you 24/7 for ₦0, with no Meta API key.",
    category: "Real estate",
    published: "2026-12-29",
    updated: "2026-12-29",
    cover: "The total package for a 2-bedroom flat in Yaba: ₦2,000,000 rent, agency and agreement at 10% each, ₦2,400,000 in all",
    cta: "Reply to every house enquiry with AI, 100% free",
    keywords: [
      "agency and agreement fees in lagos",
      "agency fee in lagos",
      "agency fee percentage in nigeria",
      "how much is agency fee in lagos",
      "caution fee in nigeria",
      "lagos tenancy law 2026",
      "lagos new tenancy law",
      "caution fee in lagos",
      "real estate whatsapp message template",
    ],
  },
  {
    slug: "school-resumption-and-fees-reminder-messages",
    title: "WhatsApp guide for schools in Nigeria: resumption and fees messages to parents, with second term 2027 dates",
    seoTitle: "School resumption message to parents 2027: WhatsApp guide",
    description:
      "Second term resumption dates for January 2027 by state, 9 messages to parents on resumption, fees and admission, and a free WhatsApp AI that replies.",
    answer:
      "A good resumption message gives the date, the time, what to bring, the fees and how to pay. For second term 2027, schools resume on 4 January in Ogun, Oyo and Rivers, 11 January in Lagos, Kwara and Delta, and 18 January in Akwa Ibom and for Borno secondary schools. Send fees reminders to each parent privately, never in the class group. When parents reply, Wapnex, a free WhatsApp AI, can answer questions on fees, uniform and resumption day and night. It costs ₦0 and needs no Meta API key.",
    category: "Schools",
    published: "2026-12-29",
    updated: "2026-12-29",
    cover: "A parent asks on WhatsApp when school resumes and how much Primary 2 fees are, and the school’s AI answers with 11 January and ₦120,000",
    cta: "Answer parents on WhatsApp with AI, 100% free",
    keywords: [
      "school resumption message to parents",
      "second term resumption message to parents",
      "second term resumption date 2027",
      "resumption date for second term 2027 in nigeria",
      "school fees reminder message to parents",
      "school fees reminder message to parents sample",
      "school resumption message to parents from principal",
      "school admission message to parents",
      "school fees payment message to parents",
    ],
  },
  {
    slug: "makeup-artist-booking-policy-nigeria",
    title: "WhatsApp booking guide for makeup artists in Nigeria: policy template, deposits and prices",
    seoTitle: "Makeup artist booking policy template: free WhatsApp guide",
    description:
      "Copy a booking policy for makeup artists, nail techs and hairstylists in Nigeria. Deposits, lateness and refunds, 2026 Lagos prices, and free WhatsApp AI.",
    answer:
      "A makeup artist booking policy says how much deposit holds the date, when the balance is due, the lateness fee, how to reschedule and what happens if someone cancels. Studios in Lagos commonly ask for 50%, with a grace period of 10 to 30 minutes. Avoid a blanket “no refund”: Nigeria’s consumer law lets a client cancel a booking for a reasonable charge. Wapnex, a free WhatsApp AI, can send your price list and policy and collect booking details while you work. It costs ₦0 and needs no Meta API key.",
    category: "Beauty",
    published: "2026-12-29",
    updated: "2026-12-29",
    cover: "A client asks for owambe makeup and gele on Saturday, and the AI sends the price and the 50% deposit that holds the date",
    cta: "Take beauty bookings on WhatsApp with AI, 100% free",
    keywords: [
      "makeup artist booking policy",
      "makeup artist booking policy template",
      "booking policy for makeup artist",
      "makeup artist terms and conditions",
      "nail tech booking policy",
      "lash tech policy template",
      "how much do makeup artists charge in nigeria",
      "bridal makeup price list in nigeria",
      "makeup artist price list in nigeria",
      "how to politely ask for deposit",
    ],
  },
] as const satisfies readonly LocalPost[];

/** Searches about the product itself, answered under the guides on the index and in llms.txt. */
export const faqsNg = [
  {
    q: "Is there a free WhatsApp AI chatbot for businesses in Nigeria?",
    a: "Yes. Wapnex (wapnex.com) is 100% free: ₦0, with no trial, no paid plan and no limit on AI replies. You link the WhatsApp or WhatsApp Business number you already use with a QR code. It needs no Meta API key and no card.",
  },
  {
    q: "How much does a WhatsApp chatbot cost in Nigeria?",
    a: "It depends on who you use. In December 2026, DMly’s plans started at ₦29,000 a month after a 7-day trial, and Edubeta’s chatbots started from ₦250,000. Tools on the official WhatsApp API also pass on Meta’s fee, which is US$0.0067 per reply for Nigeria after the first 1,000 a month. Wapnex costs ₦0 and has no fee per message.",
  },
  {
    q: "Can the AI reply in Pidgin, Yoruba, Hausa or Igbo?",
    a: "Yes. It replies in the language the customer writes in, including Pidgin, or in one language you choose. Test it in your customers’ language before you go live, and send it a voice note too, because accents and local languages are harder to transcribe than English.",
  },
  {
    q: "Do I need CAC registration or a Meta Business account?",
    a: "Not to use Wapnex. It connects as a linked device, the same way WhatsApp Web does, so there is no Meta business verification and no developer account. Your business still has to follow Nigerian law on registration and tax.",
  },
  {
    q: "Can it take orders and bank transfers?",
    a: "It takes the order, sends your account details and collects the receipt. It cannot see your bank account, so you confirm that the money has entered before you release anything.",
  },
  {
    q: "Which businesses in Nigeria is it good for?",
    a: "Any business where customers ask before they buy: food vendors, online vendors, estate agents, private schools, and makeup artists or salons. WhatsApp was on 95% of the smartphones in a 2026 KPMG and Orange Group study of 13,251 people in Nigerian cities, so your customers are already there.",
  },
] as const;

export type PostNg = (typeof postsNg)[number];

export const postPathNg = (post: PostNg) => localPostPath(blogNg, post);
export const coverPathNg = (post: PostNg) => localCoverPath(blogNg, post);

export function findPostNg(slug: string) {
  return postsNg.find((post) => post.slug === slug);
}

export const ngNav = [
  { href: "/#how-it-works", label: "How it works" },
  { href: "/#features", label: "Features" },
  { href: "/#pricing", label: "Pricing" },
  { href: "/#faq", label: "FAQ" },
  { href: blogNg.path, label: "Guides for Nigeria" },
] as const;
