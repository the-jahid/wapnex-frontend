import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const ecommerce: PostContent = {
  sections: [
    {
      id: "questions",
      title: "What buyers ask, and what the AI agent does",
      content: (
        <>
          <p>
            Most of an online seller’s WhatsApp is the same handful of questions before anyone pays. The AI answers them from
            your own product list, so you only step in for what needs you.
          </p>
          <Table
            caption="Messages an online store gets on WhatsApp and what the AI does with them"
            head={["Buyer sends", "What the AI does"]}
            rows={[
              ["A screenshot from your Instagram with “price?”", "Reads the photo and, if your product list describes the item, replies with the price and sizes"],
              ["“Is M available in blue?”", "Answers from the stock list you keep up to date"],
              ["“Delivery to Pune? How many days?”", "Answers from your delivery areas, charges and times"],
              ["“COD available?”", "Explains your cash on delivery and prepaid options"],
              ["“Send more pics”", "Sends the product photos you uploaded"],
              ["A voice note in Hindi", "Listens and replies in text, in Hindi"],
              ["“I’ll take 2”", "Takes the order: name, size, full address, payment method, then a clear yes"],
              ["A payment screenshot", "Keeps it with the order for you to check. It never says the money arrived"],
              ["“Where is my order?”", "Passes it to you, or looks it up if you connect your store’s order API under Tools"],
            ]}
          />
        </>
      ),
    },
    {
      id: "cod",
      title: "Why a confirmed order with a full address matters",
      content: (
        <>
          <p>
            Cash on delivery is still how many buyers in India pay, and it is where orders fail. There is no official
            national figure, but Meesho’s prospectus gives a clear picture of one large marketplace:
          </p>
          <Table
            caption="Cash on delivery at Meesho, April to September 2025"
            head={["Measure", "Figure"]}
            rows={[
              ["Shipped orders paid by cash on delivery", "72%"],
              ["Cash on delivery orders that failed to reach the customer", "About 24 in 100"],
              ["Prepaid orders that failed to reach the customer", "About 4 in 100"],
            ]}
          />
          <p>
            An AI agent can’t make a buyer answer the door. What it does on every order is the part you control: it gets a
            complete address with a landmark and PIN code, reads the whole order back with the amount to pay on delivery,
            and saves it only after a clear yes. If you charge less for prepaid orders, it says so before the buyer decides.
          </p>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: from “price?” to a confirmed order",
      content: (
        <Chat
          label="Example conversation with a clothing store"
          lines={[
            { who: "Sana", text: "📷 [photo of a pink kurta] price?" },
            { who: "Mira Fashion", ai: true, text: "That’s our Rose Kurta, ₹799. Sizes S to XL are in stock. Would you like more photos?" },
            { who: "Sana", text: "M size. COD possible?" },
            { who: "Mira Fashion", ai: true, text: "Yes! Cash on delivery is ₹50 extra, or free if you pay by UPI now. Please send your full address with PIN code and a landmark." },
            { who: "Sana", text: "COD. 22 Lake View, Salt Lake, Kolkata 700091, near the water tank" },
            { who: "Mira Fashion", ai: true, text: "Your order:\n1 × Rose Kurta, size M: ₹799\nCash on delivery fee: ₹50\nTotal: ₹849, paid on delivery\nTo 22 Lake View, Salt Lake, Kolkata 700091 (near the water tank)\nShall I place it?" },
            { who: "Sana", text: "Yes" },
            { who: "Mira Fashion", ai: true, text: "Order #3117 is placed. It ships within 2 days. Thank you, Sana!" },
          ]}
        />
      ),
    },
    {
      id: "set-up",
      title: "How to set up a WhatsApp AI agent for your store, free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link the WhatsApp number your buyers already message with a QR code. No Meta API key is needed.</li>
            <li>
              Add your product list under <Path>Knowledge Base</Path>: names, prices, sizes, colours and stock. A CSV export
              from your store, a PDF catalog or your website address all work.
            </li>
            <li>Upload product photos under <Path>Images & Files</Path> and say when to send them, such as “When someone asks to see the kurtas”.</li>
            <li>Switch on <Path>Read photos</Path> and <Path>Reply to voice messages</Path>.</li>
            <li>
              Under <Path>Take Order</Path>, switch on <Path>Enable order taking</Path> and paste the instructions below. Add your
              number under <Path>Order alerts on WhatsApp</Path> to hear about each order straight away.
            </li>
            <li>On the <Path>Follow-ups</Path> page, add the rule for buyers who asked a price but didn’t order.</li>
          </Steps>
          <CopyText title="Online store order instructions">
            {`Only sell products on our list, at list prices. If something is out of stock, say so and suggest the closest item.
Always ask for: name, product, size and colour, quantity, the full delivery address with PIN code and a landmark, and the payment method.
We ship in [2 days] and deliver in [3 to 7 days]. Delivery is free over [₹999], otherwise [₹60].
Cash on delivery costs [₹50] extra. UPI payments to [store@upi] don't.
Read the order back with prices and the total, and place it only after a clear yes.
If a buyer sends a payment screenshot, thank them and say we will confirm once we have checked it. Never say a payment has arrived.
For returns, exchanges and where an order is, say a person will reply in this chat.`}
          </CopyText>
          <CopyText title="Follow-up rule for buyers who went quiet">
            {`If someone asked about a product or a price but didn't order, and hasn't written for 24 hours, send one short message: ask if they have any questions about the size or delivery.
Don't offer a discount. Don't follow up with anyone who said no or asked us to stop.`}
          </CopyText>
          <TryFree>
            Let AI answer your next “price?” in seconds. Wapnex is 100% free, with no Meta API key and no limit on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "compare",
      title: "Wapnex, the WhatsApp Business app or an API platform?",
      content: (
        <>
          <Table
            ours
            caption="Three ways to sell on WhatsApp"
            head={["", "WhatsApp Business app alone", "API platform such as WATI or Interakt", "Wapnex"]}
            rows={[
              ["AI answers in everyday language", "Meta Business Agent, in limited countries and up to a limit", "With AI credits or a paid add-on", "Yes, with no limit"],
              ["Orders in the chat", "By hand. WhatsApp is removing the app’s order tools", "Yes, often with forms and buttons", "Yes"],
              ["Voice notes and photos", "You listen and look yourself", "Depends on the platform", "Understood by the AI"],
              ["Broadcasts and cart reminders", "Broadcast lists", "Yes, with Meta’s message fees", "No. It answers incoming chats and follows up"],
              ["Cost", "Free", "From about $55 a month, plus Meta’s fees", "$0"],
            ]}
          />
          <p>
            If you send large promotional campaigns, an API platform is built for that. If what you need is fast answers and
            orders from people who already message you, Wapnex does it for free. See <Link href="/blog/whatsapp-chatbot-cost">what
            a WhatsApp chatbot costs</Link> for Meta’s fees, and <Link href="/blog/take-orders-on-whatsapp">how to take
            orders on WhatsApp</Link> for what changed in the Business app.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "What is the best WhatsApp chatbot for e-commerce?",
      a: "It depends on what you need. For broadcasts and abandoned-cart campaigns, use an API platform and budget for Meta’s message fees. To answer buyers and take orders on your existing number for free, use an AI agent such as Wapnex.",
    },
    {
      q: "Can a WhatsApp chatbot take cash on delivery orders?",
      a: "Yes. Tell the AI your cash on delivery charge and rules. It collects the full address, reads the order back with the amount due on delivery and places it only after a clear yes.",
    },
    {
      q: "Does it work with Shopify or WooCommerce?",
      a: "There is no plug-in. Add your products as a CSV file or your website address. If you have an order-status API, connect it under Tools so the AI can look orders up during the chat.",
    },
    {
      q: "Can it reply to Instagram DMs?",
      a: "No, Wapnex works on WhatsApp only. Put your WhatsApp number or click-to-chat link in your Instagram bio and posts, so buyers move to WhatsApp, where the AI answers.",
    },
    {
      q: "Can the AI check whether a buyer has paid?",
      a: "No. It keeps the payment screenshot with the order and tells the buyer you will confirm, but it never says a payment has arrived. You check your bank or UPI app.",
    },
    {
      q: "Is it really free?",
      a: "Yes. Wapnex has no trial, no paid plan, no per-message fees and no limit on AI replies, and it needs no Meta API key.",
    },
  ],
  sources: [
    { title: "ClickPost: Cash on delivery statistics in India, citing Meesho’s prospectus (updated 11 November 2026)", url: "https://www.clickpost.ai/blog/cash-on-delivery-statistics-india" },
    { title: "WhatsApp Help Center: About order tools changes on the WhatsApp Business app", url: "https://faq.whatsapp.com/945451233102323" },
    { title: "WhatsApp Help Center: About using Meta Business Agent to chat with customers", url: "https://faq.whatsapp.com/291930066973116" },
    { title: "Meta for Developers: WhatsApp Business Platform pricing", url: "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing" },
  ],
};
