import Link from "next/link";
import { CopyText } from "../copy-text";

export const gyms = [
  {
    id: "trial",
    title: "What does a free gym trial include?",
    content: (
      <>
        <p>
          A new visitor sees a photo of your cycling studio and a banner for a free trial.
          They send a WhatsApp message asking if they can bring a friend to the 6 pm ride.
          If the trial covers only the gym floor, they need to find that out before they
          arrive in cycling shoes.
        </p>
        <p>
          Start by listing what a trial covers at each branch. Include which sessions
          need a reservation, whether a friend needs a separate place and how early to
          arrive. Here’s how a fictional studio handles the question.
        </p>
        <blockquote>
          <p><strong>Visitor</strong> — Can two of us try the 6 pm spin class for free?</p>
          <p><strong>Assistant</strong> — I’m the studio’s AI assistant. The free trial covers the gym floor and Saturday’s beginner circuit. Spin costs USD 12 per person. Would you like to try the circuit together or ask the desk about two bikes?</p>
          <p><strong>Visitor</strong> — Let’s try the circuit. Can we just show up?</p>
          <p><strong>Assistant</strong> — Each first-time visitor needs a place. The circuit starts at 10 am Saturday. Would you like the trial request link to share with your friend?</p>
        </blockquote>
      </>
    ),
  },
  {
    id: "trial-setup",
    title: "How do you set up trial class requests in Wapnex?",
    content: (
      <>
        <p>
          Connect your gym’s existing WhatsApp number using the
          {" "}<Link href="/blog/free-whatsapp-ai-chatbot-without-api">QR setup guide</Link>.
          Add the trial terms and class timetable to the business profile. Substitute your
          own prices and link in these instructions.
        </p>
        <CopyText>{`Our free trial gives each first-time visitor one visit to the gym floor or one Saturday beginner circuit at 10 am. Arrive 15 minutes early for check-in. Each visitor requests a place at [trial link]. The front desk confirms places.

Spin costs USD 12 a class and requires a bike reservation. Spin is separate from all gym passes. Ask whether the visitor wants the gym floor or classes before comparing prices. For changes to an existing membership, share [member support contact].`}</CopyText>
        <p>
          Test “I came last month. Can I bring a new friend?” The guest may qualify for a
          first visit. The returning member needs their usual pass. Treat them separately.
        </p>
      </>
    ),
  },
  {
    id: "prices",
    title: "Is a monthly membership cheaper than day passes?",
    content: (
      <>
        <p>
          It depends on how often the member visits and what each pass covers. Add your
          rates to Wapnex with a worked example. Assume gym floor access costs USD 8 per
          visit or USD 40 per month, with no joining fee.
        </p>
        <ul>
          <li>Four visits cost USD 32. Day passes save USD 8.</li>
          <li>Five visits cost USD 40 either way.</li>
          <li>Six visits cost USD 48 with day passes. The membership saves USD 8.</li>
        </ul>
        <p>
          Now ask about four gym visits and two spin classes. Spin adds USD 24 to
          either option, giving totals of USD 56 and USD 64. A chatbot that counts
          all six visits toward the membership will recommend the wrong plan.
        </p>
      </>
    ),
  },
  {
    id: "after-trial",
    title: "What should the gym send after a trial?",
    content: (
      <>
        <p>
          If the visitor asks for a follow-up, check attendance before messaging. A coach
          can use the activity the person enjoyed to make the next question easy.
        </p>
        <CopyText>Hi [name], it’s [coach] from [gym]. You asked about coming back for [activity] after your trial. How often would you like to come in a typical month? I can compare the pass prices for you here.</CopyText>
        <p>
          If the visitor missed the class, offer to help with a new date only if they
          asked for that contact. Keep a separate count of trial requests, confirmed
          places and actual visits so the desk knows which step needs attention.
        </p>
      </>
    ),
  },
];
