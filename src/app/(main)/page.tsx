import { Check, CheckCheck, Plus, QrCode, ShieldCheck, Sparkles, Store } from "lucide-react";
import { StartLink } from "@/components/account-actions";
import { ChatDemo } from "@/components/chat-demo";
import { Hero } from "@/components/hero";
import { Icon } from "@/components/icon";
import { JsonLd } from "@/components/json-ld";
import { LogoMark } from "@/components/logo";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { comparison, faqs, features, steps } from "@/lib/site";

function StepPreview({ step }: { step: number }) {
  return (
    <div className="step-art" aria-hidden="true">
      {step === 0 && (
        <div className="step-card">
          <span className="step-symbol"><Store size={22} /></span>
          <div>Sweet Crumbs Bakery<small>Friendly · Helpful</small></div>
          <Check size={18} color="var(--green)" />
        </div>
      )}
      {step === 1 && (
        <div className="qr-preview">
          <QrCode size={72} strokeWidth={1.6} />
          <div className="scan-line" />
        </div>
      )}
      {step === 2 && (
        <div className="step-chat">
          <span>Can I order for tomorrow?</span>
          <span>Yes! What time works for you? <CheckCheck size={15} color="#2385bc" /></span>
        </div>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />

        <section id="how-it-works" aria-labelledby="how-title" className="section wrap">
          <div className="section-title">
            <p className="eyebrow">How it works</p>
            <h2 id="how-title">Go live in three steps</h2>
          </div>
          <ol className="steps grid gap-8 md:grid-cols-3 md:gap-5 lg:gap-7">
            {steps.map((step, i) => (
              <li key={step.title}>
                <StepPreview step={i} />
                <h3><span>0{i + 1}.</span> {step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="features" aria-labelledby="features-title" className="feature-section">
          <div className="section wrap">
            <div className="feature-heading">
              <div>
                <p className="eyebrow">Features</p>
                <h2 id="features-title">Your business.<br />Your tone of voice.</h2>
              </div>
              <p className="intro">
                Wapnex is a free, no-code WhatsApp AI chatbot maker. Teach it your prices, policies and opening hours.
                It can answer everyday questions while you handle the conversations that need a person.
              </p>
            </div>
            <ul className="feature-list">
              {features.map((feature) => (
                <li key={feature.title}>
                  <Icon name={feature.icon} className="size-7 text-green" />
                  <h3>{feature.title}</h3>
                  <p>{feature.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="use-cases" aria-labelledby="use-cases-title" className="section wrap">
          <ChatDemo />
        </section>

        <section id="compare" aria-labelledby="compare-title" className="section wrap compare">
          <div className="section-title">
            <p className="eyebrow">Compare</p>
            <h2 id="compare-title">Two ways to connect WhatsApp</h2>
            <p className="intro">Wapnex links your existing number with a QR code, just like WhatsApp Web.</p>
          </div>
          <table>
            <caption className="sr-only">Wapnex compared with WhatsApp Business API platforms</caption>
            <thead>
              <tr>
                <th scope="col">Feature</th>
                <th scope="col">WhatsApp Business API</th>
                <th scope="col">
                  <span className="flex items-center gap-2"><LogoMark className="hidden size-7 sm:block" /> Wapnex</span>
                </th>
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
          <div>
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-title">Frequently asked questions</h2>
          </div>
          <div className="faq-items">
            {faqs.map((faq) => (
              <details key={faq.q} name="faq">
                <summary>{faq.q}<Plus size={20} aria-hidden="true" /></summary>
                <p>{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section aria-labelledby="cta-title" className="closing">
          <div className="wrap">
            <Sparkles size={32} aria-hidden="true" />
            <h2 id="cta-title">Ready for your first AI reply?</h2>
            <p>Connect your WhatsApp number and build your chatbot for free.</p>
            <StartLink />
          </div>
        </section>
      </main>
      <SiteFooter />
      <JsonLd />
    </>
  );
}
