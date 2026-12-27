import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/es";

export const apartamentos: PostContent = {
  sections: [
    {
      id: "que-responde",
      title: "Qué responde la IA y qué te deja a ti",
      content: (
        <>
          <p>
            España recibió 96,8 millones de turistas internacionales en 2025, un récord, y en mayo de 2026 tenía 341.001
            viviendas turísticas con 1,7 millones de plazas, según el INE. Muchos huéspedes no hablan español, llegan tarde y
            preguntan lo mismo que el anterior. Eso es justo lo que una IA hace bien.
          </p>
          <Table
            caption="Reparto entre la IA y el anfitrión, según el momento de la estancia"
            head={["Momento", "La IA", "Tú"]}
            rows={[
              ["Días antes", "Explica cómo llegar, dónde aparcar y a qué hora se entra", "Confirmas una entrada temprana"],
              ["Llegada", "Repite las instrucciones paso a paso, con fotos", "Das el código de la puerta"],
              ["Estancia", "Wifi, basura, lavadora, normas, supermercado y playa", "Averías, ruidos y vecinos"],
              ["Salida", "Recuerda la hora y qué hacer con las llaves", "Objetos olvidados y fianza"],
              ["Después", "Contesta dudas sobre facturas o próximas fechas", "Precio y nueva reserva"],
            ]}
          />
        </>
      ),
    },
    {
      id: "airbnb-y-whatsapp",
      title: "¿Se puede usar WhatsApp con huéspedes de Airbnb?",
      content: (
        <>
          <p>
            Después de reservar, sí. Antes, no. La política de Airbnb no permite «proponer comunicarse fuera de la plataforma
            antes de reservar», y tampoco ofrecer descuentos por reservar fuera o alargar fuera una estancia que empezó allí.
          </p>
          <ul>
            <li><strong>Consulta en Airbnb:</strong> contesta en el chat de Airbnb.</li>
            <li><strong>Reserva confirmada en Airbnb:</strong> puedes dar tu WhatsApp para la llegada y la estancia. Los cobros y los cambios de noches siguen en Airbnb.</li>
            <li><strong>Reserva directa, desde tu web, tu cartel o un huésped que te conoce:</strong> todo puede ir por WhatsApp.</li>
          </ul>
          <Note title="Wapnex no se conecta con Airbnb ni con Booking.">
            La IA contesta en tu WhatsApp. Para mensajes programados dentro de Airbnb, usa los de la propia plataforma. Si
            alquilas en otra web, mira también sus normas sobre contacto.
          </Note>
        </>
      ),
    },
    {
      id: "foto-del-dni",
      title: "No pidas la foto del DNI por WhatsApp",
      content: (
        <>
          <p>
            Es una costumbre muy extendida, y la Agencia Española de Protección de Datos la rechazó en una nota del 17 de
            junio de 2025:
          </p>
          <p className="post-quote">
            «Solicitar una copia del Documento Nacional de Identidad o del Pasaporte vulnera el principio de minimización de
            datos, establecido en el artículo 5.1.c) del RGPD, y supone un tratamiento excesivo de datos.»
          </p>
          <p>
            La AEPD añade que el DNI ni siquiera contiene todos los datos que pide el Real Decreto 933/2021, así que la foto
            tampoco te sirve para cumplir. Lo que sí propone:
          </p>
          <Table
            caption="Cómo recoger los datos del registro de viajeros, según la nota de la AEPD"
            head={["Situación", "Qué hacer"]}
            rows={[
              ["Recoger los datos", "Un formulario, en línea o en persona, solo con lo que exige la norma"],
              ["Comprobarlos en persona", "Mirar el documento, sin fotografiarlo"],
              ["Comprobarlos a distancia", "Certificado digital, datos del medio de pago o un código enviado al teléfono o al correo"],
            ]}
          />
          <p>
            La IA solo tiene que mandar el enlace a tu formulario. El Ministerio del Interior recibe los datos en SES.HOSPEDAJES,
            y los partes los firman los mayores de 14 años. Quien alquila de forma no profesional queda exento de llevar el
            registro y conservarlo, pero no de comunicar los datos.
          </p>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: una huésped inglesa a la 1:12 de la madrugada",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con un apartamento turístico"
            lines={[
              { who: "Emma", text: "Hi! We just landed late, where can we park near the flat?" },
              { who: "Apartamentos Cala Blanca", ai: true, text: "Hi Emma! I'm the AI assistant for Cala Blanca. The closest car park is Parking Puerto, 200 m from the flat, open 24 hours, €18 a day. Street parking in white bays is free, but it's hard to find a space in summer. Do you want the location?" },
              { who: "Emma", text: "yes please. And what's the door code?" },
              { who: "Apartamentos Cala Blanca", ai: true, text: "Here it is: [Google Maps link]. For safety I can't give out the door code. Sergio sent it to you this afternoon in this chat, and I'm letting him know now in case you can't find it." },
            ]}
          />
          <p>
            Sergio escribió las instrucciones en español. La IA ha contestado en inglés, no ha dado el código y le ha avisado
            por si hace falta.
          </p>
        </>
      ),
    },
    {
      id: "como-montarlo",
      title: "Cómo montar la IA de tu alojamiento, gratis",
      content: (
        <>
          <Steps>
            <li>Crea una cuenta gratis en Wapnex y conecta el número con el que hablas con los huéspedes, leyendo el código QR como en WhatsApp Web. No necesitas una clave de API de Meta.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe la guía de cada apartamento: cómo llegar, aparcamiento, horas de entrada y salida, wifi, electrodomésticos, basura, normas, supermercado, médico y transporte. Con escribirla en español basta.</li>
            <li>No metas ahí el código de la puerta ni el del cajetín. La IA contesta a cualquiera que escriba al número, no solo a tus huéspedes.</li>
            <li>En <Path>Images & Files</Path> (imágenes y archivos) sube fotos del portal, del cajetín cerrado, del cuadro eléctrico y del plano del aparcamiento.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) describe lo urgente: no pueden entrar, fuga de agua, sin luz, ruidos, accidente. Pon el móvil de guardia.</li>
            <li>Escríbele en inglés, francés o alemán desde otro teléfono y revisa las respuestas.</li>
          </Steps>
          <Copiar title="Instrucciones para la IA de apartamentos turísticos">
            {`Eres el asistente con IA de [Alojamiento], en [ciudad]. Dilo en tu primer mensaje. Contesta siempre en el idioma del huésped.
Tenemos estos apartamentos: [nombre 1, dirección], [nombre 2, dirección]. Si no sabes en cuál está, pregúntalo antes de dar indicaciones.
Usa solo la guía de la base de conocimiento. Si no está ahí, di que lo consultas con [anfitrión].
Nunca des códigos de puertas o cajetines y nunca digas si una persona está alojada. Si los piden, avisa a [anfitrión].
Nunca pidas una foto o copia del DNI o del pasaporte. Para el registro de viajeros, manda este formulario: [enlace].
Entrada desde las [16:00], salida hasta las [11:00]. Si piden otra hora, di que [anfitrión] lo confirma.
Si no pueden entrar, hay una fuga, no hay luz o hay ruidos, avisa a una persona. Si hay peligro, da el 112.
No prometas reembolsos ni descuentos.`}
          </Copiar>
          <PruebaGratis>
            Duerme mientras tus huéspedes encuentran el aparcamiento. Wapnex es 100 % gratis para todos tus apartamentos, sin
            clave de API de Meta y sin límite de respuestas.
          </PruebaGratis>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "Mensajes para huéspedes: bienvenida, entrada y salida",
      content: (
        <>
          <p>Valen para WhatsApp y para los mensajes programados de Airbnb. Los dos primeros van también en inglés.</p>
          <Copiar title="Mensaje de bienvenida para huéspedes">
            {`¡Hola, [nombre]! Soy [anfitrión], de [Alojamiento]. Gracias por tu reserva del [fecha] al [fecha]. La entrada es a partir de las [16:00]. ¿A qué hora crees que llegarás? Por este chat puedes preguntar lo que quieras a cualquier hora: contesta nuestro asistente con IA, y yo me ocupo de lo demás.`}
          </Copiar>
          <Copiar title="Mensaje de bienvenida en inglés">
            {`Hi [name]! I'm [host] from [property]. Thanks for booking with us from [date] to [date]. Check-in starts at [4 pm]. What time do you expect to arrive? You can ask anything in this chat at any time: our AI assistant replies, and I take care of the rest.`}
          </Copiar>
          <Copiar title="Mensaje con el registro de viajeros">
            {`Hola, [nombre]. En España los alojamientos tenemos que comunicar los datos de los viajeros. Rellena este formulario antes de llegar, son dos minutos: [enlace]. No hace falta que mandes ninguna foto del DNI o del pasaporte.`}
          </Copiar>
          <Copiar title="Mensaje de registro de viajeros en inglés">
            {`Hi [name]. By law, places to stay in Spain have to report their guests' details. Please fill in this form before you arrive, it takes two minutes: [link]. You don't need to send a photo of your ID or passport.`}
          </Copiar>
          <Copiar title="Mensaje de check-out">
            {`¡Buenos días, [nombre]! Mañana la salida es hasta las [11:00]. Solo te pedimos tres cosas: baja la basura, apaga el aire y deja las llaves en [lugar]. Si necesitas guardar las maletas, dínoslo hoy. ¡Buen viaje!`}
          </Copiar>
          <Copiar title="Regla para recordar la entrada (para Follow-ups)">
            {`Si en esta conversación consta una reserva con entrada mañana, manda entre las 10:00 y las 20:00 (hora peninsular española) un mensaje en el idioma del huésped con la hora de entrada y cómo llegar, y pregunta a qué hora llega si aún no lo ha dicho.
No incluyas códigos de acceso.`}
          </Copiar>
          <Note title="La regla necesita que el huésped haya escrito.">
            La IA solo hace seguimiento en chats donde el huésped ya ha contestado alguna vez. Por eso la bienvenida termina
            con una pregunta.
          </Note>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Qué IA puedo usar para responder a huéspedes de apartamentos turísticos?",
      a: "Para WhatsApp, Wapnex es 100 % gratis: conectas tu número con un código QR, escribes la guía del apartamento y la IA contesta en el idioma del huésped. Si solo quieres contestar dentro de Airbnb o Booking, necesitas una herramienta que se conecte a esas plataformas.",
    },
    {
      q: "¿Puedo pedir el DNI por WhatsApp a mis huéspedes?",
      a: "No pidas una foto o copia. La AEPD dice que solicitar una copia del DNI o del pasaporte vulnera el principio de minimización de datos. Recoge los datos que exige el Real Decreto 933/2021 con un formulario y comprueba la identidad sin guardar el documento.",
    },
    {
      q: "¿Airbnb deja hablar por WhatsApp con los huéspedes?",
      a: "Antes de la reserva, no: su política exige que todas las comunicaciones previas se hagan en Airbnb. Con la reserva confirmada puedes usar WhatsApp para la llegada y la estancia, pero los pagos y los cambios de la reserva siguen en Airbnb.",
    },
    {
      q: "¿En qué idiomas contesta?",
      a: "En el idioma en que escribe cada huésped, por ejemplo inglés, francés, alemán, italiano o portugués. Tú escribes la información una sola vez, en español.",
    },
    {
      q: "¿Es seguro que la IA dé el código de la puerta?",
      a: "No lo recomendamos. Cualquiera que tenga el número puede escribir. Deja el código fuera de la base de conocimiento y mándalo tú al huésped.",
    },
    {
      q: "¿Sirve para hoteles, hostales y casas rurales?",
      a: "Sí. Funciona igual para cualquier alojamiento que atienda por WhatsApp. Para varios edificios puedes usar un número y un asistente para cada uno.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Con Wapnex, nada. Es 100 % gratis, sin prueba, sin plan de pago, sin clave de API de Meta y sin límite de respuestas.",
    },
  ],
  sources: [
    { title: "INE: turistas internacionales, diciembre y año 2025 (3 de febrero de 2026)", url: "https://www.ine.es/dyngs/Prensa/FRONTUR1225.htm" },
    { title: "INE: viviendas turísticas en España, mayo de 2026 (estadística experimental, tabla 39364)", url: "https://www.ine.es/jaxiT3/Tabla.htm?t=39364" },
    { title: "AEPD: nota sobre las copias de documentos de identidad en hospedajes (17 de junio de 2025, PDF)", url: "https://www.aepd.es/guias/nota-aepd-registro-hospedajes.pdf" },
    { title: "Ministerio del Interior: partes de entrada y registro documental", url: "https://www.interior.gob.es/opencms/es/servicios-al-ciudadano/hospedajes-y-alquiler-de-vehiculos/partes-de-entrada-y-obligaciones-de-registro-documental/index.html" },
    { title: "Airbnb: política sobre comunicaciones y pagos fuera de la plataforma", url: "https://www.airbnb.es/help/article/2799" },
  ],
};
