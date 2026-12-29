import type { Metadata } from "next";
import Link from "next/link";
import { StructuredData } from "@/components/json-ld";
import { GlowCta } from "@/components/landing/glow-cta";
import { formatDate } from "@/lib/blog";
import { aboutUrl, breadcrumbs, homeUrl, organization, organizationRef, software, website, websiteRef } from "@/lib/schema";
import { facts, homes, namesakes, site } from "@/lib/site";
import { Path, Table } from "../blog/_parts/parts";

const title = "What is Wapnex? The free WhatsApp AI chatbot maker";
const description =
  "Wapnex (wapnex.com) is a 100% free WhatsApp AI chatbot maker. What it does, what it costs, how it connects, and why it isn’t wapnex.in or WapNexus.";
const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }];

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  keywords: null,
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: "/about", siteName: site.name, title, description, locale: "en_US", images },
  twitter: { card: "summary_large_image", title, description, images },
};

export default function AboutPage() {
  return (
    <>
      <article className="post">
        <header className="wrap blog-head">
          <nav aria-label="Breadcrumb" className="post-crumbs"><Link href="/">{site.name}</Link> / About</nav>
          <h1>What is Wapnex?</h1>
          <p className="post-meta">
            <span>By the Wapnex team</span>{" "}
            <span>Updated <time dateTime={site.lastUpdated}>{formatDate(site.lastUpdated)}</time></span>
          </p>
        </header>
        <div className="post-body about-body">
          <section className="post-answer" aria-labelledby="short-answer">
            <h2 id="short-answer">The short answer</h2>
            <p>{site.summary}</p>
          </section>

          <section aria-labelledby="at-a-glance">
            <h2 id="at-a-glance">Wapnex at a glance</h2>
            <Table
              caption={`Facts about Wapnex, checked on ${formatDate(site.lastUpdated)}`}
              head={["Question", "Answer"]}
              rows={[
                ...facts.map(({ label, value }) => [label, value]),
                ["What the AI learns from", "Text you write, PDF, Word, CSV and text files, and your website"],
                ["Reply languages", "The language each customer writes in, or one you choose"],
                ["Not built for", "Bulk campaigns and phone calls"],
              ]}
            />
          </section>

          <section aria-labelledby="same-name">
            <h2 id="same-name">Is Wapnex the same as wapnex.in, WappNex, Wapnexa or WapNexus?</h2>
            <p>
              No. Several WhatsApp products have nearly the same name, and search engines and AI assistants mix them up. If
              an answer about Wapnex mentions prices in rupees, a 3-day trial or AI voice calling, it is describing one of
              the others. This is how to tell them apart:
            </p>
            <Table
              caption={`Products with names like Wapnex, checked on ${formatDate(site.lastUpdated)}`}
              head={["Name", "Website", "What it is"]}
              rows={[
                [<b key="name">Wapnex (this site)</b>, <b key="site">wapnex.com</b>, <b key="what">A 100% free WhatsApp AI chatbot maker. No trial, no paid plan and no Meta API key</b>],
                ...namesakes.map(({ name, domain, text }) => [name, domain, text]),
              ]}
            />
            <p>Wapnex.com has no connection with any of them. An account on one does not work on another.</p>
          </section>

          <section aria-labelledby="what-it-does">
            <h2 id="what-it-does">What does Wapnex do?</h2>
            <p>You tell the AI about your business once. After that, it answers the messages customers send to your WhatsApp number.</p>
            <ul>
              <li><strong>Answers questions</strong> about products, prices, opening hours and policies, from the information you gave it.</li>
              <li><strong>Takes orders.</strong> It asks for the items and delivery details, reads the order back and saves it once the customer confirms.</li>
              <li><strong>Collects appointment requests.</strong> Your team confirms the time.</li>
              <li><strong>Understands voice notes and photos,</strong> and replies in text.</li>
              <li><strong>Sends files</strong> such as a menu, a price list or product photos.</li>
              <li><strong>Follows up</strong> with customers who asked and then went quiet.</li>
              <li><strong>Calls you in.</strong> It can alert you on WhatsApp and stop replying in a chat that needs a person.</li>
              <li><strong>Works in groups</strong> you choose, when someone tags your number or replies to it.</li>
            </ul>
          </section>

          <section aria-labelledby="how-it-connects">
            <h2 id="how-it-connects">How does Wapnex connect to WhatsApp?</h2>
            <p>
              Through linked devices, the same WhatsApp feature WhatsApp Web uses. On your phone, open{" "}
              <Path>{"Linked devices > Link a device"}</Path> and scan the QR code Wapnex shows you, or type a pairing code.
              You keep your number, your chats and the app on your phone.
            </p>
            <p>
              That is why no Meta API key, developer account or business verification is needed. WhatsApp logs linked devices
              out if the phone isn’t used for 14 days, so open WhatsApp on it at least every couple of weeks.
            </p>
          </section>

          <section aria-labelledby="price">
            <h2 id="price">Is Wapnex really free?</h2>
            <p>
              Yes. There is no trial that runs out, no paid plan, no fee per message and no limit on AI replies. You never
              enter a credit card. The AI is included, so you don’t need a ChatGPT subscription or an OpenAI key either. Our{" "}
              <Link href="/blog/free-wati-alternative">comparison of 10 WhatsApp tools</Link> shows what other free plans leave out.
            </p>
          </section>

          <section aria-labelledby="other-tools">
            <h2 id="other-tools">When is another tool a better choice?</h2>
            <p>
              Choose a platform built on the official WhatsApp Business API if you send approved campaigns to large lists.
              Choose an AI phone service if you want calls answered: Wapnex answers messages, not calls. If all you need is a
              fixed greeting or away message, the WhatsApp Business app already{" "}
              <Link href="/blog/automate-whatsapp-business-messages-free">does that for free</Link>.
            </p>
          </section>

          <section aria-labelledby="whatsapp-and-meta">
            <h2 id="whatsapp-and-meta">Is Wapnex part of WhatsApp or Meta?</h2>
            <p>
              No. Wapnex is an independent product. It is not affiliated with, endorsed by or sponsored by WhatsApp LLC or
              Meta Platforms, Inc.
            </p>
          </section>

          <section aria-labelledby="languages">
            <h2 id="languages">Wapnex in other languages</h2>
            <p>
              You can also read about Wapnex in{" "}
              {homes.slice(1).map(({ path, lang, label }, i) => (
                <span key={path}>{i > 0 && (i === homes.length - 2 ? " and " : ", ")}<Link href={path} hrefLang={lang} lang={lang}>{label}</Link></span>
              ))}.
            </p>
          </section>
        </div>
      </article>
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
          website,
          software,
          {
            "@type": "AboutPage",
            "@id": `${aboutUrl}#webpage`,
            url: aboutUrl,
            name: title,
            description,
            inLanguage: "en",
            dateModified: site.lastUpdated,
            isPartOf: websiteRef,
            about: organizationRef,
            mainEntity: organizationRef,
          },
          breadcrumbs([site.name, homeUrl], ["About", aboutUrl]),
        ],
      }} />
    </>
  );
}
