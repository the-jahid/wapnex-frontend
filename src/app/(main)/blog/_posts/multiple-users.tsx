import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const multipleUsers: PostContent = {
  sections: [
    {
      id: "limits",
      title: "How many people can use one number",
      content: (
        <>
          <p>WhatsApp counts devices, not people. A device is a phone, a computer or a connected tool.</p>
          <Table
            caption="Ways to share one WhatsApp Business number, checked on 31 December 2026"
            head={["Set-up", "Devices", "Can you assign chats?", "Price"]}
            rows={[
              ["WhatsApp Business app", "1 phone and up to 4 linked devices", "No", "Free"],
              ["The app with multi-agent", "Up to 10 devices, depending on your plan", "Yes, and you see who sent each message", "Needs Meta Verified or Meta One"],
              ["A shared inbox, such as TimelinesAI", "Your team logs in to the inbox instead", "Yes", "From $35 a month per number"],
              ["AI answers first, with Wapnex (ours)", "Uses 1 of the 4 linked places", "No, but it sends each request to the right person", <b key="price">$0</b>],
            ]}
          />
          <p>
            WhatsApp doesn’t say how many devices each Meta One plan includes. A breakdown by Jon Loomer, who writes about
            Meta’s ads, lists 6 on Advanced ($49.99 a month), 8 on Expert ($149) and 10 on Max ($499). Check the number under{" "}
            <Path>Settings &gt; Subscriptions</Path> before you pay.
          </p>
        </>
      ),
    },
    {
      id: "add-people",
      title: "How to add people to your number, free",
      content: (
        <>
          <Steps>
            <li>
              <strong>Someone at a computer.</strong> They open web.whatsapp.com. On the main phone, open WhatsApp Business, tap
              the three dots, then <Path>Linked devices &gt; Link a device</Path>, and scan the code on their screen. On an
              iPhone, Linked devices is under <Path>Settings</Path>.
            </li>
            <li>
              <strong>Someone with an Android phone.</strong> They install the app, tap <Path>Agree and continue</Path>, then
              the three dots and <Path>Link as companion device</Path>. Scan their code from the main phone the same way.
            </li>
            <li>
              <strong>Name each device,</strong> if your plan has multi-agent, so you can see who sent what.
            </li>
          </Steps>
          <Note title="Keep the main phone in use.">
            Everyone is logged out if the main phone isn’t used for 14 days. A linked device that nobody opens is disconnected
            after 30 days.
          </Note>
        </>
      ),
    },
    {
      id: "problems",
      title: "What goes wrong when you share a number",
      content: (
        <>
          <Table
            caption="Problems with a shared WhatsApp number and what to do"
            head={["Problem", "What to do"]}
            rows={[
              ["Two people answer the same customer", "Claim the chat first with a label that has your name on it"],
              ["Nobody answers, because everyone thinks someone else did", "Give each shift one person who owns the unread chats"],
              ["Everybody can read every chat", "Link only the people who should see them all"],
              ["Someone leaves the team", "Unlink their device under Linked devices the same day"],
              ["Broadcast lists, status and live location don’t work", "Use the main phone. Linked devices don’t support them"],
              ["Only one phone rings", "With more than four linked devices, calls reach the main phone only"],
            ]}
          />
          <CopyText title="House rules for a shared number">
            {`1. Before you reply, add the label with your name. If there is a name on it, leave it.
2. Finish what you start. If you can't, message the team group with the customer's name and what is left to do.
3. Sign your first reply with your name.
4. [Name] checks unread chats at [9 AM, 1 PM and 5 PM].
5. Never offer a discount or refund without asking [name].`}
          </CopyText>
        </>
      ),
    },
    {
      id: "ai-first",
      title: "Do you need more people, or fewer messages?",
      content: (
        <>
          <p>
            Read your last 30 chats and count how many only asked for a price, opening hours, stock or an address. An AI agent
            can answer those, and the rest is what your team is for.
          </p>
          <Steps>
            <li>Create a free Wapnex account and link your number by scanning a QR code. No Meta API key is needed, and your team keeps its own linked devices.</li>
            <li>Under <Path>Knowledge Base</Path>, add your prices, hours, policies and the answers your team types every day.</li>
            <li>Paste the instructions below into the <Path>System prompt</Path>, with your team’s WhatsApp numbers. You can name up to five.</li>
            <li>Under <Path>Human Intervention</Path>, describe the chats a person must take, and switch on <Path>Turn the AI off for that customer after calling a person</Path>.</li>
            <li>Test one chat of each kind from another phone, and check that the right person gets it.</li>
          </Steps>
          <CopyText title="Send each request to the right person">
            {`You are the WhatsApp assistant for [Business name]. Answer questions about prices, hours, stock and delivery using only our information.
When someone wants to order, ask for their name, the items and the address. Once you have them, send them to Omar on WhatsApp at [+44 7700 900123].
When someone has a problem with a delivery, ask for the order number and what happened. Then send both to Lina at [+44 7700 900456].
When a company asks about wholesale, ask for the company, the product and the quantity. Then send them to Sam at [+44 7700 900789].
Tell the customer who will reply, and that it will be in this chat.`}
          </CopyText>
          <p>
            When one of you takes over a chat, switch the AI off for that customer on the <Path>Conversations</Path> page.
            Typing a reply yourself doesn’t stop it.
          </p>
          <TryFree>
            Give your team one more pair of hands. Wapnex is 100% free, with no Meta API key, no price per user and no limit on
            replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "choose",
      title: "Which set-up fits your team?",
      content: (
        <>
          <Table
            caption="The right set-up by team size and need"
            head={["Your team", "Start with"]}
            rows={[
              ["1 to 3 people, mostly routine questions", "The free app with an AI agent"],
              ["Up to 5 devices, everyone may see everything", "The free app and the house rules above"],
              ["6 to 10 devices, with chats assigned by name", "Multi-agent with Meta Verified or Meta One"],
              ["A sales team that needs reports, a CRM or private chats", "A paid shared inbox"],
            ]}
          />
          <p>
            Wapnex isn’t a team inbox. It has no staff accounts, chat assignment or reports, so a larger team may want one of
            the paid tools in <Link href="/blog/free-wati-alternative">our comparison of 10 WhatsApp tools</Link>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Can two people use the same WhatsApp Business account?",
      a: "Yes. One uses the main phone and the other links a computer or a second phone. You can link up to four devices for free, and everyone sees the same chats.",
    },
    {
      q: "How many users can one WhatsApp Business account have?",
      a: "On the free app, one phone and four linked devices, so five in total. With multi-agent, which needs Meta Verified or Meta One, WhatsApp allows up to 10 devices depending on your plan.",
    },
    {
      q: "Can I see which employee sent a message?",
      a: "Only with multi-agent. Tap and hold the message, then tap the info icon to see the agent and the device. Customers can’t see it. Without it, ask your team to sign their replies.",
    },
    {
      q: "Can two phones use the same WhatsApp Business number?",
      a: "Yes. Install the app on the second phone, choose to link it as a companion device and scan its QR code from the main phone. Don’t register the number again on the second phone, because that moves the account there.",
    },
    {
      q: "Is there a free shared inbox for WhatsApp?",
      a: "The free WhatsApp Business app with linked devices is the closest thing. Inboxes with staff accounts and chat assignment usually charge a monthly fee. Wapnex is free, but it answers customers with AI and isn’t a team inbox.",
    },
    {
      q: "Does an AI agent count as a linked device?",
      a: "Yes. Wapnex takes one of your four linked places, so three are left for your team. It keeps answering when the main phone is off.",
    },
  ],
  sources: [
    { title: "WhatsApp Help Center: About linked devices on the WhatsApp Business app", url: "https://faq.whatsapp.com/647349420360876/" },
    { title: "WhatsApp Help Center: About multi-agent", url: "https://faq.whatsapp.com/395911122612120/" },
    { title: "WhatsApp Help Center: How to link a device", url: "https://faq.whatsapp.com/1317564962315842" },
    { title: "WhatsApp Help Center: About linking WhatsApp to a second phone", url: "https://faq.whatsapp.com/1046791737425017" },
    { title: "WhatsApp: One account, now across multiple phones (2023)", url: "https://blog.whatsapp.com/one-whatsapp-account-now-across-multiple-phones" },
    { title: "Meta: Introducing Meta One (September 2026)", url: "https://about.fb.com/news/2026/09/introducing-meta-one-subscription-service/" },
    { title: "Jon Loomer: What each Meta One business plan includes", url: "https://www.jonloomer.com/meta-one-business-plans/" },
    { title: "TimelinesAI pricing", url: "https://timelines.ai/pricing/" },
  ],
};
