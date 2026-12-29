import { BadgeCheck, Clock3, CodeXml, KeyRound, Play } from "lucide-react";
import type { StartLabels } from "@/components/account-actions";
import { AssistantArt, type ArtLocale } from "@/components/hero";
import { BackgroundRippleEffect } from "@/components/ui/background-ripple-effect";
import { PointerHighlight } from "@/components/ui/pointer-highlight";
import { GlowCta } from "./glow-cta";

export type HeroCopy = {
  label: string;
  /** The heading, with the highlighted words in the middle. */
  title: readonly [before: string, highlight: string, after: string];
  text: string;
  second: { href: string; label: string };
  /** Free, no API key, no code, day and night: always in this order, to match the icons. */
  benefits: readonly { title: string; detail: string }[];
};

const english: HeroCopy = {
  label: "No Meta API key needed",
  title: ["The", "100% free", "WhatsApp AI chatbot maker"],
  text: "Wapnex gives your business an AI agent that answers WhatsApp customers 24/7. Link your existing number with a QR code and go live in minutes, with no Meta API key, no coding and no reply limits.",
  second: { href: "#use-cases", label: "Try the demo" },
  benefits: [
    { title: "100% free", detail: "No trial, no reply limits" },
    { title: "No Meta API key", detail: "Connect with a QR code" },
    { title: "Zero coding", detail: "Set up in plain language" },
    { title: "24/7 replies", detail: "Even outside business hours" },
  ],
};

const benefitIcons = [BadgeCheck, KeyRound, CodeXml, Clock3];

export function Hero({ copy = english, locale, labels }: { copy?: HeroCopy; locale?: ArtLocale; labels?: StartLabels }) {
  const [before, highlight, after] = copy.title;
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div aria-hidden="true"><BackgroundRippleEffect rows={14} cols={36} /></div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="hero-label"><KeyRound size={16} aria-hidden="true" /> {copy.label}</div>
            <h1 id="hero-title">
              {before}{" "}
              <PointerHighlight
                containerClassName="hero-accent px-[.12em]"
                rectangleClassName="rounded-xl border-2 border-emerald-400 bg-emerald-300/15"
                pointerClassName="size-7 text-emerald-600"
              >
                {highlight}
              </PointerHighlight>
              {after && ` ${after}`}
            </h1>
            <p>{copy.text}</p>
            <div className="hero-actions">
              <GlowCta labels={labels} />
              <a href={copy.second.href} className="action action-secondary">
                <Play size={16} fill="currentColor" aria-hidden="true" /> {copy.second.label}
              </a>
            </div>
          </div>
          <AssistantArt locale={locale} />
        </div>
      </section>
      <div className="benefits">
        <ul className="wrap grid grid-cols-2 lg:grid-cols-4">
          {copy.benefits.map(({ title, detail }, i) => {
            const Icon = benefitIcons[i];
            return (
              <li key={title}>
                <span className="benefit-icon"><Icon size={25} strokeWidth={1.8} aria-hidden="true" /></span>
                <div><strong>{title}</strong><p>{detail}</p></div>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
