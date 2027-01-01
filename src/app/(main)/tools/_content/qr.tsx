import Link from "next/link";
import { Note, Steps, Table, type PostContent } from "../../blog/_parts/parts";

export const qr: PostContent = {
  sections: [
    {
      id: "how",
      title: "How to make a WhatsApp QR code",
      content: (
        <Steps>
          <li><strong>Type your WhatsApp number.</strong> The country code is added for you.</li>
          <li><strong>Add a message</strong>, such as “Could you send me the menu, please?”. The customer only has to press send.</li>
          <li><strong>Choose how it looks:</strong> just the code or a sign with a headline, and the WhatsApp icon or your own logo in the middle.</li>
          <li><strong>Download it.</strong> Take the PNG for a document or a post, and the SVG for a printer or designer, because it stays sharp at any size.</li>
          <li><strong>Scan it with your phone</strong> before you print more than one.</li>
        </Steps>
      ),
    },
    {
      id: "size",
      title: "What size should you print it?",
      content: (
        <>
          <p>A common rule of thumb is one tenth of the distance people scan from. So:</p>
          <Table
            caption="Print sizes for a WhatsApp QR code"
            head={["Where", "Scanned from", "Width of the code"]}
            rows={[
              ["Business card or receipt", "A hand’s length", "2.5 cm (1 inch)"],
              ["Table, menu or counter", "50 cm (20 inches)", "5 cm (2 inches)"],
              ["Shop window or door", "1 to 1.5 m (3 to 5 feet)", "10 to 15 cm (4 to 6 inches)"],
              ["Poster or vehicle", "3 m (10 feet)", "30 cm (12 inches)"],
            ]}
          />
          <p>
            Keep the white edge around the code. Scanners need it, and the downloads already have it. Use a dark colour on
            white, never a light code on a dark background.
          </p>
          <Note title="Long messages make busy codes.">
            Each extra letter adds detail. Under about 100 letters, the code stays easy to scan even when it’s small.
          </Note>
        </>
      ),
    },
    {
      id: "ideas",
      title: "Where shops and restaurants use it",
      content: (
        <ul>
          <li><strong>On the counter:</strong> “Chat with us on WhatsApp”, so people can ask later instead of taking a card.</li>
          <li><strong>On tables and menus:</strong> a message that asks for the menu or starts an order. See <Link href="/blog/whatsapp-ordering-system-for-restaurants">taking restaurant orders on WhatsApp</Link>.</li>
          <li><strong>On the door after closing time:</strong> “We’re closed, but you can still message us”.</li>
          <li><strong>On packages and receipts:</strong> a message for help with an order, or to order again.</li>
          <li><strong>On a van or a job-site board:</strong> “I saw your van and need a quote”.</li>
        </ul>
      ),
    },
    {
      id: "app",
      title: "This generator or the QR code in WhatsApp Business?",
      content: (
        <Table
          caption="Two ways to get a WhatsApp QR code"
          head={["Question", "This generator", "WhatsApp Business app"]}
          rows={[
            ["Where", "This page", "Tools > Short link > View QR code"],
            ["Works with", "Any WhatsApp number", "WhatsApp Business only"],
            ["Your logo and colours", "Yes", "No"],
            ["Sign to print", "Yes", "No"],
            ["Several codes with different messages", "Yes", "One code for the app"],
            ["Change the message after printing", "No. Make a new code", "Yes"],
            ["Stops working if", "The number leaves WhatsApp", "You reset it or delete the account"],
          ]}
        />
      ),
    },
  ],
  faqs: [
    { q: "Is this WhatsApp QR code generator free?", a: "Yes. It is 100% free, including logos, colours, signs and both file types. There is no sign-up and no watermark." },
    { q: "Does the QR code expire?", a: "No. The code contains WhatsApp’s own link to your number, not a link to us. It works for as long as the number is on WhatsApp." },
    { q: "Is this the same as the QR code for WhatsApp Web?", a: "No. This code lets customers start a chat with you. The one on WhatsApp Web links a computer to your account, so never share that one." },
    { q: "Do customers need an app to scan it?", a: "Most phones read QR codes with the normal camera. They need WhatsApp to open the chat." },
    { q: "Can I see how many people scanned it?", a: "Not from the code. Give each place its own message, such as “I saw your flyer”, and count the chats that start with it." },
    { q: "Is my logo uploaded anywhere?", a: "No. The code is made in your browser. Your number, message and logo are not sent to us or saved." },
  ],
  sources: [
    { title: "WhatsApp Help Center: About QR codes for the WhatsApp Business app", url: "https://faq.whatsapp.com/888878128766436" },
    { title: "WhatsApp Help Center: How to use click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
    { title: "DENSO WAVE: The margin a QR code needs", url: "https://www.qrcode.com/en/howto/code.html" },
  ],
};
