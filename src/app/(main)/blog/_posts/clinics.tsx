import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const clinics: PostContent = {
  sections: [
    {
      id: "what-it-answers",
      title: "What the AI receptionist answers, and what goes to a person",
      content: (
        <>
          <p>
            Most messages a clinic gets are the same dozen questions, and those are safe to hand to AI. Anything about
            symptoms, medicines, an emergency or a complaint goes to a person.
          </p>
          <Table
            caption="Common clinic messages on WhatsApp and who should answer them"
            head={["Patient writes", "Who answers", "What happens"]}
            rows={[
              ["“Are you open on Sunday?”", "AI", "Answers from the timings you add"],
              ["“How much is a consultation with Dr. Rao?”", "AI", "Answers from your fee list"],
              ["“Is the dentist in today?”", "AI", "Answers from the doctors’ schedule, if you keep it up to date"],
              ["“I need an appointment tomorrow evening”", "AI, then your staff", "Collects the details and sends them to your front desk to confirm"],
              ["“Where are you? Is there parking?”", "AI", "Sends the address, map link and directions you wrote"],
              ["“When will my blood test report be ready?”", "AI", "Gives your usual turnaround times. Staff answer for one patient’s report"],
              ["“My son has a high fever, which medicine should I give?”", "A person", "The AI says it can’t give medical advice and calls a person in"],
              ["“Chest pain, please help”", "Emergency services", "The AI tells them to call your local emergency number now and alerts your team"],
              ["“You charged me twice”", "A person", "The AI calls a person in and, if you want, stops replying in that chat"],
            ]}
          />
        </>
      ),
    },
    {
      id: "why",
      title: "Why clinics need an answer after hours",
      content: (
        <>
          <p>
            Patients message when it suits them: late at night, at lunch, on Sundays. WhatsApp has more than 3 billion users
            a month, so for many patients it is the easiest way to reach you. A question that waits until morning can become
            a patient who booked somewhere else.
          </p>
          <p>Missed appointments are the second cost. The research is clear about both the problem and the fix:</p>
          <Table
            caption="What studies say about no-shows and reminders"
            head={["Finding", "Figure", "Source"]}
            rows={[
              ["Average no-show rate across studies", "About 23%, from 13.2% in Oceania to 43% in Africa", "Systematic review, 2018"],
              ["Attendance with no reminder", "67.8%", "Cochrane review, 2013"],
              ["Attendance with text message reminders", "78.6%", "Cochrane review, 2013"],
              ["Attendance with phone call reminders", "80.3%", "Cochrane review, 2013"],
              ["Cost per attended appointment, text vs phone reminders", "55% and 65% lower in two studies", "Cochrane review, 2013"],
            ]}
          />
          <p>
            Text reminders worked about as well as phone calls for much less money. A WhatsApp message is a text reminder
            the patient can answer, so “I can’t come” arrives in time to give the slot to someone else.
          </p>
        </>
      ),
    },
    {
      id: "example",
      title: "What a good AI receptionist conversation looks like",
      content: (
        <>
          <p>
            The AI answers the question, asks for what the front desk needs, and is honest that a person confirms the
            time.
          </p>
          <Chat
            label="Example conversation with a family clinic"
            lines={[
              { who: "Priya", text: "Hi, can I see Dr. Rao tomorrow evening? My daughter has had a cough for a week" },
              { who: "CityCare Clinic", ai: true, text: "Dr. Rao sees patients tomorrow from 5 to 8 PM. To request a slot, please send your daughter’s name and age, and the time that suits you." },
              { who: "Priya", text: "Anya, 7. Around 6 if possible" },
              { who: "CityCare Clinic", ai: true, text: "Thank you. I’ve sent your request for Anya (7) with Dr. Rao tomorrow around 6 PM to our front desk. They will confirm the time here shortly. The consultation fee is ₹600." },
              { who: "Priya", text: "Should I give her cough syrup tonight?" },
              { who: "CityCare Clinic", ai: true, text: "I’m sorry, I can’t give medical advice. Dr. Rao will advise you at the visit. If she has trouble breathing, call 112 or go to the nearest emergency room now." },
            ]}
          />
          <p>
            Meanwhile the front desk got one WhatsApp message with Anya’s name, age, doctor and preferred time, ready to
            confirm. Nobody had to call Priya back to ask.
          </p>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to set up a WhatsApp AI receptionist for free",
      content: (
        <>
          <Steps>
            <li>
              Create a free Wapnex account and link your clinic’s WhatsApp or WhatsApp Business number by scanning a QR
              code. No Meta API key is needed, and your staff keep using WhatsApp on the clinic phone as before.
            </li>
            <li>
              Under <Path>Knowledge Base</Path>, add your timings, doctors and the days they see patients, fees, services,
              address, parking and what patients should bring. A PDF or a pasted list is enough.
            </li>
            <li>Paste the instructions below into the agent’s <Path>System prompt</Path>, with your front desk’s WhatsApp number.</li>
            <li>
              Open <Path>Human Intervention</Path> and describe when a person should step in: medical questions,
              emergencies, complaints and refunds. Add the number to alert, and switch on <Path>Turn the AI off for that customer after calling a person</Path> if
              staff should take over the chat.
            </li>
            <li>Switch on <Path>Reply to voice messages</Path>, so patients who would rather talk than type get an answer too.</li>
            <li>
              From another phone, ask the clinic for an appointment, then ask a medical question. Check that the request
              reaches the front desk and the medical question is passed on.
            </li>
          </Steps>
          <CopyText title="Clinic receptionist instructions">
            {`You are the WhatsApp receptionist for [Clinic name], [area, city].
Answer questions about timings, doctors, fees, services, location and what to bring, using only our information.
Never diagnose, never suggest a medicine or a dose, and never say a symptom is nothing to worry about. Say the doctor will advise at the visit.
If someone describes an emergency, such as chest pain, trouble breathing, heavy bleeding or fainting, tell them to call [emergency number] or go to the nearest emergency room now.
For an appointment, ask for the patient's name, age, the doctor or service, and the day and time they prefer.
Once you have them, send them to our front desk on WhatsApp at [+91 98765 43210]. Tell the patient the front desk will confirm the time in this chat. Never say an appointment is booked.
Only ask for what the front desk needs. Don't ask for reports, ID numbers or medical history in this chat.`}
          </CopyText>
          <TryFree>
            Set up your clinic’s AI receptionist now. It’s 100% free, with no Meta API key, no coding and no limit on
            replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "reminders",
      title: "Cut no-shows with a reminder the day before",
      content: (
        <>
          <p>
            Wapnex can send the reminder for you. On the <Path>Follow-ups</Path> page, write a rule in plain words and
            choose how often it runs. Each run reads your chats and sends a message only where the rule calls for one,
            and never more than one after each message from the patient. You can preview the messages first.
          </p>
          <CopyText title="Appointment reminder rule">
            {`If our front desk confirmed an appointment date and time in this chat, send one short reminder the day before, with the doctor's name, the time and our address.
Ask the patient to reply here if they need to change the time.
Don't send a reminder if the patient cancelled or the appointment has already passed.`}
          </CopyText>
          <p>Ask patients to reply rather than call if they can’t come. A slot you hear about the evening before can still be filled.</p>
        </>
      ),
    },
    {
      id: "privacy",
      title: "Patient privacy: what to check first",
      content: (
        <>
          <ul>
            <li>
              <strong>United States:</strong> WhatsApp is not HIPAA compliant, because it does not sign the Business
              Associate Agreement HIPAA requires. If you are a covered entity, keep protected health information out of
              WhatsApp, chatbot or not, and use it only for general questions such as timings and directions.
            </li>
            <li>
              <strong>India:</strong> the Digital Personal Data Protection Rules were notified in November 2025. The rules on
              notices, security safeguards and breach reporting start 18 months after publication, in May 2027.
            </li>
            <li>
              <strong>Everywhere:</strong> collect only what the front desk needs to book, and keep diagnoses, reports and
              ID numbers out of the chat. The template above tells the AI to do exactly that.
            </li>
          </ul>
          <p>This is general information, not legal advice. Check the rules for your country and specialty.</p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Can a WhatsApp chatbot book doctor appointments?",
      a: "It can collect the request, with the patient’s name, age, doctor and preferred time, and send it to your front desk on WhatsApp to confirm. If your booking software has an API, you can connect it under Tools so the AI can check open slots.",
    },
    {
      q: "Will the AI give medical advice to patients?",
      a: "Not if you tell it not to. The instructions in this guide forbid diagnoses, medicines and doses, send emergencies to your local emergency number and call a person in for anything clinical.",
    },
    {
      q: "Is a WhatsApp AI receptionist HIPAA compliant?",
      a: "No. WhatsApp does not sign a Business Associate Agreement, so US covered entities should not use it for protected health information. Use it only for general questions, or choose a HIPAA-compliant messaging service.",
    },
    {
      q: "Can it understand voice notes from older patients?",
      a: "Yes. Wapnex turns voice messages of up to five minutes into text and replies in writing, in the language the patient used.",
    },
    {
      q: "Can it answer in Hindi, Arabic or Spanish?",
      a: "Yes. It replies in the language each patient writes in, so one receptionist covers every language your patients use.",
    },
    {
      q: "How much does a WhatsApp AI receptionist cost?",
      a: <>With Wapnex it costs $0: no trial, no paid plan and no limit on replies. Tools built on the WhatsApp Business API add Meta’s message fees and a monthly plan, as explained in <Link href="/blog/whatsapp-chatbot-cost">how much a WhatsApp chatbot costs</Link>.</>,
    },
  ],
  sources: [
    { title: "Dantas et al., No-shows in appointment scheduling: a systematic literature review, Health Policy (2018)", url: "https://pubmed.ncbi.nlm.nih.gov/29482948/" },
    { title: "Cochrane: Mobile phone messaging reminders for attendance at healthcare appointments (2013)", url: "https://www.cochrane.org/evidence/CD007458_mobile-phone-messaging-reminders-attendance-healthcare-appointments" },
    { title: "HIPAA Journal: Is WhatsApp HIPAA compliant?", url: "https://www.hipaajournal.com/whatsapp-hipaa-compliant/" },
    { title: "Baker Botts: India notifies final rules for the Digital Personal Data Protection Act", url: "https://ourtake.bakerbotts.com/post/102lund/india-notifies-final-rules-for-digital-data-protection-act" },
    { title: "TechCrunch: WhatsApp now has more than 3 billion users a month", url: "https://techcrunch.com/2025/05/01/whatsapp-now-has-more-than-3-billion-users/" },
  ],
};
