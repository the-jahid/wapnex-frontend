import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

const question = "Hi, do you have the oak table in 180 cm, and what does delivery to Leeds cost?";

export const automateMessages: PostContent = {
  sections: [
    {
      id: "what-is-free",
      title: "What you can automate for free, and with what",
      content: (
        <>
          <Table
            caption="WhatsApp Business jobs and the free tool for each"
            head={["You want to", "Free tool", "What it can’t do"]}
            rows={[
              ["Greet new customers", "Greeting message, in the app", "Read the question. Everyone gets the same text"],
              ["Say you’re closed", "Away message, in the app", "Answer anything, or send while your phone is offline"],
              ["Type common answers faster", "Quick replies, in the app", "Send themselves. You still pick one each time"],
              ["Answer each question, day and night", "An AI agent", "Know what you haven’t told it"],
              ["Take orders and requests", "An AI agent", "Check a payment or your calendar by itself"],
              ["Remind people who went quiet", "An AI agent with a follow-up rule", "Write to people who never messaged you"],
              ["Send offers to thousands of people", "None. This needs the paid WhatsApp Business API", "–"],
            ]}
          />
          <p>
            The AI agent can be Meta’s own, if your business has it, or one you link yourself, such as Wapnex. If Meta’s isn’t
            in your app, see <Link href="/blog/whatsapp-business-ai-agent-not-showing">why the AI agent isn’t showing</Link>.
          </p>
        </>
      ),
    },
    {
      id: "built-in",
      title: "Set up the three built-in automations",
      content: (
        <>
          <Steps>
            <li>
              <strong>Greeting message.</strong> Tap <Path>Tools &gt; Greeting message</Path>, switch it on and write your
              text. It goes out when someone messages you for the first time, or again after 14 days without a message.
            </li>
            <li>
              <strong>Away message.</strong> Tap <Path>Tools &gt; Away message</Path> and choose when to send
              it: <Path>Always send</Path>, <Path>Custom schedule</Path> or <Path>Outside of business hours</Path>. You only
              see the last one if your business profile has opening hours.
            </li>
            <li>
              <strong>Quick replies.</strong> Tap <Path>Tools &gt; Quick replies</Path>, save an answer you type every day and
              give it a shortcut such as “/price”. In a chat, type “/” and pick it. You can save up to 50.
            </li>
          </Steps>
          <CopyText title="Greeting message">
            {`Hi, thanks for messaging [Business name]! Tell us what you're looking for and your [area or postcode], and we'll reply within [time]. Prices and opening hours are here: [link]`}
          </CopyText>
          <CopyText title="Away message">
            {`Thanks for your message! We're closed now and back at [time] on [day]. Leave your question and [the detail you always need], and we'll answer you first thing. If it's urgent, call [number].`}
          </CopyText>
          <CopyText title="Three quick replies worth saving">
            {`/price: Our [product or service] is [price], including [what's included]. Would you like me to book it for you?
/where: We're at [address]. Here's the map: [link]. Parking is [where].
/pay: You can pay by [methods]. Please send a screenshot once it's done and I'll confirm it here.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "limits",
      title: "Where the built-in tools stop",
      content: (
        <>
          <p>Here is the same question at 9:15 PM, first with an away message and then with an AI agent.</p>
          <Chat
            label="Example with an away message"
            aiTag=" (away message)"
            lines={[
              { who: "Leah", text: question },
              { who: "Northside Furniture", ai: true, text: "Thanks for your message! We’re closed now and back at 9 AM." },
            ]}
          />
          <Chat
            label="Example with an AI agent"
            lines={[
              { who: "Leah", text: question },
              { who: "Northside Furniture", ai: true, text: "Hi Leah! Yes, the oak table comes in 180 cm. It’s £420, and delivery to Leeds is £35 and takes 2 working days. Would you like to order it?" },
              { who: "Leah", text: "Yes please, how do I pay?" },
            ]}
          />
          <p>The first one is polite. The second one sells the table, because it read the question and knew the price list.</p>
        </>
      ),
    },
    {
      id: "ai",
      title: "Add an AI agent that answers the question, free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and describe your business in the agent’s <Path>System prompt</Path>.</li>
            <li>Under <Path>Knowledge Base</Path>, add your price list, opening hours, delivery areas and common questions, or your website address.</li>
            <li>
              On your phone, open WhatsApp, tap <Path>Linked devices &gt; Link a device</Path> and scan the QR code in Wapnex.
              You keep your number and your app, and no Meta API key is needed.
            </li>
            <li>
              Turn off the greeting and away messages. If you leave them on, a new customer gets those and the AI’s answer.
              Keep your quick replies for the chats you answer yourself.
            </li>
            <li>Send it five real questions from another phone. Fix a wrong answer by adding the right one to the Knowledge Base.</li>
          </Steps>
          <TryFree>
            Put your WhatsApp replies on autopilot tonight. Wapnex is 100% free, with no Meta API key, no coding and no limit
            on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "rules",
      title: "4 automations to copy",
      content: (
        <>
          <p>
            You write these in plain words. The first two go in the <Path>System prompt</Path>, the third on
            the <Path>Follow-ups</Path> page and the last under <Path>Human Intervention</Path>.
          </p>
          <CopyText title="Out of hours">
            {`We are open [9 AM to 6 PM, Monday to Saturday], [city] time.
When we are closed, still answer questions from our information. Then say a person will confirm orders and bookings from [9 AM] on our next working day.
Never promise a call or a delivery while we are closed.`}
          </CopyText>
          <CopyText title="Price questions">
            {`When someone asks for a price, give the exact price from our price list and say what it includes.
If it isn't on the list, say you will ask the team. Never guess, round or offer a discount.
End with one question that moves things forward, such as the size, the date or the delivery area.`}
          </CopyText>
          <CopyText title="Follow-up after a price">
            {`If someone asked for a price and hasn't replied for 24 hours, send one short, friendly message that mentions what they asked about and offers to answer any questions.
Don't write to anyone who said no, already ordered or asked us to stop.`}
          </CopyText>
          <CopyText title="When a person should step in">
            {`The customer is upset, wants a refund, asks for a person, or needs something that isn't in our price list.`}
          </CopyText>
          <p>
            Preview the first follow-ups before you switch them on. Wapnex sends at most one after each message from a
            customer, so nobody gets chased.
          </p>
        </>
      ),
    },
    {
      id: "paid",
      title: "When you need the paid API instead",
      content: (
        <p>
          The WhatsApp Business API is for messages that start with you: offers to thousands of people, or login codes and order
          updates sent by your own software. You pay Meta for them, and usually a platform too. Our{" "}
          <Link href="/blog/whatsapp-chatbot-cost">guide to WhatsApp chatbot costs</Link> has the prices, and{" "}
          <Link href="/blog/free-wati-alternative">this comparison of 10 tools</Link> shows what each one gives you for free.
        </p>
      ),
    },
  ],
  faqs: [
    {
      q: "Is WhatsApp Business automation free?",
      a: "Yes, for replies. Greeting messages, away messages and quick replies are free in the WhatsApp Business app, and Wapnex adds free AI replies with no limit. Sending promotions to thousands of people is not free: it needs the WhatsApp Business API.",
    },
    {
      q: "Can I automate WhatsApp without the API?",
      a: "Yes. The app’s own greeting, away message and quick replies don’t use the API. Neither does Wapnex, which links to your number with a QR code, the way WhatsApp Web does.",
    },
    {
      q: "Can WhatsApp Business answer customers by itself?",
      a: "Only with an AI agent. The built-in messages send one fixed text and never read the question. An AI agent reads it and answers from your prices, hours and other information.",
    },
    {
      q: "Does my phone need to be online?",
      a: "For greeting and away messages, yes. An AI agent linked to your number keeps answering while your phone is off. Open WhatsApp on the phone at least every 14 days, or it unlinks its devices.",
    },
    {
      q: "Why did my greeting message stop working?",
      a: "If you switched on Meta Business Agent, WhatsApp turned your greeting and away messages off. Otherwise, check that the phone is online and that the customer hadn’t messaged you in the last 14 days.",
    },
    {
      q: "Can the AI take orders too?",
      a: <>Yes. It collects the items and the address, reads the order back and saves it once the customer says yes. See <Link href="/blog/take-orders-on-whatsapp">how to take orders on WhatsApp</Link>.</>,
    },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to use greeting messages", url: "https://faq.whatsapp.com/501866148528310" },
    { title: "WhatsApp Help Center: How to use away messages", url: "https://faq.whatsapp.com/2565868990219715" },
    { title: "WhatsApp Help Center: How to use quick replies", url: "https://faq.whatsapp.com/1791149784551042" },
    { title: "WhatsApp Help Center: Greeting and away messages with Meta Business Agent", url: "https://faq.whatsapp.com/1060682242241308" },
    { title: "WhatsApp Help Center: About linked devices", url: "https://faq.whatsapp.com/378279804439436" },
    { title: "Tidio: WhatsApp automation guide (updated 4 December 2026)", url: "https://www.tidio.com/blog/whatsapp-automation/" },
  ],
};
