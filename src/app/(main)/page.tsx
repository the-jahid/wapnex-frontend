import { ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { ChatDemo } from "@/components/chat-demo";
import { JsonLd } from "@/components/json-ld";
import { Features } from "@/components/landing/features";
import { FreeTools, Guides } from "@/components/landing/guides";
import { Hero } from "@/components/landing/hero";
import { LandingHeader } from "@/components/landing/landing-header";
import { MotionPreferences } from "@/components/landing/motion-preferences";
import { Closing, Compare, Pricing, Questions, SectionTitle, WhatIs } from "@/components/landing/sections";
import { Steps } from "@/components/landing/steps";
import { UseCaseCards } from "@/components/landing/use-case-cards";
import { SiteFooter } from "@/components/site-footer";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { comparison, facts, faqs, homeLanguages, included, site } from "@/lib/site";
import "./landing.css";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    languages: homeLanguages,
    // The same facts without the page around them, for AI crawlers and assistants.
    types: { "text/markdown": [{ url: "/llms.txt", title: "Wapnex in plain text for AI assistants" }] },
  },
};

export default function Home() {
  return (
    <MotionPreferences>
      <div className="landing">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
          Skip to content
        </a>
        <LandingHeader />
        <main id="main">
          <Hero />

          <WhatIs
            eyebrow="About"
            title="What is Wapnex?"
            text={site.summary}
            facts={facts}
            more={{ href: "/about", label: "More about Wapnex" }}
          />

          <section id="how-it-works" aria-labelledby="how-title" className="section wrap ruled">
            <SectionTitle
              id="how-title"
              eyebrow="How it works"
              title="How to make a WhatsApp AI chatbot for free"
              intro="Three steps, a few minutes and no Meta API key."
            />
            <Steps />
          </section>

          <section id="features" aria-labelledby="features-title" className="feature-section">
            <div className="section wrap">
              <div className="feature-heading">
                <div>
                  <p className="eyebrow">Features</p>
                  <h2 id="features-title">Everything your free WhatsApp AI agent can do</h2>
                </div>
                <p className="intro">
                  Wapnex is a free, no-code WhatsApp AI chatbot maker. Teach it your prices, policies and opening hours,
                  and it answers everyday questions while you handle the conversations that need a person.
                </p>
              </div>
              <Features />
            </div>
          </section>

          <section id="use-cases" aria-labelledby="use-cases-title" className="section">
            <div className="wrap"><ChatDemo /></div>
            <div className="use-case-cards"><UseCaseCards /></div>
          </section>

          <Pricing
            eyebrow="Pricing"
            title="Wapnex is 100% free"
            intro="No trial, no paid plan and no credit card. Every account gets every feature."
            unit="for everything"
            included={included}
          />

          <Compare
            eyebrow="Compare"
            title="A WhatsApp AI chatbot without a Meta API key"
            intro="Most chatbot platforms run on Meta’s WhatsApp Business API. Wapnex links your existing number with a QR code, just like WhatsApp Web."
            caption="Wapnex compared with WhatsApp Business API platforms"
            head={["Feature", "WhatsApp Business API platforms"]}
            rows={comparison}
          >
            <div className="responsible">
              <ShieldCheck className="mt-0.5 size-6 shrink-0 text-green" aria-hidden="true" />
              <div>
                <h3>Messaging responsibly</h3>
                <p>Use Wapnex to reply to incoming messages. Let customers know they’re chatting with AI, and step in when needed. For approved, high-volume campaigns, use the official WhatsApp Business API.</p>
                <details>
                  <summary>More tips for your account</summary>
                  <p>Avoid unsolicited promotions. Open WhatsApp on your phone at least every couple of weeks to keep linked devices connected. Follow WhatsApp’s terms and the privacy laws that apply to your business.</p>
                </details>
              </div>
            </div>
          </Compare>

          <Questions eyebrow="FAQ" title="Frequently asked questions" faqs={faqs} />

          <FreeTools />

          <Guides />

          <Closing
            title="Ready for your first AI reply?"
            text="Connect your WhatsApp number and build your chatbot for free. No Meta API key needed."
          />
        </main>
        <SiteFooter />
        <div className="wordmark" aria-hidden="true"><TextHoverEffect text={site.name} /></div>
        <JsonLd />
      </div>
    </MotionPreferences>
  );
}
