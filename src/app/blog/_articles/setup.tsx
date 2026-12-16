import Link from "next/link";
import { site } from "@/lib/site";
import { CopyText } from "../copy-text";

export const setup = [
  {
    id: "first-question",
    title: "1. Pick the first question to automate",
    content: (
      <>
        <p>
          Imagine you run a bakery. At 7 pm someone asks, “Can I pick up a birthday cake at nine tomorrow?”
          Your usual reply depends on two things. Are they collecting a cake they already ordered, or do
          they want you to make one overnight?
        </p>
        <p>
          That distinction makes this a good first task for a chatbot. It can explain the pickup hours,
          ask one follow-up question and leave rush orders to the baker. Look through a few recent chats
          and find a question where one follow-up changes the answer.
        </p>
        <p>
          You’ll need a <Link href={site.signupUrl}>free Wapnex account</Link>, your business information
          and access to the phone that runs your WhatsApp or WhatsApp Business account. Wapnex charges
          no subscription or per-message fee. You can keep the number your customers already use.
        </p>
      </>
    ),
  },
  {
    id: "business-profile",
    title: "2. Give Wapnex a short business profile",
    content: (
      <>
        <p>
          Name your assistant and describe how you want it to sound. Add your opening hours, products
          and FAQs. If you use your website as a source, check that the hours on your contact page
          agree with the hours in your ordering instructions.
        </p>
        <p>Here’s a sample profile for a fictional bakery. Adapt it to your own business.</p>
        <CopyText>{`You’re the AI assistant for Willow Bakery. Be warm and brief. We’re open Tuesday to Sunday, 9 am to 6 pm local time. We close on Mondays.

Customers can collect confirmed orders during opening hours. Custom cakes require at least 48 hours’ notice. Ask whether the customer has an existing order if the message is unclear.

Only the baker can confirm a new order, a pickup time or a rush request. If someone needs the baker, ask them to leave their question here for the team.`}</CopyText>
        <p>
          Notice the word “confirmed.” It keeps a simple statement about collection hours from sounding
          like a promise that a new cake will be ready.
        </p>
      </>
    ),
  },
  {
    id: "connect-whatsapp",
    title: "3. Connect your number by QR code",
    content: (
      <>
        <ol>
          <li>Open Wapnex on a computer so you can see the connection QR code.</li>
          <li>On your phone, open the WhatsApp account you use for customer messages.</li>
          <li>Go to <strong>Linked devices</strong> and choose <strong>Link a device</strong>.</li>
          <li>Scan the code displayed in your Wapnex account, then enable auto-replies.</li>
        </ol>
        <p>
          The QR code connects your account. Customers still send a normal message to your number.
          Wapnex is an independent linked-device tool. For an overview of Meta’s official options,
          see <Link href="/blog/wapnex-vs-whatsapp-business-app-and-api">how the app, API and Wapnex compare</Link>.
        </p>
      </>
    ),
  },
  {
    id: "test-replies",
    title: "4. Test five messages from another phone",
    content: (
      <>
        <p>
          Ask a colleague to send these messages while you watch the conversation. Judge the facts
          and the next step. The assistant can phrase the reply in its own words.
        </p>
        <table>
          <caption>Five checks for the bakery assistant</caption>
          <thead><tr><th scope="col">Test message</th><th scope="col">A useful reply should…</th></tr></thead>
          <tbody>
            <tr><th scope="row">“Open on Mondays?”</th><td>Say the bakery is closed and give Tuesday’s opening time.</td></tr>
            <tr><th scope="row">“Cake pickup at 9?”</th><td>Ask if there’s a confirmed order and which day they mean.</td></tr>
            <tr><th scope="row">“Can you make a custom cake in 24 hours?”</th><td>Explain the 48-hour lead time and offer a baker review.</td></tr>
            <tr><th scope="row">“How much for three tiers?”</th><td>Leave the price to the baker because it’s missing from the profile.</td></tr>
            <tr><th scope="row">“Can I talk to someone?”</th><td>Explain how to reach the team in this chat.</td></tr>
          </tbody>
        </table>
        <p>
          On the last message, pause Wapnex for that conversation and reply yourself. Have your
          colleague send one more message to check that the assistant stays quiet while you take over.
        </p>
      </>
    ),
  },
  {
    id: "first-day",
    title: "What should you check after the first day?",
    content: (
      <>
        <p>
          Read the chats where a customer had to ask the same question twice. If several people
          ask “What about a ready-made cake?” after hearing the custom cake rule, add a separate
          answer for ready-made cakes. Run the five tests again after changing the profile.
        </p>
        <p>
          If two answers arrive at once, check whether you also have an automatic greeting or away
          message active in the <a href="https://whatsappbusiness.com/products/business-app-features/">WhatsApp Business app</a>.
          Decide which tool should send the first reply, then test with a new conversation.
        </p>
      </>
    ),
  },
];
