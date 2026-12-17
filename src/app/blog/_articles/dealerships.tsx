import Link from "next/link";
import { CopyText } from "../copy-text";

export const dealerships = [
  {
    id: "inbound",
    title: "What is an inbound WhatsApp lead?",
    content: (
      <>
        <p>
          An inbound lead starts the conversation. A buyer might send your dealership
          a listing at 10 pm and ask, “Is this automatic? Can I try it after work?”
          Wapnex can answer from the vehicle details you supply and ask for the buyer’s
          preferred branch. An outbound follow-up happens when your salesperson gets
          back in touch, for example after locating the car.
        </p>
        <p>
          Before you turn on AI replies, look at two vehicles with the same model name.
          If one is a manual and the other is an automatic, tie each answer to a stock
          reference. A feature listed in the model brochure may be missing from the
          specific used car the buyer saw.
        </p>
        <CopyText>{`You’re the AI assistant for Oak Motors. Ask for the stock code if it’s missing. Listing A17 is a blue automatic hatchback at North Road. A19 is a white manual hatchback at East Square.

Answer only from the matching listing. Ask which day and branch work for a test drive. Tell the buyer a salesperson checks the car and diary. Ask whether they’d like a WhatsApp update about this request. Leave stock status, discounts and trade-in values to the sales team.`}</CopyText>
      </>
    ),
  },
  {
    id: "test-drive",
    title: "Which car does the buyer want to drive?",
    content: (
      <>
        <blockquote>
          <p><strong>Buyer</strong> — Can I drive A17 at East Square on Friday around 5?</p>
          <p><strong>Assistant</strong> — A17 is the blue automatic listed at North Road. The car listed at East Square is a manual. Is the automatic or the location more important to you?</p>
          <p><strong>Buyer</strong> — Automatic. I can get to North Road by 5:30.</p>
          <p><strong>Assistant</strong> — Would you like a salesperson to message you here once they’ve checked A17 at North Road for Friday at 5:30 pm?</p>
        </blockquote>
        <p>
          If the buyer agrees, record the stock code, preferred appointment and permission
          in your sales notes. A salesperson should check the key register and the test
          drive calendar before sending an offer.
        </p>
      </>
    ),
  },
  {
    id: "outbound",
    title: "Three outbound WhatsApp messages for a sales team",
    content: (
      <>
        <p>
          These are examples for staff to send personally. Use the one that fits the
          buyer’s request. The Wapnex setup above handles incoming messages and leaves
          the timing of each outbound message to your team.
        </p>
        <h3>1. Offer a checked test drive time</h3>
        <CopyText>Hi [name], it’s [rep] at [dealership]. I checked [stock code] at [branch] as requested. We can offer [date] at [time]. Would you like me to book that test drive?</CopyText>
        <h3>2. Confirm the appointment after the buyer accepts</h3>
        <CopyText>You’re booked to drive [vehicle] on [date] at [time]. Meet [rep] at [branch and map link]. Please bring [required documents] with you. Reply here if you need another time.</CopyText>
        <h3>3. Answer a question left open after the drive</h3>
        <CopyText>Hi [name], you asked me to check [feature] on the [vehicle] you drove. I checked [source] and found [answer]. Would you like the full specification sheet?</CopyText>
      </>
    ),
  },
  {
    id: "permission",
    title: "When should sales follow-up stop?",
    content: (
      <>
        <p>
          If the buyer declines further contact, stop and update the sales notes so a
          second rep doesn’t restart the conversation. An agreement to receive a test
          drive update covers that request. Ask separately before sending offers for
          other cars.
        </p>
        <p>
          Follow the <a href="https://whatsappbusiness.com/policy/">WhatsApp Business Messaging Policy</a> on
          permission and opt-outs. If your dealership uses the official WhatsApp Business
          Platform for scheduled campaigns, review its template rules in the
          {" "}<Link href="/blog/wapnex-vs-whatsapp-business-app-and-api">WhatsApp app and API comparison</Link>.
          The sample wording here hasn’t been submitted for template approval.
        </p>
      </>
    ),
  },
];
