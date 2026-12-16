import Link from "next/link";
import { CopyText } from "../copy-text";

export const ecommerce = [
  {
    id: "store-policy",
    title: "Start with one product and its shipping rules",
    content: (
      <>
        <p>
          “If I use this discount code, do I still get free shipping?” is a useful test for an
          online store. A chatbot needs to know the minimum spend, whether discounts count and
          which destinations qualify. A banner that simply says “Free shipping over $60” leaves
          two of those questions open.
        </p>
        <p>
          Check the rules your checkout actually uses. For example,
          {" "}<a href="https://help.shopify.com/en/manual/fulfillment/setup/shipping-rates/setting-up-shipping-rates">Shopify’s shipping settings</a> let
          merchants vary rates by destination, order value and weight. If your checkout uses
          live carrier quotes, direct the shopper there for the final price.
        </p>
        <p>
          Here’s a Wapnex profile for a fictional clothing store. Replace the currency, measurements,
          delivery zones and exchange terms with your own.
        </p>
        <CopyText>{`The Coast linen shirt costs USD 32. The finished shirt measures 100 cm around the chest in medium and 106 cm in large. Ask shoppers to compare with a shirt they own. The team checks stock.

Domestic standard shipping costs USD 5. It’s free when the item subtotal after discounts reaches USD 60, before taxes. International rates appear at checkout. Orders take 1–2 business days to prepare and domestic delivery takes another 3–5 business days.

We offer size exchanges for unworn shirts with tags attached within 14 days of delivery. Customers can ask our team here to start an exchange. Staff confirm eligibility and replacement stock. Refer damaged items, refunds and order changes to support.`}</CopyText>
      </>
    ),
  },
  {
    id: "sizes",
    title: "How should a chatbot answer a size question?",
    content: (
      <>
        <blockquote>
          <p><strong>Shopper</strong> — My favorite shirt measures 52 cm across when flat. Medium or large?</p>
          <p><strong>Assistant</strong> — That’s about 104 cm around. Our large measures 106 cm and medium measures 100 cm, so large is closer. Did you measure across the shirt just below the sleeves?</p>
        </blockquote>
        <p>
          A flat width and a full circumference describe different measurements. Label both the
          unit and the method in your size chart. If a shopper gives a body measurement, ask
          for the same measurement on a shirt that fits them well before comparing.
        </p>
      </>
    ),
  },
  {
    id: "shipping",
    title: "Does the order qualify for free shipping?",
    content: (
      <>
        <p>
          Test two shirts at USD 32 each. A USD 4 coupon brings the subtotal to exactly USD 60.
          A USD 5 coupon brings it to USD 59. That extra dollar changes which shipping rule applies.
        </p>
        <table>
          <caption>Two shirts with domestic standard shipping, before tax</caption>
          <thead><tr><th scope="col">Discount</th><th scope="col">Subtotal</th><th scope="col">Shipping</th><th scope="col">Total</th></tr></thead>
          <tbody>
            <tr><th scope="row">USD 0</th><td>USD 64</td><td>Free</td><td>USD 64</td></tr>
            <tr><th scope="row">USD 4</th><td>USD 60</td><td>Free</td><td>USD 60</td></tr>
            <tr><th scope="row">USD 5</th><td>USD 59</td><td>USD 5</td><td>USD 64</td></tr>
          </tbody>
        </table>
        <p>
          An especially useful answer tells the shopper why the total returned to USD 64.
          “Your coupon takes USD 5 off the shirts. That brings the subtotal below our free
          shipping minimum, so checkout adds USD 5 for delivery.”
        </p>
        <p>
          Repeat the question for an international order. The assistant should direct the shopper
          to checkout for a shipping quote. Keep checkout as the final source for totals.
        </p>
      </>
    ),
  },
  {
    id: "tracking",
    title: "Where is my order?",
    content: (
      <>
        <p>
          An FAQ can explain the difference between processing time and transit time. For this
          store, the two stages add up to an estimated four to seven business days for domestic
          orders. An individual parcel’s location requires current tracking information.
        </p>
        <p>
          If you include an <a href="https://help.shopify.com/en/manual/fulfillment/setup/order-status-page/understanding-order-status-pages">order status link in confirmations</a>,
          tell Wapnex exactly where a customer can find it. Here’s an example for a store that
          uses a “View order” button.
        </p>
        <CopyText>Open your confirmation email and select “View order” for the latest update. If you can’t find the email or the delivery estimate has passed, our team can look into it here.</CopyText>
      </>
    ),
  },
  {
    id: "returns",
    title: "Handle an exchange without promising stock",
    content: (
      <>
        <blockquote>
          <p><strong>Shopper</strong> — My medium arrived last week. Can you send me a large?</p>
          <p><strong>Assistant</strong> — We offer size exchanges within 14 days of delivery for unworn shirts with tags attached. Does yours still have the tags? Our team can check the exchange and see if a large is available.</p>
        </blockquote>
        <p>
          If the shopper adds “It came with a torn sleeve,” switch to the damaged-item process.
          Pause Wapnex for that chat and have a team member review it. Add this two-message
          exchange to your <Link href="/blog/train-whatsapp-chatbot-on-business-faqs">FAQ test questions</Link> so
          you can check that the assistant changes course when a customer adds new information.
        </p>
      </>
    ),
  },
];
