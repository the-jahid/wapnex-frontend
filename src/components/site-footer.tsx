import { ArrowUp } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="wrap">
      <div className="footer-top">
        <Logo />
        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-3">
          {nav.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <a href="#top" className="inline-flex items-center gap-1.5">
          Back to top <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
      <div className="flex flex-wrap justify-between gap-4 border-t border-line py-7 text-sm text-muted">
        <p>© {site.lastUpdated.slice(0, 4)} {site.name}</p>
        <p>Wapnex is independent and is not affiliated with WhatsApp LLC or Meta Platforms, Inc.</p>
      </div>
    </footer>
  );
}
