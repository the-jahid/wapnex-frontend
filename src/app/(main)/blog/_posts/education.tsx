import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const education: PostContent = {
  sections: [
    {
      id: "questions",
      title: "What parents and students ask, and who should answer",
      content: (
        <>
          <p>
            In admission season the same questions arrive hundreds of times, often late in the evening when parents are
            finally free. Nearly all of them have an answer in your prospectus.
          </p>
          <Table
            caption="Admission questions on WhatsApp and who should answer them"
            head={["Question", "Who answers", "How"]}
            rows={[
              ["“What are the fees for the NEET course?”", "AI", "From your fee structure, with instalments"],
              ["“When does the new batch start? What timings?”", "AI", "From your batch schedule"],
              ["“Is my child eligible?”", "AI", "From your rules, such as the minimum age or class"],
              ["“Send the brochure”", "AI", "Sends the PDF you uploaded"],
              ["“Is there a scholarship or sibling discount?”", "AI", "From your written policy, otherwise your counsellor"],
              ["“Will my son get a top rank if he joins?”", "AI", "Explains what the course includes, without promises"],
              ["“What if she leaves after two months?”", "AI", "Quotes your published refund policy"],
              ["“Can we visit the campus?”", "AI, then your staff", "Collects the day and time and sends them to your counsellor"],
              ["“I paid the fee but got no receipt”", "A person", "The AI calls your office in"],
            ]}
          />
        </>
      ),
    },
    {
      id: "rules",
      title: "The rules your chatbot must follow in India",
      content: (
        <>
          <p>
            In January 2024, India’s Ministry of Education issued Guidelines for Regulation of Coaching Centres. States put
            them into force through their own rules, but they set the standard parents and regulators now expect. An
            admissions chatbot has to stay inside them:
          </p>
          <ul>
            <li><strong>No misleading promises.</strong> Coaching centres must not guarantee ranks or good marks, so neither can the bot.</li>
            <li><strong>Age.</strong> Centres shouldn’t enrol students under 16, or before they finish the secondary school exam. Give the bot your rule so it answers eligibility questions correctly.</li>
            <li><strong>Refunds.</strong> A student who leaves mid-course should get a pro-rata refund of the remaining fee, including hostel and mess fees, within 10 days.</li>
            <li><strong>Penalties.</strong> The guidelines propose fines and cancelled registration for centres that break them.</li>
          </ul>
          <p>Schools follow their board’s and state’s rules instead. Whatever applies to you, write it into the bot’s instructions:</p>
          <CopyText title="Rules to add to your chatbot">
            {`Never promise a rank, marks, selection or any guaranteed result. If asked, explain what the course includes, such as classes, tests and doubt sessions.
We enrol students who are at least [16] or have finished [Class 10]. If a student doesn't meet this, say so politely.
Our refund policy: [a pro-rata refund of the remaining fee, including hostel and mess fees, within 10 days of a written request].
Only quote fees, dates and discounts from our information. If something isn't there, say our counsellor will reply.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: a parent writes at 10 PM",
      content: (
        <Chat
          label="Example conversation with a coaching centre"
          lines={[
            { who: "Mr. Verma", text: "Hello. Fees for NEET 2-year course? My son is in class 10" },
            { who: "Bright Minds Academy", ai: true, text: "Good evening! The 2-year NEET course is ₹1,40,000 a year, payable in 3 instalments. The next batch starts on 6 April, Monday to Saturday, 4 to 7 PM. Here is our brochure with the full fee structure." },
            { who: "Bright Minds Academy", ai: true, text: "📄 Bright-Minds-brochure.pdf" },
            { who: "Mr. Verma", text: "Will he get a government college seat if he joins?" },
            { who: "Bright Minds Academy", ai: true, text: "No coaching centre can promise that, and we don’t. What we offer is 6 classes a week, a weekly test and doubt sessions every Sunday. Would you like a free counselling session to talk it through?" },
            { who: "Mr. Verma", text: "Yes, Saturday" },
            { who: "Bright Minds Academy", ai: true, text: "Thank you! I’ve sent your request for Saturday to our counsellor, Ms. Iyer. She will message you here to confirm the time." },
          ]}
        />
      ),
    },
    {
      id: "set-up",
      title: "How to set up an admissions chatbot for free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link your admissions WhatsApp number by scanning a QR code. No Meta API key is needed.</li>
            <li>Add your prospectus, fee structure, batch schedule and eligibility rules under <Path>Knowledge Base</Path>.</li>
            <li>Upload your brochure under <Path>Images & Files</Path>, to send “when someone asks for the brochure, fees or course details”.</li>
            <li>Paste the rules above and the instructions below into the agent’s <Path>System prompt</Path>.</li>
            <li>
              Open <Path>Human Intervention</Path> and describe when a person should step in, such as fee payment problems,
              complaints or a parent who asks for the principal.
            </li>
            <li>Switch on <Path>Reply to voice messages</Path>. Many parents would rather talk than type, and the AI replies in the language they use.</li>
          </Steps>
          <CopyText title="Admissions chatbot instructions">
            {`You answer admission enquiries on WhatsApp for [Institute name] in [city].
Answer questions about courses, fees, instalments, batch dates and timings, eligibility, location and facilities, using only our information.
When someone asks about a course, send the brochure.
If a parent or student wants a counselling session or a campus visit, ask for the student's name, class, course and the day that suits them.
Then send these details to our counsellor on WhatsApp at [+91 98765 43210], and say the counsellor will confirm the time in this chat.
Reply in the language the person writes in.`}
          </CopyText>
          <TryFree>
            Get ready for admission season. Wapnex is 100% free, with no Meta API key and no limit on replies, however many
            parents write in.
          </TryFree>
        </>
      ),
    },
    {
      id: "follow-ups",
      title: "Follow up with families without spamming them",
      content: (
        <>
          <p>
            Families compare several institutes before they decide. One short message a few days after they asked about
            fees keeps you on the list. Five messages take you off it.
          </p>
          <CopyText title="Follow-up rule for admission enquiries">
            {`If a parent or student asked about fees or a course, received the brochure and hasn't written for 3 days, send one short message: ask if they have any questions and offer a free counselling session.
If the batch they asked about starts within 7 days, mention the start date.
Don't follow up with anyone who has enrolled, said no or asked us to stop.`}
          </CopyText>
          <p>
            Wapnex sends a follow-up only where your rule calls for one, and never more than one after each message from the
            family. You can also switch the AI on in parents’ groups, where it answers only when someone tags your number.
            See <Link href="/blog/add-ai-bot-to-whatsapp-group">how to add an AI bot to a WhatsApp group</Link>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Can a WhatsApp chatbot handle school admission enquiries?",
      a: "Yes. It answers questions about fees, eligibility, timings and documents from your prospectus, sends the brochure and collects details for a counselling call or campus visit. Your staff take over for anything it can’t answer.",
    },
    {
      q: "Can it reply in Hindi or other Indian languages?",
      a: "Yes. It replies in the language each parent writes in, such as Hindi, Bengali or Tamil, and it understands voice notes of up to five minutes.",
    },
    {
      q: "Can it collect fees?",
      a: "No. It can share your payment details or link, but your office confirms each payment and sends the receipt.",
    },
    {
      q: "Does the chatbot follow the coaching guidelines on its own?",
      a: "No. It follows your instructions, so add the rules in this guide, such as never promising ranks and quoting your refund policy word for word.",
    },
    {
      q: "Can it answer questions in parents’ WhatsApp groups?",
      a: "Yes. Switch it on for the groups you choose and it answers when someone tags your number or replies to it, and stays quiet otherwise.",
    },
    {
      q: "Is a WhatsApp chatbot for schools free?",
      a: "Wapnex is 100% free, with no trial, no paid plan, no Meta API key and no limit on replies.",
    },
  ],
  sources: [
    { title: "Ministry of Education: Guidelines for Regulation of Coaching Centre 2024 (PDF)", url: "https://education.gov.in/sites/upload_files/mhrd/files/document-reports/Guideliens_Coaching_Centres_en.pdf" },
    { title: "YourStory: No intake of students below 16 years, no misleading promises: guidelines for coaching centres (January 2024)", url: "https://yourstory.com/2024/01/no-intake-of-students-below-16-years-guidelines-coaching-centres" },
  ],
};
