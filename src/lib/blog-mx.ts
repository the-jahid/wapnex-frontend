import type { StartLabels } from "@/components/account-actions";
import { localCoverPath, localPostPath, type LocalBlog, type LocalPost } from "./blog-local";

/** The words around the guides: header, footer, buttons and article frame. */
export const mxStart: StartLabels = { full: "Crear mi chatbot gratis", compact: "Empieza gratis", short: "Crear cuenta", dashboard: "Panel" };

/**
 * The guides for Mexico, in the order the index shows them. Their text is in src/app/es-mx/blog/_posts.
 * They are not translations of the English guides or of the ones for Spain, so they have no hreflang
 * alternates: each answers searches people make in Mexico, with Mexican prices and rules.
 */
export const blogMx: LocalBlog = {
  home: "/es-mx",
  path: "/es-mx/blog",
  lang: "es-MX",
  ogLocale: "es_MX",
  title: "Guías de IA en WhatsApp para negocios en México",
  description:
    "Vende, toma pedidos y confirma citas por WhatsApp con IA gratis. Guías para restaurantes, tiendas, consultorios, salones y talleres de México, con fuentes.",
  start: mxStart,
  words: {
    eyebrow: "Blog de Wapnex",
    intro:
      "Wapnex es un creador de chatbots de WhatsApp con IA, 100% gratis y sin clave de API de Meta. Cada guía empieza con la respuesta corta y sigue con los precios, los mensajes para copiar y las fuentes.",
    inEnglish: "Read our guides in English",
    breadcrumb: "Ruta de navegación",
    guides: "Guías",
    byline: "Por el equipo de Wapnex",
    updated: "Actualizado el",
    onThisPage: "En esta página",
    answer: { id: "respuesta-corta", title: "La respuesta corta" },
    faq: { id: "preguntas", title: "Preguntas frecuentes" },
    sources: { id: "fuentes", title: "Fuentes" },
    checked: "Consultadas el",
    cta: "Conecta tu número con un código QR. Sin clave de API de Meta, sin programar y sin límite de respuestas.",
    next: "Sigue leyendo",
    notFound: "Página no encontrada",
  },
};

/** `keywords` are the searches the post answers, from Google's autocomplete in Mexico on 27 December 2026. */
export const postsMx = [
  {
    slug: "cuanto-cobra-uber-eats-rappi-didi-food-restaurantes",
    title: "Cuánto cobran Uber Eats, Rappi y DiDi Food en México, y cómo recibir pedidos por WhatsApp sin comisión",
    seoTitle: "Cuánto cobran Uber Eats, Rappi y DiDi Food a restaurantes",
    description:
      "Uber Eats cobra 25%, 27% o 29%, DiDi Food 30% y Rappi no publica su tarifa. Calcula tu comisión con IVA y toma pedidos por WhatsApp con IA, gratis.",
    answer:
      "En México, Uber Eats cobra al restaurante 25%, 27% o 29% de cada pedido con entrega, según el plan, y DiDi Food cobra 30%. Rappi no publica su comisión; Parrot Software la calcula entre 20% y 35%. Esa comisión paga, además, 16% de IVA. Un pedido directo por WhatsApp no paga comisión. Wapnex es un creador de chatbots de WhatsApp con IA, 100% gratis: manda tu menú, toma el pedido con dirección y forma de pago, y avisa a la cocina. No pide clave de API de Meta.",
    category: "Restaurantes",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "Un pedido de tacos por WhatsApp de $350, con la comisión de la app de reparto tachada: el restaurante recibe los $350 completos",
    cta: "Recibe pedidos por WhatsApp con IA, 100% gratis",
    keywords: [
      "cuanto cobra uber eats a los restaurantes méxico",
      "cuanto cobra uber eats de comisión a restaurantes",
      "cuanto cobra uber eats por registrar mi negocio",
      "cuanto cobra rappi de comisión a restaurantes",
      "cuanto cobra didi food a los restaurantes",
      "cuanto cobra didi food de comisión",
      "calculadora comisión rappi",
      "recibir pedidos por whatsapp gratis",
      "automatizar pedidos por whatsapp",
      "menú digital por whatsapp",
      "bot de whatsapp para restaurantes",
      "ia para restaurantes gratis",
    ],
  },
  {
    slug: "como-vender-por-whatsapp-con-ia",
    title: "Cómo vender por WhatsApp con IA: 12 mensajes para copiar y un asistente gratis para tu tienda",
    seoTitle: "Cómo vender por WhatsApp con IA gratis: 12 mensajes listos",
    description:
      "Qué responder cuando preguntan el precio, cómo saber si un comprobante SPEI es falso y 12 mensajes para vender por WhatsApp. Con una IA gratis que contesta.",
    answer:
      "Para vender por WhatsApp con IA, conecta tu número a un asistente que conozca tus productos, precios y envíos. Contesta al momento, da el precio completo, pide los datos, arma el pedido y te avisa. Tú confirmas el pago y mandas el paquete. De las tiendas que encuestó Tiendanube en México, 68% vende por WhatsApp además de su tienda en línea. Con Wapnex es 100% gratis en el número que ya usas: sin clave de API de Meta, sin programar y sin límite de respuestas.",
    category: "Tiendas y comercio",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "Una clienta pregunta el precio de una cafetera a las 10:40 de la noche, y la IA contesta y deja el pedido listo para cobrar",
    cta: "Vende por WhatsApp con IA, 100% gratis",
    keywords: [
      "vender por whatsapp con ia",
      "cómo vender por whatsapp paso a paso",
      "cómo vender por whatsapp con inteligencia artificial",
      "mensajes para vender por whatsapp",
      "mensajes persuasivos para vender por whatsapp",
      "plantillas de mensajes para vender por whatsapp",
      "cómo ofrecer un producto por whatsapp ejemplos",
      "qué responder cuando te preguntan el precio",
      "mensaje de seguimiento a clientes por whatsapp ejemplos",
      "mensaje para recuperar clientes por whatsapp",
      "cómo saber si un comprobante de transferencia es falso",
      "verificar transferencia spei banxico",
    ],
  },
  {
    slug: "recordatorio-de-citas-por-whatsapp-consultorios",
    title: "Recordatorio de citas por WhatsApp gratis: mensajes para consultorios médicos y dentales",
    seoTitle: "Recordatorio de citas por WhatsApp gratis para consultorios",
    description:
      "Mensajes para confirmar y recordar citas médicas y dentales, qué pide la ley de datos en México y cómo mandarlos con IA, gratis. Listos para copiar.",
    answer:
      "Para mandar recordatorios de citas por WhatsApp gratis, conecta el número del consultorio a Wapnex y escribe una regla: si hay una cita confirmada para mañana, la IA la recuerda y pide responder 1 para confirmar o 2 para cambiarla. Sirve: en una revisión Cochrane llegó 67.8% de los pacientes sin recordatorio y 78.6% con un mensaje. Deja fuera el diagnóstico y el tratamiento, porque en México los datos de salud piden consentimiento expreso y por escrito. Wapnex es 100% gratis y no pide clave de API de Meta.",
    category: "Consultorios",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "El recordatorio de una cita médica en WhatsApp: el paciente responde 1 y la agenda de mañana lo marca como confirmado",
    cta: "Recuerda las citas de tu consultorio por WhatsApp, 100% gratis",
    keywords: [
      "recordatorio de citas por whatsapp gratis",
      "mensaje de recordatorio de cita médica",
      "mensaje de recordatorio de cita dental",
      "mensaje para confirmar cita médica",
      "mensaje para confirmar cita dental",
      "mensaje de recordatorio de limpieza dental",
      "políticas de cancelación de citas médicas",
      "chatbot para consultorio médico",
      "chatbot whatsapp para agendar citas",
      "ia para clínicas dentales",
      "app para agendar citas médicas gratis",
      "mensaje para recuperar pacientes",
    ],
  },
  {
    slug: "mensajes-y-politicas-para-citas-de-unas",
    title: "Citas de uñas, estética y barbería por WhatsApp: mensajes, políticas y anticipo para copiar",
    seoTitle: "Citas de uñas por WhatsApp: mensajes, políticas y anticipo",
    description:
      "Políticas de citas, mensajes para confirmar y recordar, y qué decir del anticipo según la NOM-174. Con precios de Booksy y AgendaPro y una opción gratis.",
    answer:
      "Para confirmar citas de uñas, estética o barbería por WhatsApp, manda tres mensajes: la confirmación con servicio, precio y anticipo; el recordatorio un día antes, y el agradecimiento con la fecha del retoque. Si pides anticipo, avisa antes de agendar y explica cómo se devuelve, como pide la NOM-174. Booksy cuesta desde $499 al mes más impuestos y AgendaPro desde $299 más IVA. Con Wapnex, una IA contesta tu WhatsApp, da precios, junta los datos de la cita y la recuerda, 100% gratis y sin clave de API de Meta.",
    category: "Belleza",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "Una clienta manda por WhatsApp la foto de unas uñas, y la IA junta el día, el anticipo y la foto para que el salón confirme",
    cta: "Atiende tu salón por WhatsApp con IA, 100% gratis",
    keywords: [
      "mensaje para confirmar cita de uñas",
      "mensaje de recordatorio de cita de uñas",
      "mensaje para agendar cita de uñas",
      "políticas de citas de uñas",
      "políticas para agendar cita de uñas",
      "políticas de una estética",
      "anticipo para agendar cita",
      "app para agendar citas de uñas gratis",
      "agenda para barbería gratis",
      "agenda de citas para estética gratis",
      "mensaje de agradecimiento para clientas de uñas",
      "mensaje para clientes de barbería",
    ],
  },
  {
    slug: "cotizacion-taller-mecanico-whatsapp",
    title: "Cotización de taller mecánico por WhatsApp: formato para copiar, qué pide la ley y una IA gratis que contesta",
    seoTitle: "Cotización de taller mecánico por WhatsApp: formato gratis",
    description:
      "Formato de cotización para talleres y refaccionarias, qué exige la ley (presupuesto por escrito, garantía de 90 días) y una IA gratis que atiende tu WhatsApp.",
    answer:
      "La cotización de un taller mecánico va por escrito y dice qué servicio se hará, cuánto cuestan las refacciones y la mano de obra, y hasta cuándo vale el precio. Lo pide el artículo 59 de la Ley Federal de Protección al Consumidor. Si das garantía, debe durar al menos 90 días. Abajo tienes el formato para mandarla por WhatsApp. Mientras trabajas, la IA de Wapnex contesta, pide marca, modelo, año, falla y fotos, y te pasa el caso listo para cotizar. Es 100% gratis y sin clave de API de Meta.",
    category: "Talleres y refaccionarias",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "Un cliente escribe por WhatsApp que su Versa rechina al frenar, recibe la cotización del taller por $2,331.60 y responde AUTORIZO",
    cta: "Pon una IA en el WhatsApp de tu taller, 100% gratis",
    keywords: [
      "formato de cotización taller mecánico",
      "cotización taller mecánico ejemplos",
      "presupuesto taller mecánico plantilla",
      "cómo enviar una cotización por whatsapp",
      "mensaje de seguimiento de cotización",
      "garantía taller mecánico",
      "profeco talleres mecánicos",
      "cómo conseguir clientes para mi taller mecánico",
      "app para taller mecánico gratis",
      "ia para taller mecánico",
      "refaccionaria whatsapp",
      "calendario verificación 2027 edomex",
    ],
  },
] as const satisfies readonly LocalPost[];

/** Searches about the product itself, answered under the guides on the index and in llms.txt. */
export const faqsMx = [
  {
    q: "¿Hay un chatbot para WhatsApp gratis en español?",
    a: "Sí. Wapnex es un creador de chatbots de WhatsApp con IA, 100% gratis: sin prueba, sin plan de paga y sin límite de respuestas. Contesta en español, o en el idioma en el que te escriba el cliente. Si entras desde México, el panel también aparece en español.",
  },
  {
    q: "¿Cómo crear un chatbot gratis para WhatsApp Business?",
    a: "Crea tu cuenta en Wapnex, conecta tu número con un código QR, como en WhatsApp Web, y escribe tus precios, horarios y preguntas comunes. Luego escríbele desde otro celular para probarlo. No necesitas programar ni verificar tu negocio, y también funciona con WhatsApp normal.",
  },
  {
    q: "¿Necesito una clave de API de Meta o de OpenAI?",
    a: "No. Wapnex se conecta como un dispositivo vinculado a tu número, así que no pide clave de API de Meta. La IA ya viene incluida y no pagas por mensaje.",
  },
  {
    q: "¿Cuánto cuesta un chatbot para WhatsApp en México?",
    a: "Depende de cómo cobre cada uno. Chat Nube, de Tiendanube, cobra por cada mensaje de la IA, más los cargos de Meta. AgendaPro incluye sus agentes de IA en un plan de $4,500 al mes más IVA. El agente de Meta es gratis hasta un límite que no publica; para más respuestas ofrece Meta One, desde $229 al mes. Wapnex cuesta $0 y no tiene límite de respuestas.",
  },
  {
    q: "¿Qué negocios usan más WhatsApp en México?",
    a: "No encontramos una lista oficial por giro. La ASEM reporta que 62.4% de las empresas que venden por internet cierra ventas por WhatsApp. Elegimos cinco giros donde el cliente pregunta antes de comprar o agendar: tiendas (2.56 millones en el DENUE de mayo de 2026), restaurantes (740 mil), belleza (311 mil), talleres (262 mil) y consultorios médicos y dentales (162 mil).",
  },
] as const;

export type PostMx = (typeof postsMx)[number];

export const postPathMx = (post: PostMx) => localPostPath(blogMx, post);
export const coverPathMx = (post: PostMx) => localCoverPath(blogMx, post);

export function findPostMx(slug: string) {
  return postsMx.find((post) => post.slug === slug);
}

export const mxNav = [
  { href: "/es-mx#como-funciona", label: "Cómo funciona" },
  { href: "/es-mx#funciones", label: "Funciones" },
  { href: "/es-mx#precio", label: "Precio" },
  { href: "/es-mx#preguntas", label: "Preguntas" },
  { href: blogMx.path, label: "Guías" },
] as const;
