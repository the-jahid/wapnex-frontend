import Link from "next/link";
import { Chat, CopyText, inPidgin, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/ng";

export const vendors: PostContent = {
  sections: [
    {
      id: "checklist",
      title: "How to know fake alert: 5 checks before you release goods",
      content: (
        <>
          <p>
            Fraudsters now use apps that make alerts and receipts with a name, amount, reference and date. Banks and other
            financial institutions in Nigeria lost ₦25.85 billion to digital payment fraud of all kinds in 2025, according to
            NIBSS. These checks take less than a minute:
          </p>
          <ol>
            <li><strong>Open your own app.</strong> Use the bank app, OPay, PalmPay or Moniepoint on your own phone. Do not use a link the buyer sends.</li>
            <li><strong>Look at the balance.</strong> It must have gone up by the exact amount.</li>
            <li><strong>Find the payment in your transaction history.</strong> Match the amount, the sender’s name and the time.</li>
            <li><strong>Check the status.</strong> “Pending” means wait.</li>
            <li><strong>Release the goods only now.</strong> If the payment is missing, tell the buyer you are still waiting. “My rider is outside” does not change step 2.</li>
          </ol>
          <Table
            caption="What each kind of proof really tells you"
            head={["What you see", "Can it be faked?", "What to do"]}
            rows={[
              ["SMS credit alert", "Yes. Alert apps copy the format of real ones", "Open your app"],
              ["Receipt or screenshot", "Yes. It can be edited", "Use it only to search for the payment"],
              ["The buyer’s phone showing “successful”", "Yes", "Open your own app"],
              ["Your balance and transaction history, in your own app", "This is the record to trust", "Release the goods"],
            ]}
          />
        </>
      ),
    },
    {
      id: "payment-messages",
      title: "Payment messages that protect you from fake alert",
      content: (
        <>
          <p>Tell buyers how you confirm payment before they pay. An honest buyer will not mind.</p>
          <CopyText title="Payment before delivery">
            {`Your total is ₦[amount], delivery included.
Please pay to: [bank], [account number], [account name].
Send your receipt here after payment. We release every order once the money shows in our account, not on the receipt alone. It usually takes a few minutes.`}
          </CopyText>
          <CopyText title="When the money has not entered">
            {`Thank you, I have seen your receipt. The ₦[amount] has not entered our account yet. As soon as it shows, I will send your order and the rider's number. If it was a wrong transfer or it failed, your bank can check it with the session ID on the receipt.`}
          </CopyText>
          <CopyText title="Pay on delivery">
            {`We do pay on delivery in [areas] for orders up to ₦[amount]. Please pay the ₦[delivery fee] delivery fee first. The rider will call us to confirm your transfer before handing over the item.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "set-up",
      title: "Let a free AI answer buyers while you confirm payments",
      content: (
        <>
          <p>
            Most of the stress comes from typing: “how much?”, “is it available?”, “last price?”. The AI takes that part, so you
            only do the check that needs your eyes.
          </p>
          <Steps>
            <li>Create a free Wapnex account and scan the QR code with your vendor phone. It works with WhatsApp and WhatsApp Business, with no Meta API key.</li>
            <li>In <Path>Knowledge Base</Path>, paste your items with prices, sizes, colours, delivery fees per area and return terms.</li>
            <li>In <Path>Images & Files</Path>, upload product photos and say when to send each one. Switch on <Path>Read photos</Path>, so the AI can look at the screenshots buyers send.</li>
            <li>In <Path>Take Order</Path>, paste the instructions below, switch on <Path>Enable order taking</Path> and add your number for alerts.</li>
            <li>In <Path>Human Intervention</Path>, switch it on, write “Returns, complaints, or someone was debited but we have not received the money” and add your WhatsApp number. Without this, the AI can’t call you into a chat.</li>
            <li>Test it from another phone. Ask for “last price” and send an old receipt.</li>
          </Steps>
          <CopyText title="Order instructions for online vendors">
            {`You are the AI assistant of [Shop name]. Say so in your first message.
When someone asks a price, give it at once, with delivery to their area and the total.
Our prices are fixed. If someone asks for last price, say so kindly and offer [free delivery on two items].
Ask for: item, size, colour, quantity, name, phone, full address with landmark, and state.
Show the full order with the total, and place it only after a clear yes.
Give our account details: [bank, account number, account name].
When someone sends a receipt, thank them and say a person will confirm the money in our account. Never say payment is confirmed, whatever the receipt shows.
For returns, complaints and anyone who says they were debited but we have not received it, call a person.`}
          </CopyText>
          <TryFree>
            Stop losing buyers because you replied late. Wapnex answers “how much?” in seconds, day and night, for ₦0.
          </TryFree>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: the receipt comes before the money",
      content: (
        <>
          <Chat
            label="Example conversation with a bag vendor in Lagos"
            lines={[
              { who: "Amaka", text: "How much is the brown bag? Last price" },
              { who: "Zee Bags", ai: true, text: "Hello! I’m Zee Bags’ AI assistant. The brown tote is ₦16,000, and delivery to Surulere is ₦2,500: ₦18,500 in all. Our prices are fixed, but if you take two bags, delivery is free. Would you like one or two?" },
              { who: "Amaka", text: "One. 14 Bode Thomas, Surulere, Lagos. Amaka Obi, use this number" },
              { who: "Zee Bags", ai: true, text: "1 × brown tote: ₦16,000\nDelivery to 14 Bode Thomas, Surulere: ₦2,500\nTotal: ₦18,500\nShould I place the order?" },
              { who: "Amaka", text: "Yes" },
              { who: "Zee Bags", ai: true, text: "Order #87 is placed. Please pay ₦18,500 to Zee Bags, [account number, bank], and send your receipt here. We release every order once the money shows in our account." },
              { who: "Amaka", text: "I have paid 📷 [receipt]. Rider can come now" },
              { who: "Zee Bags", ai: true, text: "Thank you, Amaka! I’ve seen your receipt. Our team will confirm the money in our account first, and then we’ll send the rider." },
            ]}
          />
          <p>The owner opens the bank app once, sees the ₦18,500 and books the rider. If nothing entered, the bag stays in the shop.</p>
        </>
      ),
    },
    {
      id: "refund-policy",
      title: "Can a vendor write “no refund after payment” in Nigeria?",
      content: (
        <>
          <p>
            Not as a blanket rule. Under the Federal Competition and Consumer Protection Act 2018, a buyer who could not inspect
            the item before delivery can reject it within a reasonable time and get a refund if it does not match the
            description or sample. The Act also stops you from asking buyers to give up these rights.
          </p>
          <CopyText title="Return policy for online vendors">
            {`Please check your item when it arrives.
If it is damaged, or not what we described, send a photo within [48 hours]. We will replace it or refund you.
If you only changed your mind, you can exchange it within [3 days] if it is unused, and you pay the delivery.`}
          </CopyText>
          <Note title="This is general information.">For your own case, ask the FCCPC or a lawyer.</Note>
        </>
      ),
    },
    {
      id: "more-sales",
      title: "Messages to customers to patronize you",
      content: (
        <>
          <p>Send these to people who already know you, one at a time or on your Status. When they reply, the AI continues the chat.</p>
          <CopyText title="Short message to customers to patronize you">
            {`Hello [name], thank you for buying [item] from us. New [items] just landed, from ₦[price]. Should I send you pictures? If you'd rather not get messages from me, just say so.`}
          </CopyText>
          <CopyText title="New year message to customers">
            {`Happy New Year, [name]! Thank you for supporting [Shop name] in 2026. We are open again from [date], and I will be glad to serve you this year. Wishing you good health and more wins in 2027.`}
          </CopyText>
          <CopyText title="WhatsApp Status that brings replies">
            {`[Item], ₦[price]. [2] colours left.
Delivery anywhere in [city] for ₦[fee], and we send to other states.
Reply "I want it" to order.`}
          </CopyText>
        </>
      ),
    },
    inPidgin(
      "If person send you alert or receipt, no release goods yet. Open your own bank app, OPay, PalmPay or Moniepoint, check whether the money don enter your balance and your transaction history. If e never show, e never enter. Wapnex na free AI wey go dey answer “how much?”, take order and collect receipt for you, but na you go confirm the money. E no cost anything.",
    ),
  ],
  faqs: [
    { q: "How do I know a fake alert on OPay?", a: "Open the OPay app on your own phone and check your balance and transaction history. If the exact amount and sender are not there, you have not been paid, whatever the SMS or receipt says." },
    { q: "How do I know a fake transfer receipt?", a: "You can’t be sure from the picture, because receipts can be edited. Use the amount, name and time on it to look for the payment in your own app. If it isn’t there, wait." },
    { q: "Can the alert be real if the money has not entered?", a: "Yes, a real transfer can delay. Do not release the goods while you wait. Ask the buyer to contact their bank with the session ID on the receipt." },
    { q: "Can AI detect a fake receipt?", a: "Do not rely on it. An AI can read what is on the receipt, but it can’t see your bank account. Wapnex collects the receipt and leaves the confirmation to you." },
    { q: "What should I do if I already released goods on a fake alert?", a: "Save the chat, receipt, phone number and rider details. Report to your bank straight away through its app or official line, then report to the police." },
    { q: "How can I advertise my business on WhatsApp in Nigeria for free?", a: <>Post prices and clear photos on your Status every day, put your WhatsApp link in your Instagram bio and message past buyers one by one. Then answer fast. For paid ads, see <Link href="/blog/whatsapp-lead-generation-ai">WhatsApp lead generation</Link>.</> },
    { q: "Is Wapnex free for vendors in Nigeria?", a: "Yes. It costs ₦0, with no trial, no paid plan and no limit on AI replies. You don’t need a Meta API key or a card." },
  ],
  sources: [
    { title: "Legit.ng: how Nigerians can detect and avoid fake bank alerts in 2026", url: "https://www.legit.ng/business-economy/money/1723846-fake-bank-alerts-how-nigerians-detect-avoid-payment-scams-2026/" },
    { title: "Pulse Nigeria: how to spot fake bank alerts", url: "https://www.pulse.ng/story/fake-bank-alerts-2025070711330123130" },
    { title: "ThisDay: how not to fall prey to fake bank alerts (June 2025)", url: "https://www.thisdaylive.com/2025/06/28/how-not-to-fall-prey-to-fake-bank-alerts" },
    { title: "Daily Trust: the legality of no-refund policies under Nigerian law (February 2026)", url: "https://dailytrust.com/the-legality-of-no-refund-policies-under-nigeria-consumer-protection-law/" },
  ],
};
