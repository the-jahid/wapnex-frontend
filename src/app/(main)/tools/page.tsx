import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/json-ld";
import { GlowCta } from "@/components/landing/glow-cta";
import { freeTools, toolPath, toolsIndex } from "@/lib/free-tools";
import { breadcrumbs, homeUrl, organization, websiteRef } from "@/lib/schema";
import { site } from "@/lib/site";
import { Table } from "../blog/_parts/parts";
import { ToolCards } from "./_tools/tool-cards";

const { path, title, seoTitle, description } = toolsIndex;
const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }];

export const metadata: Metadata = {
  title: { absolute: seoTitle },
  description,
  keywords: null,
  alternates: { canonical: path },
  openGraph: { type: "website", url: path, siteName: site.name, title, description, locale: "en_US", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function ToolsPage() {
  const url = site.url + path;
  return (
    <>
      <div className="wrap">
        <header className="blog-head">
          <p className="eyebrow">100% free, no sign-up</p>
          <h1>{title}</h1>
          <p className="intro">
            Help customers reach you on WhatsApp, and answer them faster. Everything you type stays in your browser.
          </p>
        </header>
        <ToolCards tools={freeTools} />
      </div>
      <div className="post-body">
        <section aria-labelledby="which">
          <h2 id="which">Which tool do you need?</h2>
          <Table
            caption="What each free WhatsApp tool is for"
            head={["You want to", "Use", "You get"]}
            rows={freeTools.map((tool) => [tool.use, <Link key={tool.slug} href={toolPath(tool)}>{tool.short}</Link>, tool.gives])}
          />
          <p>
            The link, button and QR code all open the same chat. Type your number once, and it stays filled in while you move
            between these tools.
          </p>
        </section>
      </div>
      <aside className="wrap post-cta" aria-labelledby="cta-title">
        <div>
          <h2 id="cta-title">More messages coming in? Let AI answer them, free</h2>
          <p>Wapnex replies to your customers on the WhatsApp number you already use. No Meta API key needed, no coding and no limit on replies.</p>
        </div>
        <GlowCta />
      </aside>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@graph": [
          organization,
          {
            "@type": "CollectionPage",
            "@id": `${url}#webpage`,
            url,
            name: title,
            description,
            inLanguage: "en",
            isPartOf: websiteRef,
            mainEntity: {
              "@type": "ItemList",
              itemListElement: freeTools.map((tool, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: tool.name,
                url: site.url + toolPath(tool),
              })),
            },
          },
          breadcrumbs([site.name, homeUrl], ["Free tools", url]),
        ],
      }} />
    </>
  );
}
