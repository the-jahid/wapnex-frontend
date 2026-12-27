import { BooksyCalculator } from "../_parts/calculators";
import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/es";

export const peluquerias: PostContent = {
  sections: [
    {
      id: "precio-de-booksy",
      title: "Precio de Booksy en España: la cuota y los extras",
      content: (
        <>
          <p>Son los precios que Booksy publica en su web española, consultada el 27 de diciembre de 2026:</p>
          <Table
            caption="Precios de Booksy en España (biz.booksy.com, diciembre de 2026)"
            head={["Concepto", "Precio", "Cuándo lo pagas"]}
            rows={[
              ["Cuota mensual, con una persona", "34,99 € + IVA", "Siempre"],
              ["Cada empleado adicional", "8 € + IVA al mes", "Desde la segunda persona"],
              ["Boost (clientes nuevos del Marketplace)", "30 % de la primera visita, máximo 50 € + IVA", "Solo si lo activas, una vez por cliente"],
              ["Pagos móviles", "2 % + 0,15 € por cobro", "Si cobras con Booksy"],
              ["Tap to Pay", "0,99 % + 0,10 € por cobro", "Si cobras con el móvil"],
              ["Prueba", "7 días gratis, sin tarjeta", "Al empezar"],
            ]}
          />
          <p>
            Un salón de tres personas paga 50,99 € al mes + IVA, es decir, 611,88 € + IVA al año. No hay permanencia, y
            Booksy no cobra al cliente por reservar. Calcula tu caso:
          </p>
          <BooksyCalculator />
        </>
      ),
    },
    {
      id: "booksy-o-whatsapp",
      title: "¿Booksy o una IA en tu WhatsApp? No hacen lo mismo",
      content: (
        <>
          <Table
            caption="Booksy comparado con una IA de WhatsApp para un salón"
            head={["", "Booksy", "WhatsApp con Wapnex"]}
            ours
            rows={[
              ["Agenda con huecos en tiempo real", "Sí", "No. Recoge la petición y tú das la hora"],
              ["Contesta tus mensajes de WhatsApp", "No es su función principal", "Sí, con tus precios y a cualquier hora"],
              ["El cliente reserva sin hablar", "Sí, en la app o en tu enlace", "No, reserva chateando"],
              ["Mira la foto del pelo o escucha una nota de voz y contesta", "No es su función principal", "Sí"],
              ["Recordatorios de cita", "Sí, incluidos", "Sí, si la cita está en el chat"],
              ["Te enseña a clientes nuevos", "Sí, en su Marketplace", "No"],
              ["El cliente instala algo", "Puede usar la app o la web", "No, ya tiene WhatsApp"],
              ["Precio", "Desde 34,99 € al mes + IVA", "0 €"],
            ]}
          />
          <p>
            <strong>Quédate con Booksy</strong> si vives de que la gente reserve sola a cualquier hora o te encuentre en su
            Marketplace. <strong>Prueba WhatsApp con IA</strong> si tus clientes ya te escriben, trabajas solo o sois pocos, y
            la agenda la llevas en papel o en Google Calendar. También puedes combinarlos: la IA contesta y manda tu enlace
            de Booksy a quien quiera reservar.
          </p>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: unas mechas pedidas con una foto",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con una peluquería"
            lines={[
              { who: "Noelia", text: "Hola guapa, cuánto me saldría algo así? 📷" },
              { who: "Salón Aire", ai: true, text: "¡Hola, Noelia! Soy el asistente con IA del salón. Por la foto parecen unas mechas balayage. Van desde 85 € en media melena, con matiz y peinado. El precio final te lo dice Marta al ver tu pelo. ¿Lo llevas teñido ahora?" },
              { who: "Noelia", text: "Sí, castaño, de hace 2 meses" },
              { who: "Salón Aire", ai: true, text: "Gracias, se lo paso a Marta con la foto. Calcula unas tres horas. Tenemos abierto de martes a sábado, de 10:00 a 20:00. ¿Qué día te vendría bien?" },
              { who: "Noelia", text: "el jueves por la mañana" },
              { who: "Salón Aire", ai: true, text: "Apunto jueves por la mañana, balayage, media melena teñida de castaño. Marta te confirma la hora exacta en cuanto termine con su clienta." },
            ]}
          />
          <p>
            Marta no ha soltado las tijeras. Cuando mira el móvil tiene la foto, el servicio y el día. Solo le queda escribir
            la hora.
          </p>
        </>
      ),
    },
    {
      id: "como-montarlo",
      title: "Cómo coger citas por WhatsApp gratis en tu salón",
      content: (
        <>
          <Steps>
            <li>Crea una cuenta gratis en Wapnex y conecta el número del salón con el código QR, como en WhatsApp Web. No necesitas una clave de API de Meta ni cambiar de número.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe cada servicio con su precio y su duración, quién lo hace, tu horario, la dirección y tu política de cancelación. Pon «desde» en los precios que dependen del largo.</li>
            <li>En <Path>Images & Files</Path> (imágenes y archivos) sube fotos de tus trabajos y tu lista de precios, y di cuándo mandar cada una.</li>
            <li>Pega las instrucciones de abajo en el <Path>System prompt</Path> (instrucciones) del agente.</li>
            <li>Activa <Path>Read photos</Path> (leer fotos) y <Path>Reply to voice messages</Path> (responder a notas de voz).</li>
            <li>En <Path>Follow-ups</Path> (seguimientos) pega las reglas del recordatorio y del cliente que no vuelve, una debajo de otra.</li>
          </Steps>
          <Copiar title="Instrucciones para la IA de tu peluquería">
            {`Eres el asistente con IA de [Salón], una [peluquería / barbería / centro de estética] en [barrio, ciudad]. Dilo en tu primer mensaje. Habla cercano y breve.
Da precios y duraciones solo de la base de conocimiento. Si el precio depende del largo o del estado del pelo, di «desde» y explica que se confirma en el salón.
Para una cita, pregunta: servicio, con quién la quiere, y qué día y franja le vienen bien. Di que [nombre] confirma la hora por este chat. Nunca la confirmes tú.
Si mandan una foto, describe el estilo que se ve y pregunta si el pelo está teñido o decolorado. No prometas que quedará igual.
Para tintes y tratamientos, recuerda que hay prueba de alergia [48 horas antes]. Si cuentan una alergia, una reacción o un embarazo, avisa a una persona del equipo.
Si piden señal, da el número de Bizum [número] y di que el equipo comprueba el pago. Nunca digas que un pago ha llegado.
Si quieren reservar por su cuenta, manda este enlace: [tu enlace de reservas, si tienes].`}
          </Copiar>
          <PruebaGratis>
            Contesta cada «¿cuánto cuesta?» sin soltar las tijeras. Wapnex es 100 % gratis para todo el equipo, sin clave de
            API de Meta y sin límite de respuestas.
          </PruebaGratis>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "Mensajes de WhatsApp para clientes de peluquería y uñas",
      content: (
        <>
          <Copiar title="Mensaje para confirmar una cita de uñas">
            {`¡Hola, [nombre]! 💅 Tu cita de [servicio] queda confirmada para el [día] a las [hora] con [profesional]. Dura unos [minutos] minutos. Si traes esmalte semipermanente de otro sitio, dímelo y reservo tiempo para retirarlo.`}
          </Copiar>
          <Copiar title="Regla del recordatorio (para Follow-ups)">
            {`Si en esta conversación hay una cita confirmada por el salón para mañana, manda entre las 11:00 y las 20:00 (hora peninsular española) un recordatorio con el servicio, el día y la hora. Pide que respondan SÍ para confirmar o CAMBIAR para mover la cita.
Si la cita no está confirmada, no mandes nada.`}
          </Copiar>
          <Copiar title="Regla para clientes que no vuelven (para Follow-ups)">
            {`Si la última cita que consta en esta conversación fue hace más de [6] semanas, manda un solo mensaje corto preguntando si quiere hora para [repasar el corte / rellenar las uñas / retocar la raíz].
No ofrezcas descuentos y no escribas a quien haya pedido que no le mandemos mensajes.`}
          </Copiar>
          <Copiar title="Mensaje para pedir una señal por Bizum">
            {`¡Hola, [nombre]! Para servicios de más de [2] horas pedimos una señal de [20] € por Bizum al [número], que se descuenta del total. Si cancelas con [24] horas de antelación, te la devolvemos. En cuanto la veamos, te confirmo la hora.`}
          </Copiar>
          <Copiar title="Mensaje para pedir una reseña">
            {`¡Gracias por venir, [nombre]! ¿Qué tal el [corte / color]? Si te ha gustado, nos ayudas mucho con una reseña aquí: [enlace de Google]. Y si algo no ha quedado como querías, dímelo por este chat y lo vemos.`}
          </Copiar>
          <Note title="Escribir a clientes tiene normas.">
            El artículo 21 de la LSSI prohíbe la publicidad por medios electrónicos que el destinatario no haya pedido o
            autorizado. Hay una excepción para tus propios clientes si ofreces servicios similares a los que ya contrataron.
            Dales siempre una forma fácil de decir que no quieren más mensajes.
          </Note>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Cuánto cuesta Booksy al mes en España?",
      a: "34,99 € + IVA con una persona incluida y 8 € + IVA por cada empleado adicional, según su web en diciembre de 2026. Un salón de tres personas paga 50,99 € + IVA al mes. Boost y los cobros con tarjeta van aparte.",
    },
    {
      q: "¿Booksy es gratis?",
      a: "Para el cliente que reserva, sí. El salón tiene 7 días de prueba gratis y después paga la suscripción mensual.",
    },
    {
      q: "¿Hay una alternativa gratis a Booksy?",
      a: "Depende de lo que uses. Para que alguien conteste el WhatsApp, dé precios, recoja citas y mande recordatorios, Wapnex es 100 % gratis. No tiene agenda con huecos en tiempo real ni Marketplace, así que no sustituye a Booksy si dependes de esas dos cosas.",
    },
    {
      q: "¿La IA apunta la cita en mi agenda?",
      a: "Recoge el servicio, el día y la franja, y te avisa. La hora la confirmas y la apuntas tú. Si tu agenda tiene API, puedes conectarla en Tools para que la IA consulte los huecos.",
    },
    {
      q: "¿Sirve para barberías, uñas y centros de estética?",
      a: "Sí. Solo cambian los servicios, los precios y las preguntas que escribes en las instrucciones.",
    },
    {
      q: "¿Entiende las fotos y las notas de voz?",
      a: "Sí. Mira la foto que manda la clienta y transcribe audios de hasta cinco minutos. Contesta por escrito.",
    },
    {
      q: "¿Necesito WhatsApp Business?",
      a: "No. Funciona con WhatsApp y con WhatsApp Business. Mantienes tu número y tus chats, y Wapnex entra como un dispositivo vinculado.",
    },
  ],
  sources: [
    { title: "Booksy Biz: precios en España (consultado el 27 de diciembre de 2026)", url: "https://biz.booksy.com/es-es/precios" },
    { title: "AEPD: resolución A/00093/2017, sobre publicidad por WhatsApp y el artículo 21 de la LSSI (PDF)", url: "https://www.aepd.es/documento/a-00093-2017.pdf" },
  ],
};
