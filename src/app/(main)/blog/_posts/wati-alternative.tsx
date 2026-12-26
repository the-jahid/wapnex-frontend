import Link from "next/link";
import { Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";
import { dollars, monthlyFee, perReply, serviceRates } from "../_parts/rates";

const rateIn = (market: string) => serviceRates.find((row) => row.market === market)!.rate;

/** The example: 3,000 AI replies a month to customers in the UK, on plans priced in dollars. */
const metaFee = monthlyFee(3000, rateIn("United Kingdom"));
const plans: [string, number][] = [["BotPenguin Little", 29], ["WATI Growth", 49], ["SleekFlow Pro", 109], ["respond.io Growth", 159]];

export const watiAlternative: PostContent = {
  sections: [
    {
      id: "is-wati-free",
      title: "Is WATI free?",
      content: (
        <>
          <p>
            No. WATI has a 7-day trial and no free plan. The cheapest plan, Growth, is $49 a month if you pay for a year up
            front. It covers 3 users, 1 AI agent and 2,000 AI credits a month.
          </p>
          <p>
            Three things can raise that bill: more AI credits from $20 a month, extra WhatsApp numbers at $29 a month each,
            and Meta’s own message fees, because WATI runs on the WhatsApp Business API.
          </p>
        </>
      ),
    },
    {
      id: "compare",
      title: "What 10 WhatsApp tools give you for $0",
      content: (
        <>
          <p>
            “Free” means something different on every pricing page, so this table shows two things: what the free plan covers,
            and how many AI replies you get before you pay. Wapnex is our own tool. The other prices are linked under
            Sources so you can check them.
          </p>
          <Table
            caption="Free plans and AI replies on 10 WhatsApp tools, checked on 26 December 2026"
            head={["Tool", "Free plan", "AI replies for $0", "First paid step with AI"]}
            rows={[
              ["WATI", "No, a 7-day trial", "None", "Growth: $49 a month, billed yearly"],
              ["AiSensy", "Yes, without broadcasts", "None. The AI agent is an add-on, with 500 messages to test it", "AI Agent Builder: ₹1,350 a month for 1,000 AI messages, on top of any plan"],
              ["Interakt", "No, a free trial", "None", "Growth: $55 a month, plus an AI agents add-on listed at $74.99"],
              ["respond.io", "No, a 7-day trial", "None", "Growth: $159 a month, billed yearly"],
              ["SleekFlow", "No, a 7-day trial", "None", "Pro: $109 a month, billed yearly"],
              ["ManyChat", "Yes, for 25 contacts, but not on WhatsApp", "None", "Pro: $29 a month, billed yearly"],
              ["Tidio", "Yes, 50 human conversations", "50 AI conversations, once", "Starter: $33 a month, billed yearly"],
              ["BotPenguin", "Yes, 1 chatbot", "Up to 1,000 messages a month", "Little: from $29 a month for 3,000 messages"],
              ["Landbot", "Yes, 100 chats a month, with WhatsApp on a test number only", "None", "Professional with WhatsApp: €160 a month, billed yearly"],
              ["Wapnex (ours)", <b key="free">Yes, every feature</b>, <b key="limit">No limit</b>, <b key="plan">There is no paid plan</b>],
            ]}
          />
          <p>
            ManyChat’s figures come from Featurebase’s pricing guide, updated on 7 December 2026. All the others come from
            the company’s own pricing page.
          </p>
        </>
      ),
    },
    {
      id: "catches",
      title: "Where “free” usually stops",
      content: (
        <ol>
          <li>
            <strong>The AI costs extra.</strong> AiSensy’s free plan gives you the WhatsApp Business API and its Ads
            Manager. The AI agent is a separate ₹1,350 a month. Interakt sells its AI agents as an add-on too.
          </li>
          <li>
            <strong>WhatsApp isn’t in the free plan.</strong> ManyChat’s free plan is for other channels. On Landbot’s you
            can try WhatsApp with their test number, not with yours.
          </li>
          <li>
            <strong>The free replies run out.</strong> Tidio says of its 50 free AI conversations: “it doesn’t renew, and
            once you use it, it’s gone.” BotPenguin counts AI and ordinary messages together.
          </li>
          <li>
            <strong>Meta bills the replies.</strong> On the WhatsApp Business API, each reply after a number’s first 1,000 a
            month costs {perReply(rateIn("United Kingdom"))} to a customer in the UK, {perReply(rateIn("Germany"))} in Germany
            and {perReply(rateIn("Brazil"))} in Brazil. Our <Link href="/blog/whatsapp-chatbot-cost">guide to WhatsApp chatbot costs</Link> has
            all 47 markets and a calculator.
          </li>
        </ol>
      ),
    },
    {
      id: "example",
      title: "Example: 3,000 AI replies a month to customers in the UK",
      content: (
        <>
          <p>
            That is about 100 replies a day. The first 1,000 are free of Meta’s fee and the other 2,000
            cost {perReply(rateIn("United Kingdom"))} each.
          </p>
          <Table
            caption="Monthly cost of 3,000 AI replies to customers in the UK"
            head={["Plan", "Plan price + Meta’s fee", "Total a month"]}
            rows={[
              ...plans.map(([name, price]) => [name, `${dollars(price)} + ${dollars(metaFee)}`, `At least ${dollars(price + metaFee)}`]),
              ["Wapnex (ours)", "$0 + $0", <b key="total">$0</b>],
            ]}
          />
          <p>
            “At least” is there because each plan counts AI use in its own way and charges for more. Wapnex links to the number
            you already have instead of using the API, so there is no API message for Meta to bill.
          </p>
          <TryFree>
            Get those 3,000 AI replies for $0. Wapnex has no trial, no paid plan and no limit on replies, and you need no
            Meta API key.
          </TryFree>
        </>
      ),
    },
    {
      id: "choose",
      title: "Which one fits your business?",
      content: (
        <>
          <p>Wapnex isn’t the answer to everything, and some of these jobs are worth paying for.</p>
          <Table
            caption="Pick the tool by the job"
            head={["You want to", "Look at", "Why"]}
            rows={[
              ["Answer the customers who message you, for free", "Wapnex", "No plan, no message fees and no limit on AI replies"],
              ["Send approved offers to thousands of contacts", "WATI, AiSensy or Interakt", "Large campaigns need Meta’s API and approved templates"],
              ["Run one inbox for a big team, tied to a CRM", "respond.io or SleekFlow", "They are made for teams on several channels"],
              ["Answer on Instagram and Messenger too", "ManyChat", "Wapnex only works on WhatsApp"],
              ["Put a chat box on your website", "Tidio or Landbot", "Both are made for website chat"],
            ]}
          />
        </>
      ),
    },
    {
      id: "switch",
      title: "How to move from WATI to Wapnex",
      content: (
        <>
          <p>You don’t have to cancel anything to try it. Test on a spare number, then move your main one.</p>
          <Steps>
            <li>
              Create a free Wapnex account. Under <Path>Knowledge Base</Path>, paste the FAQs, prices and saved replies you
              use in WATI, or upload them as a file.
            </li>
            <li>Link a spare WhatsApp number by scanning the QR code. Message it from your own phone, the way a customer would.</li>
            <li>Save what you need from WATI, such as your contacts. Your chats there don’t move with the number.</li>
            <li>
              Free your main number. If it also works in the WhatsApp Business app, open the app and
              tap <Path>Settings &gt; Business Tools &gt; WhatsApp Business Platform &gt; Disconnect</Path>. If it only
              works through WATI, an admin of your Meta business portfolio deletes it in WhatsApp Manager
              under <Path>Account tools &gt; Phone numbers</Path>. Then register it in the WhatsApp Business app.
            </li>
            <li>Link it in Wapnex, check a few answers and cancel your WATI plan.</li>
          </Steps>
          <Note title="Plan the date.">
            Meta doesn’t let you delete a number that sent paid messages in the last 30 days, so stop your campaigns a month
            before you move it.
          </Note>
          <TryFree>
            See how AI answers your customers’ real questions before you move anything. Wapnex is 100% free, with no Meta API
            key and no limit on replies.
          </TryFree>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "What is the best free alternative to WATI?",
      a: "If you want AI to answer customers who message you, use Wapnex, which is our own tool: it is free, has no limit on replies and needs no Meta API key. If you want a free account on the official WhatsApp Business API, look at AiSensy’s Free Forever plan, where broadcasts and AI cost extra.",
    },
    {
      q: "Is AiSensy free?",
      a: "Partly. Its Free Forever plan includes the WhatsApp Business API and the Ads Manager. Broadcasts start on the Basic plan at ₹1,500 a month, and the AI agent is an add-on at ₹1,350 a month for 1,000 AI messages.",
    },
    {
      q: "WATI, AiSensy or Interakt: which is cheapest with AI?",
      a: "AiSensy, by list price. Its AI agent costs ₹1,350 a month on top of any plan. WATI starts at $49 a month billed yearly with 2,000 AI credits. Interakt starts at $55 a month plus tax, and its AI agents are an add-on. Meta’s message fees come on top of all three.",
    },
    {
      q: "Is ManyChat free for WhatsApp?",
      a: "No. Its free plan covers 25 active contacts on other channels. WhatsApp starts on Pro, at $39 a month or $29 a month billed yearly, plus Meta’s message fees.",
    },
    {
      q: "Can Wapnex send bulk promotions?",
      a: "No. Wapnex answers people who write to you and follows up with them. To send approved campaigns to a large list, use a platform on the WhatsApp Business API, such as WATI or AiSensy.",
    },
    {
      q: "Can I keep my WhatsApp number when I leave WATI?",
      a: "Yes. Free it from the API first, by disconnecting it in the WhatsApp Business app or deleting it in Meta’s WhatsApp Manager. Then use it in the WhatsApp Business app and link it to Wapnex with a QR code.",
    },
  ],
  sources: [
    { title: "WATI pricing", url: "https://www.wati.io/pricing/" },
    { title: "AiSensy pricing", url: "https://aisensy.com/pricing" },
    { title: "Interakt pricing", url: "https://www.interakt.shop/pricing/" },
    { title: "respond.io pricing", url: "https://respond.io/pricing" },
    { title: "SleekFlow pricing", url: "https://sleekflow.io/pricing" },
    { title: "Featurebase: ManyChat pricing (updated 7 December 2026)", url: "https://www.featurebase.app/blog/manychat-pricing" },
    { title: "Tidio pricing", url: "https://www.tidio.com/pricing/" },
    { title: "BotPenguin pricing", url: "https://botpenguin.com/pricing" },
    { title: "Landbot pricing", url: "https://landbot.io/pricing" },
    { title: "Meta for Developers: Pricing on the WhatsApp Business Platform", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
    { title: "Meta for Developers: Business phone numbers, and how to delete one", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/phone-numbers" },
    { title: "WATI Help Center: Switch your number between Cloud API and Coexistence", url: "https://support.wati.io/en/articles/18934336-switch-your-whatsapp-number-between-cloud-api-and-coexistence" },
  ],
};
