import { Check, Plus, ShieldCheck, Sparkles } from "lucide-react";
import type { Metadata } from "next";
import { ChatDemo } from "@/components/chat-demo";
import { JsonLd } from "@/components/json-ld";
import { Features } from "@/components/landing/features";
import { GlowCta } from "@/components/landing/glow-cta";
import { Guides } from "@/components/landing/guides";
import { Hero } from "@/components/landing/hero";
import { LandingHeader } from "@/components/landing/landing-header";
import { MotionPreferences } from "@/components/landing/motion-preferences";
import { Steps } from "@/components/landing/steps";
import { UseCaseCards } from "@/components/landing/use-case-cards";
import { InlineLogo } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { TextHoverEffect } from "@/components/ui/text-hover-effect";
import { comparison, faqs, included, site } from "@/lib/site";
import "./landing.css";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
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

          <section id="how-it-works" aria-labelledby="how-title" className="section wrap">
            <div className="section-title">
              <p className="eyebrow">How it works</p>
              <h2 id="how-title">How to make a WhatsApp AI chatbot for free</h2>
              <p className="intro">Three steps, a few minutes and no Meta API key.</p>
            </div>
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

          <section id="pricing" aria-labelledby="pricing-title" className="section wrap pricing">
            <div className="section-title">
              <p className="eyebrow">Pricing</p>
              <h2 id="pricing-title">Wapnex is 100% free</h2>
              <p className="intro">No trial, no paid plan and no credit card. Every account gets every feature.</p>
            </div>
            <div className="glow-panel">
              <GlowingEffect spread={40} proximity={64} inactiveZone={0.01} borderWidth={2} disabled={false} />
              <div className="price">
                <p><strong>$0</strong> for everything</p>
                <GlowCta />
              </div>
              <ul>
                {included.map((item) => (
                  <li key={item}><Check aria-hidden="true" size={18} />{item}</li>
                ))}
              </ul>
            </div>
          </section>

          <section id="compare" aria-labelledby="compare-title" className="section wrap compare">
            <div className="section-title">
              <p className="eyebrow">Compare</p>
              <h2 id="compare-title">A WhatsApp AI chatbot without a Meta API key</h2>
              <p className="intro">Most chatbot platforms run on Meta’s WhatsApp Business API. Wapnex links your existing number with a QR code, just like WhatsApp Web.</p>
            </div>
            <div className="glow-panel">
              <GlowingEffect spread={40} proximity={64} inactiveZone={0.01} borderWidth={2} disabled={false} />
              <table>
                <caption className="sr-only">Wapnex compared with WhatsApp Business API platforms</caption>
                <thead>
                  <tr>
                    <th scope="col">Feature</th>
                    <th scope="col">WhatsApp Business API platforms</th>
                    <th scope="col"><InlineLogo /></th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.api}</td>
                      <td><span className="flex items-start gap-2">
                        <Check aria-hidden="true" size={17} className="mt-1 hidden shrink-0 text-green sm:block" />{row.wapnex}
                      </span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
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
          </section>

          <section id="faq" aria-labelledby="faq-title" className="section wrap faq">
            <div className="faq-heading">
              <p className="eyebrow">FAQ</p>
              <h2 id="faq-title">Frequently asked questions</h2>
            </div>
            <div className="faq-items glow-panel">
              <GlowingEffect spread={40} proximity={64} inactiveZone={0.01} borderWidth={2} disabled={false} />
              {faqs.map((faq) => (
                <details key={faq.q} name="faq">
                  <summary><h3>{faq.q}</h3><Plus size={20} aria-hidden="true" /></summary>
                  <p>{faq.a}</p>
                </details>
              ))}
            </div>
          </section>

          <Guides />

          <section aria-labelledby="cta-title" className="closing">
            <BackgroundBeamsWithCollision className="beams">
              <div className="wrap closing-copy">
                <Sparkles size={32} aria-hidden="true" />
                <h2 id="cta-title">Ready for your first AI reply?</h2>
                <p>Connect your WhatsApp number and build your chatbot for free. No Meta API key needed.</p>
                <GlowCta />
              </div>
            </BackgroundBeamsWithCollision>
          </section>
        </main>
        <SiteFooter />
        <div className="wordmark" aria-hidden="true"><TextHoverEffect text={site.name} /></div>
        <JsonLd />
      </div>
    </MotionPreferences>
  );
}
