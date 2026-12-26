import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { Chat, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const tradesmen: PostContent = {
  sections: [
    {
      id: "why",
      title: "Why good jobs slip away",
      content: (
        <>
          <p>
            You can’t answer the phone up a ladder, and by the evening the customer may have found someone else. Three numbers
            show the opening for whoever replies fast and in writing:
          </p>
          <ul>
            <li>
              <strong>41% of UK adults</strong> say a tradesperson has “ghosted” them, in a HomeServe survey of 2,000 people in
              2023. Replying at all already sets you apart.
            </li>
            <li>
              <strong>45% of Gen Z</strong> find calls with tradespeople especially difficult, and 29% have put off a job at
              home because of it, according to Checkatrade. Many would rather type.
            </li>
            <li>
              <strong>92% of UK adults online</strong> use WhatsApp, Ofcom reported in December 2026. Your customers already have
              it.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "what-it-does",
      title: "What the AI does while you’re on a job",
      content: (
        <Table
          caption="How to split enquiries between the AI and you"
          head={["Task", "AI receptionist", "You"]}
          rows={[
            ["First reply", "Within seconds, evenings and weekends too", "Nothing"],
            ["Areas, call-out fee, hourly rate, opening hours", "Answers from what you wrote down", "Keep it up to date"],
            ["Details of the job", "Asks for the postcode, the problem, photos and when they’re free", "Read the summary"],
            ["Photos", "Saves them with the job and sends them to your WhatsApp", "Look before you drive out"],
            ["Quotes", "Says you will send one. It never makes up a price", "Price the job"],
            ["Dates", "Collects the days that suit them", "Confirm the visit"],
            ["Quotes nobody answered", "Sends one reminder, by your rule", "Win the job"],
            ["Phone calls", "Doesn’t answer them", "Send missed callers to WhatsApp, as shown below"],
          ]}
        />
      ),
    },
    {
      id: "example",
      title: "Example: a leak on a Tuesday afternoon",
      content: (
        <>
          <Chat
            label="Example conversation with a plumber"
            lines={[
              { who: "Sam", text: "Hi, there’s water coming through my kitchen ceiling. Can someone come today?" },
              { who: "Hill Plumbing", ai: true, text: "Sorry to hear that. First, turn the water off at your stopcock, which is often under the kitchen sink. What’s your postcode, and can you send a photo?" },
              { who: "Sam", text: "📷 Photo" },
              { who: "Sam", text: "It’s off now, thanks. LS8, I’m in all day" },
              { who: "Hill Plumbing", ai: true, text: "Thanks, Sam. So that’s a leak through the kitchen ceiling in LS8, water off, home all day. Our call-out is £80 and covers the first hour. Shall I send this to Dan?" },
              { who: "Sam", text: "Yes please" },
              { who: "Hill Plumbing", ai: true, text: "Done. Dan will message you here to confirm a time." },
            ]}
          />
          <p>
            When the current job is done, Dan has Sam’s number, area, problem and photo in one place, and knows what to put in
            the van before replying.
          </p>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to set up your free AI receptionist",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link the WhatsApp number on your van by scanning a QR code. No Meta API key is needed, and you keep using WhatsApp as before.</li>
            <li>Under <Path>Knowledge Base</Path>, add the areas you cover, your services, call-out fee, hourly rate, hours and the jobs you don’t take.</li>
            <li>
              Under <Path>Take Order</Path>, paste the job request instructions below, then switch
              on <Path>Enable order taking</Path>. Add your own number under <Path>Order alerts on WhatsApp</Path>. Each job
              then arrives on your phone with its photos, and stays on your <Path>Orders</Path> page.
            </li>
            <li>Paste the receptionist instructions into the <Path>System prompt</Path>.</li>
            <li>Switch on <Path>Reply to voice messages</Path> and <Path>Read photos</Path>. Plenty of customers would rather talk or send a picture than type.</li>
            <li>Turn off the greeting and away messages in WhatsApp Business, then send yourself a test job from another phone.</li>
          </Steps>
          <CopyText title="Receptionist instructions">
            {`You are the WhatsApp receptionist for [Business name], [trade] in [area].
Be friendly and brief, like a good office manager. Answer using only our information.
You can share our call-out fee and hourly rate. Never estimate a job or promise a date. Say [name] will confirm the price and the time.
If the postcode is outside our area, say so kindly and don't take the job.
Never explain how to repair gas or electrics.
If someone smells gas, tell them not to touch light switches or light a flame, to open the doors and windows, wait outside and call the National Gas Emergency Service on 0800 111 999 now.
If water is leaking, tell them to turn it off at the stopcock first. If there is a fire or someone is in danger, tell them to call 999.`}
          </CopyText>
          <CopyText title="Job request instructions">
            {`Treat every job enquiry as an order, but call it a "job request" when you talk to the customer.
Collect: name, address with postcode, what the problem is, photos, and the days and times that suit them. Ask one or two things at a time.
Read it back in one short message and get a yes before you save it.
Then say [name] will message them here to confirm the visit. Never say the visit is booked.`}
          </CopyText>
          <Note title="Outside the UK?">
            Change the emergency numbers to the ones for your country before you switch the AI on.
          </Note>
          <TryFree>
            Get your next job with the postcode and photos already in it. Wapnex is 100% free, with no Meta API key and no
            limit on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "ask",
      title: "What to ask, trade by trade",
      content: (
        <Table
          caption="Details an AI receptionist should collect for each trade"
          head={["Trade", "Ask for", "Photos of"]}
          rows={[
            ["Plumber or heating engineer", "Postcode, what’s leaking or not working, whether the water is off, boiler make and error code", "The leak, the boiler’s front panel"],
            ["Electrician", "Postcode, what stopped working, whether anything smells of burning, the age of the wiring", "The fuse box, the faulty socket or light"],
            ["Roofer or builder", "Postcode, the kind of work, rough size, whether there are plans or permission", "The area from a safe distance, any drawings"],
            ["Painter or decorator", "Postcode, rooms, ceiling height, when it needs to be done", "Each room"],
            ["Landscaper or gardener", "Postcode, garden size, one-off or regular, side access", "The garden from the back door"],
            ["Garage or mechanic", "Registration, mileage, warning lights, whether it can be driven", "The dashboard, the damage"],
          ]}
        />
      ),
    },
    {
      id: "missed-calls",
      title: "Send missed callers to WhatsApp",
      content: (
        <>
          <p>Some people will always call first. Point them to WhatsApp and the AI takes it from there. You need two short texts.</p>
          <CopyText title="Voicemail greeting">
            {`Hi, you've reached [Name] at [Business]. I'm probably on a job. For a quick answer, send me a WhatsApp message on this number with your postcode and a photo of the problem. You'll get a reply straight away.`}
          </CopyText>
          <CopyText title="Text to send when you can’t pick up">
            {`Sorry I missed you, I'm on a job. Send me a photo and your postcode on WhatsApp and you'll get a reply straight away: https://wa.me/[your number, such as 447700900123]`}
          </CopyText>
          <p>
            Save the second one as a ready-made reply in your phone’s call settings, so it takes two taps when you decline a
            call. Put the same link on your van, invoices, website and Google Business Profile.
          </p>
        </>
      ),
    },
    {
      id: "quotes",
      title: "Follow up on quotes without chasing",
      content: (
        <>
          <p>
            On Wapnex’s <Path>Follow-ups</Path> page, write a rule in plain words and choose how often it runs. It sends at most
            one reminder after each message from the customer, and you can preview the texts first.
          </p>
          <CopyText title="Follow-up rule for quotes">
            {`If we sent a quote and the customer hasn't replied for 3 days, send one short, friendly message: ask if they have any questions about the quote for [the job they asked about] and say which week we could start.
Don't write to anyone who said no, chose someone else or asked us to stop.`}
          </CopyText>
        </>
      ),
    },
    {
      id: "phone",
      title: "WhatsApp AI or a phone answering service?",
      content: (
        <>
          <p>Most tools sold as an “AI receptionist for trades” answer phone calls, and they charge for it.</p>
          <Table
            caption="AI receptionists for trades, from each company’s pricing page on 26 December 2026"
            head={["Service", "Answers", "Price", "What you get"]}
            rows={[
              ["Powered Now", "Phone calls", "£29 a month", "Unlimited calls"],
              ["Rosie", "Phone calls", "$49 a month", "250 minutes"],
              ["Smith.ai", "Phone calls", "$50 a month", "25 calls, then $3 each"],
              ["Goodcall", "Phone calls", "$79 a month", "Up to 100 customers"],
              ["Frontdesk", "Phone calls", "$99 a month, or $79 billed yearly", "200 minutes"],
              ["Wapnex (ours)", "WhatsApp messages, voice notes and photos", <b key="price">$0</b>, <b key="limit">No limit on replies</b>],
            ]}
          />
          <p>
            If nearly all your work comes from people who ring and won’t text, a phone service is worth the money. If your
            customers are happy to send a message, start with WhatsApp: it’s free, and a photo tells you more than a voicemail.
            You can also use both.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "Can an AI receptionist answer my phone calls?",
      a: "Some can, from about £29 a month. Wapnex can’t: it answers WhatsApp messages, voice notes and photos, free. Use your voicemail greeting and a ready-made text to send missed callers to WhatsApp.",
    },
    {
      q: "How much does an AI receptionist for tradesmen cost?",
      a: "The phone services we checked in December 2026 cost from £29 to $99 a month, often with a limit on calls or minutes. Wapnex, which works on WhatsApp, is 100% free, with no trial and no paid plan.",
    },
    {
      q: "Will the AI give customers a price?",
      a: "Only prices you wrote down, such as your call-out fee and hourly rate. For anything else it says you will send a quote.",
    },
    {
      q: "Can it book jobs into my calendar?",
      a: "It collects the days that suit the customer and sends them to you to confirm. If your booking software has an API, you can connect it under Tools.",
    },
    {
      q: "Does it work for plumbers, electricians and other trades?",
      a: "Yes. You write the instructions, so it asks a boiler customer for the error code and a roofing customer for photos of the damage. It also works for tradies in Australia and contractors in the US, on any WhatsApp number.",
    },
    {
      q: "Can I keep using WhatsApp on my phone?",
      a: "Yes. Wapnex is added as a linked device, like WhatsApp Web. You see every chat on your phone and can switch the AI off for one customer whenever you like.",
    },
    {
      q: "What if WhatsApp Business already offers me an AI agent?",
      a: <>Use one at a time. See <Link href="/blog/whatsapp-business-ai-agent-not-showing">how Meta’s AI agent compares</Link>.</>,
    },
  ],
  sources: [
    { title: "HomeServe: Four in ten UK adults have been ghosted by a tradesperson (Opinium survey of 2,000 UK adults, March 2023)", url: "https://www.homeserve.co.uk/about/homeserve-media-centre/Ghosted-Tradespeople" },
    { title: "Checkatrade: Gen Z and phone calls to tradespeople (2025)", url: "https://www.checkatrade.com/blog/news/gen-z-telephobes/" },
    { title: "Ofcom: Online Nation 2026 report", url: "https://www.ofcom.org.uk/siteassets/resources/documents/research-and-data/online-research/online-nation/2026/online-nation-2026-report.pdf" },
    { title: "Cadent: What to do if you smell gas", url: "https://cadentgas.com/smell-gas" },
    { title: "WhatsApp Help Center: How to use click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
    { title: "Powered Now: AI receptionist", url: "https://powerednow.com/receptionist" },
    { title: "Rosie pricing", url: "https://heyrosie.com/pricing" },
    { title: "Smith.ai: AI receptionist pricing", url: "https://smith.ai/pricing/ai-receptionist" },
    { title: "Goodcall pricing", url: "https://www.goodcall.com/pricing" },
    { title: "Frontdesk pricing", url: "https://www.myaifrontdesk.com/pricing" },
  ],
};
