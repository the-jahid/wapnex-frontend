import Link from "next/link";
import { CopyText } from "../copy-text";

export const messages = [
  {
    id: "which-tool",
    title: "Which messages can WhatsApp send automatically?",
    content: (
      <>
        <p>
          The <a href="https://whatsappbusiness.com/products/business-app-features/">WhatsApp Business app</a> offers
          automatic greetings and away messages. Its quick replies are shortcuts you select while
          chatting. If someone asks, “Do you deliver on Sundays?” a fixed away message can tell them
          when you’ll be back. A Wapnex AI reply can also answer the Sunday question using your delivery policy.
        </p>
        <p>
          Use the following examples as wording for your own replies or as examples in your Wapnex
          instructions. If you use the official Business Platform, these are sample texts only.
          WhatsApp has a separate <a href="https://whatsappbusiness.com/policy/">approval process for message templates</a>.
        </p>
      </>
    ),
  },
  {
    id: "greetings",
    title: "Greetings and after-hours messages",
    content: (
      <>
        <h3>1. First contact</h3>
        <CopyText>Hi, you’ve reached [business]. I’m the AI assistant. I can help with [topic] and [topic]. What would you like to know?</CopyText>
        <h3>2. Outside opening hours</h3>
        <CopyText>Thanks for writing to [business]. Our team is back on [day] at [time and time zone]. Leave your question here and we’ll pick it up when we open.</CopyText>
        <h3>3. Holiday closure</h3>
        <CopyText>We’re closed until [date]. Our next dispatch day is [date]. You can still browse [catalog link] or ask me about sizes here.</CopyText>
        <p>
          Give a date when “tomorrow” could be misleading. A Friday evening message might stay
          active all weekend. Check the time zone if your customers live in other countries.
        </p>
      </>
    ),
  },
  {
    id: "sales",
    title: "Pricing, availability and delivery",
    content: (
      <>
        <h3>4. A price request with no product name</h3>
        <CopyText>Which item caught your eye? Send the product name or a link to the listing so we can give you the right price.</CopyText>
        <h3>5. A product with several options</h3>
        <CopyText>The [product] starts at [amount and currency] for [option]. The [second option] costs [amount]. Which version are you interested in?</CopyText>
        <h3>6. A stock check</h3>
        <CopyText>Which color and size would you like? Our team can check the shelf and confirm availability here before you travel.</CopyText>
        <h3>7. A shipping estimate</h3>
        <CopyText>Standard delivery to [region] takes [range] business days after dispatch. We usually need [time] to prepare your order. Do you have a deadline?</CopyText>
        <p>
          Keep preparation and transit times separate. A customer buying a gift needs to know
          both. See the <Link href="/blog/whatsapp-chatbot-for-ecommerce">online store guide</Link> for
          replies that also handle free shipping and exchanges.
        </p>
      </>
    ),
  },
  {
    id: "bookings",
    title: "Bookings and changes",
    content: (
      <>
        <h3>8. New appointment</h3>
        <CopyText>Which service would you like, and what day suits you? Our receptionist will check the calendar and send a confirmation here.</CopyText>
        <h3>9. Rescheduling</h3>
        <CopyText>What date is your current appointment, and which day would you prefer? Your original booking stays in place until the team confirms a change.</CopyText>
        <p>
          Only use the second message if that’s how your booking process works. If customers
          manage changes through a booking page, give them that link instead.
        </p>
      </>
    ),
  },
  {
    id: "support",
    title: "Order support, returns and human handoff",
    content: (
      <>
        <h3>10. Where is my order?</h3>
        <CopyText>Open the tracking link in your shipping email for the latest update. If the link is missing or hasn’t updated for [time], our support team can check it for you here.</CopyText>
        <h3>11. A return request</h3>
        <CopyText>I’m sorry the item didn’t work out. You can start a return at [returns link]. If the item arrived damaged, let us know here so our team can help with that first.</CopyText>
        <h3>12. A request for a person</h3>
        <CopyText>Of course. Our team reads this chat during [support hours and time zone]. You can leave your question here or call [support number] during those hours.</CopyText>
        <p>
          Give someone on your team responsibility for reading these conversations. In Wapnex,
          pause the assistant for the chat before you reply. A customer who has already described
          the problem should hear a person acknowledge it straight away.
        </p>
      </>
    ),
  },
  {
    id: "adapt",
    title: "How to turn a template into a Wapnex reply",
    content: (
      <>
        <p>
          Take message 4. Add a rule to your <Link href="/blog/train-whatsapp-chatbot-on-business-faqs">Wapnex FAQs</Link> that
          says, “Ask for the item name only when the customer hasn’t supplied it. If the item is
          clear, quote the listed price and currency.”
        </p>
        <p>
          Now test “How much?” and “How much is the navy travel bag?” The first reply should
          ask which item. The second should give the price if it’s listed. If you get the same
          follow-up twice, check whether your instructions tell the assistant to ask for the item
          on every sale.
        </p>
      </>
    ),
  },
];
