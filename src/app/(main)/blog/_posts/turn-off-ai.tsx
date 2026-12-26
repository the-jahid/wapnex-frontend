import Link from "next/link";
import { Fragment } from "react";
import { Note, Path, Steps, Table, type PostContent } from "../_parts/parts";

export const turnOffAi: PostContent = {
  sections: [
    {
      id: "which-option",
      title: "Pause, one chat or delete: which do you need?",
      content: (
        <>
          <p>
            The AI that answers customers in the WhatsApp Business app is called Meta Business Agent. There are three ways
            to stop it, and they don’t do the same thing.
          </p>
          <Table
            caption="What each way of turning off Meta Business Agent does"
            head={["", "Pause AI replies", "Remove from one chat", "Disconnect and delete"]}
            rows={[
              ["Stops AI replies", "In new chats", "In that chat", "Everywhere"],
              ["Keeps what you taught it", "Yes", "Yes", "No, you set it up again"],
              ["Stops Meta collecting the chats to improve its AI", "No", "Not stated by WhatsApp", "Yes"],
              ["Gives back greeting and away messages", "Not stated by WhatsApp", "Not stated by WhatsApp", "Yes"],
            ]}
          />
          <p>
            In short: pause it for a break, remove it from a chat you want to handle yourself, and delete it if you don’t
            want Meta’s AI at all.
          </p>
        </>
      ),
    },
    {
      id: "pause",
      title: "How to pause AI replies",
      content: (
        <>
          <Steps>
            <li>Open the WhatsApp Business app on your phone and tap <Path>Tools &gt; Meta Business Agent &gt; Response settings</Path>.</li>
            <li>On Android, tap <Path>Disconnect AI</Path>. On iPhone, tap <Path>Delete your AI agent</Path>. Despite the name, you can still choose to pause on the next screen.</li>
            <li>Tap <Path>Pause AI replies</Path>.</li>
          </Steps>
          <p>
            WhatsApp says this stops the agent “from responding to customers in subsequent new chats”. If it is already
            talking to someone, write to that customer yourself. A manual reply pauses the AI in that chat until you unmute
            it.
          </p>
        </>
      ),
    },
    {
      id: "one-chat",
      title: "How to turn it off for one customer",
      content: (
        <>
          <Steps>
            <li>Open the chat.</li>
            <li>Tap the name of the contact or group at the top.</li>
            <li>Tap <Path>Include your AI &gt; Remove your AI</Path>.</li>
          </Steps>
          <p>The agent stops replying in that chat and stops learning from your answers there. The same menu turns it back on.</p>
        </>
      ),
    },
    {
      id: "delete",
      title: "How to delete it completely",
      content: (
        <>
          <Steps>
            <li>Tap <Path>Tools &gt; Meta Business Agent &gt; Response settings</Path>.</li>
            <li>On Android, tap <Path>Disconnect AI</Path>. On iPhone, tap <Path>Delete your AI agent</Path>.</li>
            <li>Tap <Path>Disconnect and delete my AI</Path>.</li>
            <li>Fill in the short survey and tap <Path>Submit</Path>.</li>
          </Steps>
          <p>
            If you want a copy of its data, ask for it first:{" "}
            <Path>Tools &gt; Your AI agent &gt; Other things you can do &gt; Download your data</Path>, then request the report.
          </p>
        </>
      ),
    },
    {
      id: "what-changes",
      title: "What changes once it is off",
      content: (
        <ul>
          <li>
            <strong>Your chats.</strong> WhatsApp says messages in connected chats are collected to improve AI at Meta “even
            when you mute” the agent. That sharing stops when you delete it.
          </li>
          <li>
            <strong>Your automations.</strong> Greeting messages, away messages, broadcast lists and disappearing messages
            can be limited while the agent is on. Deleting it gives them back.
          </li>
          <li>
            <strong>Your linked devices.</strong> Switching the agent on disconnects them. Once it is gone, open Linked
            devices and link WhatsApp Web, your laptop or your other tools again.
          </li>
        </ul>
      ),
    },
    {
      id: "still-answering",
      title: "If it still answers, or you can’t find the setting",
      content: (
        <Table
          caption="Common problems and what to do"
          head={["What you see", "Why", "What to do"]}
          rows={[
            ["No Meta Business Agent under Tools", "It is “only available in limited countries to select businesses”", <Fragment key="none">Nothing to turn off. If you want it, see <Link href="/blog/whatsapp-business-ai-agent-not-showing">why it isn’t showing</Link></Fragment>],
            ["It still replies in an older chat", "Pausing covers new chats", "Reply yourself, or remove it from that chat"],
            ["You are on WhatsApp Web", "It can’t be paused or deleted there", "Use the app on your phone"],
            ["A customer asked for a person", "The AI hands the chat to you", "Tap Chats, then AI handoff, and answer"],
          ]}
        />
      ),
    },
    {
      id: "your-own-ai",
      title: "Want AI replies, but with more control?",
      content: (
        <>
          <p>
            If you like the idea but want more say in when the AI talks, use an agent you can switch off per customer.
            Wapnex is our free WhatsApp AI agent, and it gives you these controls:
          </p>
          <ul>
            <li>Every conversation has its own AI switch. Take one customer over while the AI keeps answering the rest.</li>
            <li>Turn on one setting and you can type “AI off” or “AI on” to a customer from your phone.</li>
            <li>You describe when a person should step in, and it can alert you on WhatsApp.</li>
            <li>You write what it knows and how it talks, and you can read every reply it sent.</li>
          </ul>
          <Note title="Use one agent at a time.">
            Wapnex connects as a linked device, and switching on Meta Business Agent disconnects linked devices. Delete
            Meta’s agent first, then link your number.
          </Note>
          <p>
            It is 100% free and needs no Meta API key. <Link href="/#how-it-works">See how to set it up</Link>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "What is the AI in WhatsApp Business called?",
      a: "Meta Business Agent. You may also see it called Business AI or “your AI agent”.",
    },
    {
      q: "Does pausing it stop Meta from using my chats?",
      a: "No. WhatsApp says chats connected to the agent are still collected while it is muted. Deleting the agent ends that sharing.",
    },
    {
      q: "Is Meta Business Agent free?",
      a: <>Up to a limit, which WhatsApp doesn’t publish. When you reach it, you wait for it to refresh or pay for a Meta One plan, which is still in limited testing. On the WhatsApp Business API, Meta charges about 4 to 5 cents per AI message. Our <Link href="/blog/whatsapp-chatbot-cost">guide to WhatsApp chatbot costs</Link> compares the options.</>,
    },
    {
      q: "Can I turn it back on later?",
      a: "Yes. If you deleted it, you go through the set-up again because what you taught it is gone. For a short break, pause it instead.",
    },
    {
      q: "Is it the same as the Meta AI button?",
      a: "No. Meta AI is an assistant you chat with yourself. Meta Business Agent writes to your customers for you.",
    },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to pause or delete Meta Business Agent", url: "https://faq.whatsapp.com/1326310392254030" },
    { title: "WhatsApp Help Center: How to remove Meta Business Agent from an individual chat", url: "https://faq.whatsapp.com/1557560618760689" },
    { title: "WhatsApp Help Center: About using Meta Business Agent to chat with customers", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "WhatsApp Help Center: About using Meta Business Agent with Meta One", url: "https://faq.whatsapp.com/2112106596314330" },
    { title: "Meta for Developers: Pricing for Meta Business Agent, service and utility messages", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages" },
  ],
};
