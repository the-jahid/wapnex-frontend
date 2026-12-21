import Link from "next/link";
import { CommissionCalculator } from "../_parts/commission-calculator";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const restaurants: PostContent = {
  sections: [
    {
      id: "commission",
      title: "What delivery apps charge restaurants",
      content: (
        <>
          <Table
            caption="Commission on delivery orders, as each source in the list below gives it"
            head={["App", "Commission per delivery order", "Notes"]}
            rows={[
              ["Zomato and Swiggy (India)", "Typically 16 to 30%", "Plus GST. Zomato says it caps commission at 30%"],
              ["Uber Eats (US)", "20% Lite, 25% Plus, 30% Premium", "Pickup orders: 10%"],
              ["DoorDash (US)", "15% Basic, 25% Plus, 30% Premier", "Pickup orders: 6%"],
              ["Any app in New York City", "At most 15% for delivery", "Plus at most 5% for other services and 3% for card payments"],
              ["Your own WhatsApp", "0%", "You deliver, or the customer picks up"],
            ]}
          />
          <p>
            Fees come on top of the rate. In May 2025 Zomato added a long-distance fee: ₹15 on orders above ₹150 delivered
            4 to 6 km away, and ₹25 to ₹35 beyond 6 km. Restaurants told Inc42 this can push the real cut past the 30% cap,
            since ₹25 on a ₹250 order already paying 25% comes to 35%.
          </p>
          <p>
            The apps are still worth having, because they bring customers who have never heard of you. The money is in the
            second order: a customer who already knows your food can order straight from you, and that order pays no
            commission.
          </p>
        </>
      ),
    },
    {
      id: "calculator",
      title: "Commission calculator: what the apps cost you",
      content: (
        <>
          <p>Enter your own numbers, in any currency. The result is commission only, before tax, the discounts you fund and ad spend.</p>
          <CommissionCalculator />
        </>
      ),
    },
    {
      id: "example",
      title: "What a WhatsApp order looks like",
      content: (
        <>
          <Chat
            label="Example conversation with a biryani restaurant"
            lines={[
              { who: "Imran", text: "Menu pls" },
              { who: "Biryani Bros", ai: true, text: "Here’s our menu! We deliver within 5 km from 12 noon to 11 PM." },
              { who: "Biryani Bros", ai: true, text: "📄 Biryani-Bros-menu.pdf" },
              { who: "Imran", text: "2 chicken biryani, 1 raita. 14 MG Road, flat 3B" },
              { who: "Biryani Bros", ai: true, text: "Will you pay cash on delivery or UPI?" },
              { who: "Imran", text: "UPI" },
              { who: "Biryani Bros", ai: true, text: "Your order:\n2 × Chicken biryani: ₹560\n1 × Raita: ₹60\nDelivery: ₹40\nTotal: ₹660 by UPI\nTo 14 MG Road, flat 3B\nShall I place it?" },
              { who: "Imran", text: "yes" },
              { who: "Biryani Bros", ai: true, text: "Order #208 is placed. Please pay ₹660 to biryanibros@upi and send the screenshot here. We start cooking as soon as we’ve checked it." },
            ]}
          />
          <p>
            The kitchen gets the order on WhatsApp the moment Imran says yes, and it waits on the Orders page with its
            number and status. The restaurant keeps the whole ₹660.
          </p>
        </>
      ),
    },
    {
      id: "regulars",
      title: "How to move regular customers to WhatsApp",
      content: (
        <>
          <ul>
            <li>Print your WhatsApp number or its QR code on menus, bills, takeaway bags and table tents.</li>
            <li>Add the number to your Google Business Profile and your Instagram bio, where people look you up.</li>
            <li>Give people a reason to order direct, such as a free drink or dessert on WhatsApp orders.</li>
            <li>Answer fast. If ordering from you is slower than tapping an app, people go back to the app. That part is the AI’s job.</li>
          </ul>
          <CopyText title="Text for your menu card or bag sticker">
            {`Order direct on WhatsApp: [+91 98765 43210]
Same food, no app. Send "menu" any time and we reply in seconds.
[Free raita] with every direct order.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to set up WhatsApp ordering for your restaurant, free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link your restaurant’s WhatsApp number with a QR code. No Meta API key is needed.</li>
            <li>
              Add your menu with prices under <Path>Knowledge Base</Path>. Then upload the menu PDF or photos under <Path>Images & Files</Path>,
              to send “when someone asks for the menu or the prices”.
            </li>
            <li>Under <Path>Take Order</Path>, switch on <Path>Enable order taking</Path> and paste the order instructions below.</li>
            <li>Add the kitchen’s or the manager’s number under <Path>Order alerts on WhatsApp</Path>, so each order arrives there the moment it is placed.</li>
            <li>Place a test order from another phone and find it on the <Path>Orders</Path> page.</li>
          </Steps>
          <CopyText title="Restaurant order instructions">
            {`Take delivery and pickup orders only for items on our menu, at menu prices.
We deliver within [5 km] from [12 noon] to [11 PM]. Delivery costs [₹40], and it's free on orders over [₹800].
Always ask for: name, items and quantities, spice level or add-ons, pickup or delivery, and for delivery the full address with a landmark.
Read the order back with prices, delivery fee and total, and place it only after a clear yes.
We accept [cash on delivery and UPI to biryanibros@upi]. Never say a payment has arrived.
If an item is sold out or we can't do something, say so and suggest something similar from the menu.`}
          </CopyText>
          <p>
            For order statuses, alerts and orders that change after they’re placed, see <Link href="/blog/take-orders-on-whatsapp">how
            to take orders on WhatsApp</Link>.
          </p>
          <TryFree>
            Take your next direct order on WhatsApp. Wapnex is 100% free, with no commission, no Meta API key and no limit
            on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "limits",
      title: "What a WhatsApp ordering system can’t do",
      content: (
        <ul>
          <li><strong>Take payments.</strong> The AI shares your UPI ID or payment link and keeps the screenshot with the order, but someone checks that the money arrived.</li>
          <li><strong>Deliver.</strong> You need your own riders, a local courier or pickup.</li>
          <li><strong>Know what sold out an hour ago,</strong> unless you tell it. Keep the menu up to date, or add a line to its instructions.</li>
          <li><strong>Find new customers.</strong> Apps, Google and Instagram still do that. WhatsApp keeps the customers you already have.</li>
        </ul>
      ),
    },
  ],
  faqs: [
    {
      q: "How much commission do Zomato and Swiggy take?",
      a: "Reported rates are typically 16 to 30% of the order value, plus GST, and depend on each restaurant’s contract. Zomato says it caps commission at 30%, but restaurants say its 2025 long-distance fee can take the total higher.",
    },
    {
      q: "Is there a free WhatsApp ordering system for restaurants?",
      a: "Yes. Wapnex takes orders on your own WhatsApp number for free, with no commission, no per-message fee and no limit on replies.",
    },
    {
      q: "Can customers pay on WhatsApp?",
      a: "They can pay by UPI, a payment link or cash on delivery, using the details you give the AI. The AI doesn’t take or check payments, so confirm them yourself before the food goes out.",
    },
    {
      q: "Can the AI take table reservations?",
      a: "It can collect the name, party size, date and time and send them to your team to confirm. It won’t say a table is booked unless your own booking system confirms it.",
    },
    {
      q: "Do I need the WhatsApp Business API?",
      a: "No. Wapnex links your existing WhatsApp or WhatsApp Business number with a QR code, so there are no Meta fees, approvals or templates.",
    },
    {
      q: "Should I leave Zomato, Swiggy or Uber Eats?",
      a: "Usually not. Most restaurants keep the apps to reach new customers and move repeat orders to WhatsApp, where they pay no commission.",
    },
  ],
  sources: [
    { title: "Angel One: Rapido challenges Swiggy and Zomato with lower commissions (9 June 2025)", url: "https://www.angelone.in/news/rapido-challenges-swiggy-and-zomato-with-lower-commissions" },
    { title: "Inc42: Zomato long-distance fee, NRAI to act on restaurants’ complaints (3 July 2025)", url: "https://inc42.com/buzz/zomato-long-distance-fee-nrai-to-act-on-restaurants-complaints" },
    { title: "Uber Eats: US merchant terms and conditions, fees table", url: "https://www.uber.com/us/en/legal/uber-eats-merchant-terms-and-conditions/" },
    { title: "DoorDash: commission rates and pricing for merchants", url: "https://merchants.doordash.com/en-us/products" },
    { title: "NYC 311: fee caps for third-party food delivery apps", url: "https://portal.311.nyc.gov/article/?kanumber=KA-03468" },
  ],
};
