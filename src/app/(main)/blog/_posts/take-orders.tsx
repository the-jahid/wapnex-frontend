import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, type PostContent } from "../_parts/parts";

export const takeOrders: PostContent = {
  sections: [
    {
      id: "what-changes",
      title: "What WhatsApp is removing, and what stays",
      content: (
        <>
          <p>
            WhatsApp says it is “removing order tools from the WhatsApp Business app starting November 15, 2026”. If you
            had accepted orders open at that point, you can finish them with the old tools until 28 December 2026. After
            that, an order is a normal conversation again.
          </p>
          <Table
            caption="Order features in the WhatsApp Business app after the change"
            head={["Feature", "After the change"]}
            rows={[
              ["Orders tab in Business tools", "Gone"],
              ["Creating an order from a cart, a catalog item or by hand", "Gone"],
              ["Accept and decline buttons on a cart", "Gone"],
              ["Order status and tracking updates", "Gone. Send them as messages"],
              ["Direct charges", "Gone"],
              ["Catalog, collections and business profile", "Stays"],
              ["Customers sending you a cart", "Stays. It arrives as a message"],
            ]}
          />
        </>
      ),
    },
    {
      id: "save-first",
      title: "What to save before 28 December 2026",
      content: (
        <>
          <p>Open every order that is still active and copy these details somewhere safe:</p>
          <ul>
            <li>the customer’s name and phone number</li>
            <li>items, sizes and quantities</li>
            <li>the price you agreed and whether it has been paid</li>
            <li>the delivery address or pickup time</li>
            <li>anything you promised, such as a gift note or a refund</li>
          </ul>
          <p>
            A spreadsheet is enough. Then send each customer one message with the order as you have it, so you both have a
            record in the chat.
          </p>
        </>
      ),
    },
    {
      id: "three-ways",
      title: "Three free ways to take orders now",
      content: (
        <>
          <Table
            ours
            caption="Ways to take WhatsApp orders without the Orders tab"
            head={["", "By hand in the chat", "Order form", "AI agent (Wapnex)"]}
            rows={[
              ["How it works", "The customer sends a cart or a message and you reply", "You send a link and the customer fills it in", "The AI asks for the details and reads the order back"],
              ["Who does the typing", "You", "The customer", "The AI"],
              ["Works at night", "No", "Yes, if they open the link", "Yes"],
              ["Customer stays in WhatsApp", "Yes", "No", "Yes"],
              ["Where orders end up", "In the chat", "In the form’s spreadsheet", "On an Orders page, with a WhatsApp alert if you want one"],
              ["Cost", "Free", "Free with a tool like Google Forms", "Free"],
            ]}
          />
          <p>
            Choose by how people order from you. For a handful of orders a week, replying by hand is fine. A form works
            when you sell a fixed list of products. If customers write the way they talk, such as “two of the big ones for
            Saturday pls”, an AI agent copes best because nobody has to fill anything in. Wapnex is our own product, so
            take our view with that in mind.
          </p>
        </>
      ),
    },
    {
      id: "example",
      title: "What an order taken by AI looks like",
      content: (
        <>
          <p>The agent asks for what is missing, shows the whole order once, and saves it only after a clear yes.</p>
          <Chat
            label="Example conversation with a bakery"
            lines={[
              { who: "Ana", text: "Hi! Can I get 2 chocolate cakes for tomorrow?" },
              { who: "Sweet Crumbs", ai: true, text: "Of course! 500 g or 1 kg each?" },
              { who: "Ana", text: "1kg. I’ll pick up at 5" },
              { who: "Sweet Crumbs", ai: true, text: "Here is your order:\n2 × chocolate cake, 1 kg: $48\nPickup tomorrow at 5 PM\nTotal: $48. Shall I place it?" },
              { who: "Ana", text: "yes please" },
              { who: "Sweet Crumbs", ai: true, text: "Your order #1042 is placed. See you tomorrow!" },
            ]}
          />
          <p>
            If Ana writes ten minutes later to add candles, the agent updates order #1042 instead of opening a second one.
            Photos she sends, such as a picture for the cake topper, are kept with the order.
          </p>
          <p>
            There are limits. The agent can’t take a payment, and it only knows your live stock if you connect it to your
            own system. Look over each order before you start on it.
          </p>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to set up automatic order taking for free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link your WhatsApp number by scanning a QR code. No Meta API key is needed.</li>
            <li>Add your menu or price list so the AI knows what you sell and for how much.</li>
            <li>Open your chat agent’s settings, choose <Path>Take Order</Path> and switch on <Path>Enable order taking</Path>.</li>
            <li>Write your order instructions. The template below is a good start.</li>
            <li>To hear about every order straight away, add your own number under <Path>Order alerts on WhatsApp</Path>.</li>
            <li>Message your business from another phone and place a test order. It should appear on the Orders page.</li>
          </Steps>
          <CopyText title="Order instructions template">
            {`Only take orders for items on our price list.
Always ask for: name, items with size and quantity, pickup or delivery, date and time.
For delivery, also ask for the full address. We deliver only in [area] and charge [fee].
We need [24 hours] notice for [cakes]. If someone wants it sooner, say a person will check.
Read the whole order back with prices and the total, and get a clear yes before placing it.
We accept [cash on delivery, bank transfer]. Never say that a payment has arrived.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "after",
      title: "How to keep track of orders after the chat",
      content: (
        <p>
          On the Orders page, each order has a number and one of five statuses: New, Confirmed, Processing, Completed or
          Cancelled. When something changes, tell the customer in the chat. “Your order #1042 is ready for pickup” does the
          job of the old tracking button, and the customer can answer it.
        </p>
      ),
    },
  ],
  faqs: [
    {
      q: "Is WhatsApp removing the catalog?",
      a: "No. WhatsApp says the catalog, collections and business profile stay. Customers can still browse your products and send you a cart.",
    },
    {
      q: "Can I take orders on WhatsApp for free?",
      a: "Yes. Replying by hand costs nothing, a basic order form is free, and Wapnex takes orders with AI for free with no limit on replies.",
    },
    {
      q: "Do I need a website or the WhatsApp Business API?",
      a: "No. Your normal WhatsApp or WhatsApp Business number is enough for all three ways in this guide.",
    },
    {
      q: "Can the AI take orders in a WhatsApp group?",
      a: <>No. Wapnex takes orders in private chats only. In a group it can answer questions when someone tags your number. See <Link href="/blog/add-ai-bot-to-whatsapp-group">how to add an AI bot to a WhatsApp group</Link>.</>,
    },
  ],
  sources: [
    { title: "WhatsApp Help Center: About order tools changes on the WhatsApp Business app", url: "https://faq.whatsapp.com/945451233102323" },
    { title: "WhatsApp Help Center: About Cart", url: "https://faq.whatsapp.com/1184376605821468" },
  ],
};
