import { LocalHomePage, localHomeMetadata } from "@/components/landing/local-home";
import { homeMx } from "@/lib/home-mx";

export const metadata = localHomeMetadata(homeMx);

export default function MexicanHome() {
  return (
    <LocalHomePage home={homeMx}>
      <p className="faq-sources">
        Fuentes: <a href="https://emprendedor.com/whatsapp-asem-capacitacion-gratis-inteligencia-artificial-pymes/">ASEM,
        Radiografía del Emprendimiento 2026</a>; <a href="https://www.economia.gob.mx/datamexico/es/profile/industry/retail-trade">DENUE
        de mayo de 2026, en Data México</a>; <a href="https://ayuda.tiendanube.com/es_MX/activar-chat-nube/cual-es-el-costo-por-usar-chat-nube">Chat
        Nube</a>; <a href="https://agendapro.com/mx/planes">AgendaPro</a>;{" "}
        <a href="https://about.fb.com/ltam/news/2026/09/presentamos-meta-one-un-servicio-de-suscripcion-con-mas-funciones-e-ia-para-crear-conectar-y-destacar/">Meta One</a>.
      </p>
    </LocalHomePage>
  );
}
