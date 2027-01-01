import Link from "next/link";
import { Note, Steps, Table, type PostContent } from "../../blog/_parts/parts";

export const direct: PostContent = {
  sections: [
    {
      id: "how",
      title: "How to send a WhatsApp message without saving the number",
      content: (
        <Steps>
          <li><strong>Paste the number.</strong> If it starts with + or 00, the country is found for you. If not, choose it from the list.</li>
          <li><strong>Type your message,</strong> or leave it empty and write it in WhatsApp.</li>
          <li><strong>Press Open in WhatsApp.</strong> On a computer, you can go straight to WhatsApp Web instead.</li>
          <li><strong>Check the chat and press send.</strong> Nothing goes out before you do.</li>
        </Steps>
      ),
    },
    {
      id: "devices",
      title: "On Android, iPhone and a computer",
      content: (
        <Table
          caption="What happens on each device"
          head={["Device", "What opens", "You need"]}
          rows={[
            ["Android or iPhone", "The WhatsApp app, in a chat with that number", "WhatsApp installed"],
            ["Computer, Open in WhatsApp", "A WhatsApp page that offers the desktop app or WhatsApp Web", "Either one, linked to your phone"],
            ["Computer, Open WhatsApp Web", "The chat in your browser", "WhatsApp Web, already linked"],
          ]}
        />
      ),
    },
    {
      id: "by-hand",
      title: "How to do it without any tool",
      content: (
        <>
          <p>
            Type <strong>wa.me/</strong> and the full number into your browser’s address bar, with the country code and digits
            only. For +1 202 555 0123, that is wa.me/12025550123.
          </p>
          <p>Another way is to send the number to yourself in WhatsApp and tap it. If it is on WhatsApp, you can choose to chat with it.</p>
        </>
      ),
    },
    {
      id: "when",
      title: "When it’s useful",
      content: (
        <>
          <ul>
            <li>A customer called and you want to answer in writing.</li>
            <li>You’re delivering and need a location.</li>
            <li>You’re buying or selling something once.</li>
            <li>You don’t want customers mixed in with your own contacts.</li>
          </ul>
          <Note title="Write to people who expect to hear from you.">
            Say who you are in the first line and why you’re writing. This tool opens one chat at a time and can’t send in bulk.
          </Note>
          <p>
            If customers write to you more often than you write to them, a <Link href="/tools/whatsapp-link-generator">WhatsApp link</Link> lets
            them start the chat.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    { q: "Is it free?", a: "Yes. It is 100% free, with no sign-up, no app and no limit." },
    { q: "Will the other person see my number?", a: "Yes. It is a normal WhatsApp message from your account. Only the step of saving the contact is skipped." },
    { q: "Why does WhatsApp say the number isn’t on WhatsApp?", a: "The number has no WhatsApp account, or a digit is wrong. Check the country first. For a mobile number in Argentina, there must be a 9 after the 54." },
    { q: "Does it work with WhatsApp Business?", a: "Yes, both for your account and for the number you write to." },
    { q: "Do you store the numbers I type?", a: "No. They stay in your browser. If you tick the box to remember recent numbers, the list is saved on your device only, and you can clear it at any time." },
    { q: "Can I save the contact later?", a: "Yes. Open the chat in WhatsApp, tap the number at the top and add it to your contacts." },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to use click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
  ],
};
