import Link from "next/link";
import { CopyText } from "../copy-text";

export const realEstate = [
  {
    id: "listing",
    title: "Which property did the lead see?",
    content: (
      <>
        <p>
          Two flats in the same building share a lobby photo and an asking rent. One has a
          balcony. The other has a parking space. When someone messages “Is the one in the
          picture free?”, the first thing your agent needs is the listing reference.
        </p>
        <p>
          Put a short code like PARK-14 in the listing text. If you run
          {" "}<a href="https://whatsappbusiness.com/products/ads-that-click-to-whatsapp/">ads that open WhatsApp</a> on
          Facebook or Instagram, include the same reference in the ad. Try the journey from
          your phone and see what actually arrives in the chat. Give Wapnex a fallback for
          messages that arrive without the code.
        </p>
        <CopyText>Could you send the listing link or the short code next to the price? If you don’t have it, the building name and the feature you liked will help our agent find the right home.</CopyText>
      </>
    ),
  },
  {
    id: "qualification",
    title: "What should a WhatsApp AI agent ask a property lead?",
    content: (
      <>
        <p>
          For a rental enquiry, qualify the request by working out what the renter needs.
          Read the first message for answers before asking another question. Give the same
          practical options to everyone enquiring about the property.
        </p>
        <ol>
          <li><strong>Location.</strong> If the exact listing is unknown, ask which area and how many bedrooms.</li>
          <li><strong>Budget.</strong> Check the currency, payment period and whether the limit includes recurring fees.</li>
          <li><strong>Move date.</strong> Ask when the renter needs the keys. A flexible month and a fixed date call for different searches.</li>
          <li><strong>Viewing.</strong> Offer a choice of an in-person tour or a video call if your agency provides both.</li>
        </ol>
        <p>
          For a buyer, ask about the purchase price range in place of monthly rent.
          Leave applications and financial documents for your agency’s separate process.
        </p>
      </>
    ),
  },
  {
    id: "budget",
    title: "Does the advertised rent fit the monthly budget?",
    content: (
      <>
        <p>
          Give Wapnex a brief listing sheet with dated prices and fees. In this example,
          PARK-14 is advertised at USD 950 a month and has a required USD 75 monthly
          building fee. Parking is optional at USD 50.
        </p>
        <blockquote>
          <p><strong>Renter</strong> — I saw PARK-14. Can I view it Saturday? My max is $1,000 including building fees.</p>
          <p><strong>Assistant</strong> — The listed rent and building fee add up to USD 1,025 a month before parking. Would you like the agent to check nearby homes within USD 1,000 instead?</p>
          <p><strong>Renter</strong> — Yes, two bedrooms near the park. Moving in June. Saturday morning works.</p>
        </blockquote>
        <p>
          The renter has already supplied the area, timing and budget. The agent can now
          look for a match. If a listing omits a fee, teach the assistant to say which
          figure the agent will check before quoting a total.
        </p>
      </>
    ),
  },
  {
    id: "viewing-follow-up",
    title: "Follow up with a specific viewing option",
    content: (
      <>
        <p>
          Ask if the renter wants a WhatsApp update when the agent has checked the listings.
          With permission, the agent can pause the AI for that chat and send a matching
          option after checking access with the property manager.
        </p>
        <CopyText>Hi [name], it’s [agent] from [agency]. I checked [listing] near [landmark]. It has [bedrooms] and comes to [amount] per month including [fees]. Could you view it on [date] at [time]? I’ll confirm access once you reply.</CopyText>
        <p>
          Keep a count of viewing requests where staff had to ask for the listing again.
          If the same advert keeps causing confusion, fix the advert first. For buyers who
          want a later update, adapt the
          {" "}<Link href="/blog/whatsapp-chatbot-for-car-dealerships">outbound follow-up templates</Link> to
          the property and the date they requested.
        </p>
      </>
    ),
  },
];
