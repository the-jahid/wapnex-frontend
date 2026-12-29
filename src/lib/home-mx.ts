import { blogMx, faqsMx, postsMx } from "./blog-mx";
import { metaFees, type LocalHome } from "./home-local";

const meta = metaFees("Mexico", "es-MX");

export const homeMx: LocalHome = {
  blog: blogMx,
  posts: postsMx,
  art: "es-MX",
  title: "Chatbot para WhatsApp gratis con IA, sin API de Meta | Wapnex",
  description:
    "Crea un chatbot para WhatsApp con IA 100% gratis: sin clave de API de Meta, sin programar y sin límite de respuestas. Escanea el QR y vende las 24 horas.",
  summary:
    "Wapnex (wapnex.com) es un creador de chatbots para WhatsApp con IA, 100% gratis para negocios. Conectas el WhatsApp o WhatsApp Business que ya usas con un código QR, sin clave de API de Meta, y le das a la IA tus precios, horarios y políticas. Contesta a tus clientes las 24 horas, entiende notas de voz y fotos, toma pedidos, junta solicitudes de cita, manda archivos y les da seguimiento a los que dejaron de contestar. No hay prueba, plan de paga, comisión por venta ni límite de respuestas.",
  hero: {
    label: "Sin clave de API de Meta",
    title: ["Chatbot para WhatsApp con IA,", "100% gratis", ""],
    text: "Wapnex le da a tu negocio un agente de IA que contesta el WhatsApp las 24 horas. Conecta el número que ya usas con un código QR y empieza en minutos, sin programar, sin comisión y sin límite de respuestas.",
    second: { href: "#como-funciona", label: "Ver cómo funciona" },
    benefits: [
      { title: "100% gratis", detail: "Sin prueba y sin límites" },
      { title: "Sin API de Meta", detail: "Se conecta con un QR" },
      { title: "Sin programar", detail: "Se configura escribiendo" },
      { title: "Contesta 24 horas", detail: "Aunque ya hayas cerrado" },
    ],
  },
  what: {
    eyebrow: "Qué es",
    title: "¿Qué es Wapnex?",
    more: "Más sobre Wapnex (en inglés)",
    facts: [
      { label: "Qué es", value: "Una página para hacer un chatbot de WhatsApp con IA, sin código" },
      { label: "Precio", value: "$0, sin prueba, sin plan de paga y sin límite de respuestas" },
      { label: "Cómo se conecta", value: "Con código QR o de vinculación, como dispositivo vinculado" },
      { label: "Funciona con", value: "El WhatsApp o WhatsApp Business que ya usas" },
      { label: "Claves de API", value: "Ninguna, ni de Meta ni de OpenAI" },
      { label: "Para quién es", value: "Negocios que venden o dan citas por WhatsApp" },
      { label: "Dirección", value: "wapnex.com" },
    ],
  },
  steps: {
    id: "como-funciona",
    eyebrow: "Cómo funciona",
    title: "Cómo hacer un chatbot para WhatsApp gratis",
    intro: "Son tres pasos y unos minutos, sin clave de API de Meta.",
    items: [
      {
        title: "Platícale de tu negocio",
        text: "Ponle nombre y tono. Agrega tu página, tu lista de precios, tus PDF, el horario y las respuestas que das a diario.",
      },
      {
        title: "Escanea el código QR",
        text: "En tu celular abre WhatsApp y entra a Dispositivos vinculados y luego a Vincular un dispositivo. Apunta la cámara al código que te muestra Wapnex.",
      },
      {
        title: "Deja que la IA conteste",
        text: "Atiende a quien te escribe, de día y de noche. Tú ves todas las conversaciones y entras cuando quieras.",
      },
    ],
    sample: { shop: "Pastelería Lupita", tone: "Amable · Directa", question: "¿Puedo pedir para mañana?", answer: "¡Claro que sí! ¿A qué hora pasas?" },
  },
  features: {
    id: "funciones",
    eyebrow: "Funciones",
    title: "Lo que la IA de Wapnex hace en tu WhatsApp",
    intro: "Contesta las preguntas de siempre con la información que le diste. Las conversaciones que necesitan a una persona te las deja a ti.",
    items: [
      { icon: "store", title: "Contesta el «¿precio?»", text: "Da precios, tallas, existencias y formas de pago con los datos que cargaste, en segundos." },
      { icon: "orders", title: "Toma pedidos sin comisión", text: "Anota productos, dirección y forma de pago, repasa el pedido y lo guarda cuando el cliente confirma. Te puede avisar por WhatsApp." },
      { icon: "clinic", title: "Junta solicitudes de cita", text: "Pregunta el servicio, el día y la hora. Tú o tu equipo confirman el espacio." },
      { icon: "voice", title: "Entiende notas de voz y fotos", text: "Escucha audios de hasta cinco minutos, ve la foto de un producto o de una transferencia y contesta por escrito." },
      { icon: "files", title: "Manda menú y catálogo", text: "Sube el archivo una vez. La IA manda el correcto cuando se lo piden." },
      { icon: "followUp", title: "Da seguimiento", text: "Les vuelve a escribir a los que preguntaron y ya no contestaron, con las reglas que tú pongas." },
      { icon: "hand", title: "Te pasa la conversación", text: "Pausa la IA en un chat cuando quieras. También te avisa si el cliente necesita a una persona." },
      { icon: "book", title: "Aprende de tu negocio", text: "Usa tus PDF, archivos de Word, preguntas frecuentes, precios y tu página web." },
    ],
  },
  pricing: {
    id: "precio",
    eyebrow: "Precio",
    title: "Wapnex es 100% gratis",
    intro: "Sin prueba, sin plan de paga y sin tarjeta. Todas las cuentas tienen todas las funciones.",
    unit: "por todo",
    included: [
      "Respuestas de la IA sin límite",
      "Los agentes y números de WhatsApp que necesites",
      "Entrenamiento con tus textos, archivos y página web",
      "Seguimiento automático y toma de pedidos",
      "Notas de voz, fotos y grupos",
      "Todas las conversaciones en un solo lugar, y tú entras cuando quieras",
      "La IA incluida, sin comprar claves de OpenAI ni de Meta",
    ],
  },
  compare: {
    id: "comparar",
    eyebrow: "Comparación",
    title: "Un chatbot para WhatsApp sin API de Meta",
    intro: `Las plataformas que usan la API oficial cobran su mensualidad, y aparte va la tarifa de Meta. En México son US$${meta.perReply} por respuesta después de las primeras ${meta.free} del mes: con ${meta.replies} respuestas, US$${meta.monthly} solo de tarifa. Con Wapnex no pagas nada.`,
    caption: "Wapnex comparado con las plataformas que usan la API oficial de WhatsApp",
    head: ["Qué cambia", "Plataformas con la API oficial"],
    rows: [
      { label: "Clave de API y cuenta de desarrollador de Meta", api: "Obligatorias", wapnex: "No se necesitan" },
      { label: "Verificación del negocio", api: "Casi siempre", wapnex: "No se necesita" },
      { label: "Tiempo para arrancar", api: "Muchas veces, días", wapnex: "Unos minutos" },
      { label: "Tarifa por respuesta", api: `US$${meta.perReply} en México, después de las primeras ${meta.free} del mes`, wapnex: "Ninguna" },
      { label: "Mensualidad", api: "Común en los planes de paga", wapnex: "$0" },
      { label: "Límite de respuestas de la IA", api: "Común en los planes gratis", wapnex: "Sin límite" },
      { label: "Para quién es", api: "Campañas aprobadas a listas grandes", wapnex: "Contestar a quien le escribe a tu negocio" },
    ],
    source: "Fuente: tarifas de Meta en dólares, vigentes desde el 1 de octubre de 2026",
  },
  faq: {
    id: "preguntas",
    eyebrow: "Preguntas",
    title: "Chatbot para WhatsApp gratis: preguntas frecuentes",
    items: [
      ...faqsMx,
      {
        q: "¿Funciona con WhatsApp normal o solo con WhatsApp Business?",
        a: "Con los dos. Te quedas con tu número, tus chats y la aplicación en tu celular.",
      },
      {
        q: "¿Entiende notas de voz?",
        a: "Sí. Pasa a texto los audios de hasta cinco minutos y contesta por escrito. También ve las fotos que mandan los clientes, como la de un producto.",
      },
      {
        q: "¿Puedo contestar yo en lugar del bot?",
        a: "Sí. Contesta desde el panel o desde tu celular y pausa la IA nada más con ese cliente. También puedes describir en qué casos debe avisarte.",
      },
      {
        q: "¿Mi celular tiene que estar prendido?",
        a: "No. Los dispositivos vinculados siguen funcionando con el celular apagado. Solo abre WhatsApp en él por lo menos una vez cada 14 días para que no se desconecten.",
      },
      {
        q: "¿Wapnex.com es lo mismo que wapnex.in?",
        a: "No. Son productos distintos con nombres parecidos, igual que WappNex, Wapnexa y WapNexus. El Wapnex de wapnex.com es gratis, sin prueba de 3 días y sin planes en rupias.",
      },
      {
        q: "¿Wapnex es de WhatsApp o de Meta?",
        a: "No. Wapnex es un producto independiente y no está afiliado a WhatsApp LLC ni a Meta Platforms, Inc.",
      },
    ],
  },
  guides: {
    id: "guias",
    eyebrow: "Guías",
    title: "IA en WhatsApp para tu tipo de negocio",
    intro: "Primero la respuesta corta. Luego los precios, los mensajes para copiar y las fuentes.",
    all: "Todas las guías",
  },
  closing: {
    title: "Que la IA le conteste al siguiente cliente",
    text: "Conecta tu número y haz tu chatbot gratis, sin clave de API de Meta.",
  },
};
