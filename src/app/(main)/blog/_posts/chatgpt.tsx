import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Path, Steps, Table, type PostContent } from "../_parts/parts";

export const chatgpt: PostContent = {
  sections: [
    {
      id: "your-number",
      title: "Does ChatGPT work on WhatsApp with my number?",
      content: (
        <>
          <Table
            caption="ChatGPT on WhatsApp by phone number, checked on 20 December 2026"
            head={["Your number is from", "Available", "What to know"]}
            rows={[
              ["European Economic Area (EU, Iceland, Liechtenstein, Norway)", "Yes", "Message the verified ChatGPT contact"],
              ["Türkiye (+90)", "Yes", "Back since 27 October 2026, same contact"],
              ["United Kingdom (+44) and Brazil (+55)", "Not listed", "Meta allows AI assistants there again, but OpenAI’s help page doesn’t name them"],
              ["Anywhere else", "No", "Use the ChatGPT app or chatgpt.com"],
            ]}
          />
          <p>
            The contact is 1-800-CHATGPT, at +1-800-242-8478. OpenAI goes by your own number’s country code. Even with the
            right one you may have to wait for access, and usage limits apply.
          </p>
        </>
      ),
    },
    {
      id: "what-happened",
      title: "Why ChatGPT disappeared from WhatsApp",
      content: (
        <>
          <p>
            Meta changed the terms of its WhatsApp Business Platform. Since 15 January 2026, a company that makes AI
            assistants may offer a general-purpose one on WhatsApp only in countries where Meta is legally required to
            permit it.
          </p>
          <ul>
            <li><strong>21 October 2025:</strong> OpenAI announces that ChatGPT will leave WhatsApp.</li>
            <li><strong>15 January 2026:</strong> the last day it works for everyone.</li>
            <li><strong>27 October 2026:</strong> messaging resumes for Turkish numbers. It is available in the EEA again too.</li>
          </ul>
          <p>
            Old chats did not move over by themselves. OpenAI asked people to link their ChatGPT account before the cut-off
            to keep their history.
          </p>
        </>
      ),
    },
    {
      id: "for-business",
      title: "Can my business still use AI to answer on WhatsApp?",
      content: (
        <>
          <p>
            Yes. The change is about general assistants, not about a shop answering its own customers. Meta’s pricing guide
            says replies to customers “can be powered by a person, like a customer service representative, or by a 3rd-party
            AI solution”.
          </p>
          <p>
            The ChatGPT contact can’t do that job, though. It talks to whoever messages it. It isn’t in your inbox, it
            doesn’t see what customers ask you, and it doesn’t know your prices.
          </p>
        </>
      ),
    },
    {
      id: "three-ways",
      title: "How to use AI like ChatGPT for WhatsApp Business: 3 ways",
      content: (
        <>
          <Table
            ours
            caption="Ways to answer WhatsApp customers with AI"
            head={["", "Copy and paste", "API and an OpenAI key", "Wapnex"]}
            rows={[
              ["Who replies", "You", "Your own bot", "Your AI agent"],
              ["Works at night", "No", "Yes", "Yes"],
              ["Keys you need", "None", "A Meta API key and an OpenAI API key", "None"],
              ["What you pay", "Nothing on ChatGPT’s free plan", "Meta’s fee after 1,000 replies a month, plus the AI", "$0"],
              ["Set-up", "None", "A developer or a paid platform", "A few minutes, with a QR code"],
            ]}
          />
          <p>
            Copy and paste is fine for a tricky complaint once a week. The API suits a company with a developer and a lot of
            messages, and our <Link href="/blog/whatsapp-chatbot-cost">WhatsApp chatbot cost guide</Link> lists the fees.
            Wapnex is our own free tool for everyone in between.
          </p>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to get AI replies without an API key",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account.</li>
            <li>Tell the AI about your business. Fill in the template below, or add your website, PDFs and price list.</li>
            <li>On your phone, open WhatsApp and tap <Path>Linked devices &gt; Link a device</Path>. Scan the QR code in Wapnex.</li>
            <li>Message your number from another phone. Ask a normal question, a badly spelled one and one the AI can’t know.</li>
          </Steps>
          <CopyText title="Starter instructions for your AI agent">
            {`You answer WhatsApp messages for [business name], a [type of business] in [city].
We sell: [products or services with prices].
Opening hours: [days and times]. Address: [address].
Delivery: [areas, fee and time].
Payment: [methods].
Answer in the customer's language, in one or two short sentences.
Use only the facts above. If you don't know something, say so and tell them a person will reply.
Pass the chat to a person when someone is upset, wants a refund or asks for a discount.`}
          </CopyText>
          <p>Don’t skip the last two lines. They tell the AI not to guess a price or promise a refund.</p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Does the ChatGPT WhatsApp number still work?",
      a: "For numbers from the EEA and Türkiye, yes: +1-800-242-8478. In the US and Canada you can still call that number, but OpenAI’s help page doesn’t offer WhatsApp messaging there.",
    },
    {
      q: "Can ChatGPT read my WhatsApp messages?",
      a: "It only sees what you send to its own chat. It has no access to your other conversations.",
    },
    {
      q: "Do I need a ChatGPT subscription to use Wapnex?",
      a: "No. The AI is included for free, so you need no ChatGPT account, no OpenAI API key and no Meta API key.",
    },
    {
      q: "What is the AI inside WhatsApp Business?",
      a: <>That is Meta Business Agent, which is made by Meta and isn’t ChatGPT. Here is <Link href="/blog/turn-off-ai-in-whatsapp-business">how to turn off the AI in WhatsApp Business</Link>.</>,
    },
  ],
  sources: [
    { title: "OpenAI Help Center: 1-800-ChatGPT", url: "https://help.openai.com/en/articles/10193193-1-800-chatgpt-calling-and-messaging-chatgpt-with-your-phone" },
    { title: "OpenAI: Continuing your ChatGPT experience beyond WhatsApp", url: "https://openai.com/index/chatgpt-whatsapp-transition/" },
    { title: "Meta for Developers: Policy for AI Providers on the WhatsApp Business Platform", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/ai-providers" },
    { title: "Meta for Developers: Pricing for Meta Business Agent, service and utility messages", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/non-template-messages" },
  ],
};
