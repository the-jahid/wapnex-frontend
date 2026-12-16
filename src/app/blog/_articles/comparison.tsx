import Link from "next/link";

export const comparison = [
  {
    id: "comparison",
    title: "How do the three options compare?",
    content: (
      <>
        <p>
          Take a common request. A customer writes, “Can you send me the tracking link again?”
          A shop owner might find the link and paste it into a saved reply. An FAQ assistant can
          explain where to find it. To retrieve the link automatically, a system needs to identify
          the right order and check who is asking.
        </p>
        <table>
          <caption>WhatsApp support options for a small business</caption>
          <thead><tr><th scope="col">Option</th><th scope="col">Setup</th><th scope="col">Example task</th></tr></thead>
          <tbody>
            <tr>
              <th scope="row">WhatsApp Business app</th>
              <td>Set up a business profile and choose tools in the app.</td>
              <td>Welcome a new contact or send a saved tracking reply.</td>
            </tr>
            <tr>
              <th scope="row">Wapnex</th>
              <td>Add FAQs and link an existing number with a QR code.</td>
              <td>Answer delivery questions in the customer’s language and explain when to contact support.</td>
            </tr>
            <tr>
              <th scope="row">WhatsApp Business Platform</th>
              <td>Connect directly through Meta’s APIs or work with a provider.</td>
              <td>Connect a store system to send a shipping update when an order leaves the warehouse.</td>
            </tr>
          </tbody>
        </table>
        <p>
          Wapnex is an independent chatbot builder that uses a linked-device connection. The
          Business app and Business Platform are Meta products. The difference matters if your
          team requires an official Meta integration.
        </p>
      </>
    ),
  },
  {
    id: "app",
    title: "When is the WhatsApp Business app enough?",
    content: (
      <>
        <p>
          If you answer most chats personally, start with the
          {" "}<a href="https://whatsappbusiness.com/products/business-app-features/">app’s built-in tools</a>.
          Set an away message with your next opening time. Save a quick reply with directions
          to the shop and another with the returns link. A staff member chooses the right
          shortcut and can edit the message before sending it.
        </p>
        <p>
          For AI replies inside the app, check whether you have
          {" "}<a href="https://whatsappbusiness.com/products/business-app-ai-agent/">Meta Business Agent</a>.
          Meta offers it to eligible businesses in selected markets. Look under Tools in the app
          to see if your business has access.
        </p>
      </>
    ),
  },
  {
    id: "wapnex",
    title: "When does Wapnex fit?",
    content: (
      <>
        <p>
          Consider a language school with six beginner classes. Prospective students ask about
          fees, evening sessions and trial lessons in different combinations. A single welcome
          message can point them to a timetable. With the class details in Wapnex, the assistant
          can answer “What’s your cheapest evening class?” and ask which day works.
        </p>
        <p>
          You can <Link href="/blog/free-whatsapp-ai-chatbot-without-api">set up Wapnex without a Meta API key</Link> and
          pause replies in an individual conversation. Give the assistant the current timetable
          and prices. Let the school office confirm seats, discounts and enrollment.
        </p>
      </>
    ),
  },
  {
    id: "platform",
    title: "When do you need the WhatsApp Business API?",
    content: (
      <>
        <p>
          The <a href="https://whatsappbusiness.com/products/business-platform/">WhatsApp Business Platform</a> supports
          connections to systems such as customer databases. A developer or provider can build a
          workflow that reads an order record, checks its status and sends an update. Ask which
          parts the provider includes and which you need to build.
        </p>
        <p>
          On the Platform, a customer’s message opens a 24-hour service window. Each new message
          from that customer restarts it. Outside the window you need an approved template to
          message them. WhatsApp’s <a href="https://whatsappbusiness.com/policy/">Business Messaging Policy</a> also
          covers opt-in and the ways customers can reach support when replies are automated.
        </p>
      </>
    ),
  },
  {
    id: "costs",
    title: "Does every WhatsApp API reply cost money?",
    content: (
      <>
        <p>
          No. According to <a href="https://whatsappbusiness.com/products/platform-pricing/">Meta’s Platform pricing</a>,
          service messages are free. Qualifying utility replies sent within the customer service
          window are free too. For chargeable messages, the rate depends on the recipient’s market
          and the message category. Check any separate provider fees when comparing quotes.
        </p>
        <p>
          For example, suppose your shop sends 300 service replies and 50 chargeable marketing
          messages to one market. The Meta fee for that mix is 50 times the applicable marketing
          rate. Add any provider or integration fees to estimate your total. Wapnex charges
          neither a subscription nor a per-message fee for its chatbot.
        </p>
        <p>
          Before choosing, take ten recent customer questions. Mark each one “saved reply,”
          “needs a policy answer” or “needs a record lookup.” If most fall in the middle,
          try writing a <Link href="/blog/train-whatsapp-chatbot-on-business-faqs">small FAQ for Wapnex</Link> and
          see how many of those questions it can answer correctly.
        </p>
      </>
    ),
  },
];
