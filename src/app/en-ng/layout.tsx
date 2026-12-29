import { LandingHeader } from "@/components/landing/landing-header";
import { MotionPreferences } from "@/components/landing/motion-preferences";
import { SiteFooter } from "@/components/site-footer";
import { blogNg, ngNav, ngStart } from "@/lib/blog-ng";
import { SiteDocument } from "../site-document";
import "../(main)/landing.css";
import "../(main)/blog/blog.css";
import "../es-mx/blog/mx.css";

export { metadata, viewport } from "../site-document";

/** Its own root layout, so the page says lang="en-NG" and the menu leads to the guides for Nigeria. */
export default function NigerianLayout({ children }: LayoutProps<"/en-ng">) {
  return (
    <SiteDocument lang={blogNg.lang}>
      <MotionPreferences>
        <div className="landing">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
            Skip to content
          </a>
          <LandingHeader items={ngNav} barItems={ngNav} labels={ngStart} />
          {children}
          <SiteFooter items={ngNav} />
        </div>
      </MotionPreferences>
    </SiteDocument>
  );
}
