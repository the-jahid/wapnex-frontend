import { faqPage, homeUrl, organization, software, softwareRef, website, websiteRef } from "@/lib/schema";
import { faqs, homes, site, steps } from "@/lib/site";

/** Everything the English home page says about Wapnex, as structured data. */
export function JsonLd() {
  return (
    <StructuredData data={{
      "@context": "https://schema.org",
      "@graph": [
        organization,
        website,
        {
          "@type": "WebPage",
          "@id": `${homeUrl}/#webpage`,
          url: homeUrl,
          name: site.title,
          description: site.description,
          inLanguage: "en",
          isPartOf: websiteRef,
          about: softwareRef,
          primaryImageOfPage: { "@type": "ImageObject", url: `${homeUrl}/opengraph-image` },
          dateModified: site.lastUpdated,
          workTranslation: homes.slice(1).map(({ path }) => ({ "@id": `${homeUrl}${path}#webpage` })),
        },
        software,
        {
          "@type": "HowTo",
          "@id": `${homeUrl}/#howto`,
          name: "How to make a WhatsApp AI chatbot for free",
          description: "Build a no-code WhatsApp AI chatbot with Wapnex in three steps. No Meta API key needed.",
          estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
          step: steps.map((step, i) => ({
            "@type": "HowToStep",
            position: i + 1,
            name: step.title,
            text: step.text,
            url: `${homeUrl}/#how-it-works`,
          })),
        },
        faqPage(`${homeUrl}/#faq`, faqs),
      ],
    }} />
  );
}

export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
