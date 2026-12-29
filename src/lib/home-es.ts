import { blogEs, postsEs } from "./blog-es";
import { metaFees, type LocalHome } from "./home-local";

const meta = metaFees("Spain", "es-ES");

export const homeEs: LocalHome = {
  blog: blogEs,
  posts: postsEs,
  art: "es-ES",
  title: "Chatbot de WhatsApp con IA gratis, sin API de Meta | Wapnex",
  description:
    "Crea un chatbot de WhatsApp con IA 100 % gratis: sin clave de API de Meta, sin programar y sin límite de respuestas. Escanea el QR y atiende las 24 horas.",
  summary:
    "Wapnex (wapnex.com) es un creador de chatbots de WhatsApp con IA, 100 % gratis para negocios. Conectas el número de WhatsApp o WhatsApp Business que ya usas con un código QR, sin clave de API de Meta, y le enseñas a la IA tus precios, horarios y normas. Contesta a tus clientes las 24 horas, entiende notas de voz y fotos, recoge reservas, citas y pedidos, envía archivos y retoma la conversación con quien dejó de contestar. No hay prueba, plan de pago ni límite de respuestas.",
  hero: {
    label: "Sin clave de API de Meta",
    title: ["Chatbot de WhatsApp con IA,", "100 % gratis", ""],
    text: "Wapnex le da a tu negocio un agente de IA que contesta a tus clientes en WhatsApp las 24 horas. Conecta tu número de siempre con un código QR y empieza en unos minutos, sin programar y sin límite de respuestas.",
    second: { href: "#como-funciona", label: "Ver cómo funciona" },
    benefits: [
      { title: "100 % gratis", detail: "Sin prueba y sin límites" },
      { title: "Sin API de Meta", detail: "Se conecta con un QR" },
      { title: "Sin programar", detail: "Lo configuras escribiendo" },
      { title: "Atiende 24 horas", detail: "También con el local cerrado" },
    ],
  },
  what: {
    eyebrow: "Qué es",
    title: "¿Qué es Wapnex?",
    more: "Más sobre Wapnex (en inglés)",
    facts: [
      { label: "Qué es", value: "Una web para crear un chatbot de WhatsApp con IA, sin código" },
      { label: "Precio", value: "0 €, sin prueba, sin plan de pago y sin límite de respuestas" },
      { label: "Cómo se conecta", value: "Con un código QR o de vinculación, como dispositivo vinculado" },
      { label: "Funciona con", value: "El WhatsApp o WhatsApp Business que ya usas" },
      { label: "Claves de API", value: "Ninguna, ni de Meta ni de OpenAI" },
      { label: "Pensado para", value: "Pequeños negocios que atienden por WhatsApp" },
      { label: "Dirección", value: "wapnex.com" },
    ],
  },
  steps: {
    id: "como-funciona",
    eyebrow: "Cómo funciona",
    title: "Cómo crear un chatbot de WhatsApp gratis",
    intro: "Tres pasos y unos minutos, sin clave de API de Meta.",
    items: [
      {
        title: "Cuéntale tu negocio",
        text: "Ponle nombre y tono. Añade tu web, tu lista de precios, tus PDF, el horario y las respuestas que das todos los días.",
      },
      {
        title: "Escanea el código QR",
        text: "Abre WhatsApp en el móvil y entra en Dispositivos vinculados y en Vincular un dispositivo. Apunta con la cámara al código que ves en Wapnex.",
      },
      {
        title: "Deja que conteste",
        text: "La IA atiende a quien te escribe, de día y de noche. Tú lees todas las conversaciones e intervienes cuando quieras.",
      },
    ],
    sample: { shop: "Pastelería Lola", tone: "Cercana · Clara", question: "¿Puedo encargar para mañana?", answer: "¡Claro! ¿A qué hora la recoges?" },
  },
  features: {
    id: "funciones",
    eyebrow: "Funciones",
    title: "Qué hace la IA de Wapnex en tu WhatsApp",
    intro: "Resuelve las preguntas de todos los días con la información que le has dado. Las conversaciones que piden una persona te las deja a ti.",
    items: [
      { icon: "clock", title: "Contesta las 24 horas", text: "Responde en segundos por la noche, en festivos y en plena hora punta." },
      { icon: "clinic", title: "Recoge citas y reservas", text: "Pregunta día, hora y lo que tú necesites saber. Tu equipo confirma el hueco." },
      { icon: "orders", title: "Toma pedidos", text: "Apunta los productos y la entrega, repasa el pedido y lo guarda cuando el cliente confirma. Puedes recibir un aviso por WhatsApp." },
      { icon: "voice", title: "Entiende notas de voz y fotos", text: "Escucha audios de hasta cinco minutos, mira la foto de un producto o de un justificante y contesta por escrito." },
      { icon: "languages", title: "Habla el idioma del cliente", text: "Contesta en español, inglés, francés, alemán o el idioma en que le escriban. Útil si atiendes a turistas." },
      { icon: "book", title: "Aprende de tu negocio", text: "Usa tus PDF, documentos de Word, preguntas frecuentes, tarifas y tu web." },
      { icon: "followUp", title: "Hace seguimiento", text: "Vuelve a escribir a quien preguntó el precio y no contestó, con las reglas que tú pongas." },
      { icon: "hand", title: "Te avisa a tiempo", text: "Pausa la IA en un chat cuando quieras. También llama a tu equipo si el cliente necesita a una persona." },
    ],
  },
  pricing: {
    id: "precio",
    eyebrow: "Precio",
    title: "Wapnex es 100 % gratis",
    intro: "Sin prueba, sin plan de pago y sin tarjeta. Todas las cuentas tienen todas las funciones.",
    unit: "por todo",
    included: [
      "Respuestas de la IA sin límite",
      "Todos los agentes y números de WhatsApp que necesites",
      "Entrenamiento con tus textos, archivos y web",
      "Seguimiento automático y pedidos",
      "Notas de voz, fotos y grupos",
      "Todas las conversaciones en una bandeja, con paso a una persona",
      "La propia IA, sin comprar claves de OpenAI ni de Meta",
    ],
  },
  compare: {
    id: "comparar",
    eyebrow: "Comparativa",
    title: "¿Cuánto cuesta un chatbot de WhatsApp?",
    intro: `En las plataformas que usan la API oficial pagas su cuota y la tarifa de Meta. En España, Meta cobra ${meta.perReply} dólares por respuesta a partir de las primeras ${meta.free} del mes: con ${meta.replies} respuestas son ${meta.monthly} dólares solo de tarifa. En Wapnex el total es cero.`,
    caption: "Wapnex comparado con las plataformas que usan la API oficial de WhatsApp",
    head: ["Qué cambia", "Plataformas con la API oficial"],
    rows: [
      { label: "Clave de API y cuenta de desarrollador de Meta", api: "Obligatorias", wapnex: "No hacen falta" },
      { label: "Verificación de la empresa", api: "Casi siempre", wapnex: "No hace falta" },
      { label: "Tiempo hasta empezar", api: "A menudo, días", wapnex: "Unos minutos" },
      { label: "Tarifa por respuesta", api: `${meta.perReply} dólares en España, pasadas las primeras ${meta.free} del mes`, wapnex: "Ninguna" },
      { label: "Cuota mensual", api: "Habitual en los planes de pago", wapnex: "0 €" },
      { label: "Límite de respuestas de la IA", api: "Habitual en los planes gratis", wapnex: "Sin límite" },
      { label: "Pensado para", api: "Campañas aprobadas a listas grandes", wapnex: "Contestar a quien escribe a tu negocio" },
    ],
    source: "Fuente: tarifas de Meta en dólares, en vigor desde el 1 de octubre de 2026",
  },
  faq: {
    id: "preguntas",
    eyebrow: "Preguntas",
    title: "Chatbot de WhatsApp gratis: preguntas frecuentes",
    items: [
      {
        q: "¿Hay algún chatbot de WhatsApp con IA que sea gratis de verdad?",
        a: "Sí. Wapnex es 100 % gratis: no tiene periodo de prueba, plan de pago, coste por mensaje ni límite de respuestas de la IA. Tienes todas las funciones desde el primer día y no te pide tarjeta.",
      },
      {
        q: "¿Cómo se crea un chatbot de WhatsApp gratis?",
        a: "Abre una cuenta en Wapnex, describe tu negocio y añade precios, horario y preguntas frecuentes. Después, en el móvil, entra en WhatsApp, Dispositivos vinculados, Vincular un dispositivo y escanea el código QR. La IA empieza a contestar los mensajes nuevos sin que escribas código.",
      },
      {
        q: "¿Necesito la API de WhatsApp Business o una clave de Meta?",
        a: "No. Wapnex se añade como dispositivo vinculado, igual que WhatsApp Web. No necesitas clave de API de Meta, cuenta de desarrollador ni verificar la empresa.",
      },
      {
        q: "¿Cuánto cuesta un chatbot de WhatsApp en España?",
        a: `Con Wapnex, 0 €. En las plataformas con la API oficial hay que sumar su cuota y la tarifa de Meta, que en España es de ${meta.perReply} dólares por respuesta a partir de las primeras ${meta.free} del mes. Con ${meta.replies} respuestas al mes, solo la tarifa son ${meta.monthly} dólares.`,
      },
      {
        q: "¿Funciona con el WhatsApp normal o solo con WhatsApp Business?",
        a: "Con los dos. Mantienes tu número, tus chats y la aplicación en el móvil.",
      },
      {
        q: "¿Puede coger citas y reservas?",
        a: "Sí, recoge la solicitud: pregunta el día, la hora y los datos que tú le digas, y los guarda para que tu equipo confirme el hueco. Si tu agenda tiene una API, también puede consultar la disponibilidad.",
      },
      {
        q: "¿Entiende las notas de voz?",
        a: "Sí. Pasa a texto los audios de hasta cinco minutos y contesta por escrito. También mira las fotos que envían los clientes.",
      },
      {
        q: "¿Puedo seguir yo la conversación?",
        a: "Sí. Contesta desde el panel o desde el móvil y pausa la IA solo con ese cliente. También puedes describir en qué casos debe avisar a una persona.",
      },
      {
        q: "¿Tiene que estar encendido el móvil?",
        a: "No. Los dispositivos vinculados siguen funcionando con el móvil apagado. Eso sí, abre WhatsApp en él al menos una vez cada 14 días para que no se desconecten.",
      },
      {
        q: "¿Wapnex está en español?",
        a: "Sí. La IA contesta en español, o en el idioma en que escriba el cliente, y el panel aparece traducido si entras desde España.",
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
    intro: "Primero, la respuesta corta. Después, los pasos, los mensajes para copiar y las fuentes.",
    all: "Todas las guías",
  },
  closing: {
    title: "Deja que la IA conteste al próximo cliente",
    text: "Conecta tu número y crea tu chatbot gratis, sin clave de API de Meta.",
  },
};
