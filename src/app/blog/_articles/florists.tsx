import Link from "next/link";
import { CopyText } from "../copy-text";

export const florists = [
  {
    id: "delivery",
    title: "Can you deliver flowers today before the office closes?",
    content: (
      <>
        <p>
          A customer has USD 50 for a birthday bouquet and wants it sent to a colleague
          by 4 pm. Your shop accepts same-day orders until noon. Your driver visits that
          office district between 3 and 6 pm. Can you take the order?
        </p>
        <p>
          You can take the enquiry. The order cutoff tells the customer when to place an
          order. The delivery window tells them when the flowers could arrive. Since the
          office closes halfway through that window, someone needs to check the route.
        </p>
        <blockquote>
          <p><strong>Customer</strong> — Can you get pink flowers to Central Square by four today for $50?</p>
          <p><strong>Assistant</strong> — Our usual Central Square delivery window is 3 to 6 pm. The florist will need to check the earlier drop. Should the USD 50 cover delivery too?</p>
          <p><strong>Customer</strong> — Yes, and she loves tulips.</p>
        </blockquote>
      </>
    ),
  },
  {
    id: "budget",
    title: "Which bouquet fits the delivered price?",
    content: (
      <>
        <p>
          Suppose the shop charges USD 8 to deliver to Central Square. That leaves USD 42
          for flowers and any extras. Give Wapnex the delivery fee alongside the bouquet
          list so it can suggest a suitable size.
        </p>
        <table>
          <caption>Sample flower order with delivery included</caption>
          <thead><tr><th scope="col">Bouquet</th><th scope="col">Flowers</th><th scope="col">Delivered</th></tr></thead>
          <tbody>
            <tr><th scope="row">Pink seasonal mix</th><td>USD 36</td><td>USD 44</td></tr>
            <tr><th scope="row">Small tulip bunch</th><td>USD 42</td><td>USD 50</td></tr>
            <tr><th scope="row">Large tulip bunch</th><td>USD 55</td><td>USD 63</td></tr>
          </tbody>
        </table>
        <p>
          A vase costing USD 6 would fit with the seasonal mix. With the small tulip bunch,
          it takes the order to USD 56. Try “Could you add a vase and keep it at fifty?”
          The answer should ask whether the customer prefers tulips or the vase.
        </p>
      </>
    ),
  },
  {
    id: "flower-shop-prompt",
    title: "A WhatsApp order prompt for a flower shop",
    content: (
      <>
        <p>
          Add your actual bouquet names and prices to the Wapnex business profile. Adapt
          these instructions for each delivery area, including special dates when drivers
          use a different schedule.
        </p>
        <CopyText>{`You’re our flower shop’s AI assistant. Ask for the delivery date, area and any deadline. Check if the budget includes delivery. Central Square costs USD 8 and deliveries run from 3 to 6 pm. Our same-day cutoff is noon local time. A vase adds USD 6.

Ask whether a specific flower or the overall color matters most. List the bouquet and delivery charge together. Leave flower stock, driver times and payment to the florist. Collect recipient details through [order form] after the florist checks the request. Never assume the sender accepts a substitution.`}</CopyText>
      </>
    ),
  },
  {
    id: "substitutions",
    title: "How do you ask for approval to replace a flower?",
    content: (
      <>
        <p>
          Suppose the driver can make the deadline but the last pink tulips have sold.
          A florist can pause the chatbot, check the alternatives and send the sender
          a specific choice in the order chat.
        </p>
        <CopyText>We can deliver to Central Square before 4 pm today. We’ve sold the last pink tulips. Would you prefer white tulips for USD 50 delivered or a pink seasonal mix for USD 44 delivered? We’ll wait for your choice before making the bouquet.</CopyText>
        <p>
          Record the chosen flowers and revised total on the work ticket. Check who should
          receive delivery updates so the recipient never sees the sender’s receipt.
          If the sender changes the card wording, read back the final version before
          printing. The <Link href="/blog/whatsapp-chatbot-for-restaurants">takeaway order example</Link> shows
          how to handle corrections without duplicating an item.
        </p>
      </>
    ),
  },
];
