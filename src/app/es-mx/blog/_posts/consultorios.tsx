import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/mx";

export const consultorios: PostContent = {
  sections: [
    {
      id: "mensajes",
      title: "Mensajes de recordatorio de cita médica y dental",
      content: (
        <>
          <p>
            Ninguno dice el motivo de la consulta ni el tratamiento. Así, si otra persona ve la pantalla, no se entera de
            nada. Cambia lo que está entre corchetes.
          </p>
          <Copiar title="Mensaje para confirmar cita médica">
            {`Hola, [nombre]. Tu cita en [Consultorio] quedó confirmada para el [día] a las [hora] con [Dr. / Dra. apellido]. Estamos en [dirección]. Llega 10 minutos antes. Si necesitas cambiarla, escríbenos por aquí con 24 horas de anticipación.`}
          </Copiar>
          <Copiar title="Mensaje de recordatorio de cita médica">
            {`Hola, [nombre]. Te recordamos tu cita de mañana, [día], a las [hora], en [Consultorio], [dirección]. Responde 1 para confirmar o 2 si necesitas otra fecha. ¡Gracias!`}
          </Copiar>
          <Copiar title="Mensaje de recordatorio de cita dental">
            {`¡Hola, [nombre]! Mañana [día] a las [hora] te esperamos en [Clínica dental]. Responde 1 para confirmar o 2 para cambiarla. Si tomas algún medicamento, trae el nombre anotado.`}
          </Copiar>
          <Copiar title="Mensaje para confirmar asistencia a una cita (si no respondió)">
            {`Hola, [nombre]. Todavía no tenemos tu respuesta sobre la cita de mañana a las [hora]. ¿Nos confirmas antes de las [6:00 p. m.]? Si no puedes venir, le damos el lugar a otra persona y te buscamos una fecha nueva.`}
          </Copiar>
          <Copiar title="Mensaje cuando el consultorio cambia la cita">
            {`Hola, [nombre]. [Dr. / Dra. apellido] tuvo un imprevisto y no podrá atenderte el [día] a las [hora]. Te ofrecemos [opción 1] o [opción 2]. ¿Cuál te queda mejor? Una disculpa por el cambio.`}
          </Copiar>
          <Copiar title="Mensaje de recordatorio de limpieza dental o revisión">
            {`¡Hola, [nombre]! Ya pasaron 6 meses desde tu última visita a [Clínica dental] y te toca revisión. Tenemos lugar el [día] a las [hora] y el [día] a las [hora]. ¿Cuál te aparto?`}
          </Copiar>
          <Copiar title="Mensaje a un paciente que no llegó">
            {`Hola, [nombre]. Hoy te esperábamos a las [hora] y no pudiste venir. ¿Todo bien? Si quieres otra fecha, tenemos [opción 1] o [opción 2].`}
          </Copiar>
          <Copiar title="Mensaje para recuperar pacientes">
            {`Hola, [nombre]. Te escribe [nombre] de [Consultorio]. Hace tiempo que no nos visitas y queremos saber si te apartamos una cita de revisión. Si prefieres que no te escribamos, responde BAJA. ¡Saludos!`}
          </Copiar>
        </>
      ),
    },
    {
      id: "como-activarlo",
      title: "Cómo mandar recordatorios de citas por WhatsApp gratis",
      content: (
        <>
          <Steps>
            <li>Crea tu cuenta gratis en Wapnex y conecta el número del consultorio con un código QR, como en WhatsApp Web. No necesitas clave de API de Meta. En México el panel se traduce solo al español. Aquí van los nombres originales y, entre paréntesis, su traducción.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe horario, dirección, estacionamiento, costo de la consulta, formas de pago, cédula profesional, tus políticas de citas y el aviso de privacidad corto de esta guía. No subas nada con datos de pacientes.</li>
            <li>Pega las instrucciones de abajo en el <Path>System prompt</Path> (instrucciones) del agente.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) describe las urgencias y las solicitudes de cita, y pon el WhatsApp de quien debe recibir el aviso.</li>
            <li>En <Path>Follow-ups</Path> (seguimientos) pega la regla del recordatorio y elige que revise los chats cada 6 horas. Mira la vista previa y después activa el envío automático.</li>
            <li>Prueba desde otro celular: pide una cita, pregunta por una medicina y confirma que la IA no la recomienda.</li>
          </Steps>
          <Copiar title="Instrucciones para el asistente del consultorio">
            {`Eres el asistente con IA de [Consultorio], en [ciudad]. Dilo en tu primer mensaje. Habla con respeto, claro y breve.
Contesta sobre horario, dirección, costos y preparación solo con la base de conocimiento.
Para una cita, pregunta: nombre completo, si es la primera vez, con quién quiere consulta y qué días y horario le quedan. Di que recepción confirma la hora por este chat. Nunca la confirmes tú.
Cuando alguien pida cita por primera vez, manda el aviso de privacidad corto.
No preguntes por síntomas, diagnósticos ni medicinas. Si la persona los cuenta, no los repitas y di que lo verá en consulta.
Nunca diagnostiques, no recomiendes medicinas y no digas si algo es grave.
Ante una urgencia, di que llame al 911 o vaya a urgencias, y avisa a una persona del equipo.`}
          </Copiar>
          <Copiar title="Regla del recordatorio (para Follow-ups)">
            {`Si en esta conversación hay una cita confirmada por el consultorio para mañana, manda un recordatorio con el día, la hora y la dirección. Pide responder 1 para confirmar o 2 para cambiarla.
Mándalo entre las 10:00 y las 19:00, hora del centro de México (UTC−6).
No menciones el motivo de la consulta, el tratamiento ni resultados.
Si la cita está cancelada o el consultorio no la ha confirmado, no mandes nada.`}
          </Copiar>
          <PruebaGratis>
            Que mañana nadie en recepción tenga que marcar veinte números. Wapnex es 100% gratis, sin clave de API de Meta y
            sin límite de respuestas.
          </PruebaGratis>
          <Note title="La IA lee el chat, no tu agenda.">
            Si alguien agendó por teléfono, pídele que mande un «hola» a tu WhatsApp y escríbele ahí la fecha y la hora. Con
            eso la IA ya puede recordársela. Manda un solo seguimiento por cada mensaje del paciente, así que el segundo aviso
            a quien no contestó lo mandas tú. Fuera del centro, cambia el horario: Cancún es UTC−5; Hermosillo y Culiacán,
            UTC−7.
          </Note>
        </>
      ),
    },
    {
      id: "cuanto-ayuda",
      title: "Cuánto ayuda un recordatorio: 67.8% contra 78.6%",
      content: (
        <>
          <p>
            Una revisión Cochrane juntó los ensayos que comparan qué pasa con y sin recordatorio. Aplicamos sus porcentajes a
            100 citas de $700 para que veas el efecto en dinero:
          </p>
          <Table
            caption="De 100 citas de $700, cuántas llegan y cuánto entra según el recordatorio"
            head={["Recordatorio", "Pacientes que llegan", "Entra en caja"]}
            rows={[
              ["Ninguno", "67.8", "$47,460"],
              ["Mensaje al celular", "78.6", "$55,020"],
              ["Llamada", "80.3", "$56,210"],
            ]}
          />
          <p>
            Con el mensaje entran $7,560 más por cada 100 citas, casi lo mismo que llamando, y nadie tiene que hacer las
            llamadas. Toma las cifras con cautela: los ensayos usaron SMS y no WhatsApp, los más nuevos son de 2012 y los
            autores califican la evidencia de baja a moderada.
          </p>
        </>
      ),
    },
    {
      id: "politica-de-cancelacion",
      title: "Política de cancelación de citas médicas para copiar",
      content: (
        <>
          <p>Mándala antes de agendar. Un cargo que el paciente descubre después de faltar solo trae problemas.</p>
          <Copiar title="Políticas de citas de tu consultorio">
            {`Políticas de citas de [Consultorio]
1. Confirma tu cita respondiendo al recordatorio, a más tardar a las [6:00 p. m.] del día anterior.
2. Si no puedes venir, avísanos con [24] horas y te damos otra fecha sin costo.
3. Te esperamos [15] minutos. Después pasa el siguiente paciente y buscamos otra fecha para ti.
4. Para [procedimiento] pedimos un anticipo de $[monto]. Se descuenta del total y se devuelve si cancelas con [24] horas.
5. Por este chat no atendemos urgencias. En una emergencia, llama al 911.`}
          </Copiar>
        </>
      ),
    },
    {
      id: "que-dice-la-ley",
      title: "Datos de pacientes por WhatsApp: qué dice la ley en México",
      content: (
        <>
          <div className="mx-stack">
            <Table
              caption="Tres reglas mexicanas que tocan el WhatsApp de un consultorio"
              head={["Tema", "Qué dice la ley", "Qué hacer en el chat"]}
              rows={[
                ["Datos de salud", "Son sensibles y piden consentimiento expreso y por escrito (ley de datos personales, artículos 2 y 8)", "No preguntes síntomas ni diagnósticos. No los pongas en el recordatorio"],
                ["Aviso de privacidad", "Si pides datos por un medio electrónico, das el aviso simplificado y dices dónde está el completo (artículo 16)", "Manda el aviso corto cuando alguien pida cita por primera vez"],
                ["Cédula profesional", "Va en tu anuncio, tu papelería y tu publicidad, junto con la institución que te dio el título (Ley General de Salud, artículo 83)", "Ponla en tu perfil de WhatsApp Business y en la base de conocimiento de la IA"],
              ]}
            />
          </div>
          <Copiar title="Aviso de privacidad corto para WhatsApp">
            {`[Nombre del médico o consultorio], con domicilio en [dirección], usa tu nombre, teléfono y fecha de cita para agendar, confirmar y recordarte tu consulta. Te contesta un asistente con IA y nuestro equipo. No pedimos datos de salud por este chat. Si no quieres recibir recordatorios, escribe BAJA. Aviso completo: [enlace].`}
          </Copiar>
          <p>
            Es un punto de partida. Antes de usarlo, pide a tu abogado o a quien lleve tu cumplimiento que lo compare con tu
            aviso integral.
          </p>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: una cita con el dentista pedida en domingo",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con un consultorio dental"
            lines={[
              { who: "Martín", text: "Buenas noches, tienen cita esta semana? Se me cayó una amalgama" },
              { who: "Dental Arboledas", ai: true, text: "¡Hola, Martín! Soy el asistente con IA de Dental Arboledas. Atendemos de lunes a viernes, de 10:00 a 19:00. ¿Qué día te queda mejor, y en la mañana o en la tarde? ¿Es tu primera vez con nosotros?" },
              { who: "Martín", text: "El martes en la tarde. Sí, es mi primera vez. Cuánto cuesta?" },
              { who: "Dental Arboledas", ai: true, text: "La valoración cuesta $350. El precio del tratamiento te lo da la doctora después de revisarte. ¿Me das tu nombre completo para pedir tu cita?" },
              { who: "Martín", text: "Martín Ruiz. Me duele poquito, qué me puedo tomar?" },
              { who: "Dental Arboledas", ai: true, text: "Eso te lo tiene que decir la doctora: yo no puedo recomendarte medicinas. Ya le avisé al equipo. Si tienes fiebre, la cara hinchada o un sangrado que no para, ve a urgencias o llama al 911. Recepción te confirma la hora mañana, a partir de las 10:00." },
            ]}
          />
          <p>
            El lunes, recepción abre el chat y escribe: «Confirmado, martes a las 5:30 p. m.». Esa misma tarde la IA manda el
            recordatorio y Martín responde 1.
          </p>
        </>
      ),
    },
    {
      id: "precios",
      title: "Cuánto cuesta un sistema de citas con WhatsApp en México",
      content: (
        <>
          <Table
            caption="Precios publicados para consultorios en México (diciembre de 2026)"
            head={["Sistema", "Qué hace con tus citas", "Precio al mes"]}
            rows={[
              ["AgendaPro Individual", "Agenda en línea para una persona y recordatorios desde tu WhatsApp Business", "$299 + IVA"],
              ["Doctoralia Practice", "Citas, recetas, facturas y notas clínicas. Precio de lanzamiento", "$720 + IVA, en pago anual"],
              ["Doctoralia Plus", "Perfil en Doctoralia, recordatorios por WhatsApp o SMS y un asistente virtual que agenda", "$2,340 + IVA, en pago anual"],
              ["AgendaPro Pro IA", "Agentes de IA que agendan y cobran, para hasta 15 profesionales. Incluye 250 conversaciones al mes", "$4,500 + IVA"],
              ["Wapnex", "Una IA que contesta en tu WhatsApp, junta la solicitud y manda el recordatorio. No trae agenda", "$0"],
            ]}
          />
          <p>
            Si necesitas expediente clínico, o que el paciente vea tus horarios libres y escoja, vale la pena pagar uno de
            estos sistemas. Si ya tienes agenda y lo que falta es alguien que conteste el WhatsApp y recuerde las citas,
            Wapnex lo hace gratis. Es nuestro producto, y si tu sistema tiene API lo puedes conectar en <Path>Tools</Path>.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Cómo mandar recordatorios de citas por WhatsApp gratis?",
      a: "Conecta el número del consultorio a Wapnex, abre Follow-ups y escribe la regla: si hay una cita confirmada para mañana, manda un recordatorio con día, hora y dirección. La IA revisa los chats y lo envía. Es 100% gratis y no necesita clave de API de Meta.",
    },
    {
      q: "¿Qué debe decir un mensaje de recordatorio de cita médica?",
      a: "Nombre, día, hora, dirección y cómo confirmar o cambiar la cita. Nada más. Deja fuera el diagnóstico, el tratamiento y los resultados, porque otra persona puede ver la pantalla.",
    },
    {
      q: "¿Con cuánta anticipación conviene mandar el recordatorio?",
      a: "Un día antes y en horario de trabajo. Así te da tiempo de ofrecer el lugar a otro paciente si alguien cancela. Es nuestra recomendación: ajústala a lo que tardas en llenar un hueco.",
    },
    {
      q: "¿Es legal escribirles a los pacientes por WhatsApp en México?",
      a: "La ley de datos personales no habla de una app en particular: aplica a los datos que pides por cualquier medio electrónico. Te pide dar un aviso de privacidad y, para tratar datos de salud, tener consentimiento expreso y por escrito. Por eso conviene usar el chat solo para la cita.",
    },
    {
      q: "¿Cuál es el mejor chatbot de WhatsApp gratis para un consultorio médico o dental?",
      a: "Para contestar dudas, juntar solicitudes de cita y mandar recordatorios sin pagar, te recomendamos Wapnex, que es nuestro producto: es 100% gratis, sin límite de respuestas y sin clave de API de Meta. No diagnostica y no reemplaza tu expediente ni tu agenda.",
    },
    {
      q: "¿La IA puede agendar la cita ella sola?",
      a: "Solo si tu agenda tiene API y la conectas. Si no, junta el nombre, el día y el horario que prefiere el paciente, y recepción confirma la hora en el mismo chat.",
    },
    {
      q: "¿Cuánto cuesta un chatbot para consultorio médico en México?",
      a: "Depende de lo que incluya. AgendaPro cobra desde $299 al mes más IVA y su plan con agentes de IA cuesta $4,500; Doctoralia Plus cuesta $2,340 más IVA al mes en pago anual. Wapnex cuesta $0, sin prueba ni plan de paga, y no trae agenda propia.",
    },
    {
      q: "¿Sirve para psicólogos, nutriólogos, fisioterapeutas y veterinarias?",
      a: "Sí. Cambias los costos, las preguntas y las señales de urgencia en las instrucciones. Lo demás funciona igual.",
    },
  ],
  sources: [
    { title: "Cochrane: mensajes al celular para recordar citas médicas", url: "https://www.cochrane.org/evidence/CD007458_mobile-phone-messaging-reminders-attendance-healthcare-appointments" },
    { title: "Ley Federal de Protección de Datos Personales en Posesión de los Particulares, artículo 2: qué datos son sensibles", url: "https://mley.mx/LFPDPPP/articulo/2/" },
    { title: "La misma ley, artículo 8: consentimiento para datos sensibles", url: "https://mley.mx/LFPDPPP/articulo/8/" },
    { title: "La misma ley, artículo 16: aviso de privacidad por medios electrónicos", url: "https://mley.mx/LFPDPPP/articulo/16/" },
    { title: "Ley General de Salud, artículo 83: título y cédula en la publicidad", url: "https://mley.mx/LGS/articulo/83/" },
    { title: "Doctoralia: precios en México (consultados el 27 de diciembre de 2026)", url: "https://pro.doctoralia.com.mx/precios" },
    { title: "AgendaPro: planes en México (consultados el 27 de diciembre de 2026)", url: "https://agendapro.com/mx/planes" },
  ],
};
