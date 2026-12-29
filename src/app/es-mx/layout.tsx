import { LandingHeader } from "@/components/landing/landing-header";
import { MotionPreferences } from "@/components/landing/motion-preferences";
import { SiteFooter } from "@/components/site-footer";
import { blogMx, mxNav, mxStart } from "@/lib/blog-mx";
import { SiteDocument } from "../site-document";
import "../(main)/landing.css";
import "../(main)/blog/blog.css";
import "./blog/mx.css";

export { metadata, viewport } from "../site-document";

/** Its own root layout, so the page says lang="es-MX" and the header and footer are in Mexican Spanish. */
export default function MexicanLayout({ children }: LayoutProps<"/es-mx">) {
  return (
    <SiteDocument lang={blogMx.lang}>
      <MotionPreferences>
        <div className="landing">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
            Saltar al contenido
          </a>
          <LandingHeader
            items={mxNav}
            barItems={mxNav}
            home="Página de inicio de Wapnex"
            homeHref={blogMx.home}
            login="Entrar"
            labels={mxStart}
            menu={["Abrir menú", "Cerrar menú"]}
          />
          {children}
          <SiteFooter
            items={mxNav}
            home="Página de inicio de Wapnex"
            homeHref={blogMx.home}
            label="Pie de página"
            languages="Idiomas"
            top="Volver arriba"
            disclosure="Wapnex es independiente y no está afiliado a WhatsApp LLC ni a Meta Platforms, Inc."
          />
        </div>
      </MotionPreferences>
    </SiteDocument>
  );
}
