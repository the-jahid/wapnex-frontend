import Link from "next/link";
import { CopyText } from "../../blog/_parts/copy-text";
import { Chat, Path, Steps, Table, type PostContent } from "../../blog/_parts/parts";

const question = "Hi, is the blue jacket still available in M? And do you deliver on Saturday?";

export const autoReply: PostContent = {
  sections: [
    {
      id: "how",
      title: "How to set up an auto reply on WhatsApp",
      content: (
        <>
          <p>Automatic replies are in the free WhatsApp Business app. The regular WhatsApp app doesn’t have them.</p>
          <Steps>
            <li>
              <strong>Greeting message.</strong> Open <Path>{"Tools > Greeting message"}</Path>, switch it on and paste your
              text. It goes out when someone writes for the first time, or again after 14 days without a message.
            </li>
            <li>
              <strong>Away message.</strong> Open <Path>{"Tools > Away message"}</Path>, paste your text and choose when it
              goes out: always, on a schedule you set, or outside your business hours.
            </li>
            <li>
              <strong>Quick replies.</strong> Open <Path>{"Tools > Quick replies"}</Path> and save the answers you type every
              day with a shortcut, such as /price. These don’t send themselves. You pick one in the chat.
            </li>
          </Steps>
        </>
      ),
    },
    {
      id: "which",
      title: "Which message goes where?",
      content: (
        <Table
          caption="The seven messages and where to use them"
          head={["Message", "Use it as", "What it should say"]}
          rows={[
            ["Greeting", "Greeting message", "Who you are, what to send you and when you’ll reply"],
            ["Closed for the day", "Away message", "Your opening hours"],
            ["Busy right now", "Away message, set to always send", "That you’ve seen it, and a time you can keep"],
            ["On holiday", "Away message, on a schedule", "The day you’re back"],
            ["Price question", "Quick reply", "The details you need to give a price"],
            ["Booking request", "Quick reply", "That the time isn’t confirmed yet"],
            ["Order received", "Quick reply", "When you’ll confirm the total"],
          ]}
        />
      ),
    },
    {
      id: "samples",
      title: "WhatsApp auto reply samples to copy and paste",
      content: (
        <>
          <p>Three finished examples, if you’d rather change a few words than fill in the form.</p>
          <CopyText title="Greeting for a restaurant">
            {`Hi! 👋 Thanks for messaging [Restaurant name]. To order, send us the dishes and your address. To book a table, send the day, time and number of people. We'll reply within a few minutes. Menu: [link]`}
          </CopyText>
          <CopyText title="Away message for a clinic">
            {`Thank you for contacting [Clinic name]. We are closed now and open again at [time]. Please send the appointment you need and the days that suit you, and we will reply in the morning. In an emergency, call [emergency number].`}
          </CopyText>
          <CopyText title="Busy message for a one-person business">
            {`Hi, it's [your name]. I'm on a job and can't type right now. Send me a photo, your area and what you need, and I'll answer by [time] today.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "ai",
      title: "Auto reply or AI reply?",
      content: (
        <>
          <p>An auto reply sends the same text whatever the customer asks. Here is one question, answered both ways:</p>
          <Chat
            label="Example with an auto reply"
            aiTag=" (auto reply)"
            lines={[
              { who: "Sam", text: question },
              { who: "Harbour Outfitters", ai: true, text: "Thanks for messaging us! We’re closed right now and open at 9 AM." },
            ]}
          />
          <Chat
            label="Example with an AI agent"
            lines={[
              { who: "Sam", text: question },
              { who: "Harbour Outfitters", ai: true, text: "Hi Sam! Yes, the blue jacket is in stock in M, for $59. We deliver on Saturdays if you order by Friday at 4 PM. Shall I take your order?" },
            ]}
          />
          <p>
            Start with an auto reply if you get a few messages a day. Move to an AI agent when the same questions keep coming
            or customers write at night. Wapnex makes one for free on the number you already use, with no Meta API key. Our
            guide to <Link href="/blog/automate-whatsapp-business-messages-free">automating WhatsApp messages</Link> shows both set-ups.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    { q: "Is this auto reply generator free?", a: "Yes. It is 100% free, with no sign-up. Copy as many messages as you like." },
    { q: "Does it use AI?", a: "No. It fills in messages our team wrote, with your details. That makes it instant, and nothing you type leaves your browser." },
    { q: "Can I set an auto reply on regular WhatsApp?", a: "Not in the app itself. Greeting and away messages are only in the WhatsApp Business app, which is also free. Wapnex can add AI replies to either one." },
    { q: "Why isn’t my away message sending?", a: "Check that your phone is online, because the app sends the message from your phone. Then check the schedule, and who it is set to go to." },
    { q: "How long should an auto reply be?", a: "Two or three sentences. People read it on a phone, often in the notification. Say when you’ll answer and ask for the one detail you need most." },
    { q: "Should I say that a reply is automatic?", a: "Yes, if it could be mistaken for a person. If an AI agent answers your customers, tell them they’re chatting with AI." },
  ],
  sources: [
    { title: "WhatsApp Help Center: How to use greeting messages", url: "https://faq.whatsapp.com/501866148528310" },
    { title: "WhatsApp Help Center: How to use away messages", url: "https://faq.whatsapp.com/2565868990219715" },
    { title: "WhatsApp Help Center: How to use quick replies", url: "https://faq.whatsapp.com/1791149784551042" },
  ],
};
