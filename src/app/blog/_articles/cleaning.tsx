import Link from "next/link";
import { CopyText } from "../copy-text";

export const cleaning = [
  {
    id: "quote",
    title: "Why does a two-bedroom clean need a follow-up question?",
    content: (
      <>
        <p>
          “Two bedrooms, Friday at three. How much?” could mean a routine visit while
          the customer works from home. It could also mean an empty apartment that must
          be ready for a 3 pm key handover. A crew arriving at three would already be
          too late for the second job.
        </p>
        <p>
          Teach your WhatsApp chatbot to ask about the type of clean first. The answer
          determines which details change your quote.
        </p>
        <ul>
          <li><strong>Regular cleaning.</strong> Ask how often the customer wants a visit and which rooms to include.</li>
          <li><strong>Deep cleaning.</strong> Check the scope of extras such as the oven, fridge and inside windows.</li>
          <li><strong>Move-out cleaning.</strong> Ask when the space will be empty and when the keys are due back.</li>
        </ul>
      </>
    ),
  },
  {
    id: "questions",
    title: "What should Wapnex collect for a cleaning estimate?",
    content: (
      <>
        <p>
          Start with the neighbourhood or postal area. Your team can check coverage
          without asking for a house number or entry instructions. Next, ask for the
          missing details in the order you’d use to calculate a quote.
        </p>
        <CopyText>{`You’re the AI assistant at Fresh Start Cleaning. We cover North Park and Riverside. Ask for the area and whether the job is a regular, deep or move-out clean. Ask only for details the customer hasn’t provided.

Check the number of bedrooms and bathrooms. Our deep clean covers exterior appliance surfaces. Oven and fridge interiors are priced separately. Ask which extras to include.

For a move, ask when the property will be empty and when cleaning must finish. Summarize the request so the customer can correct it. Our coordinator checks travel, crew hours and price. Never ask for door codes or promise a time.`}</CopyText>
        <p>
          Replace the sample neighbourhoods and service list. If a customer uses a building
          name you don’t recognize, ask for the area. Leave a boundary address for the
          coordinator to check.
        </p>
      </>
    ),
  },
  {
    id: "deadline",
    title: "How early does the crew need to start?",
    content: (
      <>
        <blockquote>
          <p><strong>Customer</strong> — Riverside. Moving out Friday. Two beds, one bath, oven too. Need it by 3.</p>
          <p><strong>Assistant</strong> — Is 3 pm when you need the clean finished? What time will the movers be out?</p>
          <p><strong>Customer</strong> — Empty by noon. I need to do a walkthrough at 2:30.</p>
          <p><strong>Assistant</strong> — So the team has noon to 2:30 pm on Friday for a two-bedroom, one-bathroom move-out clean in Riverside, including the oven interior. Is that right?</p>
        </blockquote>
        <p>
          The usable window is two and a half hours. If your estimator allows three hours
          on site for that crew, even a noon start leaves a 30-minute gap. Ask about
          earlier access or a different walkthrough time before offering the job.
        </p>
      </>
    ),
  },
  {
    id: "estimate-message",
    title: "Send a WhatsApp quote the customer can check",
    content: (
      <>
        <p>
          Once the timing works, pause Wapnex for the conversation. With the customer’s
          permission, send a written estimate that lists inclusions, extras and the next step.
        </p>
        <CopyText>Hi [name], [coordinator] here from [company]. We estimate [amount] for [scope] in [area], including [extras]. That excludes [exclusions]. We can offer [date] from [start] to [finish] if we have access by [time]. Does that work? We’ll confirm the booking after you reply.</CopyText>
        <p>
          When a customer adds “and the fridge,” update both the price and the finish time
          before they accept. The <Link href="/blog/whatsapp-appointment-booking-for-salons">appointment timing example</Link> shows
          how a small extra can change the latest possible start.
        </p>
      </>
    ),
  },
];
