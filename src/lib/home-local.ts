import { FREE_REPLIES, monthlyFee, serviceRates } from "@/app/(main)/blog/_parts/rates";
import type { ArtLocale } from "@/components/hero";
import type { Feature } from "@/components/landing/features";
import type { HeroCopy } from "@/components/landing/hero";
import type { Fact, Faq, Heading, Row } from "@/components/landing/sections";
import type { StepSample } from "@/components/landing/steps";
import type { LocalBlog, LocalPost } from "./blog-local";

/** A home page in another language: the same product as the English one, in words written for that country. */
export type LocalHome = {
  blog: LocalBlog;
  posts: readonly LocalPost[];
  art: ArtLocale;
  title: string;
  description: string;
  /** One paragraph that says what Wapnex is. llms.txt prints it too. */
  summary: string;
  hero: HeroCopy;
  what: { eyebrow: string; title: string; facts: readonly Fact[]; more: string };
  steps: Heading & { id: string; items: readonly { title: string; text: string }[]; sample: StepSample };
  features: Heading & { id: string; intro: string; items: readonly Feature[] };
  pricing: Heading & { id: string; unit: string; included: readonly string[] };
  compare: Heading & { id: string; caption: string; head: readonly [string, string]; rows: readonly Row[]; source: string };
  faq: Heading & { id: string; items: readonly Faq[] };
  guides: Heading & { id: string; intro: string; all: string };
  closing: { title: string; text: string };
};

const EXAMPLE_REPLIES = 3000;

/** What Meta charges for a reply in one country, written the way its readers write numbers. */
export function metaFees(market: string, lang: string) {
  const rate = serviceRates.find((row) => row.market === market)!.rate;
  const number = (value: number, digits = 0) =>
    value.toLocaleString(lang, { minimumFractionDigits: digits, maximumFractionDigits: 4, useGrouping: "always" });
  return {
    perReply: number(rate, 2),
    free: number(FREE_REPLIES),
    replies: number(EXAMPLE_REPLIES),
    monthly: number(Number(monthlyFee(EXAMPLE_REPLIES, rate).toFixed(2)), 2),
  };
}
