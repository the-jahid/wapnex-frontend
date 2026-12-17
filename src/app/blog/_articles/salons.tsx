import Link from "next/link";
import { CopyText } from "../copy-text";

export const salons = [
  {
    id: "finish-time",
    title: "Can a client be out of the salon by six?",
    content: (
      <>
        <p>
          “Could I get a gel manicure after work? I have a train at 6:20.” If your salon is
          ten minutes from the station, the useful question is when the client needs to leave.
          A list of opening hours won’t tell her whether she can catch that train.
        </p>
        <p>
          Suppose she wants to leave by 6 pm. At this nail salon, a gel manicure takes
          45 minutes. Removing an old set adds 20 minutes. That changes the latest workable
          start, even if the salon stays open until eight.
        </p>
        <table>
          <caption>Example appointment times for a 6 pm finish</caption>
          <thead><tr><th scope="col">Service</th><th scope="col">Duration</th><th scope="col">Latest start</th></tr></thead>
          <tbody>
            <tr><th scope="row">Gel manicure</th><td>45 min</td><td>5:15 pm</td></tr>
            <tr><th scope="row">Removal and gel manicure</th><td>65 min</td><td>4:55 pm</td></tr>
          </tbody>
        </table>
        <p>
          Both times assume the appointment runs to plan. If your salon books on the quarter
          hour, the second client needs a 4:45 pm slot or earlier. Leave extra time when a
          client has a hard deadline.
        </p>
      </>
    ),
  },
  {
    id: "booking-prompt",
    title: "How do I set up a salon booking chatbot?",
    content: (
      <>
        <p>
          In the <Link href="/blog/free-whatsapp-ai-chatbot-without-api">Wapnex chatbot maker</Link>,
          add your services, prices and booking instructions. Connect your salon’s WhatsApp
          number by QR code. Adapt this example to your own appointment lengths and replace
          the link before testing.
        </p>
        <CopyText>{`You’re the AI receptionist for Juniper Nails. Gel manicures cost USD 35 and take 45 minutes. Gel removal adds USD 10 and 20 minutes. Appointments start every 15 minutes.

Ask whether the client needs removal if they haven’t said. Clarify whether a time is when they can arrive or when they need to leave. Repeat the service, estimated duration and price together.

Share [booking link] for current openings. If they can’t use it, ask for a preferred date and time so reception can check. Only the booking page or reception can confirm or change a visit.`}</CopyText>
        <p>
          Check how the calendar handles cleanup between clients. For example,
          {" "}<a href="https://support.google.com/calendar/answer/10729749">Google Calendar appointment schedules</a> let
          you add a buffer between bookings. Set this in the calendar so the next client
          can’t book the cleanup period.
        </p>
      </>
    ),
  },
  {
    id: "appointment-request",
    title: "What should the AI ask before sharing a link?",
    content: (
      <>
        <blockquote>
          <p><strong>Client</strong> — Friday at five for gel? I have to leave by six.</p>
          <p><strong>Assistant</strong> — I’m Juniper’s AI receptionist. Do you have gel on your nails that we’ll need to remove?</p>
          <p><strong>Client</strong> — Yes, all ten.</p>
          <p><strong>Assistant</strong> — Removal and a new gel manicure take about 65 minutes and cost USD 45. A 5 pm start would run past six. Could you arrive by 4:45 pm?</p>
        </blockquote>
        <p>
          If the client agrees, offer the booking link for the combined service. Test that
          link on a phone. If it opens a menu, give the exact option to tap so she doesn’t
          reserve only 45 minutes.
        </p>
      </>
    ),
  },
  {
    id: "reminders",
    title: "Send an appointment reminder or handle a change",
    content: (
      <>
        <p>
          Ask whether the client wants a WhatsApp reminder. For someone who agrees, put
          a reminder on reception’s calendar. Have a staff member check the latest booking
          and send this message manually.
        </p>
        <CopyText>Hi [name], it’s [receptionist] at [salon]. A reminder that you’re booked for [services] on [date] at [time] with [stylist]. Please allow [duration]. Need to change it? Use [manage booking link] or reply here.</CopyText>
        <p>
          When someone replies “Can we do six instead?”, check the finish time again.
          Pause Wapnex in that chat while reception moves the appointment. Send one updated
          confirmation and change the reminder on your calendar too.
        </p>
        <p>
          For more ways to test late requests, try the
          {" "}<Link href="/blog/train-whatsapp-chatbot-on-business-faqs">six salon FAQ questions</Link>.
        </p>
      </>
    ),
  },
];
