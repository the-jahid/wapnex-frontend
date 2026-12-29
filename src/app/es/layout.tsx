import { LandingHeader } from "@/components/landing/landing-header";
import { MotionPreferences } from "@/components/landing/motion-preferences";
import { SiteFooter } from "@/components/site-footer";
import { blogEs, esNav, esStart } from "@/lib/blog-es";
import { SiteDocument } from "../site-document";
import "../(main)/landing.css";
import "../(main)/blog/blog.css";

export { metadata, viewport } from "../site-document";

/** Its own root layout, so the page says lang="es-ES" and the header and footer are in Spanish. */
export default function SpanishLayout({ children }: LayoutProps<"/es">) {
  return (
    <SiteDocument lang={blogEs.lang}>
      <MotionPreferences>
        <div className="landing">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
            Saltar al contenido
          </a>
          <LandingHeader
            items={esNav}
            barItems={esNav}
            home="Página de inicio de Wapnex"
            homeHref={blogEs.home}
            login="Entrar"
            labels={esStart}
            menu={["Abrir menú", "Cerrar menú"]}
          />
          {children}
          <SiteFooter
            items={esNav}
            home="Página de inicio de Wapnex"
            homeHref={blogEs.home}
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
