import type { StartLabels } from "@/components/account-actions";
import { localCoverPath, localPostPath, type LocalBlog, type LocalPost } from "./blog-local";

/** The words around the guides: header, footer, buttons and article frame. */
export const esStart: StartLabels = { full: "Crear mi chatbot gratis", compact: "Empezar gratis", short: "Crear cuenta", dashboard: "Panel" };

/**
 * The guides for Spain, in the order the index shows them. Their text is in src/app/es/blog/_posts.
 * They are not translations of the English guides, so they have no hreflang alternates: each answers
 * searches people make in Spain, with Spanish prices and rules.
 */
export const blogEs: LocalBlog = {
  home: "/es",
  path: "/es/blog",
  lang: "es-ES",
  ogLocale: "es_ES",
  title: "Guías de IA en WhatsApp para negocios en España",
  description:
    "Cómo usar IA en WhatsApp en restaurantes, clínicas, peluquerías, inmobiliarias y apartamentos turísticos de España: precios, normas, mensajes para copiar y fuentes.",
  start: esStart,
  words: {
    eyebrow: "Blog de Wapnex",
    intro:
      "Wapnex es un creador de chatbots de WhatsApp con IA 100 % gratis, sin clave de API de Meta. Cada guía empieza con la respuesta corta y sigue con los pasos, los mensajes para copiar y las fuentes.",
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

/** `keywords` are the searches the post answers, from Google's autocomplete in Spain on 27 December 2026. */
export const postsEs = [
  {
    slug: "reservas-por-whatsapp-restaurantes",
    title: "Reservas por WhatsApp para restaurantes: una IA que responde, apunta la mesa y la recuerda",
    seoTitle: "Reservas por WhatsApp para restaurantes con IA, gratis",
    description:
      "Una IA apunta reservas por WhatsApp a cualquier hora y recuerda la mesa. Calcula cuánto te cuestan los plantones y móntala gratis, con mensajes para copiar.",
    answer:
      "Para recibir reservas por WhatsApp en un restaurante, conecta una IA al número que ya usas. Pregunta nombre, día, hora, comensales y alergias, guarda la solicitud y avisa a la sala, que confirma la mesa. El día antes manda un recordatorio para evitar plantones: en España falló el 3,3 % de las reservas en 2025, según TheFork, y cada mesa vacía cuesta unos 78 €. Con Wapnex es 100 % gratis, sin comisión por comensal, sin clave de API de Meta y sin límite de respuestas.",
    category: "Restaurantes",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "Un cliente pide mesa para cuatro por WhatsApp a medianoche, y la IA apunta la reserva para que la sala la confirme",
    cta: "Recibe reservas por WhatsApp con IA, 100 % gratis",
    keywords: [
      "reservas por whatsapp",
      "sistema de reservas por whatsapp",
      "chatbot whatsapp para restaurantes",
      "whatsapp para restaurantes gratis",
      "ia para restaurantes gratis",
      "ia para reservas de restaurantes",
      "asistente virtual para restaurantes",
      "no show restaurante",
      "cuanto cobra thefork",
      "alternativa thefork",
    ],
  },
  {
    slug: "chatbot-whatsapp-para-clinicas",
    title: "Chatbot de WhatsApp para clínicas: citas, confirmaciones y recordatorios gratis",
    seoTitle: "Chatbot de WhatsApp para clínicas: citas y recordatorios",
    description:
      "Qué dice la AEPD sobre dar citas por WhatsApp, cuánto ayuda un recordatorio y mensajes para copiar. Para clínicas dentales, de fisioterapia, estética y más.",
    answer:
      "Sí, una clínica puede recordar citas por WhatsApp. La guía de la AEPD para el sector sanitario admite usar el teléfono del paciente para eso si el mensaje le llega solo a él, revela lo mínimo y hay otra vía de contacto. Y funciona: en una revisión Cochrane, la asistencia fue del 67,8 % sin recordatorio y del 78,6 % con un mensaje al móvil. Una IA puede además resolver dudas y recoger la solicitud de cita, que confirma recepción. Con Wapnex es 100 % gratis, sin clave de API de Meta.",
    category: "Clínicas",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "El recordatorio de una cita de fisioterapia en WhatsApp, y la agenda de la clínica con las citas de mañana confirmadas",
    cta: "Crea el chatbot de tu clínica, 100 % gratis",
    keywords: [
      "chatbot whatsapp para clínicas",
      "chatbot para clínicas dentales",
      "ia para clínicas dentales",
      "ia para clínicas de fisioterapia",
      "ia para clínicas estéticas",
      "whatsapp para clínicas",
      "recordatorio de citas por whatsapp gratis",
      "mensaje para confirmar cita médica",
      "mensaje de recordatorio de cita dental",
      "chatbot whatsapp para agendar citas",
    ],
  },
  {
    slug: "booksy-precio-alternativa-gratis-whatsapp",
    title: "Cuánto cuesta Booksy y cómo coger citas por WhatsApp gratis en tu peluquería o barbería",
    seoTitle: "Precio de Booksy en España y alternativa gratis en WhatsApp",
    description:
      "Booksy cuesta 34,99 € al mes + IVA y 8 € por cada empleado más. Calcula tu cuota, compárala con una IA gratis en WhatsApp y copia los mensajes para tus citas.",
    answer:
      "Booksy cuesta en España 34,99 € al mes + IVA, más 8 € + IVA por cada empleado adicional. Si activas Boost, paga además el 30 % de la primera visita de cada cliente nuevo, con un máximo de 50 € + IVA. Si lo que te quita tiempo es contestar el WhatsApp, una IA lo hace gratis: da precios, recoge la cita, manda el recordatorio y avisa al salón. Con Wapnex es 100 % gratis en tu número de siempre, sin clave de API de Meta. No sustituye a la agenda: la hora la confirmas tú.",
    category: "Peluquería y belleza",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "La cuota mensual de una agenda para un salón de tres personas, al lado de una IA de WhatsApp que cuesta 0 €",
    cta: "Coge citas por WhatsApp con IA, 100 % gratis",
    keywords: [
      "booksy precio",
      "cuánto cuesta booksy al mes",
      "precio booksy españa",
      "alternativas a booksy",
      "ia para peluquerías",
      "chatbot para peluquerías",
      "ia para barberías",
      "ia para centros de estética",
      "app para agenda peluquería gratis",
      "mensaje para confirmar cita de uñas",
      "mensajes para clientes de peluquería",
    ],
  },
  {
    slug: "ia-para-inmobiliarias-whatsapp",
    title: "IA para inmobiliarias: filtra contactos por WhatsApp y agenda visitas, gratis",
    seoTitle: "IA para inmobiliarias gratis: chatbot de WhatsApp y guion",
    description:
      "Una IA contesta en segundos, filtra compradores e inquilinos y propone la visita. Qué datos pedir antes de enseñar el piso, qué dice la ley y guion para copiar.",
    answer:
      "Una IA para inmobiliarias contesta al momento por WhatsApp, da los datos del piso, pregunta operación, zona, presupuesto y fecha, y pasa al agente las visitas que encajan. En España conviene ponerle tres límites: pedir solo lo necesario antes de la visita, no filtrar a nadie por su origen o religión, y no cobrar la gestión al inquilino, porque en el alquiler de vivienda la paga el arrendador. Con Wapnex la montas 100 % gratis en el número de la agencia, sin clave de API de Meta.",
    category: "Inmobiliarias",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "Una compradora pregunta por un piso a las 21:40, y la IA pasa al agente su presupuesto, la financiación y el día de la visita",
    cta: "Crea la IA de tu inmobiliaria, 100 % gratis",
    keywords: [
      "ia para inmobiliarias",
      "ia para inmobiliarias gratis",
      "chatbot para inmobiliarias",
      "chatbot inmobiliario",
      "agente ia para inmobiliarias",
      "ia para agentes inmobiliarios",
      "whatsapp business para inmobiliarias",
      "cómo filtrar inquilinos",
      "automatizar inmobiliaria",
      "mensaje de captación inmobiliaria",
    ],
  },
  {
    slug: "ia-para-apartamentos-turisticos-whatsapp",
    title: "IA para apartamentos turísticos: responde a tus huéspedes por WhatsApp en su idioma",
    seoTitle: "IA para apartamentos turísticos: WhatsApp en su idioma",
    description:
      "La IA contesta a tus huéspedes en su idioma, de madrugada también. Mensajes de bienvenida, entrada y salida para copiar, y por qué no debes pedir foto del DNI.",
    answer:
      "Una IA para apartamentos turísticos contesta a los huéspedes por WhatsApp en su idioma: entrada, wifi, aparcamiento, normas y salida, también de madrugada. Úsala con reservas ya confirmadas, porque Airbnb exige que todo lo anterior a la reserva se hable en su plataforma. Y no pidas foto del DNI: según la AEPD, solicitar una copia vulnera la minimización de datos. Los datos del registro de viajeros se recogen en un formulario. Con Wapnex es 100 % gratis en tu número, sin clave de API de Meta.",
    category: "Alquiler vacacional",
    published: "2026-12-27",
    updated: "2026-12-27",
    cover: "Una huésped pregunta en inglés por el aparcamiento a la 1:12 de la madrugada, y la IA le contesta en inglés",
    cta: "Atiende a tus huéspedes con IA, 100 % gratis",
    keywords: [
      "ia para apartamentos turísticos",
      "ia para alquiler vacacional",
      "ia para airbnb",
      "chatbot para airbnb",
      "ia para responder airbnb",
      "mensajes para huéspedes de airbnb",
      "mensaje de bienvenida para huéspedes airbnb",
      "plantillas mensajes airbnb",
      "mensaje check out airbnb",
      "whatsapp para hoteles",
    ],
  },
] as const satisfies readonly LocalPost[];

export type PostEs = (typeof postsEs)[number];

export const postPathEs = (post: PostEs) => localPostPath(blogEs, post);
export const coverPathEs = (post: PostEs) => localCoverPath(blogEs, post);

export function findPostEs(slug: string) {
  return postsEs.find((post) => post.slug === slug);
}

export const esNav = [
  { href: "/es#como-funciona", label: "Cómo funciona" },
  { href: "/es#funciones", label: "Funciones" },
  { href: "/es#precio", label: "Precio" },
  { href: "/es#preguntas", label: "Preguntas" },
  { href: blogEs.path, label: "Guías" },
] as const;
