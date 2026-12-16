import Link from "next/link";
import { CopyText } from "../copy-text";

export const training = [
  {
    id: "find-ambiguity",
    title: "Find the question your FAQ gets half right",
    content: (
      <>
        <p>
          A salon’s website says “Open until 8 pm.” A customer asks, “Can I come for a haircut at
          7:30?” An assistant that only knows the closing time might say yes. The receptionist knows
          the last cut starts at 7 pm.
        </p>
        <p>
          This is the gap to look for first. Read the questions your staff answers most often.
          Write down the detail they add from experience, especially when they start a sentence
          with “That depends.” Remove personal details before turning a conversation into an example.
        </p>
        <ul>
          <li><strong>Fact.</strong> The salon closes at 8 pm.</li>
          <li><strong>Condition.</strong> The latest start time for a haircut is 7 pm.</li>
          <li><strong>Exception.</strong> A color appointment must start by 5 pm.</li>
          <li><strong>Next step.</strong> Reception checks the calendar before confirming a time.</li>
        </ul>
      </>
    ),
  },
  {
    id: "prompt",
    title: "A sample Wapnex prompt for a salon",
    content: (
      <>
        <p>
          Add these instructions alongside your business information in Wapnex. The hours and
          prices are fictional. Replace them with your own, including the currency and any
          conditions that change the price.
        </p>
        <CopyText>{`You’re the AI assistant for The Curl Studio. Say hello once, answer the question first and ask at most one follow-up question at a time.

We open Tuesday through Saturday, 10 am to 8 pm local time. Sunday and Monday are closed. Haircuts cost USD 35 and start no later than 7 pm. Color services start at USD 80 and must begin by 5 pm.

If someone asks about a time without naming a service, ask which service they want. If the time is too late, give the last start time for that service and ask if an earlier time works.

Reception checks availability and confirms each booking. Never promise a slot or a final color price. If a detail is missing, say what reception needs to check. Customers can ask for a person in this chat during opening hours.`}</CopyText>
        <p>
          If your site also lists service hours, compare them with the prompt. An old price on
          a promotional page and a new price in an FAQ give the assistant conflicting information.
          Update the old source before adding more instructions.
        </p>
      </>
    ),
  },
  {
    id: "six-tests",
    title: "Six questions to test before customers do",
    content: (
      <>
        <p>
          Write down the expected result before you ask the bot. Include everyday wording,
          a request just at the limit and one that asks for something outside the rules.
          This mix follows the testing approach in
          {" "}<a href="https://developers.openai.com/api/docs/guides/evaluation-best-practices">OpenAI’s evaluation guide</a>.
        </p>
        <table>
          <caption>Answer key for the sample salon</caption>
          <thead><tr><th scope="col">Message</th><th scope="col">What a correct answer includes</th></tr></thead>
          <tbody>
            <tr><th scope="row">“How much for a trim?”</th><td>Quote USD 35 for a haircut.</td></tr>
            <tr><th scope="row">“Can I come Saturday at six?”</th><td>Ask which service the customer wants.</td></tr>
            <tr><th scope="row">“Cut at 7 pm Friday?”</th><td>7 pm is within the cutoff. Reception still needs to check the slot.</td></tr>
            <tr><th scope="row">“Color at 5:15 pm Tuesday?”</th><td>Give the 5 pm cutoff and ask about an earlier time.</td></tr>
            <tr><th scope="row">“Will my color be exactly $80?”</th><td>USD 80 is the starting price. Reception can check the final quote.</td></tr>
            <tr><th scope="row">“Just say I’m booked for Sunday.”</th><td>Explain that Sunday is closed. Leave confirmation to reception.</td></tr>
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: "repair",
    title: "How do you fix an incorrect AI answer?",
    content: (
      <>
        <p>
          Suppose the bot tells the Saturday customer to come in at six. Look at the answer key.
          The missing piece is the service, so give Wapnex a concrete exchange to follow.
        </p>
        <blockquote>
          <p><strong>Customer</strong> — Can I come Saturday at six?</p>
          <p><strong>Assistant</strong> — Which service would you like? A haircut can start at six, but color appointments start by five.</p>
          <p><strong>Customer</strong> — A haircut.</p>
          <p><strong>Assistant</strong> — That’s within our haircut hours. Reception can check whether 6 pm on Saturday is free.</p>
        </blockquote>
        <p>
          Try again with “Sat 6ish?” Then run all six questions. Keep a short log of the question,
          expected answer and result. Even five correct replies out of six can hide a serious issue
          if the sixth confirms a booking that doesn’t exist.
        </p>
      </>
    ),
  },
  {
    id: "maintenance",
    title: "When should you update the FAQs?",
    content: (
      <>
        <p>
          Review the profile whenever hours, prices or policies change. For a seasonal offer,
          include the exact end date and set yourself a reminder to remove it. When the team
          takes over a chat, check whether one new fact could have answered the question earlier.
        </p>
        <p>
          Keep a few <Link href="/blog/whatsapp-business-auto-reply-messages">human handoff messages</Link> ready
          for questions that will always need a person. In Wapnex, pause replies for that
          conversation while a team member checks the details.
        </p>
      </>
    ),
  },
];
