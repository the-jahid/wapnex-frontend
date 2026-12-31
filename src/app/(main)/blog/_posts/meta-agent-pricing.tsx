import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

/** Meta's own estimate for one message from its agent on the API: 20,000 to 25,000 tokens at $2 a million. */
const perMessage = { low: 0.04, high: 0.05 };
const apiCost = (replies: number) =>
  `$${(replies * perMessage.low).toLocaleString("en-US")} to $${(replies * perMessage.high).toLocaleString("en-US")}`;

export const metaAgentPricing: PostContent = {
  sections: [
    {
      id: "prices",
      title: "What Meta Business Agent costs",
      content: (
        <>
          <p>
            There are two versions with two kinds of bill. If you answer customers in the WhatsApp Business app, the first five
            rows are yours. The last row is for companies that run WhatsApp through the API.
          </p>
          <Table
            caption="Meta Business Agent prices, checked on 31 December 2026"
            head={["Where you use it", "Price", "AI replies you get"]}
            rows={[
              ["WhatsApp Business app, no plan", "$0", "Up to a limit Meta doesn’t publish"],
              ["Meta One Essential", "From $14.99 a month", "“More access to 24/7 responses”"],
              ["Meta One Advanced", "From $49.99 a month", "“Even more access”"],
              ["Meta One Expert", "From $149 a month", "“Additional” conversations on top of Advanced"],
              ["Meta One Max", "From $499 a month", "“The highest amount” Meta One offers"],
              ["WhatsApp Business API", "$2 per million tokens, about 4 to 5 cents a message", "As many as you pay for"],
            ]}
          />
          <p>
            None of Meta’s pages we read gives a number of replies for any plan, so you can’t work out the price of one reply
            before you subscribe. The plans also include things that have nothing to do with AI, such as a verified badge and,
            from Advanced, more linked devices.
          </p>
        </>
      ),
    },
    {
      id: "limit",
      title: "What happens when you reach the free limit",
      content: (
        <>
          <p>
            WhatsApp gives you two choices: subscribe to a Meta One plan, or “wait for your free limit to refresh”. Until then
            you answer customers yourself.
          </p>
          <ul>
            <li>To see what you have, open WhatsApp Business and go to <Path>Settings &gt; Subscriptions</Path>.</li>
            <li>
              Check that you have the agent before you pay for more of it. WhatsApp says it is “available only in countries
              where it’s supported”. If there is no AI agent under <Path>Tools</Path>, read{" "}
              <Link href="/blog/whatsapp-business-ai-agent-not-showing">why it isn’t showing</Link>.
            </li>
            <li>
              Check that you can buy the plan. Meta’s announcement calls Meta One available globally, but WhatsApp’s help page
              still says it is “in limited testing and isn’t available everywhere yet”.
            </li>
          </ul>
          <p>
            To guess how fast you would reach a limit, multiply your chats a day by the replies in each one, then by 30. A shop
            with 20 chats a day and 5 replies in each sends 3,000 replies a month.
          </p>
        </>
      ),
    },
    {
      id: "free-alternative",
      title: "How to get AI replies with no limit, free",
      content: (
        <>
          <p>
            Wapnex, our own tool, answers customers on the WhatsApp number you already have. There is no plan to buy and no
            limit on replies.
          </p>
          <Steps>
            <li>Create a free Wapnex account and paste the instructions below into the agent’s <Path>System prompt</Path>.</li>
            <li>
              Under <Path>Knowledge Base</Path>, add your prices, opening hours, delivery areas and common questions, or upload
              the file you already send to customers.
            </li>
            <li>
              If Meta’s agent is on, <Link href="/blog/turn-off-ai-in-whatsapp-business">switch it off</Link> first, so
              customers don’t get two answers.
            </li>
            <li>
              On your phone, open WhatsApp, tap <Path>Linked devices &gt; Link a device</Path> and scan the QR code in Wapnex.
              No Meta API key is needed.
            </li>
            <li>Send your last ten real customer questions from another phone and read every answer.</li>
          </Steps>
          <CopyText title="Instructions for your AI agent">
            {`You are the WhatsApp assistant for [Business name], which sells [products or services] in [area].
Answer the customer's question first, in 1 to 3 short sentences, using only our information.
If the answer isn't there, say you will check with the team. Never guess a price, a date or our stock.
When someone wants to buy or book, ask for [name, product or service, date, address], one or two things at a time.
Never agree to a discount or a refund. Say you will pass it on.`}
          </CopyText>
          <TryFree>
            Get AI replies without counting them. Wapnex is 100% free, with no Meta API key, no subscription and no limit on
            replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "api",
      title: "What it costs on the WhatsApp Business API",
      content: (
        <>
          <p>
            Here Meta bills the words the AI reads and writes, called tokens. It says one message typically uses 20,000 to
            25,000 of them.
          </p>
          <Table
            caption="Meta Business Agent on the API, by Meta’s own estimate"
            head={["AI replies a month", "Meta’s charge"]}
            rows={[1000, 3000, 10000].map((replies) => [replies.toLocaleString("en-US"), `About ${apiCost(replies)}`])}
          />
          <p>Two details make this more expensive than it looks:</p>
          <ul>
            <li>
              The 1,000 free replies a month that each number gets are for service messages, written by people or by another
              company’s AI. Messages from Meta’s agent are a separate category.
            </li>
            <li>
              When a customer comes from an ad that clicks to WhatsApp, Meta doesn’t charge for ordinary messages for a while.
              It still charges for its agent’s.
            </li>
          </ul>
          <p>
            Other AI tools on the API have their own costs. Our{" "}
            <Link href="/blog/whatsapp-chatbot-cost">guide to WhatsApp chatbot costs</Link> has Meta’s fee for 47 markets and a
            calculator.
          </p>
        </>
      ),
    },
    {
      id: "compare",
      title: "Is Meta’s agent worth paying for?",
      content: (
        <>
          <Table
            caption="Meta Business Agent and Wapnex side by side"
            ours
            head={["", "Meta Business Agent", "Wapnex"]}
            rows={[
              ["Price", "$0 up to a limit, then from $14.99 a month", "$0"],
              ["Limit on replies", "Yes, not published", "None"],
              ["Who can use it", "“Select businesses” in “limited countries”", "Any business on WhatsApp or WhatsApp Business"],
              ["Works on", "WhatsApp, Messenger and Instagram", "WhatsApp"],
              ["Appointments", "Can schedule them in one calendar you connect", "Collects the request, and you confirm. It can check slots if your booking software has an API"],
              ["Linked devices", "All disconnected when you switch it on", "Uses one of the four places"],
              ["Greeting and away messages", "Switched off", "You choose"],
            ]}
          />
          <p>
            Choose Meta’s agent if you have it, most of your chats are on Messenger and Instagram, or you want it to fill your
            calendar without you. Choose Wapnex if your customers are on WhatsApp and you don’t want to pay or run out of
            replies.
          </p>
          <Note title="One number, one agent.">
            Wapnex is a linked device, so switching on Meta Business Agent disconnects it. Try one, then the other, rather than
            both on the same number.
          </Note>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Is Meta Business Agent free on WhatsApp?",
      a: "Yes, in the WhatsApp Business app, up to a limit Meta doesn’t publish. After that you wait for the limit to refresh or pay for a Meta One plan, from $14.99 a month. On the WhatsApp Business API its messages are charged at $2 per million tokens.",
    },
    {
      q: "How many free replies does Meta Business Agent include?",
      a: "Meta doesn’t say, so be careful with exact numbers you read elsewhere. In WhatsApp Business, Settings, then Subscriptions shows what is available to your account.",
    },
    {
      q: "How much is Meta One for WhatsApp Business?",
      a: "The business plans start at $14.99 a month for Essential, $49.99 for Advanced, $149 for Expert and $499 for Max. Prices and features can differ by country, app and account.",
    },
    {
      q: "Does Meta charge for my own replies in the WhatsApp Business app?",
      a: "No. Messages you type in the free WhatsApp Business app cost nothing. Meta’s message fees are for businesses on the WhatsApp Business API.",
    },
    {
      q: "What is a free alternative to Meta Business Agent with no limit?",
      a: "Wapnex, which is our own tool. It answers customers on your existing WhatsApp number, is 100% free, has no limit on replies and needs no Meta API key. You link it by scanning a QR code.",
    },
    {
      q: "How do I turn Meta Business Agent off?",
      a: <>On your phone, tap Tools, Meta Business Agent, then Response settings. The exact steps for Android and iPhone are in <Link href="/blog/turn-off-ai-in-whatsapp-business">how to turn off the AI in WhatsApp Business</Link>.</>,
    },
  ],
  sources: [
    { title: "Meta: Introducing Meta One (September 2026)", url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service/" },
    { title: "Meta for Business: Introducing Meta One plans for businesses", url: "https://business.meta.com/news/introducing-meta-one-plans-for-businesses/" },
    { title: "WhatsApp Help Center: About Meta One plans", url: "https://faq.whatsapp.com/975910528178219" },
    { title: "WhatsApp Help Center: About using Meta Business Agent with Meta One", url: "https://faq.whatsapp.com/2112106596314330" },
    { title: "WhatsApp Help Center: About using Meta Business Agent to chat with customers", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "WhatsApp Help Center: Connect and manage your calendar account with Meta Business Agent", url: "https://faq.whatsapp.com/1474886260686868/" },
    { title: "WhatsApp Help Center: Greeting and away messages with Meta Business Agent", url: "https://faq.whatsapp.com/1060682242241308" },
    { title: "Meta for Developers: Pricing on the WhatsApp Business Platform", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  ],
};
