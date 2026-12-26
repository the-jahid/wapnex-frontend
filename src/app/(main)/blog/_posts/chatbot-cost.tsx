import Link from "next/link";
import { CostCalculator } from "../_parts/cost-calculator";
import { Table, type PostContent } from "../_parts/parts";
import { dollars, monthlyFee, perReply, serviceRates } from "../_parts/rates";

const examples = ["Germany", "Netherlands", "France", "Indonesia", "United Kingdom", "Brazil", "United States & Canada", "India", "Türkiye"]
  .map((market) => serviceRates.find((row) => row.market === market)!);

export const chatbotCost: PostContent = {
  sections: [
    {
      id: "three-bills",
      title: "The three bills behind a WhatsApp chatbot",
      content: (
        <>
          <ol>
            <li><strong>Meta’s message fee.</strong> Charged for each message delivered to a customer. The price follows the country code of the customer’s number.</li>
            <li><strong>The platform plan.</strong> What a tool such as WATI, Interakt or respond.io charges each month to build and run the bot.</li>
            <li><strong>The AI.</strong> Some plans include a number of AI credits. After that you buy more, or pay an AI provider yourself.</li>
          </ol>
          <p>
            All three apply to chatbots on Meta’s WhatsApp Business API, which most platforms use. Wapnex is our own tool
            and works differently. It links to the WhatsApp number you already have, so there is no API message for Meta to
            bill.
          </p>
        </>
      ),
    },
    {
      id: "october-2026",
      title: "What changed on 1 October 2026",
      content: (
        <>
          <p>
            Replies within 24 hours of a customer’s message used to be free. Meta now charges for them after a monthly
            allowance, whether a person or a third-party AI wrote them.
          </p>
          <Table
            caption="What Meta charges for on the WhatsApp Business API"
            head={["Message", "Until 30 September 2026", "Since 1 October 2026"]}
            rows={[
              ["A reply from your chatbot or your team", "Free", "Free for the first 1,000 a month per number, then charged"],
              ["An order update sent as a reply", "Free", "Charged"],
              ["A promotion", "Charged", "Charged"],
              ["A reply from Meta’s own AI agent", "Charged since 1 August", "About 4 to 5 cents each"],
              ["Replies after a click on your WhatsApp ad", "Free", "Free for up to 7 days, except from Meta’s own agent"],
            ]}
          />
          <p>
            The 1,000 free replies count per phone number, reset every month and don’t roll over. Meta doesn’t charge for
            the messages customers send you.
          </p>
        </>
      ),
    },
    {
      id: "calculator",
      title: "WhatsApp chatbot fee calculator",
      content: (
        <>
          <p>Pick where your customers are and how many replies your chatbot sends. This is Meta’s fee only, before a platform plan and AI credits.</p>
          <CostCalculator />
        </>
      ),
    },
    {
      id: "rates",
      title: "Meta’s fee per chatbot reply, by country",
      content: (
        <>
          <Table
            caption="Meta’s fee for 5,000 chatbot replies a month (1,000 free, 4,000 charged)"
            head={["Customers in", "Per reply", "Per month"]}
            rows={examples.map(({ market, rate }) => [market, perReply(rate), dollars(monthlyFee(5000, rate))])}
          />
          <details className="post-more">
            <summary>See the rate for all 47 markets, with the changes for 2027</summary>
            <Table
              caption="Meta’s price for one service message in US dollars"
              head={["Market", "Since 1 October 2026", "From 1 January 2027"]}
              rows={serviceRates.map(({ market, rate, from2027 }) => [market, perReply(rate), from2027 === undefined ? "No change" : perReply(from2027)])}
            />
          </details>
        </>
      ),
    },
    {
      id: "platforms",
      title: "What chatbot platforms add on top",
      content: (
        <>
          <Table
            caption="Plans shown on each company’s pricing page on 20 December 2026"
            head={["Platform", "Plan price", "AI replies"]}
            rows={[
              ["WATI", "Growth: $55 a month, billed quarterly", "2,000 AI credits a month, more cost extra"],
              ["Interakt", "Growth: $55 a month plus tax", "AI agents are a paid add-on"],
              ["respond.io", "Starter: $79 a month, billed yearly", "AI agents start on Growth, $159 a month billed yearly"],
              ["AiSensy", "AI Agent Builder: ₹1,350 a month on top of a plan", "1,000 AI messages a month"],
              ["Wapnex (ours)", "$0", "No limit"],
            ]}
          />
          <p>
            For the first four, Meta’s message fee comes on top. Prices change, so check each page before you decide. Our{" "}
            <Link href="/blog/free-wati-alternative">comparison of 10 WhatsApp tools</Link> shows what each one gives you for
            free.
          </p>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: a UK bakery with 5,000 replies a month",
      content: (
        <>
          <ul>
            <li><strong>Through a platform:</strong> Meta’s fee is 4,000 × $0.022 = $88. Add a $55 plan and the total is about $143 a month, before extra AI credits.</li>
            <li><strong>With Meta’s own agent on the API:</strong> 5,000 replies at 4 to 5 cents is $200 to $250 a month. The 1,000 free replies don’t apply to it.</li>
            <li><strong>With Wapnex:</strong> $0, however many replies the bakery sends.</li>
          </ul>
          <p>Meta bills each message, so an answer split into three short messages costs three times as much as the same answer in one.</p>
        </>
      ),
    },
    {
      id: "pay-less",
      title: "How to pay less",
      content: (
        <ul>
          <li>Set the bot to answer in one message instead of several.</li>
          <li>If you already run ads, let them open a WhatsApp chat. Replies in those chats can stay free for up to 7 days.</li>
          <li>Send promotions only to people who asked for them. A marketing message costs more than a reply in every market on Meta’s list.</li>
          <li>If you only answer people who write to you first, skip the API. The WhatsApp Business app has free saved replies, and Wapnex adds free AI answers.</li>
        </ul>
      ),
    },
    {
      id: "worth-it",
      title: "When the paid API is worth it",
      content: (
        <p>
          Pay for the API when you send approved campaigns to thousands of people, have a large team on one number, or need
          WhatsApp wired into a big CRM. A small business that mostly answers questions and{" "}
          <Link href="/blog/take-orders-on-whatsapp">takes orders on WhatsApp</Link> rarely needs it.
        </p>
      ),
    },
  ],
  faqs: [
    {
      q: "Is the WhatsApp Business API free?",
      a: "Not in normal use. Meta charges for delivered messages. The free parts are the first 1,000 replies a month per number and chats opened from a WhatsApp ad.",
    },
    {
      q: "Is the WhatsApp Business app free?",
      a: "Yes. The app is free, and the API message fees on this page don’t apply to it.",
    },
    {
      q: "What is a service message?",
      a: "Meta’s name for an ordinary reply to a customer within 24 hours of their last message. It can be written by a person or by a third-party AI chatbot, and the price is the same.",
    },
    {
      q: "Will WhatsApp prices change in 2027?",
      a: "Yes, in three markets. From 1 January 2027, a reply in US dollars drops from $0.0014 to $0.0012 in India and from $0.025 to $0.0199 in Indonesia. In Colombia it rises from $0.0008 to $0.002.",
    },
    {
      q: "What is the cheapest WhatsApp AI chatbot?",
      a: "Wapnex is free: no trial, no paid plan, no message fees and no limit on AI replies. It needs no Meta API key because it links to your existing number with a QR code.",
    },
  ],
  sources: [
    { title: "Meta for Developers: Pricing on the WhatsApp Business Platform, with rate cards", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
    { title: "Meta for Developers: Pricing for Meta Business Agent, service and utility messages", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages" },
    { title: "WATI pricing", url: "https://www.wati.io/pricing/" },
    { title: "Interakt pricing", url: "https://www.interakt.shop/pricing/" },
    { title: "respond.io pricing", url: "https://respond.io/pricing" },
    { title: "AiSensy pricing", url: "https://aisensy.com/pricing" },
  ],
};
