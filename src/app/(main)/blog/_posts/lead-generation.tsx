import Link from "next/link";
import { CopyText } from "../_parts/copy-text";
import { LeadCalculator } from "../_parts/lead-calculator";
import { Chat, Path, Steps, Table, TryFree, type PostContent } from "../_parts/parts";

export const leadGeneration: PostContent = {
  sections: [
    {
      id: "how-it-works",
      title: "From tap to sale in four steps",
      content: (
        <Table
          caption="How a WhatsApp lead moves from the first tap to a sale"
          head={["Step", "What happens", "Who does it"]}
          rows={[
            ["1. The tap", "Someone taps your ad, link or QR code and a WhatsApp chat opens", "You set it up once"],
            ["2. The first answer", "They get a real answer within seconds, at any hour", "The AI"],
            ["3. The questions", "Three or four short questions show who is ready to buy", "The AI"],
            ["4. The handover", "You get the good leads with their answers, and people who went quiet get one reminder", "The AI, then you close the sale"],
          ]}
        />
      ),
    },
    {
      id: "get-messages",
      title: "Get people to message you",
      content: (
        <>
          <Table
            caption="Places that turn into WhatsApp chats"
            head={["Where", "How", "Cost"]}
            rows={[
              ["Facebook and Instagram ads", "Create an ad that clicks to WhatsApp in Meta Ads Manager, or under Tools, Advertise in WhatsApp Business", "The daily budget you set"],
              ["Your website, bio and email signature", "Add a wa.me link with a ready-made first message", "Free"],
              ["Shop window, van, packaging and flyers", "Print a QR code of the same link", "Free"],
            ]}
          />
          <CopyText title="Your WhatsApp link">
            {`https://wa.me/447700900123?text=Hi!%20I'd%20like%20a%20quote%20for%20[product]`}
          </CopyText>
          <p>
            Replace the number with yours in international format, with no plus sign, zeros in front, spaces or dashes. Write
            %20 for each space in the message. WhatsApp has to approve an ad before it runs, which usually takes about 24
            hours, and suggests letting it run for at least seven days.
          </p>
        </>
      ),
    },
    {
      id: "first-message",
      title: "Put the product in the ad’s first message",
      content: (
        <>
          <p>
            When someone taps your ad, WhatsApp fills in their first message. Meta’s default is “Hello! Can I get more info on
            this?”. An AI agent reads the message, not the ad, so it can’t tell what “this” is. Change it, and every chat
            starts with the product.
          </p>
          <Table
            caption="First messages that tell you what the lead wants"
            head={["Your ad is for", "Instead of the default, write"]}
            rows={[
              ["A holiday package", "Hi! What does the 5-day Bali trip in March cost for two?"],
              ["A course", "Hi! When does the next evening Excel course start?"],
              ["A kitchen refit", "Hi! I’d like a quote for a new kitchen."],
              ["Event catering", "Hi! Can you cater a wedding for 120 guests in June?"],
            ]}
          />
          <p>
            In Ads Manager, open the ad, go to <Path>Message template &gt; Edit</Path> and change the pre-filled message. Use a
            different one for each ad, and you can see in your chats which ad brings buyers.
          </p>
          <p>
            Where Ads Manager offers it, choose <Path>Leads</Path> as the performance goal instead of conversations. WhatsApp
            says ads set up that way had a 24% lower cost per lead, across 116,000 campaigns in November 2024. The option isn’t
            available in the EU, the UK, Japan or South Korea.
          </p>
        </>
      ),
    },
    {
      id: "calculator",
      title: "What do missed chats cost you?",
      content: (
        <>
          <p>
            You pay for the click whether or not anyone answers. Put in your own numbers, in any currency. The result assumes
            the people you missed would have bought as often as the ones you answered.
          </p>
          <LeadCalculator />
        </>
      ),
    },
    {
      id: "questions",
      title: "Questions that show who is ready to buy",
      content: (
        <>
          <p>
            Ask only what decides whether you can help. Three or four questions are enough, one or two at a time, after the
            first answer and never before it.
          </p>
          <Table
            caption="Lead qualification questions by business"
            head={["Business", "Ask", "A hot lead"]}
            rows={[
              ["Travel agency", "Destination, dates, number of travellers, budget each", "Has dates and a budget that fits"],
              ["Courses and training", "Which course, why now, preferred start, who pays", "Wants the next start date"],
              ["Home improvement", "The job, postcode, photos, when they want it done", "In your area, within three months"],
              ["Events and catering", "Date, number of guests, venue, budget", "The date is set and you are free"],
              ["Wholesale", "Product, quantity, delivery country, how often", "Meets your minimum order"],
            ]}
          />
          <p>
            Selling property? Our <Link href="/blog/whatsapp-ai-agent-for-real-estate">real estate guide</Link> has the six
            questions for buyers and tenants.
          </p>
        </>
      ),
    },
    {
      id: "set-up",
      title: "Set up AI lead qualification, free",
      content: (
        <>
          <Steps>
            <li>Create a free Wapnex account and link the WhatsApp number your ads open by scanning a QR code. No Meta API key is needed.</li>
            <li>Under <Path>Knowledge Base</Path>, add your products, prices and what you need to know before a sale. The AI answers only from this.</li>
            <li>Under <Path>Images & Files</Path>, upload your brochure or price list and say when to send it.</li>
            <li>Paste the instructions below into the agent’s <Path>System prompt</Path>, with your own WhatsApp number.</li>
            <li>Tap your own ad or link from another phone and go through it as a customer would.</li>
          </Steps>
          <CopyText title="Lead qualification instructions">
            {`You are the WhatsApp assistant for [Business name], which sells [products or services] in [area].
Answer the customer's question first, using only our information. Never guess a price or a date.
Then find out, one or two questions at a time: [what they need], [when they need it], [where they are] and [their budget].
A hot lead [is in our area, needs it within 30 days and has a budget that fits]. As soon as you know that, send their name, number and answers to me on WhatsApp at [+44 7700 900123], and tell them I will message them here today.
If they are only looking around, send our price list and don't push.
Never offer a discount. Say you will ask me.`}
          </CopyText>
          <Chat
            label="Example conversation from an ad for Bali trips"
            lines={[
              { who: "Maya", text: "Hi! What does the 5-day Bali trip in March cost for two?" },
              { who: "Blue Coast Travel", ai: true, text: "Hi Maya! It’s £1,240 for two with hotel and transfers, flights not included. We leave on 6 and 20 March. Which date suits you?" },
              { who: "Maya", text: "20 March. Can you add flights from Manchester?" },
              { who: "Blue Coast Travel", ai: true, text: "Yes, our team can add flights. What total budget do you have in mind for the two of you?" },
              { who: "Maya", text: "Around 3,000" },
              { who: "Blue Coast Travel", ai: true, text: "Thanks, that helps. I’ve sent this to Omar, who will message you here today with flight options for 20 March." },
            ]}
          />
          <TryFree>
            Your next ad click could get an answer in seconds. Wapnex is 100% free, with no Meta API key and no limit on
            replies, so the ad is the only thing you pay for.
          </TryFree>
        </>
      ),
    },
    {
      id: "speed",
      title: "Answer fast, then follow up once",
      content: (
        <>
          <p>
            Harvard Business Review tested 2,241 US companies with an online lead. Only 37% replied within an hour and 23%
            never replied at all. In the same research, firms that tried to reach a lead within an hour were nearly 7 times as
            likely to qualify it as firms that waited an hour longer. The study is from 2011, but WhatsApp says the same about chats
            today: leads that get a response within minutes are “significantly more likely to convert”.
          </p>
          <p>
            For the people who still go quiet, write one rule on Wapnex’s <Path>Follow-ups</Path> page. It can also read older
            one-to-one chats from your phone, so earlier enquiries can get a message too. Preview the messages before you
            switch it on.
          </p>
          <CopyText title="Follow-up rule for quiet leads">
            {`If someone asked about a price or a date and hasn't replied for 24 hours, send one short message that mentions what they asked about and offers to answer any questions.
If what they wanted was sold out, tell them about the closest option we have.
Don't write to anyone who said no, already bought or asked us to stop.`}
          </CopyText>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "How do I generate leads on WhatsApp for free?",
      a: "Put a wa.me link with a ready-made message on your website, social bios and email signature, and print it as a QR code for your shop, van or packaging. Then let an AI agent answer and qualify everyone who writes. Wapnex does that part free.",
    },
    {
      q: "How much do click-to-WhatsApp ads cost?",
      a: "There is no fixed price. You set a daily budget and Meta charges you for showing the ad, so the cost of each chat depends on your ad, audience and country. Give an ad at least seven days before you judge it.",
    },
    {
      q: "How do I get genuine leads from WhatsApp ads?",
      a: "Show the price or say who it is for in the ad, name the product in the pre-filled message, and ask three or four questions before you spend your own time. Showing the price early lets people it doesn’t suit drop out by themselves.",
    },
    {
      q: "Can AI qualify leads on WhatsApp?",
      a: "Yes. It asks what you would ask, remembers the answers and sends you the people who match your rules, with their name, number and answers. You still make the offer and close the sale.",
    },
    {
      q: "Does the AI know which ad a lead came from?",
      a: "Wapnex sees the message, not the ad. Give each ad its own pre-filled message that names the product, and both you and the AI can tell them apart.",
    },
    {
      q: "Can Wapnex message a list of cold contacts?",
      a: "No. It answers people who message you and follows up with people who already have a chat with you. It isn’t a bulk sender.",
    },
  ],
  sources: [
    { title: "Harvard Business Review: The short life of online sales leads (2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
    { title: "WhatsApp Business: Lead generation strategies for small businesses", url: "https://whatsappbusiness.com/resources/resource-library/lead-generation-strategies-smb-whatsapp/" },
    { title: "WhatsApp Business: How to create ads that click to WhatsApp", url: "https://whatsappbusiness.com/products/create-ads-that-click-to-whatsapp/" },
    { title: "WhatsApp Help Center: How to create ads on WhatsApp Business", url: "https://faq.whatsapp.com/512723604104492" },
    { title: "WhatsApp Help Center: How to use click to chat", url: "https://faq.whatsapp.com/5913398998672934" },
    { title: "Meta for Developers: Ads that click to WhatsApp", url: "https://developers.facebook.com/documentation/ads-commerce/marketing-api/ad-creative/messaging-ads/click-to-whatsapp" },
    { title: "Chatfuel: Create ads that click to WhatsApp, with the pre-filled message", url: "https://chatfuel.com/docs/whatsapp/create-ads-that-click-to-whatsapp.md" },
  ],
};
