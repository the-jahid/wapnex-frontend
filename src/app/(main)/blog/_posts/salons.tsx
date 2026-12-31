import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const salons: PostContent = {
  sections: [
    {
      id: "why",
      title: "Clients message when you can’t",
      content: (
        <>
          <p>During the day your hands are full, and in the evening you’re closed. That is when a lot of booking happens:</p>
          <ul>
            <li>
              <strong>46% of appointments</strong> were booked while the salon was closed, in Phorest’s 2019 study of more than
              5,000 salons and spas.
            </li>
            <li>
              <strong>38%</strong> were booked outside 9 AM to 6 PM on Booksy, most of them between 6 PM and midnight.
            </li>
            <li>
              <strong>62% of clients who cancel</strong> give less than 24 hours’ notice, in a Fresha survey of UK salons and
              clients in December 2025. The sooner you read that message, the better your chance of filling the chair.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "what-it-does",
      title: "What the AI answers, and what stays with you",
      content: (
        <Table
          caption="How to split salon messages between the AI and your team"
          head={["Client writes", "Who answers", "What happens"]}
          rows={[
            ["“How much is a balayage?”", "AI", "Gives your “from” price and asks for a photo of their hair now"],
            ["“Are you open on Sunday?”", "AI", "Answers from your opening hours"],
            ["“Can I come on Friday at 5?”", "AI, then you", "Collects the details, and you confirm the time"],
            ["“Is Maya working tomorrow?”", "AI", "Answers from the rota, if you keep it up to date"],
            ["“I’m running 15 minutes late”", "AI, then you", "Replies kindly with your policy and alerts you"],
            ["“My scalp is burning after the colour”", "You", "The AI calls a person in at once. It never judges a reaction"],
            ["“I’m not happy with my nails”", "You", "The AI passes it to you and can stop replying in that chat"],
          ]}
        />
      ),
    },
    {
      id: "set-up",
      title: "Set up your free AI receptionist",
      content: (
        <>
          <Steps>
            <li>
              Create a free Wapnex account. On the salon’s phone, open WhatsApp, tap{" "}
              <Path>Linked devices &gt; Link a device</Path> and scan the QR code. No Meta API key is needed, and you keep using
              WhatsApp as before.
            </li>
            <li>Under <Path>Knowledge Base</Path>, add your price list, how long each service takes, opening hours, who works when, parking and your cancellation policy.</li>
            <li>Paste the receptionist instructions below into the <Path>System prompt</Path>.</li>
            <li>
              Under <Path>Take Order</Path>, paste the appointment instructions, switch on <Path>Enable order taking</Path> and
              add your number under <Path>Order alerts on WhatsApp</Path>.
            </li>
            <li>
              Under <Path>Human Intervention</Path>, write “a reaction, rash, pain or burning, a complaint, or a refund” and add
              the number to alert.
            </li>
            <li>Under <Path>Images & Files</Path>, upload your price list and photos of your work, and say when to send them.</li>
            <li>Ask for a colour appointment from another phone and check that the request reaches you.</li>
          </Steps>
          <CopyText title="Salon receptionist instructions">
            {`You are the WhatsApp receptionist for [Salon name] in [area]. Be warm and brief.
Answer using only our information. For colour, extensions and anything that depends on the hair, give the "from" price and say [name] will confirm it after seeing a photo.
Never say a colour or treatment is safe for someone. Never judge a rash, reaction or allergy: pass it to us straight away.
If someone wants to cancel or is late, be kind, tell them our policy, [your policy], and pass it on.
Never promise a time. Say [name] will confirm it in this chat.`}
          </CopyText>
          <CopyText title="Appointment instructions">
            {`Treat every appointment as an order, but call it an "appointment request" when you talk to the client.
Collect: name, service, stylist if they have a favourite, and two days and times that suit them.
For hair colour, also ask when we last coloured their hair, and whether they have ever reacted to hair dye or a black henna tattoo.
If someone wants colour within the next 48 hours, say they may need a patch test first and that [name] will tell them.
Read it back in one short message and get a yes before you save it. Never say it is booked.`}
          </CopyText>
          <TryFree>
            Keep your hands on the client in the chair. Wapnex answers the others 100% free, with no Meta API key and no limit
            on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: a colour enquiry at 9:40 PM",
      content: (
        <>
          <Chat
            label="Example conversation with a hair salon"
            lines={[
              { who: "Hannah", text: "Hi! How much for a balayage, and could you do Friday?" },
              { who: "Lune Hair", ai: true, text: "Hi Hannah! Balayage starts from £120. Could you send a photo of your hair now, and tell me when we last coloured it?" },
              { who: "Hannah", text: "📷 Photo" },
              { who: "Hannah", text: "I’ve never been to you before" },
              { who: "Lune Hair", ai: true, text: "Thank you! For a first colour with us you’ll need a patch test at least 48 hours before, so Maya will tell you if Friday can work. Have you ever reacted to hair dye or a black henna tattoo?" },
              { who: "Hannah", text: "No, never. Saturday is fine too" },
              { who: "Lune Hair", ai: true, text: "Great. So that’s a balayage with Maya, Friday or Saturday, new client, no past reactions. Shall I send it to her?" },
            ]}
          />
          <p>Maya sees the photo, the service and both days in one message, and can confirm before she opens.</p>
        </>
      ),
    },
    {
      id: "ask",
      title: "What to ask for each service",
      content: (
        <>
          <Table
            caption="Questions that save time before a salon appointment"
            head={["Service", "Ask", "Why"]}
            rows={[
              ["Cut and blow-dry", "Hair length, favourite stylist", "To allow the right time"],
              ["Hair colour", "Photo now, the look they want, last colour, past reactions", "Price, time and the patch test"],
              ["Nails", "Gel or acrylic, anything to remove, a photo of the design", "Removal and nail art add time"],
              ["Lashes and brows", "Tint or extensions, past reactions", "Tests, as your product’s instructions say"],
              ["Massage and facials", "Which treatment and how long", "Leave health questions for your consultation form"],
              ["Weddings", "Date, number of people, venue", "You can quote in one reply"],
            ]}
          />
          <Note title="Patch tests stay your decision.">
            The UK’s National Hair & Beauty Federation says an allergy alert test should be done at least 48 hours before
            colour, and that you shouldn’t colour the hair of anyone who has reacted to hair dye or black henna. The AI can ask
            the questions early. You check the answers, do the test and keep the record. Outside the UK, follow your local rules
            and the product’s instructions.
          </Note>
        </>
      ),
    },
    {
      id: "prices",
      title: "What AI receptionists for salons cost",
      content: (
        <>
          <Table
            caption="AI receptionists for salons, checked on 31 December 2026"
            head={["Tool", "Answers", "Price", "Included"]}
            rows={[
              ["Fresha AI Concierge", "Messages", "$29.95 a month per location, on top of Fresha", "Unlimited messaging"],
              ["Fresha AI Concierge, with calls", "Calls and messages", "$99.95 a month per location, on top of Fresha", "200 minutes"],
              ["GlossGenius Reception", "Calls and texts", "$50 a month, on top of a plan from $24", "100 minutes and 200 texts"],
              ["Goodcall", "Phone calls", "$79 a month", "100 different callers"],
              ["Wapnex (ours)", "WhatsApp messages, voice notes and photos", <b key="price">$0</b>, <b key="limit">No limit on replies</b>],
            ]}
          />
          <p>
            Fresha shows prices in your own currency and doesn’t offer the version with calls everywhere. Its dollar prices
            here come from two comparison guides, listed under Sources.
          </p>
          <p>
            Pay for one of these if most of your clients phone, or if the AI must write straight into your salon software. If
            clients message you on WhatsApp, start with the free one. You can keep your booking app and have the AI send its
            link.
          </p>
        </>
      ),
    },
    {
      id: "no-shows",
      title: "Fewer empty chairs",
      content: (
        <>
          <p>
            On the <Path>Follow-ups</Path> page, paste this rule and set it to check every 12 hours. Wapnex sends at most one
            message after each message from a client, so nobody gets chased.
          </p>
          <CopyText title="Reminder rule for salons">
            {`If we confirmed an appointment with a date and time in this chat, send one short, friendly reminder the day before, with the service, the time and the stylist's name.
Ask them to tell us today if they can't come, so we can offer the time to someone else.
Don't send it if they cancelled or the appointment has passed.`}
          </CopyText>
          <p>
            Our <Link href="/blog/whatsapp-appointment-booking">guide to WhatsApp appointment booking</Link> has the booking
            link set-up and messages for confirming, moving and missed visits.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Is there a free AI receptionist for salons?",
      a: "Yes. Wapnex, our own tool, is 100% free and answers clients on your salon’s WhatsApp, with no trial, no paid plan and no limit on replies. The ones that answer phone calls charge a monthly fee.",
    },
    {
      q: "Can it answer my salon’s phone calls?",
      a: "No. Wapnex answers WhatsApp messages, voice notes and photos. Add “message us on WhatsApp for prices and appointments” to your voicemail greeting, and missed callers get an answer in the chat.",
    },
    {
      q: "Does it work with Fresha, Booksy or my booking app?",
      a: "The AI can send clients the booking link from any app. It doesn’t write into Fresha or Booksy. If you take bookings by hand, it collects the request and you add it to your diary.",
    },
    {
      q: "Can clients reach it from Instagram?",
      a: "It only works on WhatsApp, so put a wa.me link in your Instagram bio. Clients tap it and the chat opens with your ready-made first message.",
    },
    {
      q: "Can the AI give a price from a photo?",
      a: "It can look at the photo, but it shouldn’t quote from it. The instructions in this guide make it share your “from” price and leave the final one to the stylist.",
    },
    {
      q: "Does it work for nail bars, barbers and spas?",
      a: "Yes. You write the services and the questions, so it works for nails, barbering, lashes, brows, massage and mobile beauty.",
    },
  ],
  sources: [
    { title: "Hairdressers Journal: Phorest’s study of 5,000 salons (June 2019)", url: "https://hji.co.uk/nearly-half-of-salon-appointments-booked-outside-of-salon-hours" },
    { title: "Booksy: Online booking habits in salons", url: "https://biz.booksy.com/en-us/blog/customers-online-booking-habits" },
    { title: "Fresha: What cancellations cost salons (February 2026)", url: "https://www.fresha.com/blog/cancellations-cost-study" },
    { title: "NHBF: Allergy alert test protocols, questions and answers (2025)", url: "https://www.nhbf.co.uk/documents/nhbf-faqs-allergy-alert-testing-protocols/factsheet-faqs-allergy-alert-testing-protocols-2025.pdf" },
    { title: "Fresha pricing", url: "https://www.fresha.com/pricing" },
    { title: "Invent: AI assistants for salons and spas, with Fresha’s dollar prices", url: "https://www.useinvent.com/blog/best-ai-assistant-for-salons-and-spas" },
    { title: "The Salon Business: AI receptionists for salons", url: "https://thesalonbusiness.com/best-ai-receptionists-for-salons" },
    { title: "GlossGenius pricing", url: "https://glossgenius.com/pricing" },
    { title: "Goodcall pricing", url: "https://www.goodcall.com/pricing" },
  ],
};
