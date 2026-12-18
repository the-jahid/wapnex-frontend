import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { SiteDocument } from "../site-document";
import "./blog.css";

export { metadata, viewport } from "../site-document";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <SiteDocument>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="blog">{children}</main>
      <SiteFooter />
    </SiteDocument>
  );
}
