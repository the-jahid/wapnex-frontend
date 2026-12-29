import { Chat, CopyText, inPidgin, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/ng";

export const schools: PostContent = {
  sections: [
    {
      id: "dates",
      title: "Second term resumption dates 2027 by state",
      content: (
        <>
          <Table
            caption="Second term 2026/2027 resumption, as reported by 29 December 2026"
            head={["State", "Resumption", "Reported by"]}
            rows={[
              ["Ogun", "Monday, 4 January 2027", "MySchoolHQ, from the state ministry’s notice"],
              ["Oyo", "Monday, 4 January 2027", "MySchoolHQ"],
              ["Rivers", "Monday, 4 January 2027", "MySchoolHQ, from the state ministry’s notice"],
              ["Lagos", "Monday, 11 January 2027", "Punch, from the state calendar"],
              ["Kwara", "Monday, 11 January 2027", "MySchoolHQ"],
              ["Delta", "Monday, 11 January 2027 (provisional)", "MySchoolHQ"],
              ["Akwa Ibom", "Monday, 18 January 2027", "MySchoolHQ"],
              ["Borno (secondary schools)", "Monday, 18 January 2027", "NaijaSabi"],
            ]}
          />
          <p>
            Each state sets its own calendar. We found no announced date for the FCT. In Lagos, the harmonised calendar covers
            public and private schools, and second-term mid-term break is 22 to 26 February.
          </p>
          <Note title="Confirm before you send.">Dates can change, and some private schools have approval for a different one. Your ministry’s circular is the final word.</Note>
        </>
      ),
    },
    {
      id: "resumption-messages",
      title: "School resumption message to parents: samples",
      content: (
        <>
          <CopyText title="1. Second term resumption message (WhatsApp)">
            {`Dear Parent/Guardian,
Happy New Year from all of us at [School name].
Second term begins on [Monday, 11 January 2027]. Pupils should arrive by [7:30 am] in full uniform, with [books and materials].
Boarders return on [date], between [time] and [time].
Second term fees: ₦[amount], due by [date]. Pay to [bank, account number, account name], with your child's name and class as the description.
Questions? Reply to this message.
[Name], [Head Teacher]`}
          </CopyText>
          <CopyText title="2. Short resumption message (SMS)">
            {`Dear Parent, [School name] resumes for second term on [Mon 11 Jan] by [7:30am]. Full uniform. Fees due by [date]. Thank you.`}
          </CopyText>
          <CopyText title="3. Resumption message from the principal">
            {`Dear Parents,
Thank you for trusting us with your children last term. This term we will focus on [reading, mathematics and exam preparation]. Please help us by bringing your child on time from the first day and checking homework each evening.
We resume on [date]. I look forward to welcoming every child back.
[Name], Principal`}
          </CopyText>
          <CopyText title="4. The evening before">
            {`Reminder: school resumes tomorrow, [day, date], at [time]. Please pack [items] tonight. See you in the morning!`}
          </CopyText>
        </>
      ),
    },
    {
      id: "fees-messages",
      title: "School fees reminder message to parents: samples",
      content: (
        <>
          <p>
            Name the child, the amount, the date and how to pay. Send it to one parent at a time. A list of debtors in the class
            group shames the child and shares a family’s private information.
          </p>
          <CopyText title="5. Before the due date">
            {`Good morning [Mr/Mrs name]. This is a kind reminder that [child]'s second term fees of ₦[amount] are due on [date]. Account: [details]. If you have paid, please send the receipt and ignore this message. Thank you.`}
          </CopyText>
          <CopyText title="6. After the due date">
            {`Good day [Mr/Mrs name]. Our record shows a balance of ₦[amount] on [child]'s fees, which were due on [date]. If you have paid, please send the receipt so we can correct it. If you need more time, tell us the date that works for you.`}
          </CopyText>
          <CopyText title="7. Payment plan">
            {`Thank you for telling us, [Mr/Mrs name]. We have agreed this plan for [child]: ₦[amount] on [date] and ₦[amount] on [date]. We will remind you two days before each one.`}
          </CopyText>
          <CopyText title="8. Payment received">
            {`Thank you, [Mr/Mrs name]. We have confirmed ₦[amount] for [child], [class]. Balance: ₦[amount]. Your official receipt is attached.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "admission-message",
      title: "School admission message to parents",
      content: (
        <CopyText title="9. Admission message (WhatsApp Status, flyer or direct message)">
          {`Admission is open at [School name], [area], for second term.
Classes: [Creche to Primary 6 / JSS 1 to SSS 2]. Fees from ₦[amount] a term.
We offer [small classes, school bus, after-school care].
To visit the school or get the form, send your child's age and last class on WhatsApp: [number].`}
        </CopyText>
      ),
    },
    {
      id: "set-up",
      title: "Let a free AI answer the parents who reply",
      content: (
        <>
          <p>
            One resumption message brings a hundred replies: “How much is Primary 2?”, “Is it full payment?”, “Do you have a
            school bus?”. You send the message, and the AI answers the replies.
          </p>
          <Table
            caption="What the AI answers and what stays with your staff"
            head={["Parents ask about", "Who answers"]}
            rows={[
              ["Resumption date, closing time, uniform, books", "AI"],
              ["Fees for each class, how to pay, the bus routes", "AI, from your fee list"],
              ["Admission: classes, entrance test, documents", "AI, and it collects the child’s age and class"],
              ["Whether a payment has entered, balances", "Bursar"],
              ["Results, behaviour, health or a complaint", "Teacher or head"],
            ]}
          />
          <Steps>
            <li>Create a free Wapnex account and link the school’s WhatsApp number with a QR code. You need no Meta API key.</li>
            <li>In <Path>Knowledge Base</Path>, add your calendar, fees for each class, account details, uniform list, bus routes and admission steps. A PDF prospectus works too.</li>
            <li>In <Path>Images & Files</Path>, upload the fee sheet and book lists, to send when a parent asks.</li>
            <li>Paste the instructions below in the <Path>System prompt</Path>.</li>
            <li>In <Path>Human Intervention</Path>, switch it on, write “Complaints, requests for more time to pay, or anything urgent about a child” and add the office’s number.</li>
          </Steps>
          <CopyText title="Instructions for a school’s AI assistant">
            {`You are the AI assistant of [School name], [area]. Say so in your first message. Be polite and brief.
Answer only from the school's information: calendar, fees, uniform, books, bus and admission. If something is not there, say you don't have that information and give the office line: [number].
For fees, give the amount for the class, the due date and the account details. Never say a payment has been received. Say the bursar will confirm the receipt.
Never discuss a child's results, behaviour, health or balance, and never confirm that a child attends the school.
For admission, ask for the child's age, last class and the class wanted, and offer a school visit.
For complaints, a request for more time to pay, or anything urgent about a child, call a person at once.`}
          </CopyText>
          <CopyText title="Follow-up rule for new admissions">
            {`If a parent asked about admission, did not book a visit and has not written for 2 days, send one short message and offer a visit this week. Write only between 8 am and 6 pm Nigerian time (UTC+1), Monday to Friday. Don't write again if they say no.`}
          </CopyText>
          <TryFree>
            Give your front desk some rest this resumption week. Wapnex answers parents day and night for ₦0.
          </TryFree>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: a parent writes on Sunday night",
      content: (
        <Chat
          label="Example conversation with a private school in Lagos"
          lines={[
            { who: "Mrs Bello", text: "Good evening. When is resumption and how much is Primary 2 fees?" },
            { who: "Greenfield School", ai: true, text: "Good evening, Mrs Bello. I’m the school’s AI assistant. Second term starts on Monday, 11 January, at 7:30 am. Primary 2 fees are ₦120,000, due by 22 January. Would you like the account details?" },
            { who: "Mrs Bello", text: "Yes. Can I pay half now?" },
            { who: "Greenfield School", ai: true, text: "I’ve told our office about your request, and someone will reply to you here soon. For the first payment, the account is Greenfield School, [account number, bank]. Please use your child’s name and class as the description." },
          ]}
        />
      ),
    },
    inPidgin(
      "Second term 2027: Ogun, Oyo and Rivers go resume 4 January. Lagos, Kwara and Delta na 11 January. Akwa Ibom and Borno secondary schools na 18 January. When you dey send message to parents, put the date, time, wetin the pikin go carry, and school fees. No put name of people wey never pay for class group. Wapnex na free AI wey go dey answer parents for WhatsApp, even for night.",
    ),
  ],
  faqs: [
    { q: "When is second term resumption date 2027 in Nigeria?", a: "It depends on the state. Reported dates are 4 January for Ogun, Oyo and Rivers, 11 January for Lagos, Kwara and Delta, and 18 January for Akwa Ibom and for Borno secondary schools. Confirm with your school." },
    { q: "When do Lagos schools resume for second term 2027?", a: "Monday, 11 January 2027, for public and private primary and secondary schools, according to the state’s 2026/2027 harmonised calendar." },
    { q: "How do I politely remind parents to pay school fees?", a: "Write to each parent privately. Name the child, the amount, the due date and the account, ask them to ignore the message if they have paid, and invite them to tell you if they need more time." },
    { q: "When should a school send the resumption message?", a: "Send the full message about a week before, and a short reminder the evening before. Give the fees earlier if you can, so parents can plan." },
    { q: "Can Wapnex send one message to all parents?", a: "It is not built for bulk messages. Send the notice yourself, and let the AI answer the replies. For large approved campaigns, use the official WhatsApp Business API." },
    { q: "Is there a free WhatsApp chatbot for schools in Nigeria?", a: "Yes. Wapnex costs ₦0, with no trial and no limit on AI replies. It links to the school’s WhatsApp number with a QR code and needs no Meta API key." },
  ],
  sources: [
    { title: "Punch: Lagos releases 2026/2027 academic calendar (July 2026)", url: "https://punchng.com/lagos-releases-2026-2027-academic-calendar-fixes-september-14-resumption/" },
    { title: "MySchoolHQ: Lagos calendar and second term 2027 dates in other states (updated 22 December 2026)", url: "https://myschoolhq.app/blog/lagos-state-school-calendar-2026-2027" },
    { title: "NaijaSabi: second term resumption dates by state (28 December 2026)", url: "https://naijasabi.com.ng/second-term-resumption-date-january-2027-lagos-fct-ogun-oyo-rivers/" },
  ],
};
