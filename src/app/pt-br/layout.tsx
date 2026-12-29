import { LandingHeader } from "@/components/landing/landing-header";
import { MotionPreferences } from "@/components/landing/motion-preferences";
import { SiteFooter } from "@/components/site-footer";
import { blogPt, ptNav, ptStart } from "@/lib/blog-pt";
import { SiteDocument } from "../site-document";
import "../(main)/landing.css";
import "../(main)/blog/blog.css";

export { metadata, viewport } from "../site-document";

/** Its own root layout, so the page says lang="pt-BR" and the header and footer are in Portuguese. */
export default function PortugueseLayout({ children }: LayoutProps<"/pt-br">) {
  return (
    <SiteDocument lang={blogPt.lang}>
      <MotionPreferences>
        <div className="landing">
          <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-60 focus:bg-white focus:p-3">
            Pular para o conteúdo
          </a>
          <LandingHeader
            items={ptNav}
            barItems={ptNav}
            home="Página inicial do Wapnex"
            homeHref={blogPt.home}
            login="Entrar"
            labels={ptStart}
            menu={["Abrir menu", "Fechar menu"]}
          />
          {children}
          <SiteFooter
            items={ptNav}
            home="Página inicial do Wapnex"
            homeHref={blogPt.home}
            label="Rodapé"
            languages="Idiomas"
            top="Voltar ao topo"
            disclosure="O Wapnex é independente e não tem vínculo com a WhatsApp LLC nem com a Meta Platforms, Inc."
          />
        </div>
      </MotionPreferences>
    </SiteDocument>
  );
}
