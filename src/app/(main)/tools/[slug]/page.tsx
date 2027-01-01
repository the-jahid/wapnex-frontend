import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StartLink } from "@/components/account-actions";
import { StructuredData } from "@/components/json-ld";
import { GlowCta } from "@/components/landing/glow-cta";
import { formatDate } from "@/lib/blog";
import { findTool, freeTools, toolPath, toolsIndex } from "@/lib/free-tools";
import { breadcrumbs, faqPage, homeUrl, organization, organizationRef, websiteRef } from "@/lib/schema";
import { site } from "@/lib/site";
import { contents } from "../_content";
import { ToolCards } from "../_tools/tool-cards";

// Finishes an unknown address before answering, so it gets a real 404 instead of a 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return freeTools.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/tools/[slug]">): Promise<Metadata> {
  const tool = findTool((await params).slug);
  if (!tool) return { title: "Page not found", robots: { index: false }, alternates: null };
  const { seoTitle, description } = tool;
  // The pictures come from opengraph-image.tsx beside this file.
  return {
    title: { absolute: seoTitle },
    description,
    keywords: null,
    alternates: { canonical: toolPath(tool) },
    openGraph: { type: "website", url: toolPath(tool), siteName: site.name, title: seoTitle, description, locale: "en_US" },
    twitter: { card: "summary_large_image", title: seoTitle, description },
  };
}

export default async function ToolPage({ params }: PageProps<"/tools/[slug]">) {
  const tool = findTool((await params).slug);
  if (!tool) notFound();
  const { Tool, sections, faqs, sources } = contents[tool.slug];
  const plainFaqs = faqs.flatMap(({ q, a }) => (typeof a === "string" ? [{ q, a }] : []));
  const url = site.url + toolPath(tool);

  return (
    <>
      <article className="post">
        <header className="wrap blog-head">
          <nav aria-label="Breadcrumb" className="post-crumbs">
            <Link href="/">{site.name}</Link> / <Link href={toolsIndex.path}>Free tools</Link>
          </nav>
          <h1>{tool.name}</h1>
          <p className="intro">{tool.intro} Free, with no sign-up.</p>
        </header>
        <Tool />
        <aside className="tool-next">
          <p>{tool.next} <b>Wapnex is 100% free.</b></p>
          <StartLink />
        </aside>
        <div className="post-body about-body">
          <section className="post-answer" aria-labelledby="short-answer">
            <h2 id="short-answer">The short answer</h2>
            <p>{tool.answer}</p>
          </section>
          <nav aria-label="On this page" className="post-jump">
            {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
            <a href="#questions">Questions and answers</a>
          </nav>
          {sections.map(({ id, title, content }) => (
            <section key={id} aria-labelledby={id}>
              <h2 id={id}>{title}</h2>
              {content}
            </section>
          ))}
          <section aria-labelledby="questions" className="post-faq">
            <h2 id="questions">Questions and answers</h2>
            {faqs.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          </section>
          <section aria-labelledby="sources" className="post-sources">
            <h2 id="sources">Sources</h2>
            <p>Checked on <time dateTime={tool.updated}>{formatDate(tool.updated)}</time>. Wapnex is independent of WhatsApp and Meta.</p>
            <ul>{sources.map(({ title, url }) => <li key={url}><a href={url}>{title}</a></li>)}</ul>
          </section>
        </div>
      </article>
      <section className="wrap post-next" aria-labelledby="next-title">
        <h2 id="next-title">More free WhatsApp tools</h2>
        <ToolCards tools={freeTools.filter((other) => other !== tool)} heading="h3" />
      </section>
      <aside className="wrap post-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">Make your own WhatsApp AI agent, 100% free</h2>
          <p>Link your number with a QR code. No Meta API key needed, no coding and no limit on replies.</p>
        </div>
        <GlowCta />
      </aside>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          organization,
          {
            "@type": "WebApplication",
            "@id": `${url}#tool`,
            url,
            name: tool.name,
            description: tool.description,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Any",
            browserRequirements: "Requires JavaScript",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: organizationRef,
          },
          {
            "@type": "WebPage",
            "@id": `${url}#webpage`,
            url,
            name: tool.seoTitle,
            description: tool.description,
            abstract: tool.answer,
            inLanguage: "en",
            datePublished: tool.published,
            dateModified: tool.updated,
            isPartOf: websiteRef,
            mainEntity: { "@id": `${url}#tool` },
          },
          breadcrumbs([site.name, homeUrl], ["Free tools", site.url + toolsIndex.path], [tool.name, url]),
          faqPage(`${url}#questions`, plainFaqs),
        ],
      }} />
    </>
  );
}
