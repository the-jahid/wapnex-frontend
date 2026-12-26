import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const realEstate: PostContent = {
  sections: [
    {
      id: "speed",
      title: "Why the first reply wins the lead",
      content: (
        <>
          <p>
            Property leads go cold fast. In a study of 1.25 million online sales leads, Harvard Business Review found that
            firms that tried to contact a lead within an hour were nearly 7 times as likely to qualify it as firms that
            tried an hour later, and more than 60 times as likely as firms that waited 24 hours or more.
          </p>
          <p>
            Buyers still want an agent. In the US, 88% of recent buyers bought through an agent or broker and 91% of sellers
            used one, according to the National Association of Realtors’ 2025 profile. What buyers won’t do is wait. An AI
            agent gives the first answer while you are at a viewing, on another call or asleep, and hands the buyer to you
            once they are worth your time.
          </p>
        </>
      ),
    },
    {
      id: "split",
      title: "What the AI agent handles and what stays with you",
      content: (
        <Table
          caption="How to split a property lead between the AI agent and you"
          head={["Task", "AI agent", "You"]}
          rows={[
            ["First reply to a new enquiry", "Within seconds, day or night", "Nothing"],
            ["Qualifying questions", "Asks one or two at a time and remembers the answers", "Read the summary"],
            ["Brochures, floor plans, price lists and photos", "Sends the file you uploaded for that project", "Upload once, update when prices change"],
            ["Site visits and viewings", "Collects the preferred day and time", "Confirm the slot"],
            ["Price negotiation and offers", "Says you will discuss it", "Negotiate"],
            ["Loans, legal checks and title documents", "Shares only what you wrote down", "Advise, or bring in your partners"],
            ["Buyers who went quiet", "Follows up once, by your rule", "Call the warm ones"],
          ]}
        />
      ),
    },
    {
      id: "questions",
      title: "The 6 questions that qualify a property lead",
      content: (
        <>
          <ol>
            <li><strong>Buy or rent?</strong> And to live in or as an investment.</li>
            <li><strong>Which area or project?</strong></li>
            <li><strong>Budget.</strong> A range is fine.</li>
            <li><strong>Size.</strong> Bedrooms, or the plot or floor area.</li>
            <li><strong>When?</strong> The month they want to move in or buy.</li>
            <li><strong>How will they pay?</strong> A pre-approved loan, their own funds, or after selling another property.</li>
          </ol>
          <p>
            The AI asks one or two at a time, in plain words, never as a form. Tell it which answers make a lead hot, such
            as a budget that fits and a move within six months, and it sends those leads to your WhatsApp straight away.
          </p>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: an enquiry at 11:40 PM",
      content: (
        <>
          <Chat
            label="Example conversation with a property agency"
            lines={[
              { who: "Rahul", text: "Hi, saw your ad for 2BHK in Whitefield. Price?" },
              { who: "Skyline Homes", ai: true, text: "Hi Rahul! 2BHK flats at Green Court, Whitefield start at ₹82 lakh. Are you buying to live in or as an investment?" },
              { who: "Rahul", text: "To live. Max 90L, want to move by March" },
              { who: "Skyline Homes", ai: true, text: "Two units fit your budget and are ready by February. Here is the brochure with floor plans. Would you like a site visit this weekend?" },
              { who: "Skyline Homes", ai: true, text: "📄 Green-Court-brochure.pdf" },
              { who: "Rahul", text: "Saturday morning" },
              { who: "Skyline Homes", ai: true, text: "Thanks! I’ve sent your request for a Saturday morning visit to Neha, our sales manager. She will message you here tomorrow to confirm the time." },
            ]}
          />
          <p>
            Neha wakes up to one WhatsApp message with Rahul’s budget, area, timeline and preferred visit, instead of a
            lead that went cold overnight.
          </p>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to set up a WhatsApp AI agent for real estate, free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link the WhatsApp number your leads already message by scanning a QR code. No Meta API key is needed.</li>
            <li>Under <Path>Knowledge Base</Path>, add each project or listing: location, sizes, prices, amenities, possession date and the documents you can share.</li>
            <li>Under <Path>Images & Files</Path>, upload each brochure and floor plan and say when to send it, such as “When someone asks about Green Court”.</li>
            <li>Paste the instructions below into the agent’s <Path>System prompt</Path>, with your own WhatsApp number.</li>
            <li>Switch on <Path>Reply to voice messages</Path> and <Path>Read photos</Path>, so voice notes and screenshots of a listing get an answer too.</li>
            <li>
              Put the number wherever leads find you: portal listings, “for sale” boards, your website,
              and <Link href="/blog/whatsapp-lead-generation-ai">ads that click to WhatsApp</Link>, which open a chat with your
              number from Facebook or Instagram.
            </li>
          </Steps>
          <CopyText title="Real estate agent instructions">
            {`You are the WhatsApp assistant for [Agency name], a real estate agency in [city].
Answer questions about our listed projects using only our information. Never guess a price, size or possession date.
Find out, one or two questions at a time: buy or rent, area or project, budget, size, when they want to move, and how they will pay.
When someone asks for details about a project, send its brochure or floor plan.
When a buyer's budget fits one of our projects and they want to move within 6 months, or they ask for a site visit, send their name, number, project, budget, timeline and preferred visit time to me on WhatsApp at [+91 98765 43210]. Tell them I will confirm the visit in this chat.
Never agree to a discount, never promise a loan approval and never give legal advice. Say I will discuss it with them.`}
          </CopyText>
          <TryFree>
            Answer your next property enquiry in seconds, even at midnight. Wapnex is 100% free, with no Meta API key and
            no limit on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "templates",
      title: "WhatsApp message templates for real estate",
      content: (
        <>
          <p>
            The first is the greeting the AI opens new chats with: add it to your instructions. The second is a rule for
            Wapnex’s <Path>Follow-ups</Path> page. The third is for you to send after a site visit.
          </p>
          <CopyText title="Greeting for new enquiries">
            {`Start every new chat with: "Hi [name]! Thanks for messaging [Agency name]. I can share prices, floor plans and photos for any of our projects right now. Which area are you looking in, and is it to buy or to rent?"`}
          </CopyText>
          <CopyText title="Follow-up rule for buyers who went quiet">
            {`If a buyer received a brochure or price list and hasn't replied for 2 days, send one short message: ask if they had a chance to look, and offer a site visit this week.
If they asked about a project that is sold out, tell them about the closest project in their budget.
Never follow up with someone who said they are not interested or asked us to stop.`}
          </CopyText>
          <CopyText title="Follow-up after a site visit">
            {`Hi [name], thanks for visiting [project] today. As promised, here is the price sheet for the [unit type] you liked. The [payment plan or offer] is open until [date]. Would you like me to hold a unit while you decide?`}
          </CopyText>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Can a WhatsApp chatbot qualify real estate leads?",
      a: "Yes. It asks about buying or renting, area, budget, size, timeline and payment, remembers the answers and sends you the leads that match your rules. You still make the call and close the deal.",
    },
    {
      q: "Can it send property photos, brochures and floor plans?",
      a: "Yes. Upload them once under Images & Files and describe when each one should be sent. The AI sends the right file when a buyer asks.",
    },
    {
      q: "Does it work with ads that click to WhatsApp?",
      a: "Yes. Those ads open a chat with your number, so the AI answers them like any other message, within seconds and at any hour.",
    },
    {
      q: "Can it reply in Arabic, Hindi or Russian?",
      a: "Yes. It replies in the language each buyer writes in, which helps in markets such as Dubai where buyers write in many languages.",
    },
    {
      q: "Can it book site visits in my calendar?",
      a: "It collects the preferred day and time and sends them to you to confirm. If your CRM or calendar has an API, you can connect it under Tools so the AI can check or create bookings.",
    },
    {
      q: "Can I use it in property WhatsApp groups?",
      a: <>Yes, in the groups you choose. It answers only when someone tags your number or replies to it. See <Link href="/blog/add-ai-bot-to-whatsapp-group">how to add an AI bot to a WhatsApp group</Link>.</>,
    },
    {
      q: "Is a WhatsApp AI agent for real estate free?",
      a: "Wapnex is 100% free, with no trial, no paid plan, no Meta API key and no limit on replies.",
    },
  ],
  sources: [
    { title: "Harvard Business Review: The short life of online sales leads (2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
    { title: "National Association of Realtors: Top 10 takeaways from the 2025 Profile of Home Buyers and Sellers", url: "https://www.nar.realtor/news/economists-outlook/top-10-takeaways-from-nars-2025-profile-of-home-buyers-and-sellers" },
    { title: "WhatsApp Business: How to create ads that click to WhatsApp", url: "https://whatsappbusiness.com/products/create-ads-that-click-to-whatsapp/" },
  ],
};
