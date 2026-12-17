import Link from "next/link";
import { CopyText } from "../copy-text";

export const restaurants = [
  {
    id: "order-or-table",
    title: "Does “two for seven” mean a table or a pickup?",
    content: (
      <>
        <p>
          A guest sends “Two for seven tonight please” in the middle of dinner service.
          The host hears a reservation for two. The cook sees the last message about
          chicken wraps and starts making dinner. One short question can save a wasted order.
        </p>
        <CopyText>Are you looking for a table for two at 7 pm, or would you like to pick up food then?</CopyText>
        <p>
          For a table request, ask for the date, party size and preferred sitting. If a guest
          writes “four adults and a baby,” flag space for five and ask about a high chair.
          The host can check the floor plan. For takeaway, ask which dishes and sizes the
          customer wants before discussing a collection time.
        </p>
      </>
    ),
  },
  {
    id: "menu",
    title: "Give Wapnex a menu the kitchen recognizes",
    content: (
      <>
        <p>
          Match the names on the paper ticket. If customers call the Garden Wrap “the veggie
          one,” include both names in your Wapnex instructions. Replace these sample items
          and cutoffs with your kitchen’s current menu.
        </p>
        <CopyText>{`You’re the WhatsApp AI assistant for Market Lane Café. Our Garden Wrap (veggie wrap) costs USD 7. The Chicken Wrap costs USD 9. Either wrap can come with fries for an extra USD 2 per wrap. Pickup only. We take requests until 8 pm and close at 9 pm.

Ask which wrap each change applies to. When a guest corrects an item, repeat the whole revised order once, including the pickup time. Ask if it looks right. The kitchen checks availability, total and timing before accepting.

Refer ingredient concerns and allergy questions to the manager at [phone]. Never offer a safety guarantee.`}</CopyText>
        <p>
          If you also use the <a href="https://whatsappbusiness.com/products/business-app-features/">WhatsApp Business app catalog and cart</a>,
          customers can send several items in one message. Keep the catalog and chatbot prices
          in step. Have staff check the original cart against any later changes in the chat.
        </p>
      </>
    ),
  },
  {
    id: "corrections",
    title: "How should the chatbot handle a changed order?",
    content: (
      <>
        <blockquote>
          <p><strong>Guest</strong> — Two chicken wraps, both with fries. Pickup at seven tonight.</p>
          <p><strong>Guest</strong> — Actually make one veggie and skip its fries.</p>
          <p><strong>Assistant</strong> — I have one Chicken Wrap with fries and one Garden Wrap on its own for pickup at 7 pm tonight. That comes to USD 18 on the menu. Is that right? The kitchen will check the pickup time.</p>
        </blockquote>
        <p>
          Use this as a test. The expected ticket has two wraps and one side. The first
          wrap costs USD 11 with fries and the other costs USD 7. If the reply lists three
          wraps, add an example showing that “make one veggie” replaces an item.
        </p>
        <p>
          Try “skip the fries” on its own, too. If two meals have fries, the assistant
          should ask whether the change applies to both.
        </p>
      </>
    ),
  },
  {
    id: "confirmation",
    title: "When is a WhatsApp order confirmed?",
    content: (
      <>
        <p>
          In this café, the customer’s “yes” approves the summary. The counter team still
          needs to check the prep queue, enter the order once and give the guest a pickup
          reference. Pause the bot for the chat and send a confirmation like this.
        </p>
        <CopyText>Market Lane Café has accepted order [number] for [date] at [time]. Your order is [final items]. The total is [amount]. Please pay at the counter and give us your order number when you arrive.</CopyText>
        <p>
          If the kitchen can only manage 7:30, ask the guest first. For a change after
          acceptance, find the existing ticket by number and speak to the cook before editing it.
          A similar check works when a <Link href="/blog/whatsapp-chatbot-for-florists">florist needs approval for a substitution</Link>.
        </p>
      </>
    ),
  },
];
