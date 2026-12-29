import { Chat, CopyText, inPidgin, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/ng";

export const beauty: PostContent = {
  sections: [
    {
      id: "template",
      title: "Makeup artist booking policy template",
      content: (
        <>
          <p>Change what is in brackets. Send it with your price, before the client pays.</p>
          <CopyText title="Booking policy for makeup artists">
            {`BOOKING POLICY: [Business name]
1. Deposit: [50%] holds your date. No deposit, no booking.
2. Balance: due [before I start / 3 days before the wedding].
3. Lateness: [15] minutes' grace. After that, ₦[amount] for every [30] minutes, if I still have time for you.
4. Rescheduling: free once, if you tell me at least [48 hours] before.
5. Cancellation: tell me at least [7 days] before and I refund your deposit less ₦[amount]. After that, I keep [amount or %], because I turned down other clients for that date.
6. If I cancel, or the person booked for is in hospital or has died, you get all your deposit back.
7. Home service: transport is ₦[amount] within [area]. Bookings before [6 am] cost ₦[amount] extra.
8. Price covers: [makeup, lashes]. Gele is ₦[amount].
9. Please tell me about any allergy or skin problem before the day.`}
          </CopyText>
          <CopyText title="Short version for nail, lash and hair appointments">
            {`To book: ₦[amount] deposit, taken off your bill.
Come with [clean nails / no lashes / washed hair].
[10] minutes late: ₦[amount]. [30] minutes late: we move your appointment.
To change your time, tell me [24 hours] before and your deposit moves with you.
Unhappy with something? Tell me within [2 days] and I will fix it.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "deposit",
      title: "How much deposit do makeup artists take in Nigeria?",
      content: (
        <>
          <Table
            caption="Terms Lagos studios publish, December 2026"
            head={["Term", "What studios ask for"]}
            rows={[
              ["Deposit", "40%, 50% or 70% at different studios. One asks for a fixed ₦50,000"],
              ["Grace period", "10 minutes at YangaBeauty, 30 minutes at two others"],
              ["Lateness fee", "₦10,000 or ₦20,000 for every 30 minutes at some studios"],
              ["Notice to cancel", "24 hours at YangaBeauty. Others ask for longer"],
            ]}
          />
          <p>The figures come from YangaBeauty’s booking page and from Beacon’s list of studios that serve wedding guests in Lagos.</p>
          <h3>Can you say “non-refundable deposit” or “no refund”?</h3>
          <p>
            Be careful. Section 120 of the Federal Competition and Consumer Protection Act 2018 lets a client cancel an advance
            booking, and you may keep only a reasonable charge. What is reasonable depends on the service, how much notice you got,
            whether you could find another client and what is normal in your trade. You can’t charge at all if the person the
            booking was for has died or is in hospital. That is why the template links the amount to the notice.
          </p>
          <Note title="This is general information.">For a bridal contract or a dispute, ask a lawyer or the FCCPC.</Note>
        </>
      ),
    },
    {
      id: "prices",
      title: "How much do makeup artists charge in Lagos?",
      content: (
        <>
          <Table
            caption="Prices listed on Fresha in Lagos, December 2026"
            head={["Service", "Listed price", "Studio"]}
            rows={[
              ["White or traditional wedding", "From ₦250,000 (Lekki), from ₦300,000 (Ikeja)", "YangaBeauty"],
              ["White or traditional wedding", "₦200,000", "AriesBeaute, Egbeda"],
              ["Court wedding", "₦100,000", "YangaBeauty"],
              ["Bridesmaid", "From ₦60,000", "Imabynasastudios, Surulere"],
              ["Owambe glam with gele", "₦55,000", "AriesBeaute"],
              ["Dinner or regular glam", "₦50,000", "AriesBeaute"],
              ["Early or late booking", "₦15,000 extra", "By Temi Olukanni, Lekki"],
            ]}
          />
          <p>These studios take bookings online, so they are not an average for Lagos. Set yours from your products, transport and hours, then use this table as a check.</p>
        </>
      ),
    },
    {
      id: "messages",
      title: "WhatsApp messages for bookings and deposits",
      content: (
        <>
          <CopyText title="How to politely ask for a deposit">
            {`Your date is free! [Service] on [day, date] is ₦[amount]. To hold it for you, please send ₦[deposit] to [bank, account number, account name]. The balance of ₦[amount] is due on the day. I can keep the date open until [time].`}
          </CopyText>
          <CopyText title="Booking confirmation">
            {`You're booked, [name]! 💄
[Service], [day, date], [time]
Place: [studio / your address]
Paid: ₦[amount]. Balance: ₦[amount]
Please come with a clean face. My booking policy: [paste or link]`}
          </CopyText>
          <CopyText title="Appointment reminder">
            {`Hello [name], this is a reminder of your [service] tomorrow at [time]. Reply 1 to confirm or 2 if you need to change it.`}
          </CopyText>
          <CopyText title="Thank you and next booking">
            {`Thank you for coming, [name]! You looked beautiful. May I post your photo? Yes or no is fine. If a friend books and mentions your name, you get ₦[amount] off your next session.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "set-up",
      title: "Let a free AI take booking requests while you work",
      content: (
        <>
          <p>You can’t type with a brush in your hand. The AI gives the price, sends the policy and collects the details. You confirm the date.</p>
          <Steps>
            <li>Create a free Wapnex account and link your WhatsApp number with a QR code. No Meta API key is needed.</li>
            <li>In <Path>Knowledge Base</Path>, paste your price list, your booking policy, your areas for home service and what each price covers.</li>
            <li>In <Path>Images & Files</Path>, upload your best looks and your price list. Switch on <Path>Read photos</Path>, so clients can send an inspiration picture.</li>
            <li>In <Path>Take Order</Path>, paste the instructions below, switch on <Path>Enable order taking</Path> and add your number for alerts. Each booking request reaches you like an order.</li>
            <li>In <Path>Human Intervention</Path>, switch it on, write “Complaints, refunds or bridal contracts” and add your WhatsApp number. Without this, the AI can’t call you into a chat.</li>
            <li>In <Path>Follow-ups</Path>, add the reminder rule and check the preview before you turn on automatic sending.</li>
          </Steps>
          <CopyText title="Instructions for a beauty business">
            {`You are the AI assistant of [Business name], [makeup and gele] in [area]. Say so in your first message.
Give prices only from our list. If a client sends a photo of a look, say our artist will confirm if it costs more.
For a booking, ask for: service, date, time, number of people, studio or home service, address if home service, and name.
Send our booking policy and say how much the deposit is. Do not give an account number: our team sends it once they have confirmed the date.
Repeat the request and save it only after a clear yes. Say it is a request until our team confirms the date.
Never say a date is free or that money has entered. Never give medical advice on skin.
For complaints, refunds and bridal contracts, call a person.`}
          </CopyText>
          <CopyText title="Reminder rule (for Follow-ups)">
            {`If the chat shows that our team confirmed a booking for tomorrow and we have not sent a reminder, send one short message with the service and time, and ask them to reply 1 to confirm or 2 to change it. Write only between 9 am and 7 pm Nigerian time (UTC+1).`}
          </CopyText>
          <TryFree>
            Reply to the next bride while you finish this one. Wapnex costs ₦0, with no booking fee and no limit on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: an owambe booking",
      content: (
        <Chat
          label="Example conversation with a makeup artist in Ikeja"
          lines={[
            { who: "Funke", text: "Hi, how much for makeup and gele this Saturday? Home service, Magodo" },
            { who: "Glow by Tolu", ai: true, text: "Hi Funke! I’m Tolu’s AI assistant. Makeup and gele is ₦55,000, and home service to Magodo is ₦10,000: ₦65,000 in all. What time should you be ready, and is it for one person?" },
            { who: "Funke", text: "Just me, ready by 11am" },
            { who: "Glow by Tolu", ai: true, text: "Makeup and gele for 1, Saturday, ready by 11 am, Magodo. Total: ₦65,000. A 50% deposit of ₦32,500 holds the date, and moving it is free if you tell us 48 hours before. Should I send this request to Tolu?" },
            { who: "Funke", text: "Yes please" },
            { who: "Glow by Tolu", ai: true, text: "Done, your request is #41. Tolu will confirm the date here and send the account for the deposit." },
          ]}
        />
      ),
    },
    inPidgin(
      "Booking policy na wetin go save you from client wey go book and no show. Write how much deposit go hold the date, lateness fee, how person fit change date, and wetin go happen if she cancel. Plenty studios for Lagos dey collect 50%. No just write “no refund”, because law talk say client fit cancel, and you go only keep amount wey make sense. Wapnex na free AI wey go dey send your price and collect booking for WhatsApp while you dey work.",
    ),
  ],
  faqs: [
    { q: "What should a makeup artist booking policy include?", a: "The deposit, when the balance is due, the grace period and lateness fee, how to reschedule, what happens on cancellation, home service charges, what the price covers and a question about allergies." },
    { q: "How much deposit should a makeup artist take in Nigeria?", a: "50% is common among Lagos studios that publish their terms. Others take 40%, 70% or a fixed amount. Choose what covers your products and the clients you turn away." },
    { q: "Is a non-refundable deposit legal in Nigeria?", a: "A client may cancel an advance booking for a reasonable charge under section 120 of the FCCPA 2018. Keeping part of the deposit can be reasonable, especially after late notice. Keeping everything whatever happens is risky." },
    { q: "How much is bridal makeup in Nigeria?", a: "In December 2026, Lagos studios on Fresha listed white or traditional wedding makeup from about ₦200,000 to ₦300,000. One two-day package was ₦750,000. Prices differ by city, artist and what is included." },
    { q: "Can the AI book clients straight into my calendar?", a: "It collects the request and alerts you, and you confirm the date. If your booking system has an API, you can connect it under Tools so the AI can check it." },
    { q: "Does it work for salons, barbers, nail and lash techs?", a: "Yes. Paste your own price list and policy. The AI answers from what you give it, so it works for any beauty business that books on WhatsApp." },
    { q: "Is there a free booking assistant for makeup artists in Nigeria?", a: "Yes. Wapnex costs ₦0, with no trial and no limit on AI replies. It answers clients on your existing WhatsApp number and needs no Meta API key." },
  ],
  sources: [
    { title: "FCCPA 2018, section 120: right to cancel a booking, on LawGlobal Hub", url: "https://www.lawglobalhub.com/section-120-federal-competition-and-consumer-protection-act-2018/" },
    { title: "Fresha: bridal makeup in Lagos, listed prices (December 2026)", url: "https://www.fresha.com/lp/en/tt/bridal-makeup/in/ng-lagos" },
    { title: "YangaBeauty: booking and refund policy", url: "https://yangabeauty.com/pages/bookings" },
    { title: "Beacon: Lagos studios’ deposits and lateness fees", url: "https://beaconvipng.com/beauty-styling-options-lagos/" },
  ],
};
