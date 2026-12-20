import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, type PostContent } from "../_parts/parts";

export const groupBot: PostContent = {
  sections: [
    {
      id: "compare",
      title: "Three ways to get AI into a group, compared",
      content: (
        <Table
          ours
          caption="AI options for WhatsApp groups"
          head={["", "Meta AI", "Groups API bot", "Wapnex"]}
          rows={[
            ["Who can use it", "People in countries where Meta AI is available", "Businesses with an Official Business Account", "Anyone with WhatsApp or WhatsApp Business"],
            ["Works in groups you already have", "Yes", "No. The bot creates the group and people join by link", "Yes"],
            ["People per group", "Up to 1,024", "Up to 8", "Up to 1,024"],
            ["When it answers", "When it “can add value” or a member talks to it", "However you build it", "When someone tags your number or replies to it"],
            ["What it reads", "New messages in the group", "Messages sent in its group", "Messages that tag it or reply to it"],
            ["Knows your prices and rules", "WhatsApp’s guide shows no setting for it", "If you build it", "Yes"],
            ["Cost", "Included in WhatsApp", "Meta’s fee for each person a reply reaches", "$0"],
          ]}
        />
      ),
    },
    {
      id: "meta-ai",
      title: "Option 1: add Meta AI to the group",
      content: (
        <>
          <p>This suits general questions, such as trip ideas or film tips. These are WhatsApp’s steps for iPhone:</p>
          <Steps>
            <li>Open the group and tap its name.</li>
            <li>Tap <Path>Add</Path>, select <Path>Meta AI</Path> and tap <Path>Done</Path>.</li>
            <li>Tap <Path>Add members &gt; Continue</Path>.</li>
          </Steps>
          <p>
            If Meta AI isn’t in the list, it may not be available for your country or language yet. Everyone in the group
            sees that it joined, and it can read new messages from then on.
          </p>
        </>
      ),
    },
    {
      id: "groups-api",
      title: "Option 2: build a bot with the Groups API",
      content: (
        <>
          <p>This is Meta’s route for developers. Check three limits before you pay someone to build it:</p>
          <ul>
            <li>Your business needs an Official Business Account. Numbers that use the WhatsApp Business app don’t qualify.</li>
            <li>A group holds 8 participants at most, and people join through an invite link.</li>
            <li>Meta counts every person reached. One reply delivered to 5 people uses 5 of your 1,000 free replies a month.</li>
          </ul>
          <p>After the free replies you pay per message. See <Link href="/blog/whatsapp-chatbot-cost">what a WhatsApp chatbot costs</Link> in each country.</p>
        </>
      ),
    },
    {
      id: "your-number",
      title: "Option 3: make your own number the bot, for free",
      content: (
        <>
          <p>
            With this option the group gets no new member. Your own WhatsApp number answers, using what you taught it.
            Wapnex is our tool for this, and it needs no Meta API key.
          </p>
          <Steps>
            <li>Create a free Wapnex account and link your number with a QR code.</li>
            <li>Teach the agent what the group asks about: prices, opening hours, event times or house rules.</li>
            <li>Open <Path>Groups</Path> in the dashboard, pick your number and switch the AI on for the groups you want. It stays off everywhere else.</li>
            <li>Tag your number in the group from another phone and ask something.</li>
          </Steps>
          <Chat
            label="Example: the AI answers because someone tagged the number"
            lines={[
              { who: "Ana", text: "Which of the cakes is gluten free?" },
              { who: "Leo", text: "(replying to Ana) @Sweet Crumbs can you help?" },
              { who: "Sweet Crumbs", ai: true, text: "The almond cake and the brownies are gluten free." },
            ]}
          />
          <p>
            Leo’s trick is worth knowing. Reply to someone’s question, tag the number, and the AI answers the question you
            replied to. People can also reply to the AI’s own message to carry on, by text, photo or voice note.
          </p>
        </>
      ),
    },
    {
      id: "limits",
      title: "What it won’t do in a group",
      content: (
        <ul>
          <li>It doesn’t join in on its own. Messages that don’t tag it or reply to it are not answered or saved.</li>
          <li>It doesn’t take orders in a group. Ask people to message you privately, where the AI can <Link href="/blog/take-orders-on-whatsapp">take the order for you</Link>.</li>
          <li>If only admins can write in the group, your number has to be an admin.</li>
        </ul>
      ),
    },
    {
      id: "rules",
      title: "Give the AI a few group rules",
      content: (
        <>
          <p>A group is public in a way a private chat isn’t. Add these lines to your agent’s instructions:</p>
          <CopyText title="Group rules for your AI agent">
            {`When you answer in a group:
Keep it to one or two sentences.
Never share a customer's order, phone number or address.
For orders, bookings or complaints, ask the person to message us privately.
If you don't know the answer, say so and name the person who does: [name].`}
          </CopyText>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Can I add a bot to a WhatsApp group for free?",
      a: "Yes. Meta AI is included in WhatsApp where it is available, and Wapnex is free and uses your own number.",
    },
    {
      q: "Can the bot read everything in the group?",
      a: "It depends on the bot. Meta AI can read new messages after it joins. Wapnex only acts on messages that tag your number or reply to it, and doesn’t save the rest.",
    },
    {
      q: "How do I remove Meta AI from a group?",
      a: "A group admin can do it. Open the group, tap its name, tap Meta AI in the list of members, then tap Remove from group.",
    },
    {
      q: "How many people can be in a WhatsApp group?",
      a: "Up to 1,024. Groups made with Meta’s Groups API are limited to 8.",
    },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to add or remove Meta AI as a group member", url: "https://faq.whatsapp.com/1218480120491079" },
    { title: "WhatsApp Help Center: About groups with Meta AI as a member", url: "https://faq.whatsapp.com/1504605284095230" },
    { title: "WhatsApp Help Center: How to create and invite into a group", url: "https://faq.whatsapp.com/3242937609289432" },
    { title: "Meta for Developers: Groups API", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/groups" },
    { title: "Meta for Developers: Groups API pricing", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/groups/pricing" },
  ],
};
