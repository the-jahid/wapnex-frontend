import Link from "next/link";
import { Fragment } from "react";
import { CopyText } from "../_parts/copy-text";
import { Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const aiAgentNotShowing: PostContent = {
  sections: [
    {
      id: "why",
      title: "Why the AI agent isn’t in your app",
      content: (
        <>
          <p>
            In June 2026 Meta announced that it was expanding Meta Business Agent, the AI that answers customers in the
            WhatsApp Business app, “to businesses of all sizes globally”. The same announcement says it is “starting with a
            select number of businesses on the WhatsApp Business app”. Most people only saw the first half.
          </p>
          <p>
            WhatsApp’s help page says the same: if there is no AI agent in the Tools tab, it isn’t available for your business
            yet, and that isn’t a problem with your account. There is no hidden switch to turn on.
          </p>
        </>
      ),
    },
    {
      id: "checks",
      title: "4 things to check first",
      content: (
        <Steps>
          <li>
            <strong>You are in the WhatsApp Business app.</strong> Regular WhatsApp has no Tools tab. Its Meta AI button opens
            an assistant for you, which never writes to your customers.
          </li>
          <li>
            <strong>You are looking in the right place.</strong> Tap <Path>Tools</Path> and look for <Path>AI agent</Path>.
            Once it is set up, the same place says <Path>Your AI agent</Path>.
          </li>
          <li>
            <strong>The app is up to date.</strong> Update it from Google Play or the App Store, close it and open it again.
            WhatsApp doesn’t list this as a fix, but it rules out an old version.
          </li>
          <li>
            <strong>You finish on your phone.</strong> If you started on WhatsApp Web, the AI agent page shows a QR code.
            Scan it with your phone, then tap <Path>Continue &gt; Accept</Path> in the app.
          </li>
        </Steps>
      ),
    },
    {
      id: "waitlist",
      title: "How to ask for access",
      content: (
        <p>
          WhatsApp has a <a href="https://whatsappbusiness.com/ai-subscribe/">form for updates on Meta Business Agent</a>. It
          asks for your name, work email, company, number of employees and the country your business is based in. Don’t plan
          around it, though. WhatsApp says that being on the waitlist “doesn’t guarantee access, and there’s no set date for
          when it will be available to your business”.
        </p>
      ),
    },
    {
      id: "today",
      title: "How to get AI replies on WhatsApp Business today",
      content: (
        <>
          <p>
            You don’t need Meta’s agent to have AI answer your customers. Wapnex, our free WhatsApp AI agent, links to the
            number you already use, the same way WhatsApp Web does. There is no waitlist.
          </p>
          <Steps>
            <li>Create a free Wapnex account and paste the instructions below into the agent’s <Path>System prompt</Path>.</li>
            <li>
              Under <Path>Knowledge Base</Path>, add your prices, opening hours, delivery areas and common questions, or your
              website address.
            </li>
            <li>
              On your phone, open WhatsApp Business, tap <Path>Linked devices &gt; Link a device</Path> and scan the QR code
              in Wapnex. No Meta API key is needed.
            </li>
            <li>
              Turn off the greeting and away messages in the WhatsApp Business app, or new customers get those and the AI’s
              answer.
            </li>
            <li>Message your business from another phone. If an answer is wrong, add the right one to the Knowledge Base.</li>
          </Steps>
          <CopyText title="First instructions for your WhatsApp AI agent">
            {`You are the WhatsApp assistant for [Business name], [what you do] in [area].
Answer using only our information. If you don't know something, say so and offer to ask the team.
Keep replies to 1 to 3 short sentences.
When someone wants to buy or book, ask for [name, product or service, date, address], one or two questions at a time.
Once you have them, send the details to us on WhatsApp at [+44 7700 900123] and tell the customer a person will confirm in this chat.
Never agree to a discount or a refund. Say you will pass it on.`}
          </CopyText>
          <TryFree>
            Skip the waitlist. Wapnex is 100% free, with no Meta API key and no limit on replies, and it works on the number
            your customers already have.
          </TryFree>
        </>
      ),
    },
    {
      id: "compare",
      title: "Meta Business Agent or Wapnex?",
      content: (
        <>
          <Table
            caption="Meta’s AI agent and Wapnex side by side"
            ours
            head={["", "Meta Business Agent", "Wapnex"]}
            rows={[
              ["Who can use it", "“Select businesses” in “limited countries”", "Any business on WhatsApp or WhatsApp Business"],
              ["Price", "Free up to a limit, then Meta One plans from $14.99 a month", "Free, with no limit on replies"],
              ["What it answers from", "Your public profiles, website and catalog", "The text, files and website you add"],
              ["When a person is needed", "Hands the chat over in the app", "Sends you a WhatsApp alert with the details, and can stop replying"],
              ["Your other linked devices", "Disconnected when you switch it on", "Stay linked. Wapnex uses one of the four places"],
              ["Set-up", "In the app, once Meta offers it to you", "Scan a QR code"],
            ]}
          />
          <Note title="Use one agent at a time.">
            Wapnex is a linked device, and switching on Meta Business Agent disconnects linked devices. If Meta offers it to
            you later, choose one of the two for that number.
          </Note>
        </>
      ),
    },
    {
      id: "not-answering",
      title: "It’s there, but it doesn’t answer",
      content: (
        <Table
          caption="Problems with Meta Business Agent and what to do"
          head={["What you see", "Why", "What to do"]}
          rows={[
            ["The set-up won’t finish", "It isn’t available for your business yet", "Wait for Meta, or use another AI agent"],
            ["It ignores someone you were already talking to", "It waits until that chat has been quiet for seven days", "Open the chat and tap Restart AI replies"],
            ["It answers some new customers and not others", "It can be set to skip your contacts, or to answer only chats from ads", "Tap Tools, Your AI agent, AI replies, and choose All new 1-1 chats"],
            ["It stopped answering everyone", "You may have used up the free limit, which WhatsApp doesn’t publish", "Wait for it to refresh, or pay for a Meta One plan if you are offered one"],
            ["It isn’t offered in your language", "The language follows your business phone number, and not all are supported", "Nothing you can change in the app"],
            ["Greeting and away messages stopped", "Switching the agent on turns them off", <Fragment key="off">Delete the agent to get them back. <Link href="/blog/turn-off-ai-in-whatsapp-business">Here’s how</Link></Fragment>],
            ["WhatsApp Web or another tool logged out", "Switching the agent on disconnects your linked devices", "Link them again. WhatsApp for Windows, Android tablets and Wear OS can’t be"],
          ]}
        />
      ),
    },
  ],
  faqs: [
    {
      q: "How do I activate the AI agent in WhatsApp Business?",
      a: "Open the WhatsApp Business app, tap Tools, then AI agent, then Continue and Accept, and choose which chats it should answer. If there is no AI agent under Tools, it isn’t available for your business yet.",
    },
    {
      q: "Which countries have Meta Business Agent?",
      a: "WhatsApp doesn’t publish a list. Its help page only says “limited countries” and “select businesses”, so the Tools tab in your own app is the only sure test.",
    },
    {
      q: "Is the Meta AI button the same as the AI agent?",
      a: "No. Meta AI is an assistant you chat with yourself. The AI agent, called Meta Business Agent, replies to your customers.",
    },
    {
      q: "Is the AI agent in WhatsApp Business free?",
      a: <>It is free up to a limit WhatsApp doesn’t publish. After that, Meta One plans start at $14.99 a month. See <Link href="/blog/meta-business-agent-pricing">what Meta Business Agent costs</Link>.</>,
    },
    {
      q: "Does the AI agent work with Android and iPhone?",
      a: "Yes. WhatsApp has set-up guides for both. If it isn’t under Tools in an up-to-date app, Meta hasn’t offered it to your business yet.",
    },
    {
      q: "Can I add AI to WhatsApp Business without Meta’s agent?",
      a: "Yes. Link your number to an AI agent such as Wapnex by scanning a QR code. It is free, needs no Meta API key and works in both the WhatsApp and WhatsApp Business apps.",
    },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to set up Meta Business Agent", url: "https://faq.whatsapp.com/1153795669452207" },
    { title: "Meta: Be there for every customer with Meta Business Agent (3 June 2026)", url: "https://about.fb.com/news/2026/06/meta-business-agent/" },
    { title: "WhatsApp Help Center: About using Meta Business Agent to chat with customers", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "WhatsApp Help Center: About using Meta Business Agent with Meta One", url: "https://faq.whatsapp.com/2112106596314330" },
    { title: "Meta: Introducing Meta One (September 2026)", url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service/" },
    { title: "WhatsApp Help Center: About linked devices", url: "https://faq.whatsapp.com/378279804439436" },
  ],
};
