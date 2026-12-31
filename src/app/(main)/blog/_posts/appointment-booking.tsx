import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const appointmentBooking: PostContent = {
  sections: [
    {
      id: "ways",
      title: "4 free ways to take bookings on WhatsApp",
      content: (
        <>
          <Table
            caption="Free ways to book appointments on WhatsApp"
            head={["Way", "Who picks the time", "Good for", "The catch"]}
            rows={[
              ["1. A booking link", "The customer, from your free slots", "Fixed-length visits, one person’s diary", "They leave the chat, and many ask a question first"],
              ["2. An AI agent that takes the request", "The customer asks, you confirm", "Services where length or price depends on the job", "You still send the final yes"],
              ["3. Both together", "The customer, after the AI has answered", "Busy businesses with simple slots", "Two things to set up"],
              ["4. Meta Business Agent with a calendar", "Meta’s AI", "Businesses that already have it", "Only for select businesses, and free up to a limit"],
            ]}
          />
          <p>
            We’d pick the second or third way for most small businesses. People often message to ask “how much?” and “can you do
            Friday?” together, and a link answers only half of that.
          </p>
        </>
      ),
    },
    {
      id: "ai",
      title: "Let AI take the booking request in the chat",
      content: (
        <>
          <Chat
            label="Example with a dog groomer"
            lines={[
              { who: "Tom", text: "Hi, can you fit in a cockapoo for a full groom this week?" },
              { who: "Paws & Suds", ai: true, text: "Hi Tom! A full groom for a cockapoo is £48 and takes about 2 hours. We’re open Tuesday to Saturday. Which day and time would suit you?" },
              { who: "Tom", text: "Friday morning? He’s called Biscuit" },
              { who: "Paws & Suds", ai: true, text: "So that’s a full groom for Biscuit the cockapoo, Friday morning, £48. Shall I send this to Amy?" },
              { who: "Tom", text: "Yes please" },
              { who: "Paws & Suds", ai: true, text: "Done! Amy will confirm the time here." },
              { who: "Amy, from her phone", text: "Hi Tom, Friday 8 January at 10 AM is yours. Reply YES to keep it." },
            ]}
          />
          <p>Here is how to set that up with Wapnex, our free WhatsApp AI agent:</p>
          <Steps>
            <li>
              Create a free Wapnex account. On your phone, open WhatsApp, tap <Path>Linked devices &gt; Link a device</Path> and
              scan the QR code. You keep your number, and no Meta API key is needed.
            </li>
            <li>Under <Path>Knowledge Base</Path>, add your services with the price and length of each, your opening days, your address and your cancellation policy.</li>
            <li>
              Under <Path>Take Order</Path>, paste the booking instructions below, then switch on <Path>Enable order taking</Path>.
              Add your own number under <Path>Order alerts on WhatsApp</Path>, and each request arrives on your phone.
            </li>
            <li>When a request comes in, check your diary and confirm it in the chat with the full date and time.</li>
            <li>Book a visit yourself from another phone. Ask for a day you’re closed, too, and see what it says.</li>
          </Steps>
          <CopyText title="Booking instructions">
            {`Treat every appointment as an order, but call it a "booking request" when you talk to the customer.
Collect: name, the service, and the day and time they would like. If they are flexible, ask for a second choice.
Only offer days and hours when we are open: [Tuesday to Saturday, 9 AM to 5 PM].
Say what the service costs and how long it takes, from our information.
Read the request back in one short message and get a yes before you save it.
Then say [name] will confirm the time in this chat. Never say the appointment is booked, and never say a time is free.`}
          </CopyText>
          <Note title="Why it doesn’t say “booked”.">
            The AI can’t see your diary, so a promise could double-book you. If your booking software has an API, you can
            connect it under <b>Tools</b> and let the AI check free slots.
          </Note>
          <TryFree>
            Wake up to booking requests instead of unread messages. Wapnex is 100% free, with no Meta API key and no limit on
            replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "link",
      title: "Make a free booking link with Google Calendar",
      content: (
        <>
          <p>A personal Google account includes one booking page. You need a computer to make it.</p>
          <Steps>
            <li>Open Google Calendar and click <Path>Create &gt; Appointment schedule</Path>.</li>
            <li>
              Set how long a visit takes and the hours you work. Under booked appointment settings, add buffer time between
              visits.
            </li>
            <li>Select <Path>Check calendars for availability</Path>, so times when you’re busy aren’t offered. Save it.</li>
            <li>Under <Path>Booking pages</Path> on the left, point at your page and click <Path>Copy link</Path>.</li>
            <li>
              Save the link as a quick reply in WhatsApp Business, or give it to your AI agent with the instruction below.
            </li>
          </Steps>
          <CopyText title="Tell the AI when to send the link">
            {`When someone wants an appointment, answer their question first. Then send this link so they can pick a time: [your booking link].
If they can't use it or no time suits them, ask for the service and two days that work, and say [name] will reply here.`}
          </CopyText>
          <Table
            caption="Free booking pages compared"
            head={["Tool", "What $0 includes", "What you pay for"]}
            rows={[
              ["Google Calendar", "One booking page", "More pages, automatic email reminders and payments"],
              ["Calendly", "One event type", "Unlimited event types, from $10 a month billed yearly"],
              ["Zoho Bookings", "One user, with email notifications", "More users, from $6 a month each, billed yearly"],
            ]}
          />
          <p>
            Google asks for the customer’s name and email, and by default nobody can book less than 4 hours ahead. If you see no
            times today, that’s why.
          </p>
        </>
      ),
    },
    {
      id: "reminders",
      title: "Send reminders on WhatsApp, automatically",
      content: (
        <>
          <p>
            A reminder helps people turn up. In a Cochrane review of healthcare
            appointments, 78.6% of people came after a text reminder and 67.8% came without one.
          </p>
          <Steps>
            <li>In Wapnex, open <Path>Follow-ups</Path>, choose your number and paste the rule below.</li>
            <li>Under <Path>Check chats every</Path>, choose 12 hours or less, so a run always falls on the day before.</li>
            <li>Run a preview and read the messages. When they look right, switch on <Path>Send follow-ups automatically</Path>.</li>
          </Steps>
          <CopyText title="Appointment reminder rule">
            {`If we confirmed an appointment with a date and time in this chat, send one short reminder the day before, with the service, the time and our address.
Ask the customer to reply here if they need to change it.
Don't send a reminder if they cancelled, or if the appointment has passed.`}
          </CopyText>
          <p>
            Two habits make it reliable. Write the full date when you confirm, because “see you Friday” is easy to misread. And
            ask for a YES: Wapnex sends at most one follow-up after each message from a customer, so a fresh reply makes sure
            the reminder can go out.
          </p>
        </>
      ),
    },
    {
      id: "messages",
      title: "4 booking messages to copy",
      content: (
        <>
          <CopyText title="Confirm">
            {`Hi [name], you're booked for [service] on [Friday 8 January] at [10 AM]. We're at [address]. Reply YES to keep it, or tell me if another time is better.`}
          </CopyText>
          <CopyText title="Fully booked">
            {`Hi [name], [Friday] is full, sorry! I can do [Saturday at 9 AM] or [Tuesday at 2 PM]. Would you like one of those, or shall I message you if Friday opens up?`}
          </CopyText>
          <CopyText title="Move an appointment">
            {`No problem, [name]. Your [service] on [old day] is cancelled. I have [option 1] or [option 2]. Which one suits you?`}
          </CopyText>
          <CopyText title="Missed appointment">
            {`Hi [name], we missed you at [time] today. I hope everything is OK. Would you like a new time? Our policy for missed visits is [policy].`}
          </CopyText>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Does WhatsApp Business have appointment booking?",
      a: "Not for most businesses. Meta Business Agent can schedule appointments in one connected calendar, but only select businesses have it. Everyone else can send a booking link or use an AI agent that takes the request in the chat.",
    },
    {
      q: "Is there a free WhatsApp booking system?",
      a: "Yes. Wapnex takes booking requests in the chat and sends reminders for $0, with no Meta API key and no limit on replies. Google Calendar adds a free booking page if you want customers to pick a slot themselves.",
    },
    {
      q: "Can I connect WhatsApp to Google Calendar?",
      a: "Not directly in the WhatsApp Business app, unless you have Meta Business Agent. You can send customers a Google Calendar booking link, which adds the visit to your calendar. An AI agent can send that link for you.",
    },
    {
      q: "Can the AI book the appointment without me?",
      a: "Yes, if it sends your booking link or your booking software has an API you connect under Tools in Wapnex. Otherwise it collects the request and you confirm, so nobody is double-booked.",
    },
    {
      q: "Do customers need an app or an account to book?",
      a: "No. They send a WhatsApp message the way they do now. The AI also understands voice messages of up to five minutes.",
    },
    {
      q: "Which businesses can use this?",
      a: <>Any that work by appointment, such as groomers, tutors, photographers, driving instructors and repair shops. There are separate guides for <Link href="/blog/whatsapp-ai-receptionist-for-clinics">clinics</Link>, <Link href="/blog/ai-receptionist-for-salons">salons</Link> and <Link href="/blog/ai-receptionist-for-tradesmen">tradesmen</Link>.</>,
    },
  ],
  sources: [
    { title: "Google Calendar Help: Create an appointment schedule", url: "https://support.google.com/calendar/answer/10729749?hl=en" },
    { title: "Google Calendar Help: Share your appointment schedule", url: "https://support.google.com/calendar/answer/10733297?hl=en" },
    { title: "Google Calendar Help: Compare premium features for appointment schedules", url: "https://support.google.com/calendar/answer/16287038?hl=en" },
    { title: "Calendly pricing", url: "https://calendly.com/pricing" },
    { title: "Zoho Bookings pricing", url: "https://www.zoho.com/bookings/pricing.html" },
    { title: "WhatsApp Help Center: Connect and manage your calendar account with Meta Business Agent", url: "https://faq.whatsapp.com/1474886260686868/" },
    { title: "WhatsApp Help Center: About using Meta Business Agent to chat with customers", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "Cochrane: Mobile phone messaging reminders for attendance at healthcare appointments (2013)", url: "https://www.cochrane.org/evidence/CD007458_mobile-phone-messaging-reminders-attendance-healthcare-appointments" },
  ],
};
