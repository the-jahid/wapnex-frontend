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
        logo: { "@type": "ImageObject", url: `${url}${site.logoPath}` },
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
        applicationSubCategory: "WhatsApp AI chatbot maker",
        operatingSystem: "Web browser",
        isAccessibleForFree: true,
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: features.map((f) => `${f.title}: ${f.text}`),
        publisher: { "@id": `${url}/#organization` },
      },
      {
        "@type": "HowTo",
        "@id": `${url}/#howto`,
        name: "How to make a WhatsApp AI chatbot for free",
        description: "Build a no-code WhatsApp AI chatbot with Wapnex in three steps. No Meta API key needed.",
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
