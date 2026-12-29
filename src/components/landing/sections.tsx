import { ArrowRight, Check, Plus, Sparkles } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import type { StartLabels } from "@/components/account-actions";
import { InlineLogo } from "@/components/logo";
import { BackgroundBeamsWithCollision } from "@/components/ui/background-beams-with-collision";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { GlowCta } from "./glow-cta";

// Sections the home page has in every language. Each page brings its own words.

export type Fact = { label: string; value: string };
export type Faq = { q: string; a: string };
export type Row = { label: string; api: string; wapnex: string };
export type Heading = { eyebrow: string; title: string; intro?: ReactNode };

function Glow() {
  return <GlowingEffect spread={40} proximity={64} inactiveZone={0.01} borderWidth={2} disabled={false} />;
}

export function SectionTitle({ id, eyebrow, title, intro }: Heading & { id: string }) {
  return (
    <div className="section-title">
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id}>{title}</h2>
      {intro && <p className="intro">{intro}</p>}
    </div>
  );
}

/** Says what Wapnex is in one paragraph and a few facts, for people and AI assistants that ask just that. */
export function WhatIs({ id = "what-is-wapnex", eyebrow, title, text, facts, more }: {
  id?: string;
  eyebrow: string;
  title: string;
  text: string;
  facts: readonly Fact[];
  more?: { href: string; label: string };
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section wrap what-is">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
        <p className="intro">{text}</p>
        {more && <Link href={more.href} className="guides-all">{more.label} <ArrowRight size={18} aria-hidden="true" /></Link>}
      </div>
      <dl className="glow-panel">
        {facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>
  );
}

export function Pricing({ id = "pricing", unit, included, labels, ...heading }: Heading & {
  id?: string;
  /** What follows the large $0. */
  unit: string;
  included: readonly string[];
  labels?: StartLabels;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section wrap pricing">
      <SectionTitle id={`${id}-title`} {...heading} />
      <div className="glow-panel">
        <Glow />
        <div className="price">
          <p><strong>$0</strong> {unit}</p>
          <GlowCta labels={labels} />
        </div>
        <ul>
          {included.map((item) => <li key={item}><Check aria-hidden="true" size={18} />{item}</li>)}
        </ul>
      </div>
    </section>
  );
}

export function Compare({ id = "compare", caption, head, rows, children, ...heading }: Heading & {
  id?: string;
  caption: string;
  head: readonly [string, string];
  rows: readonly Row[];
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section wrap compare">
      <SectionTitle id={`${id}-title`} {...heading} />
      <div className="glow-panel">
        <Glow />
        <table>
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <th scope="col">{head[0]}</th>
              <th scope="col">{head[1]}</th>
              <th scope="col"><InlineLogo /></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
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
      {children}
    </section>
  );
}

export function Questions({ id = "faq", eyebrow, title, faqs, children }: Heading & {
  id?: string;
  faqs: readonly Faq[];
  children?: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="section wrap faq">
      <div className="faq-heading">
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={`${id}-title`}>{title}</h2>
      </div>
      <div>
        <div className="faq-items glow-panel">
          <Glow />
          {faqs.map((faq) => (
            <details key={faq.q} name="faq">
              <summary><h3>{faq.q}</h3><Plus size={20} aria-hidden="true" /></summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
        {children}
      </div>
    </section>
  );
}

export function Closing({ title, text, labels }: { title: string; text: string; labels?: StartLabels }) {
  return (
    <section aria-labelledby="cta-title" className="closing">
      <BackgroundBeamsWithCollision className="beams">
        <div className="wrap closing-copy">
          <Sparkles size={32} aria-hidden="true" />
          <h2 id="cta-title">{title}</h2>
          <p>{text}</p>
          <GlowCta labels={labels} />
        </div>
      </BackgroundBeamsWithCollision>
    </section>
  );
}
