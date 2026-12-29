import Link from "next/link";
import { PackageCalculator } from "../_parts/calculators";
import { Chat, CopyText, inPidgin, Note, Path, Steps, Table, TryFree, type PostContent } from "../_parts/ng";

export const property: PostContent = {
  sections: [
    {
      id: "fees",
      title: "What agency, agreement and caution fees mean",
      content: (
        <>
          <Table
            caption="Fees on top of the rent in Lagos, December 2026"
            head={["Fee", "How much", "On ₦2,000,000 rent", "Paid"]}
            rows={[
              ["Agency fee", "Up to 10% of one year’s rent", "₦200,000", "Once"],
              ["Agreement or legal fee", "Up to 10% of one year’s rent", "₦200,000", "Once"],
              ["Caution fee", "Many landlords ask, but the state says it is not allowed", "₦0", "–"],
              ["Service charge", "Set by the estate or building", "Ask", "Usually every year"],
            ]}
          />
          <p>
            10% is the most an agent or lawyer may charge under Lagos rules, not a starting point. The state’s housing adviser
            repeated the limit on agreement and legal fees in December 2026. The 2011 tenancy law leaves out Apapa, Ikeja GRA,
            Ikoyi and Victoria Island. The new bill would cover them.
          </p>
          <p>
            <strong>Caution, inspection and finder’s fees are a different matter.</strong> In May 2025 the same adviser said Lagos
            law prohibits them. They are still common, so tenants budget for them, but an agent who demands them can be reported
            to LASRERA, the state’s real estate regulator.
          </p>
        </>
      ),
    },
    {
      id: "calculator",
      title: "Total package calculator for rent",
      content: (
        <>
          <p>Enter the rent and the fees for the house. Switch the agency fee to 5% to see what the new bill would change.</p>
          <PackageCalculator />
        </>
      ),
    },
    {
      id: "new-law",
      title: "Lagos tenancy bill 2026: is the 5% agency fee now law?",
      content: (
        <>
          <p>
            <strong>Not yet, as of 26 December 2026.</strong> The House of Assembly passed the Lagos State Tenancy and Recovery of
            Premises Bill on 4 December and sent it to Governor Sanwo-Olu. Until he signs, the present law applies. Legit.ng
            reports these changes for agents:
          </p>
          <ul>
            <li>Agency fee capped at 5%. On ₦2,000,000 rent, that is ₦100,000 instead of ₦200,000.</li>
            <li>No collecting rent from more than one person for the same house.</li>
            <li>Rent collected must reach the landlord within seven days.</li>
            <li>New tenants can’t be asked for more than one year’s rent in advance.</li>
            <li>Landlords must return a security deposit, less any damage they can document.</li>
          </ul>
          <p>
            One duty is not new. Nairametrics reports that since June 2025 it has been illegal to work as an agent in Lagos
            without registering with LASRERA.
          </p>
          <Note title="Before you quote a fee,">check whether the bill has been signed and when it starts. This guide is general information, not legal advice.</Note>
        </>
      ),
    },
    {
      id: "messages",
      title: "Real estate WhatsApp messages for Nigerian agents",
      content: (
        <>
          <p>Nobody likes a fee that shows up after inspection. Put the total package in your first reply.</p>
          <CopyText title="Reply to “How much is the house?”">
            {`Good day [name]. The [2-bedroom flat] in [Yaba] is still available.
Rent: ₦[amount] a year
Agency: ₦[amount]
Agreement: ₦[amount]
Service charge: ₦[amount]
Total package: ₦[amount]
Would you like to inspect it this week?`}
          </CopyText>
          <CopyText title="Inspection confirmation">
            {`Your inspection is set for [day] at [time]. We will meet at [landmark]. Please bring [ID, if the estate asks for it]. Inspection is free. If you can't make it, tell me here so I can give the time to someone else.`}
          </CopyText>
          <CopyText title="Follow-up after inspection">
            {`Hello [name], thank you for coming to see the flat in [area]. What did you think? If it is not the one, tell me what was missing and I will look for a better match in your budget.`}
          </CopyText>
          <CopyText title="House for rent advert">
            {`TO LET: [2-bedroom flat], [street or estate], [area]
[Prepaid meter, borehole, parking for 1 car, all rooms ensuite]
Rent ₦[amount] | Total package ₦[amount]
Inspection by appointment. Send "[code]" on WhatsApp for photos: [number]`}
          </CopyText>
        </>
      ),
    },
    {
      id: "set-up",
      title: "How to let a free AI answer house enquiries",
      content: (
        <>
          <p>One advert can bring many people asking the same five questions. The AI answers all of them and passes you the ones who can pay.</p>
          <Steps>
            <li>Create a free Wapnex account and link the number on your adverts with a QR code. No Meta API key is needed.</li>
            <li>In <Path>Knowledge Base</Path>, list each property: area, rooms, rent, every fee, the total package, and whether it is still available. Remove it the day it goes.</li>
            <li>In <Path>Images & Files</Path>, upload photos of each house and say when to send them.</li>
            <li>Paste the instructions below in the <Path>System prompt</Path>.</li>
            <li>In <Path>Human Intervention</Path>, switch it on, write “When someone wants to inspect a house, make an offer or ask for a discount” and add your WhatsApp number.</li>
          </Steps>
          <CopyText title="Instructions for a real estate agent’s AI">
            {`You are the AI assistant of [Agency name], estate agents in [city]. Say so in your first message.
When someone asks about a house, give the rent, each fee and the total package at once. Use only our list. Never guess a price or say a house is available if it is not on the list.
Then ask, one or two at a time: area, number of rooms, yearly budget for the total package, when they want to move, and how many people will live there.
If the house is above their budget, suggest the closest one on our list.
Never ask about tribe or religion.
Never ask for an inspection fee or a caution fee, and never agree to a discount. Say our agent will discuss it.
When someone wants to inspect, collect their name and two possible times, then call a person.`}
          </CopyText>
          <TryFree>
            Send the total package in seconds, even when you are out on inspection. Wapnex costs ₦0, with no limit on replies.
          </TryFree>
        </>
      ),
    },
    {
      id: "example",
      title: "Example: an enquiry at 10 PM",
      content: (
        <Chat
          label="Example conversation with an estate agency in Lagos"
          lines={[
            { who: "Chidi", text: "Good evening. The 2 bedroom in Yaba, how much is total package?" },
            { who: "Bright Homes", ai: true, text: "Good evening! I’m Bright Homes’ AI assistant. It’s still available:\nRent: ₦2,000,000\nAgency: ₦200,000\nAgreement: ₦200,000\nTotal package: ₦2,400,000\nWhen would you like to move in?" },
            { who: "Chidi", text: "End of January. My budget is 2.3m all in" },
            { who: "Bright Homes", ai: true, text: "Thank you. This one is ₦100,000 above that, and our agent can tell you if there is room to talk. Would you like to inspect it? If yes, please send your name and two times that suit you." },
            { who: "Chidi", text: "Chidi Okeke. Saturday 11am or Sunday 3pm" },
            { who: "Bright Homes", ai: true, text: "Thank you, Chidi. I’ve told our team, and someone will confirm your inspection time here soon." },
          ]}
        />
      ),
    },
    inPidgin(
      "For Lagos, agency fee no suppose pass 10% of one year rent, and agreement fee no suppose pass 10% too. If rent na ₦2 million, the two of them no go pass ₦400,000. Government talk say caution fee and inspection fee no dey allowed. Lagos House of Assembly don pass new bill wey go make agency fee 5%, but as at 26 December 2026 governor never sign am. If you be agent, tell people total package one time. Wapnex na free AI wey fit send am for WhatsApp for you, day and night.",
    ),
  ],
  faqs: [
    { q: "How much is agency fee in Lagos?", a: "At most 10% of one year’s rent, paid once. On ₦1,500,000 rent that is ₦150,000. A bill passed on 4 December 2026 would cap it at 5%, but the governor had not signed it as of 26 December." },
    { q: "How much is agreement fee in Lagos?", a: "At most 10% of the yearly rent. The Lagos State Government repeated this limit in December 2026." },
    { q: "Is caution fee legal in Lagos?", a: "The state’s housing adviser said in May 2025 that Lagos law prohibits caution fees, inspection fees and finder’s fees. Many landlords still ask. If you have paid one, keep the receipt and get the refund terms in writing. Other states have their own rules." },
    { q: "Do you pay agency and agreement fees every year?", a: "Normally no. They are paid once, when the tenancy starts. From the second year you pay the rent and any service charge." },
    { q: "What does total package mean in rent?", a: "It is everything a new tenant pays to collect the keys: rent, agency fee, agreement fee, service charge and any deposit the landlord asks for." },
    { q: "What is the best free AI for estate agents in Nigeria?", a: "For answering enquiries on WhatsApp, we recommend Wapnex, which is our own product. It costs ₦0, sends photos and the total package, asks for the client’s budget and alerts you when someone wants to inspect." },
    { q: "Where can I see how to qualify buyers?", a: <>Our guide to a <Link href="/blog/whatsapp-ai-agent-for-real-estate">WhatsApp AI agent for real estate</Link> has the six questions to ask before a viewing.</> },
  ],
  sources: [
    { title: "Legit.ng: Lagos Assembly passes new tenancy bill, key changes explained (6 December 2026)", url: "https://www.legit.ng/business-economy/economy/1745112-lagos-passes-tenancy-bill-rent-limits-agent-fees-key-explained/" },
    { title: "Legit.ng: Lagos warns landlords and agents on agreement and legal fees (26 December 2026)", url: "https://www.legit.ng/business-economy/industry/1748721-lagos-issues-fresh-warning-landlords-agents-tenancy-agreement-legal-fees/" },
    { title: "Nairametrics: Lagos reaffirms 10% limit in tenancy fees (May 2025)", url: "https://nairametrics.com/2025/05/15/lagos-govt-warns-against-rent-exploitation-reaffirms-10-limit-in-tenancy-fees/" },
    { title: "Nairametrics: Lagos agency and legal fees may not pass 10% each (October 2025)", url: "https://nairametrics.com/2025/10/17/lagos-tenants-pay-double-rent-cost-as-agents-defy-10-rule/" },
    { title: "Legit.ng: Lagos on the 10% agency fee limit, and why caution and inspection fees are not allowed (May 2025)", url: "https://www.legit.ng/business-economy/economy/1655139-lagos-state-urges-tenants-report-agents-landlords-exploitation/" },
  ],
};
