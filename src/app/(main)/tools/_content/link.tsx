import Link from "next/link";
import { Note, Steps, Table, type PostContent } from "../../blog/_parts/parts";

export const link: PostContent = {
  sections: [
    {
      id: "how",
      title: "How to make a WhatsApp link",
      content: (
        <Steps>
          <li><strong>Choose your country and type your number.</strong> Local numbers that start with 0 are fine. The generator removes the 0 and adds the country code.</li>
          <li><strong>Add a message.</strong> It is optional, but it tells you where a customer came from. For example: “Hi! I saw your Instagram and have a question.”</li>
          <li><strong>Press Test it.</strong> Your own chat should open with the message typed in.</li>
          <li><strong>Copy the link</strong> and paste it wherever customers find you.</li>
        </Steps>
      ),
    },
    {
      id: "format",
      title: "The wa.me link format",
      content: (
        <>
          <p>You can also write the link by hand. These are the three forms WhatsApp describes:</p>
          <Table
            caption="WhatsApp link formats"
            head={["Link", "What it opens"]}
            rows={[
              ["https://wa.me/12025550123", "A chat with that number"],
              ["https://wa.me/12025550123?text=Hi%21%20Is%20this%20available%3F", "The same chat, with “Hi! Is this available?” typed in"],
              ["https://wa.me/?text=Look%20at%20this", "A list of the sender’s own chats, to choose who gets the text"],
            ]}
          />
          <p>Most broken links have one of these mistakes in the number:</p>
          <ul>
            <li>A plus sign, spaces, brackets or dashes. Only digits work.</li>
            <li>A 0 kept after the country code. In the UK, 07700 900123 becomes 447700900123.</li>
            <li>No country code at all.</li>
          </ul>
        </>
      ),
    },
    {
      id: "where",
      title: "Where to put your WhatsApp link",
      content: (
        <>
          <Table
            caption="Places to share a WhatsApp link"
            head={["Place", "How"]}
            rows={[
              ["Google Business Profile", "Edit profile > Contact > Chat, choose WhatsApp and paste the link. Google only offers this in some regions"],
              ["Instagram bio", "Edit profile > Links, then add it as an external link"],
              ["Email signature", "Link the words “Chat on WhatsApp” with the HTML version"],
              ["Your website", <>Use the <Link key="button" href="/tools/whatsapp-chat-button-generator">chat button generator</Link></>],
              ["Shop window, menu or flyer", <>Turn it into a <Link key="qr" href="/tools/whatsapp-qr-code-generator">QR code</Link></>],
            ]}
          />
          <Note title="Use a different message in each place.">
            “I saw you on Google” and “I saw your flyer” cost nothing, and the first line of each chat shows you what works.
          </Note>
        </>
      ),
    },
    {
      id: "short-link",
      title: "Is there a shorter WhatsApp link?",
      content: (
        <p>
          Yes, if you use the WhatsApp Business app. Open <strong>Tools &gt; Short link</strong> and WhatsApp gives you an
          address like wa.me/message/ABC123 that hides your number in the link itself. You can change its message later
          without changing the link. The link from this generator works with any WhatsApp number, business or personal.
        </p>
      ),
    },
  ],
  faqs: [
    { q: "Is this WhatsApp link generator free?", a: "Yes. It is 100% free, with no sign-up and no limit on how many links you make." },
    { q: "Do WhatsApp links expire?", a: "A wa.me link has no expiry date. It stops working only if the number leaves WhatsApp, so make a new link if you change your number." },
    { q: "Does it work with WhatsApp Business?", a: "Yes. The same link works for numbers on WhatsApp and on WhatsApp Business." },
    { q: "Will people see my phone number?", a: "Yes. The number is part of the link, and it shows in the chat." },
    { q: "Can I make a link for a WhatsApp group?", a: "Not here. Groups have their own invite link. Open the group’s info in WhatsApp and choose the option to invite with a link." },
    { q: "Does Wapnex store my number?", a: "No. The link is made in your browser. Your number and message are not sent to us or saved." },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to use click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
    { title: "WhatsApp Help Center: How to create short links", url: "https://faq.whatsapp.com/502291734918768" },
    { title: "Google Business Profile Help: Chat with customers from your Business Profile", url: "https://support.google.com/business/answer/15013580" },
  ],
};
