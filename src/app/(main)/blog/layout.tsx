import { LandingHeader } from "@/components/landing/landing-header";
import { MotionPreferences } from "@/components/landing/motion-preferences";
import { SiteFooter } from "@/components/site-footer";
import "../landing.css";
import "./blog.css";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <MotionPreferences>
      <div className="landing">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
          Skip to content
        </a>
        <LandingHeader />
        <main id="main" className="blog">{children}</main>
        <SiteFooter />
      </div>
    </MotionPreferences>
  );
}
