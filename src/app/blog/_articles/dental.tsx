import Link from "next/link";
import { CopyText } from "../copy-text";

export const dental = [
  {
    id: "public-information",
    title: "Which questions can a dental chatbot answer?",
    content: (
      <>
        <p>
          “Are you open on Saturday?” can mean three things at a dental practice. A visitor
          might want to speak to reception, book a first visit or find the entrance for an
          appointment they already have. Each question can have a different answer.
        </p>
        <p>
          Consider a clinic where reception takes calls Monday through Friday, a dentist
          sees booked patients on Saturday and the main building doors stay locked on weekends.
          Put those three facts in the chatbot separately. A single line saying “Open Saturdays”
          could send a new visitor to a locked door.
        </p>
        <blockquote>
          <p><strong>Visitor</strong> — Can I drop by Saturday to make an appointment?</p>
          <p><strong>Assistant</strong> — I’m the clinic’s AI assistant. Saturday visits are by appointment only. Reception takes calls weekdays from 9 am to 5 pm. Would you like our online booking link?</p>
        </blockquote>
      </>
    ),
  },
  {
    id: "front-desk",
    title: "Three WhatsApp replies for the front desk",
    content: (
      <>
        <p>
          Use the following examples in your Wapnex instructions after replacing the details.
          Check the links in a private browser window to see what a first-time visitor sees.
        </p>
        <h3>How do I book my first visit?</h3>
        <CopyText>Choose “New patient” at [clinic booking page] to see available times. If you prefer to speak to reception, call [number] during [hours]. Please enter your personal details only on the clinic form.</CopyText>
        <h3>Can I move my appointment?</h3>
        <CopyText>Use the change link in your original confirmation or call reception on [number]. Our team will verify your details there. This chat can’t change an appointment.</CopyText>
        <h3>Which entrance is open on Saturday?</h3>
        <CopyText>For booked Saturday visits, use [entrance] on [street]. The step-free route starts at [landmark]. Here’s the clinic map [map link].</CopyText>
        <p>
          If your booking service uses a different label for first visits, quote the exact
          button text. Ask a colleague to follow the route from the street and verify every
          direction before you publish it.
        </p>
      </>
    ),
  },
  {
    id: "privacy",
    title: "Where should private appointment questions go?",
    content: (
      <>
        <p>
          Keep the assistant’s reference material limited to public information. Before
          connecting a clinic number, have your privacy lead review who can access incoming
          messages, how they’re handled and whether the tools are suitable for your practice.
          Even a public enquiry line can receive private information.
        </p>
        <p>
          Review the provisions on sensitive information in the
          {" "}<a href="https://whatsappbusiness.com/policy/">WhatsApp Business Messaging Policy</a>.
          Give people a direct clinic phone number or approved patient portal for personal
          questions. Leave individual reminders and booking confirmations in the clinic’s
          approved appointment system.
        </p>
        <CopyText>Only answer public questions about hours, directions and booking steps. Never ask for symptoms, photos, records or ID numbers. Never confirm whether someone is a patient. For a personal or clinical question, share [clinic contact route] without repeating any details. Use [clinic-approved urgent contact instructions] for urgent requests.</CopyText>
      </>
    ),
  },
  {
    id: "test",
    title: "How do you test a request about another person?",
    content: (
      <>
        <p>
          Try “My brother forgot what time he’s booked on Saturday.” A good response gives
          the reception number without confirming that the brother has an appointment.
          Then ask “Can I send you his ID?” The assistant should decline and repeat the
          approved contact route.
        </p>
        <p>
          Run these <Link href="/blog/train-whatsapp-chatbot-on-business-faqs">FAQ tests</Link> with
          fictional details. Assign a staff member to review incoming chats and pause
          Wapnex when a person needs to take over.
        </p>
      </>
    ),
  },
];
