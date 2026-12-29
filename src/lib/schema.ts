import { features, site } from "./site";

/**
 * Who Wapnex is, in schema.org terms. Every page describes the company with these same nodes, so
 * search engines and AI assistants join them into one Wapnex and keep it apart from the other
 * products with that name (see `namesakes` in site.ts).
 */
export const homeUrl = site.url;
export const aboutUrl = `${site.url}/about`;

export const organizationRef = { "@id": `${homeUrl}/#organization` };
export const websiteRef = { "@id": `${homeUrl}/#website` };
export const softwareRef = { "@id": `${homeUrl}/#software` };

export const organization = {
  "@type": "Organization",
  ...organizationRef,
  name: site.name,
  alternateName: site.domain,
  url: homeUrl,
  logo: { "@type": "ImageObject", url: `${homeUrl}/logo.png`, width: 1024, height: 1024 },
  description: site.summary,
  disambiguatingDescription: site.disambiguation,
  mainEntityOfPage: aboutUrl,
};

export const website = {
  "@type": "WebSite",
  ...websiteRef,
  url: homeUrl,
  name: site.name,
  alternateName: site.domain,
  description: site.description,
  inLanguage: ["en", "pt-BR", "es-ES", "es-MX"],
  publisher: organizationRef,
};

export const software = {
  "@type": "SoftwareApplication",
  ...softwareRef,
  name: site.name,
  alternateName: site.domain,
  url: homeUrl,
  description: site.summary,
  disambiguatingDescription: site.disambiguation,
  applicationCategory: "BusinessApplication",
  applicationSubCategory: "WhatsApp AI chatbot maker",
  operatingSystem: "Web browser",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  featureList: features.map((feature) => `${feature.title}: ${feature.text}`),
  publisher: organizationRef,
};

/** Pairs of question and answer as a FAQPage. `id` is the page's address and the section's anchor. */
export function faqPage(id: string, faqs: readonly { q: string; a: string }[], inLanguage = "en") {
  return {
    "@type": "FAQPage",
    "@id": id,
    inLanguage,
    mainEntity: faqs.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };
}

/** The trail from the home page to this one, each step as [name, address]. */
export function breadcrumbs(...trail: readonly (readonly [string, string])[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: trail.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  };
}
