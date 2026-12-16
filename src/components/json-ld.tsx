import { faqs, features, site, steps } from "@/lib/site";

export function JsonLd() {
  const { url } = site;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${url}/#organization`,
        name: site.name,
        url,
        logo: { "@type": "ImageObject", url: `${url}/logo.svg` },
        description: site.summary,
      },
      {
        "@type": "WebSite",
        "@id": `${url}/#website`,
        url,
        name: site.name,
        description: site.description,
        inLanguage: "en",
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${url}/#webpage`,
        url,
        name: site.title,
        description: site.description,
        inLanguage: "en",
        isPartOf: { "@id": `${url}/#website` },
        about: { "@id": `${url}/#software` },
        primaryImageOfPage: { "@type": "ImageObject", url: `${url}/opengraph-image` },
        dateModified: site.lastUpdated,
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${url}/#software`,
        name: site.name,
        url,
        description: site.summary,
        applicationCategory: "BusinessApplication",
        applicationSubCategory: "WhatsApp AI chatbot builder",
        operatingSystem: "Web browser",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: features.map((f) => `${f.title}: ${f.text}`),
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "HowTo",
        "@id": `${url}/#howto`,
        name: "How to create a free WhatsApp AI chatbot without the Meta API",
        description: "Build a no-code WhatsApp AI chatbot with Wapnex in three steps — no Meta API key required.",
        estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
        step: steps.map((s, i) => ({
          "@type": "HowToStep",
          position: i + 1,
          name: s.title,
          text: s.text,
          url: `${url}/#how-it-works`,
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return <StructuredData data={graph} />;
}

export function StructuredData({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
