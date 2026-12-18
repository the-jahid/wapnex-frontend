import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { AccountActions } from "@/components/account-actions";
import { Logo } from "@/components/logo";
import { site } from "@/lib/site";
import { SiteDocument } from "../../site-document";
import { getEdition } from "./edition";
import "../../blog/blog.css";

export { metadata, viewport } from "../../site-document";

export function generateStaticParams() {
  return [{ lang: "it" }, { lang: "pt-br" }];
}

export default async function RegionalLayout({ children, params }: LayoutProps<"/[lang]/blog">) {
  const edition = getEdition((await params).lang);
  return (
    <SiteDocument lang={edition.locale}>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
        {edition.skip}
      </a>
      <header className="site-header">
        <div className="wrap nav-inner">
          <Logo label={edition.home} />
          <div className="account-actions">
            <AccountActions login={edition.login} signup={edition.signup} />
          </div>
        </div>
      </header>
      <main id="main" className="blog">{children}</main>
      <footer className="wrap">
        <div className="footer-top">
          <Logo label={edition.home} />
          <Link href={edition.path}>{edition.guides}</Link>
          <a href="#top" className="inline-flex items-center gap-1.5">
            {edition.top} <ArrowUp size={15} aria-hidden />
          </a>
        </div>
        <p className="blog-regional-footer">© {site.lastUpdated.slice(0, 4)} {edition.disclosure}</p>
      </footer>
    </SiteDocument>
  );
}
