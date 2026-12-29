import Link from "next/link";
import { ChowdeckCalculator } from "../_parts/calculators";
import { Chat, CopyText, inPidgin, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/ng";

export const food: PostContent = {
  sections: [
    {
      id: "commission",
      title: "Chowdeck commission: what you keep in naira",
      content: (
        <>
          <Table
            caption="Chowdeck’s vendor tiers and what you keep on a ₦5,000 order (help centre, November 2026)"
            head={["Tier", "Commission", "You keep on ₦5,000", "Free delivery for Chowpass customers within"]}
            rows={[
              ["Basic", "15%", "₦4,250", "5 km"],
              ["Premium", "20%", "₦4,000", "7 km"],
              ["Agba", "30%", "₦3,500", "10 km"],
              ["Your own WhatsApp", "0%", "₦5,000", "You arrange delivery"],
            ]}
          />
          <p>
            Chowdeck sets each vendor’s rate one by one, so yours may differ. To see it in the Chowdeck Business app, tap{" "}
            <Path>{"Settings > Business details"}</Path> and scroll to <b>Onboarding terms</b>. Two things to know before you choose:
          </p>
          <ul>
            <li><strong>You can move up a tier but not down.</strong> To pay less, you ask for a review, and Chowdeck looks at your orders, ratings and how long you have been active.</li>
            <li><strong>Fast withdrawal costs extra.</strong> Taking money from your pending balance the same day costs 1%, up to ₦3,000. If you wait till the next day, it is free.</li>
          </ul>
          <p>
            We found no published Glovo rate for Nigeria. TechCabal put the usual range on delivery apps here at 10% to 30% in
            2024. Check your own contract.
          </p>
        </>
      ),
    },
    {
      id: "calculator",
      title: "Chowdeck commission calculator",
      content: (
        <>
          <p>Put in your own numbers. The result is commission only. It leaves out tax, packaging and any promo you fund.</p>
          <ChowdeckCalculator />
        </>
      ),
    },
    {
      id: "app-or-whatsapp",
      title: "Should you leave Chowdeck? No, use both",
      content: (
        <>
          <p>
            The app brings people who have never heard of you, and it brings the rider. WhatsApp is for the customer who already
            knows your jollof. Moving that second order to WhatsApp is where you save.
          </p>
          <Table
            caption="Which orders to keep on the app and which to take on WhatsApp"
            head={["", "Food app", "Your WhatsApp"]}
            rows={[
              ["New customers", "Yes, the app shows you to them", "Only the ones you bring"],
              ["Delivery", "Their rider", "Your rider, a dispatch company or pickup"],
              ["Payment", "The app collects it", "Transfer to your account, and you confirm it"],
              ["Commission", "15% to 30% on Chowdeck’s tiers", "None"],
              ["Bulk and party orders", "Hard to discuss", "Easy to discuss in chat"],
            ]}
          />
          <CopyText title="Message to regular customers">
            {`Hello [name]! Thank you for always ordering from [Kitchen name].
You can now order from us directly on this number. Send "menu" any time and we will reply at once.
Order here this week and get [free drink / ₦500 off].
If you don't want messages from us, just tell me.`}
          </CopyText>
          <CopyText title="WhatsApp Status for today’s food">
            {`Today's menu is ready!
Jollof rice + chicken: ₦[price]
Ofada + ayamase: ₦[price]
Delivery to [areas] from ₦[price]. Orders close by [time].
Reply with your order and your address.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to take food orders on WhatsApp with AI, free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link your food business number with a QR code, like WhatsApp Web. You need no Meta API key.</li>
            <li>Under <Path>Knowledge Base</Path>, paste your menu with prices, delivery areas and fees, opening hours and what is not available.</li>
            <li>Under <Path>Images & Files</Path>, upload your menu picture, to send “when someone asks for the menu”.</li>
            <li>Under <Path>Take Order</Path>, paste the instructions below, switch on <Path>Enable order taking</Path> and put your kitchen’s number in <Path>Order alerts on WhatsApp</Path>.</li>
            <li>In <Path>Human Intervention</Path>, switch it on, write “Bulk orders, complaints, refunds, or a delivery area that is not on the list” and add your WhatsApp number. Without this, the AI can’t call you into a chat.</li>
            <li>Order from another phone to test it. Try one message in Pidgin and one voice note.</li>
          </Steps>
          <CopyText title="Order instructions for a food business">
            {`You take orders for [Kitchen name] in [area]. In your first message, say you are our AI assistant.
Take orders only for food on our menu, at menu prices. If something has finished, say so and offer the closest one.
Ask for: food and quantity, extra meat or drinks, delivery or pickup, name, full address with bus stop or landmark, and the time they need it.
Delivery fees: [Area A ₦..., Area B ₦...]. If an area is not on the list, say we will confirm the fee, and call a person.
Show the full order with the total, and place it only after the customer says yes.
Payment: transfer to [bank, account number, account name]. Ask for the receipt.
Never say that money has entered. Say we will confirm it and start.
For parties or more than [20] plates, complaints and refunds, call a person.`}
          </CopyText>
          <TryFree>
            Let the next “how much is your food?” get an answer while you cook. Wapnex costs ₦0, with no commission and no limit
            on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: a lunch order in Pidgin",
      content: (
        <>
          <Chat
            label="Example conversation with a kitchen in Yaba"
            lines={[
              { who: "Tobi", text: "Abeg una still get jollof? How much?" },
              { who: "Mama Ronke Kitchen", ai: true, text: "Good afternoon! Na Mama Ronke Kitchen AI assistant be this. Yes o, jollof dey. Jollof and chicken na ₦5,000. How many you want?" },
              { who: "Tobi", text: "Make e be 2. Deliver am for Akoka, near Unilag gate" },
              { who: "Mama Ronke Kitchen", ai: true, text: "Okay! Abeg, wetin be your name, and what time you want am?" },
              { who: "Tobi", text: "Tobi. 1pm" },
              { who: "Mama Ronke Kitchen", ai: true, text: "Your order:\n2 × Jollof and chicken: ₦10,000\nDelivery to Akoka: ₦1,500\nTotal: ₦11,500\nFor Tobi, 1 pm\nMake I place am?" },
              { who: "Tobi", text: "Yes" },
              { who: "Mama Ronke Kitchen", ai: true, text: "Your order #112 don enter. Abeg transfer ₦11,500 to Mama Ronke Kitchen, [account number, bank], then send the receipt. Once we confirm the money, we go start." },
            ]}
          />
          <Note title="The AI does not see your bank account.">
            Check that the money has entered before you cook or send the rider. See{" "}
            <Link href="/en-ng/blog/how-to-know-fake-alert-whatsapp-vendors">how to know fake alert</Link>.
          </Note>
        </>
      ),
    },
    inPidgin(
      "Chowdeck dey remove 15%, 20% or 30% from each order, e depend on your tier. If person buy food of ₦5,000, you fit collect ₦4,250, ₦4,000 or ₦3,500. If the customer order direct for your WhatsApp, nobody go remove commission, but na you go find rider. Wapnex na free AI wey go dey reply your customers, send menu and take order. You no go pay one naira.",
    ),
  ],
  faqs: [
    { q: "How many percent does Chowdeck charge vendors?", a: "Chowdeck’s help centre lists three Chowpass tiers: 15% for Basic, 20% for Premium and 30% for Agba. The rate is agreed with each vendor, so check yours in the Chowdeck Business app." },
    { q: "How much does Chowdeck charge vendors per month?", a: "What Chowdeck describes is a commission on each order, so the monthly amount depends on your sales. With 300 orders of ₦5,000 at 20%, the commission is ₦300,000 a month." },
    { q: "Can I reduce my Chowdeck commission?", a: "You can ask Chowdeck support for a review. It looks at your order volume, ratings and how long you have been active. Moving to a lower tier is not possible." },
    { q: "When does Chowdeck pay vendors?", a: "Sales go to your Chowdeck wallet and move to your available balance the next day. You can choose payment to your bank account instead, which comes the next business day at no charge." },
    { q: "How can I sell food online in Nigeria without commission?", a: "Take orders on your own WhatsApp and collect payment by transfer. You find your own customers and rider. An AI such as Wapnex can send the menu, take the order and alert you for ₦0." },
    { q: "Can the AI take orders at night?", a: "Yes. It replies at any hour. Tell it your opening hours, so it takes night orders for the next day instead of promising food now." },
  ],
  sources: [
    { title: "Chowdeck help centre: vendor commission, tiers and amounts (7 November 2026)", url: "https://help.chowdeck.com/en/articles/16776716-vendor-commission-tiers-amounts-how-to-request-a-change" },
    { title: "Chowdeck help centre: how vendor payouts work (7 November 2026)", url: "https://help.chowdeck.com/en/articles/16776419-how-vendor-payouts-work" },
    { title: "TechCabal: why food costs more on delivery platforms (July 2024)", url: "https://techcabal.com/2024/07/11/why-food-costs-more-on-delivery-platforms/" },
  ],
};
