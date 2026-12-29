import type { Metadata } from "next";
import { StructuredData } from "@/components/json-ld";
import { localPostPath } from "@/lib/blog-local";
import type { LocalHome } from "@/lib/home-local";
import { faqPage, homeUrl, organization, software, softwareRef, website, websiteRef } from "@/lib/schema";
import { homeLanguages, site } from "@/lib/site";
import { Features } from "./features";
import { GuideList } from "./guides";
import { Hero } from "./hero";
import { Closing, Compare, Pricing, Questions, SectionTitle, WhatIs } from "./sections";
import { Steps } from "./steps";

const META_PRICING = "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing";

export function localHomeMetadata({ blog, title, description }: LocalHome): Metadata {
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title },
    description,
    keywords: null,
    alternates: { canonical: blog.home, languages: homeLanguages },
    openGraph: { type: "website", url: blog.home, siteName: site.name, title, description, locale: blog.ogLocale, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

/** The home page for Brazil, Spain and Mexico. The header and footer come from each language's layout. */
export function LocalHomePage({ home, children }: { home: LocalHome; children?: React.ReactNode }) {
  const { blog, posts, what, steps, features, pricing, compare, faq, guides } = home;
  const url = site.url + blog.home;
  return (
    <main id="main">
      <Hero copy={home.hero} locale={home.art} labels={blog.start} />

      <WhatIs {...what} text={home.summary} more={{ href: "/about", label: what.more }} />

      <section id={steps.id} aria-labelledby="how-title" className="section wrap ruled">
        <SectionTitle id="how-title" eyebrow={steps.eyebrow} title={steps.title} intro={steps.intro} />
        <Steps items={steps.items} sample={steps.sample} />
      </section>

      <section id={features.id} aria-labelledby="features-title" className="feature-section">
        <div className="section wrap">
          <div className="feature-heading">
            <div>
              <p className="eyebrow">{features.eyebrow}</p>
              <h2 id="features-title">{features.title}</h2>
            </div>
            <p className="intro">{features.intro}</p>
          </div>
          <Features items={features.items} />
        </div>
      </section>

      <Pricing {...pricing} labels={blog.start} />

      <Compare {...compare}>
        <p className="compare-source"><a href={META_PRICING}>{compare.source}</a>.</p>
      </Compare>

      <Questions id={faq.id} eyebrow={faq.eyebrow} title={faq.title} faqs={faq.items}>{children}</Questions>

      <GuideList
        {...guides}
        all={{ href: blog.path, label: guides.all }}
        items={posts.map((post) => ({ href: localPostPath(blog, post), title: post.title, description: post.description }))}
      />

      <Closing {...home.closing} labels={blog.start} />

      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          organization,
          website,
          software,
          {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: home.title,
            description: home.description,
            abstract: home.summary,
            inLanguage: blog.lang,
            isPartOf: websiteRef,
            about: softwareRef,
            translationOfWork: { "@id": `${homeUrl}/#webpage` },
            dateModified: site.lastUpdated,
          },
          {
            "@type": "HowTo",
            "@id": `${url}#howto`,
            name: steps.title,
            inLanguage: blog.lang,
            step: steps.items.map(({ title, text }, i) => ({
              "@type": "HowToStep",
              position: i + 1,
              name: title,
              text,
              url: `${url}#${steps.id}`,
            })),
          },
          faqPage(`${url}#${faq.id}`, faq.items, blog.lang),
        ],
      }} />
    </main>
  );
}
