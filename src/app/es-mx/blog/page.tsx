import { LocalBlogIndex, localIndexMetadata } from "@/app/(main)/blog/_parts/local-blog";
import { StructuredData } from "@/components/json-ld";
import { blogMx, faqsMx, postsMx } from "@/lib/blog-mx";
import { site } from "@/lib/site";
import { PruebaGratis } from "./_parts/mx";

export const metadata = localIndexMetadata(blogMx);

export default function MexicanBlogPage() {
  const url = site.url + blogMx.path;
  const { id } = blogMx.words.faq;
  return (
    <>
      <LocalBlogIndex blog={blogMx} posts={postsMx} />
      <div className="post-body">
        <section aria-labelledby={id} className="post-faq">
          <h2 id={id}>Chatbot para WhatsApp gratis: preguntas frecuentes</h2>
          {faqsMx.map(({ q, a }) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}
          <p>
            Fuentes: <a href="https://emprendedor.com/whatsapp-asem-capacitacion-gratis-inteligencia-artificial-pymes/">ASEM,
            Radiografía del Emprendimiento 2026</a>; <a href="https://www.economia.gob.mx/datamexico/es/profile/industry/retail-trade">DENUE
            de mayo de 2026, en Data México</a>; <a href="https://ayuda.tiendanube.com/es_MX/activar-chat-nube/cual-es-el-costo-por-usar-chat-nube">Chat
            Nube</a>; <a href="https://agendapro.com/mx/planes">AgendaPro</a>;{" "}
            <a href="https://about.fb.com/ltam/news/2026/09/presentamos-meta-one-un-servicio-de-suscripcion-con-mas-funciones-e-ia-para-crear-conectar-y-destacar/">Meta One</a>.
          </p>
          <PruebaGratis>
            Conecta tu número y deja que la IA conteste al siguiente cliente. Wapnex es 100% gratis, sin clave de API de Meta
            y sin límite de respuestas.
          </PruebaGratis>
        </section>
      </div>
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "@id": `${url}#${id}`,
        url,
        inLanguage: blogMx.lang,
        isPartOf: { "@id": `${url}#blog` },
        mainEntity: faqsMx.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      }} />
    </>
  );
}
