import Link from "next/link";
import { CopyText } from "../copy-text";

export const education = [
  {
    id: "timetable",
    title: "Can someone who works late join the evening course?",
    content: (
      <>
        <p>
          A prospective student writes, “I finish at six on weekdays. Can I do beginner
          Spanish online?” Your institute offers an evening course and an online course.
          If the assistant knows those two facts separately, it might suggest an online
          evening class that doesn’t exist.
        </p>
        <p>
          Give every group its own course code. Keep the language level, delivery format,
          days, time zone and full course fee together. Here’s a fictional eight-week
          intake for an adult language school.
        </p>
        <table>
          <caption>Beginner Spanish groups in July, all times in Dhaka</caption>
          <thead><tr><th scope="col">Group</th><th scope="col">Class schedule</th><th scope="col">Tuition</th></tr></thead>
          <tbody>
            <tr><th scope="row">E1</th><td>On campus, Tuesday and Thursday, 7–8 pm</td><td>BDT 8,000</td></tr>
            <tr><th scope="row">W1</th><td>Online, Saturday, 10 am–noon</td><td>BDT 7,200</td></tr>
            <tr><th scope="row">D1</th><td>Online, Monday and Wednesday, 4–5 pm</td><td>BDT 7,200</td></tr>
          </tbody>
        </table>
        <p>
          The student might be able to attend W1. Ask whether Saturday works before
          suggesting a trip to campus or taking details for a later intake.
        </p>
      </>
    ),
  },
  {
    id: "fees",
    title: "How much is due when a student enrols?",
    content: (
      <>
        <p>
          “How much?” can mean the total cost or the first payment. In this example,
          a new student pays a one-time BDT 500 registration fee plus half the tuition
          at enrolment. The remaining half is due before week five.
        </p>
        <blockquote>
          <p><strong>Student</strong> — Saturday is fine. Can I start with 4,000 taka?</p>
          <p><strong>Assistant</strong> — For a new student in W1, the first payment is BDT 4,100. That covers BDT 3,600 in tuition and BDT 500 for registration. Have you studied with us before?</p>
          <p><strong>Student</strong> — Yes, last year.</p>
          <p><strong>Assistant</strong> — Returning students pay BDT 3,600 at enrolment if the office verifies the previous registration. Would you like the admissions contact?</p>
        </blockquote>
        <p>
          Check that the new student sees BDT 7,700 as the total for W1 when they ask
          for the full cost. A correct first payment can still leave the wrong impression
          if the next payment is missing.
        </p>
      </>
    ),
  },
  {
    id: "admissions-prompt",
    title: "A Wapnex prompt for a training institute",
    content: (
      <>
        <p>
          Put your current timetable in Wapnex and add the rules below, replacing the sample
          fee terms and links. Use one intake at a time while testing.
        </p>
        <CopyText>{`Introduce yourself as our AI admissions assistant. Use the student’s language and keep the group codes unchanged. Match the level, format and available days to a single group. If nothing fits, ask which preference is flexible.

Quote the full course tuition. New students pay a separate BDT 500 registration fee. Half of tuition and any registration fee are due at enrolment. The balance is due before week five. Admissions verifies returning students.

Offer [demo request link] for a sample class. State the group code and Dhaka time. Our office confirms demo places, enrolment and any special discount at [admissions number].`}</CopyText>
      </>
    ),
  },
  {
    id: "demo",
    title: "Follow up on a demo class request",
    content: (
      <>
        <p>
          When someone asks to try the weekend class, check the instructor’s demo list
          and ask permission to reply on WhatsApp. An adviser can then send the confirmed
          details with a single next step.
        </p>
        <CopyText>Hi [name], this is [adviser] at [school]. Your online demo for [course and group] is confirmed for [date and time zone]. Join at [link]. If you’d like to enrol afterwards, use [application link] and select [group].</CopyText>
        <p>
          At the end of each intake, remove expired dates and try the working student’s
          question again. Use the <Link href="/blog/train-whatsapp-chatbot-on-business-faqs">FAQ testing guide</Link> to
          keep a short list of questions for every new term.
        </p>
      </>
    ),
  },
];
