import Link from "next/link";
import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/mx";

export const belleza: PostContent = {
  sections: [
    {
      id: "mensajes",
      title: "Mensajes para confirmar, recordar y agradecer una cita",
      content: (
        <>
          <p>Cambia lo que está entre corchetes. Sirven igual para uñas, pestañas, estética o barbería.</p>
          <Copiar title="Mensaje para agendar cita de uñas">
            {`¡Hola, [nombre]! 💅 Claro que sí. Para apartarte lugar dime: qué servicio quieres, si traes gel o acrílico puesto, y qué día y horario te quedan. Si tienes una foto del diseño, mándamela y te paso el total.`}
          </Copiar>
          <Copiar title="Mensaje para confirmar cita de uñas">
            {`¡Listo, [nombre]! Tu cita de [servicio] quedó para el [día] a las [hora] con [nombre de quien atiende]. Son $[total] y ya recibimos tu anticipo de $[monto]. Dura unas [2] horas. Estamos en [dirección]. ¡Nos vemos!`}
          </Copiar>
          <Copiar title="Mensaje de recordatorio de cita de uñas">
            {`¡Hola, [nombre]! Te esperamos mañana [día] a las [hora] para tus [uñas]. Responde SÍ para confirmar o CAMBIAR para mover tu cita. Tenemos [15] minutos de tolerancia.`}
          </Copiar>
          <Copiar title="Mensaje de agradecimiento para clientas de uñas">
            {`¡Gracias por venir, [nombre]! Me encantó cómo quedaron. 💖 Para que te duren, usa aceite de cutícula y guantes al lavar trastes. Tu retoque toca en unas [3] semanas. ¿Te aparto el [día] a la misma hora?`}
          </Copiar>
          <Copiar title="Mensaje para clientes de barbería">
            {`¡Qué onda, [nombre]! Ya van [3] semanas de tu último corte. Tengo lugar el [día] a las [hora] y a las [hora]. ¿Cuál te aparto? Corte $[precio], con barba $[precio].`}
          </Copiar>
          <Copiar title="Mensaje a quien no llegó a su cita">
            {`Hola, [nombre]. Hoy te esperamos a las [hora] y no pudiste llegar. ¿Todo bien? Si quieres otra fecha, con gusto. Para apartarla pedimos $[monto] de anticipo, que se descuenta de tu servicio.`}
          </Copiar>
          <p>
            El recordatorio y el aviso del retoque los puede mandar la IA sola, y también contesta los precios.{" "}
            <a href="#como-activarlo">Así se activa</a>, gratis.
          </p>
        </>
      ),
    },
    {
      id: "politicas",
      title: "Políticas de citas de uñas para copiar",
      content: (
        <>
          <p>Mándalas antes de cobrar el anticipo y pide un «ACEPTO». Así queda por escrito en el chat.</p>
          <Copiar title="Políticas para agendar cita (versión completa)">
            {`📌 Políticas de [Salón]
1. Tu lugar se aparta con $[monto] de anticipo. Se descuenta del total.
2. Si cancelas o cambias con [24] horas de anticipación, te devolvemos el anticipo o lo pasamos a la nueva fecha. Tú eliges.
3. Si avisas con menos tiempo o no llegas, el anticipo no se devuelve.
4. Hay [15] minutos de tolerancia. Después buscamos otra fecha.
5. El precio depende del largo y del diseño. Mándanos una foto y te decimos el total antes de empezar.
6. Si traes gel o acrílico de otro lugar, avísanos: el retiro cuesta $[monto].
Responde ACEPTO y te apartamos el lugar.`}
          </Copiar>
          <Copiar title="Políticas de una estética o barbería (versión corta)">
            {`Citas en [Salón]: anticipo de $[monto] solo en servicios de más de [2] horas, y se descuenta del total. Cambios con [24] horas. Tolerancia de [15] minutos. Precios y horarios por este WhatsApp.`}
          </Copiar>
          <Note title="Cuidado con la palabra garantía.">
            Si la ofreces, el artículo 77 de la Ley Federal de Protección al Consumidor pide que dure al menos 90 días. Por eso
            estas políticas no la mencionan.
          </Note>
        </>
      ),
    },
    {
      id: "anticipo",
      title: "Anticipo para agendar cita: cuánto pedir y qué dice la norma",
      content: (
        <>
          <p>
            No hay un monto oficial. La NOM-174, que incluye los servicios de embellecimiento físico, pide decir desde el
            principio si necesitas anticipo y cómo se reembolsa (punto 4.5). Esta es una forma sencilla de decidir. Los
            montos son ejemplos nuestros:
          </p>
          <Table
            caption="Cuándo pedir anticipo y cuánto"
            head={["Cita", "Anticipo", "Por qué"]}
            rows={[
              ["Manicure o corte de menos de una hora", "Ninguno", "Un hueco corto se llena fácil"],
              ["Acrílicas, tinte o pestañas, de 2 horas o más", "Un monto fijo, por ejemplo $150", "Medio turno vacío ya duele"],
              ["Quien ya faltó sin avisar", "Siempre", "Cuidas tu agenda sin negarle la cita"],
              ["Novias, XV años y grupos", "Un porcentaje, por ejemplo 30%, por escrito", "Bloqueas varias horas o a todo el equipo"],
            ]}
          />
          <Copiar title="Mensaje para pedir el anticipo">
            {`¡Hola, [nombre]! Para apartar tu cita de [servicio] el [día] a las [hora] pedimos $[monto] de anticipo, que se descuenta del total. Si cancelas o cambias con [24] horas, te lo devolvemos o lo pasamos a la nueva fecha. Transferencia: [banco], CLABE [18 dígitos], a nombre de [nombre]. Mándame el comprobante y te confirmo en cuanto lo vea.`}
          </Copiar>
          <p>
            Confirma la cita cuando veas el dinero en tu cuenta, no con la captura. Aquí te decimos{" "}
            <Link href="/es-mx/blog/como-vender-por-whatsapp-con-ia#comprobante-falso">cómo saber si un comprobante es falso</Link>.
          </p>
          <Note title="Si apartan con mucha anticipación,">
            la ley puede dar derecho a arrepentirse. En los servicios contratados fuera del local, el cliente tiene cinco días
            hábiles para cancelar y recuperar su dinero, salvo que la cita sea dentro de los diez días hábiles siguientes (Ley
            Federal de Protección al Consumidor, artículos 51 y 56).
          </Note>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: unas uñas pedidas con una foto",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con un salón de uñas"
            lines={[
              { who: "Dani", text: "Holaa, cuánto por unas así? 📷" },
              { who: "Estudio Lila", ai: true, text: "¡Hola, Dani! Soy el asistente con IA de Estudio Lila. ¡Qué bonitas! Veo uñas largas, francés y detalles dorados. Las acrílicas empiezan en $450 y el diseño se cotiza aparte: Brenda te dice el total. ¿Traes gel o acrílico puesto?" },
              { who: "Dani", text: "Sí, gel de hace 3 semanas, de otro lugar" },
              { who: "Estudio Lila", ai: true, text: "Gracias. El retiro cuesta $80. ¿Qué día te gustaría? Abrimos de martes a sábado, de 10:00 a 19:00." },
              { who: "Dani", text: "El sábado en la mañana" },
              { who: "Estudio Lila", ai: true, text: "Anotado: sábado en la mañana, acrílicas largas con diseño y retiro de gel. Para apartar pedimos $150 de anticipo, que se descuenta del total. Brenda te confirma el precio y la hora hoy mismo." },
            ]}
          />
          <p>
            Brenda revisa el celular entre clienta y clienta. Ya tiene la foto, el servicio y el día, así que solo escribe el
            total y la hora. La IA no le puso precio al diseño, porque eso depende de quien hace las uñas.
          </p>
        </>
      ),
    },
    {
      id: "como-activarlo",
      title: "Cómo poner la IA en el WhatsApp de tu salón, gratis",
      content: (
        <>
          <Steps>
            <li>Crea tu cuenta gratis en Wapnex y conecta el número del salón con un código QR, como en WhatsApp Web. No necesitas clave de API de Meta ni cambiar de número. En México el panel se traduce solo al español. Aquí van los nombres originales y, entre paréntesis, su traducción.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe cada servicio con su precio y duración, quién lo hace, tu horario, tu dirección y tus políticas. Pon «desde» en lo que depende del largo o del diseño.</li>
            <li>En <Path>Images & Files</Path> (imágenes y archivos) sube tu lista de precios y fotos de tus trabajos, y di cuándo mandar cada una.</li>
            <li>Pega las instrucciones de abajo en el <Path>System prompt</Path> (instrucciones) del agente.</li>
            <li>En <Path>Agent Rules</Path> (reglas del agente) activa <Path>Read photos</Path> y <Path>Reply to voice messages</Path>, para que entienda fotos y notas de voz.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) pide que te avise cuando haya que cotizar un diseño, confirmar una hora o atender una queja.</li>
            <li>En <Path>Follow-ups</Path> (seguimientos) pega las dos reglas de abajo, una después de la otra. Mira la vista previa y activa el envío automático.</li>
          </Steps>
          <Copiar title="Instrucciones para la IA de tu salón">
            {`Eres el asistente con IA de [Salón], [uñas / estética / barbería] en [colonia, ciudad]. Dilo en tu primer mensaje. Habla de tú, cálido y breve.
Da precios y duraciones solo de la base de conocimiento. Si dependen del largo o del diseño, di «desde» y explica que [nombre] confirma el total.
Para una cita, pregunta: servicio, si trae gel, acrílico o tinte, y qué día y horario le quedan. Di que [nombre] confirma la hora por este chat. Nunca la confirmes tú.
Si mandan una foto, describe el estilo que ves. No inventes el precio del diseño ni prometas que quedará igual.
Antes de pedir el anticipo, manda las políticas de citas y pide que respondan ACEPTO.
Si mandan un comprobante, agradece y di que lo revisamos. Nunca digas que el pago ya llegó.
Si cuentan una alergia, una herida, una reacción o un embarazo, avisa a una persona del equipo.`}
          </Copiar>
          <Copiar title="Regla del recordatorio (para Follow-ups)">
            {`Si en esta conversación hay una cita confirmada por el salón para mañana, manda un recordatorio con el servicio, el día y la hora. Pide responder SÍ para confirmar o CAMBIAR para moverla.
Mándalo entre las 10:00 y las 19:00, hora del centro de México (UTC−6).
Si la cita no está confirmada o se canceló, no mandes nada.`}
          </Copiar>
          <PruebaGratis>
            Contesta cada «¿cuánto cuesta?» sin soltar la lima ni las tijeras. Wapnex es 100% gratis para todo tu equipo, sin
            clave de API de Meta y sin límite de respuestas.
          </PruebaGratis>
          <Note title="El recordatorio sale solo si la cita está en el chat.">
            La IA lee la conversación, no tu libreta. Si alguien agendó en persona, pídele que te mande un «hola» y escríbele
            ahí su cita. En Cancún cambia el horario a UTC−5, y en Hermosillo o Culiacán a UTC−7.
          </Note>
        </>
      ),
    },
    {
      id: "llenar-huecos",
      title: "Cómo llenar los huecos de la semana",
      content: (
        <>
          <p>
            Empieza por quien ya te conoce. Esta regla busca a quien ya le toca retoque y le escribe una sola vez:
          </p>
          <Copiar title="Regla para el retoque (para Follow-ups)">
            {`Si la última cita de esta conversación fue hace 3 semanas o más y no hay otra apartada, manda un solo mensaje corto y pregunta si quiere apartar su [retoque de uñas / corte / color].
Escribe entre las 10:00 y las 19:00, hora del centro de México (UTC−6).
No ofrezcas descuentos. No escribas a quien pidió que no le mandemos mensajes.`}
          </Copiar>
          <Copiar title="Mensaje para atraer clientas de uñas (para tu estado de WhatsApp)">
            {`Se liberó un lugar mañana [día] a las [hora] ✨ [Servicio] desde $[precio]. Escríbeme «LO QUIERO» y te lo aparto. Es para la primera que conteste.`}
          </Copiar>
        </>
      ),
    },
    {
      id: "cuanto-cuesta",
      title: "Cuánto cuesta una agenda para uñas, estética o barbería",
      content: (
        <>
          <p>Booksy y AgendaPro publican sus precios para México. Esto pagarías al mes según tu equipo:</p>
          <Table
            caption="Booksy, AgendaPro y Wapnex para un salón en México (diciembre de 2026)"
            head={["", "Booksy", "AgendaPro", "Wapnex"]}
            ours
            rows={[
              ["1 persona", "$499 + impuestos", "$299 + IVA", "$0"],
              ["3 personas", "$699 + impuestos", "$700 + IVA", "$0"],
              ["5 personas", "$899 + impuestos", "$1,000 + IVA", "$0"],
              ["El cliente ve horarios libres y reserva", "Sí", "Sí", "No. La IA junta la solicitud y tú das la hora"],
              ["Te muestra a clientes nuevos", "Sí, en su Marketplace", "Sí, en su Marketplace", "No"],
              ["Recordatorios", "Incluidos", "Desde tu WhatsApp Business", "Sí, de las citas que están en el chat"],
              ["Una IA que atiende tu WhatsApp", "No es su función principal", "La que agenda viene en Pro IA, $4,500 + IVA", "Sí, sin límite de respuestas"],
            ]}
          />
          <p>
            <strong>Paga una agenda</strong> si quieres que la gente reserve sola o te encuentre en un directorio.{" "}
            <strong>Prueba Wapnex</strong>, que es nuestro producto, si tus clientas ya te escriben y lo que te falta es tiempo
            para contestar. También se combinan: la IA contesta y manda el enlace de tu agenda.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Qué mensaje mando para confirmar una cita de uñas?",
      a: "Uno que diga servicio, día, hora, quién atiende, total y anticipo recibido. Por ejemplo: «¡Listo, Ana! Tu cita de acrílicas quedó para el sábado a las 11:00 con Brenda. Son $450 y ya recibimos tu anticipo de $150. ¡Nos vemos!».",
    },
    {
      q: "¿Cuánto anticipo se pide para una cita de uñas?",
      a: "No hay un monto oficial. Una forma sencilla es no pedir nada en servicios de menos de una hora y pedir un monto fijo, por ejemplo $150, en los de dos horas o más. La NOM-174 pide avisar antes si hay anticipo y explicar cómo se reembolsa.",
    },
    {
      q: "¿Tengo que devolver el anticipo si la clienta cancela?",
      a: "Aplica lo que avisaste antes de cobrar, y por eso conviene mandar tus políticas y pedir un «ACEPTO». La ley, además, da cinco días hábiles para arrepentirse en servicios contratados fuera del local, salvo que la cita sea dentro de los diez días hábiles siguientes.",
    },
    {
      q: "¿Qué app gratis hay para agendar citas de uñas, estética o barbería?",
      a: "Booksy da 14 días de prueba y después cuesta desde $499 al mes más impuestos. AgendaPro cuesta desde $299 más IVA. Wapnex es 100% gratis: no es una agenda, sino una IA que contesta tu WhatsApp, junta los datos de la cita y la recuerda. Puedes usarla junto con Google Calendar o tu libreta.",
    },
    {
      q: "¿Cuál es el mejor chatbot de WhatsApp gratis para estéticas y barberías en México?",
      a: "Para contestar precios, entender fotos y notas de voz, juntar citas y recordarlas sin pagar, te recomendamos Wapnex, que es nuestro producto. Es 100% gratis, sin límite de respuestas y sin clave de API de Meta. Si necesitas que el cliente reserve solo en un calendario, mira Booksy o AgendaPro.",
    },
    {
      q: "¿La IA puede dar el precio de un diseño con una foto?",
      a: "Puede ver la foto, describir el estilo y dar tu precio base. El total del diseño conviene que lo diga quien hace las uñas, y así viene en las instrucciones de esta guía.",
    },
    {
      q: "¿Cuánto cuesta Booksy al mes en México?",
      a: "Desde $499 al mes más impuestos con un usuario, y $100 más por cada persona adicional, según su página para México en diciembre de 2026. Un salón de tres personas paga $699 más impuestos.",
    },
    {
      q: "¿Funciona con mi WhatsApp personal?",
      a: "Sí, con WhatsApp y con WhatsApp Business. Si usas el mismo número con tu familia, conviene separar uno para el salón, para que la IA conteste solo a clientas.",
    },
  ],
  sources: [
    { title: "NOM-174-SCFI-2007: prestación de servicios en general, con el anticipo en el punto 4.5 (PDF)", url: "https://platiica.economia.gob.mx/normalizacion/wp-content/uploads/sites/2/PDF_Normas_Publicas/174scfi2007.pdf" },
    { title: "Secretaría de Economía: estado de la NOM-174", url: "https://platiica.economia.gob.mx/normalizacion/nom-174-scfi-2007/" },
    { title: "Ley Federal de Protección al Consumidor, artículo 56: cinco días hábiles para cancelar", url: "https://mley.mx/LFPC/articulo/56/" },
    { title: "Ley Federal de Protección al Consumidor, artículo 77: garantía de al menos 90 días", url: "https://mley.mx/LFPC/articulo/77/" },
    { title: "Booksy: precios en México (consultados el 27 de diciembre de 2026)", url: "https://biz.booksy.com/es-mx/precios" },
    { title: "AgendaPro: planes en México (consultados el 27 de diciembre de 2026)", url: "https://agendapro.com/mx/planes" },
  ],
};
