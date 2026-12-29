import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { homes, nav, site } from "@/lib/site";
import { Logo } from "./logo";

/** Pages in another language pass their own links and words; the rest get the English ones. */
export function SiteFooter({
  items = nav,
  home,
  homeHref,
  label = "Footer",
  languages = "Languages",
  top = "Back to top",
  disclosure = "Wapnex is independent and is not affiliated with WhatsApp LLC or Meta Platforms, Inc.",
}: {
  items?: readonly { href: string; label: string }[];
  home?: string;
  homeHref?: string;
  label?: string;
  languages?: string;
  top?: string;
  disclosure?: string;
} = {}) {
  return (
    <footer className="wrap">
      <div className="footer-top">
        <Logo label={home} href={homeHref} />
        <nav aria-label={label} className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {items.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a href="#top" className="inline-flex items-center gap-1.5">
          {top} <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
      <nav aria-label={languages} className="flex flex-wrap gap-x-6 gap-y-3 pb-7 text-sm text-muted">
        {homes.map(({ path, lang, label }) => (
          <Link key={path} href={path} hrefLang={lang} lang={lang} className="hover:text-green">{label}</Link>
        ))}
      </nav>
      <div className="flex flex-wrap justify-between gap-4 border-t border-line py-7 text-sm text-muted">
        <p>© {site.lastUpdated.slice(0, 4)} {site.name}</p>
        <p>{disclosure}</p>
      </div>
    </footer>
  );
}
