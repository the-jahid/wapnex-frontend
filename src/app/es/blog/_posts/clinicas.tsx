import { NoShowCalculator } from "../_parts/calculators";
import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/es";

export const clinicas: PostContent = {
  sections: [
    {
      id: "que-dice-la-aepd",
      title: "Qué dice la AEPD sobre dar citas por WhatsApp",
      content: (
        <>
          <p>
            La Agencia Española de Protección de Datos responde a esta pregunta en su guía para profesionales del sector
            sanitario. Dice que la clínica puede usar el número de teléfono del paciente
          </p>
          <p className="post-quote">
            «para notificarle o recordarle alguna cita u otra particularidad, siendo indiferente cuál sea la aplicación
            concreta utilizada, siempre que sea a través del teléfono (mediante una llamada o un mensaje de texto o
            instantáneo) y tal comunicación no llegue simultáneamente a personas no autorizadas»
          </p>
          <p>
            La misma guía pone el límite: por estos canales se revela «la mínima información necesaria», hay que ofrecer
            siempre otra forma de contacto, y la mensajería probablemente no es aconsejable cuando se trata de datos sensibles.
          </p>
          <Table
            caption="Qué mandar por WhatsApp desde una clínica y qué no"
            head={["Mensaje", "¿Por WhatsApp?", "Por qué"]}
            rows={[
              ["Recordar día, hora y dirección de la cita", "Sí", "La guía lo admite de forma expresa"],
              ["Horario, tarifas, seguros con los que trabajas, cómo llegar", "Sí", "No son datos del paciente"],
              ["Escribir el tratamiento o el motivo en el recordatorio", "Mejor no", "Revela más de lo necesario"],
              ["Informes, radiografías, análisis", "No", "Son datos de salud: usa el portal del paciente o entrégalos en consulta"],
              ["Un grupo de WhatsApp con pacientes", "No", "El mensaje llega a personas no autorizadas"],
              ["Decir si un síntoma es grave", "No", "Lo valora un profesional"],
            ]}
          />
          <Note title="La guía está en revisión.">
            El documento es de junio de 2022, con última revisión en octubre de 2024, y en diciembre de 2026 la AEPD lo
            muestra con la marca «En revisión». Los criterios pueden cambiar: consúltalo antes de decidir.
          </Note>
        </>
      ),
    },
    {
      id: "cuanto-ayuda-un-recordatorio",
      title: "Cuánto ayuda un recordatorio de cita",
      content: (
        <>
          <p>
            Los porcentajes de ausencias en clínicas españolas que circulan en blogs no citan ningún estudio. El mejor dato que
            hemos encontrado es una revisión Cochrane de 2013, con ocho ensayos y 6.615 participantes:
          </p>
          <Table
            caption="Pacientes que acuden a la cita según el recordatorio (Cochrane, 2013)"
            head={["Recordatorio", "Acuden", "No acuden"]}
            rows={[
              ["Ninguno", "67,8 %", "32,2 %"],
              ["Mensaje al móvil", "78,6 %", "21,4 %"],
              ["Llamada de teléfono", "80,3 %", "19,7 %"],
            ]}
          />
          <p>
            Un mensaje funciona casi igual que una llamada, y nadie tiene que hacerla. Los ensayos usaron mensajes de texto,
            no WhatsApp, y los autores califican la evidencia de baja a moderada. Aun así, pasar del 32,2 % al 21,4 % es
            perder un tercio menos de citas. Calcula lo que supone en la tuya:
          </p>
          <NoShowCalculator what="Citas" count="300" missed="10" value="60" valueLabel="Lo que factura una cita (€)" saved="33" />
          <p>Los números de partida son un ejemplo, no una media del sector. Cámbialos por los de tu agenda.</p>
        </>
      ),
    },
    {
      id: "que-hace-en-cada-clinica",
      title: "Qué puede hacer la IA en cada tipo de clínica",
      content: (
        <Table
          caption="Tareas de la IA de WhatsApp por tipo de clínica"
          head={["Clínica", "Preguntas que resuelve", "Cuándo avisa a una persona"]}
          rows={[
            ["Dental", "Precio de una limpieza, primera visita, financiación, seguros", "Dolor fuerte, golpe, sangrado o hinchazón"],
            ["Fisioterapia", "Duración y precio de la sesión, bonos, qué ropa llevar", "Dolor repentino, pérdida de fuerza, tras una operación"],
            ["Medicina estética", "Precio orientativo, preparación, número de sesiones", "Embarazo, alergias, reacción después de un tratamiento"],
            ["Psicología", "Modalidad en línea o presencial, tarifas, disponibilidad", "Cualquier señal de crisis: teléfono 024 o 112"],
            ["Veterinaria", "Vacunas, precio de consulta, horario de urgencias", "Intoxicación, atropello o dificultad para respirar"],
          ]}
        />
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: pedir cita con el fisio un domingo",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con una clínica de fisioterapia"
            lines={[
              { who: "Javier", text: "Buenas, cuánto cuesta una sesión y qué huecos hay esta semana?" },
              { who: "Clínica Movent", ai: true, text: "¡Hola, Javier! Soy el asistente con IA de la clínica. La sesión de 50 minutos cuesta 45 €, y el bono de cinco, 200 €. ¿Es tu primera visita?" },
              { who: "Javier", text: "Sí. Mejor por la tarde" },
              { who: "Clínica Movent", ai: true, text: "Perfecto. Atendemos por la tarde de lunes a jueves, de 16:00 a 20:30. ¿Qué día te viene mejor? Recepción te confirma la hora exacta mañana a partir de las 9:00." },
              { who: "Javier", text: "El martes o el miércoles. Llevo ropa de deporte?" },
              { who: "Clínica Movent", ai: true, text: "Sí, ropa cómoda. Apunto martes o miércoles por la tarde a nombre de Javier. No hace falta que me cuentes la lesión por aquí: lo veis en consulta. Si prefieres llamar, estamos en el 910 000 000." },
            ]}
          />
          <p>
            Recepción recibe el aviso, mira la agenda y confirma la hora. La IA no ha pedido datos de salud y ha dado otra
            vía de contacto, como pide la AEPD.
          </p>
        </>
      ),
    },
    {
      id: "como-montarlo",
      title: "Cómo montar el chatbot de tu clínica, gratis",
      content: (
        <>
          <Steps>
            <li>Crea una cuenta gratis en Wapnex y conecta el número de recepción con el código QR, como en WhatsApp Web. No necesitas una clave de API de Meta. Si por ese número ya circulan informes o fotos de pacientes, usa uno distinto solo para citas.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe horario, dirección, profesionales, tarifas, seguros, preparación de cada visita y cómo se cancela. No subas nada con datos de pacientes.</li>
            <li>Pega las instrucciones de abajo en el <Path>System prompt</Path> (instrucciones) del agente.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) describe las urgencias y pon el WhatsApp de quien debe recibir el aviso.</li>
            <li>En <Path>Follow-ups</Path> (seguimientos) pega la regla del recordatorio y revisa la vista previa antes de activar el envío automático.</li>
            <li>Escríbele desde tu móvil como si fueras un paciente, también con una pregunta médica, y comprueba que te deriva.</li>
          </Steps>
          <Copiar title="Instrucciones para el asistente de la clínica">
            {`Eres el asistente con IA de [Clínica], en [ciudad]. Dilo en tu primer mensaje y da el teléfono [teléfono] como alternativa.
Resuelve dudas de horario, tarifas, seguros, dirección y preparación, solo con la base de conocimiento.
Para pedir cita, pregunta: nombre, si es la primera visita, con qué profesional o servicio, y qué días y franja le vienen bien. Di que recepción confirma la hora. Nunca la confirmes tú.
No preguntes por síntomas, diagnósticos, medicación ni número de historia. Si la persona los cuenta, no los repitas: di que lo verá en consulta.
Nunca diagnostiques, no recomiendes medicamentos y no digas si algo es grave.
No pidas informes, radiografías ni fotos. Si alguien quiere mandarlos, explica que se entregan en [portal del paciente / consulta].
Si hay una urgencia, da el 112 y avisa a una persona del equipo.`}
          </Copiar>
          <PruebaGratis>
            Que ningún paciente espere hasta el lunes para saber un precio o pedir hora. Wapnex es 100 % gratis, sin clave de
            API de Meta y sin límite de respuestas.
          </PruebaGratis>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "Mensajes para confirmar y recordar citas",
      content: (
        <>
          <p>Ninguno menciona el tratamiento. Así cumplen con revelar lo mínimo si otra persona ve la pantalla.</p>
          <Copiar title="Regla del recordatorio (para Follow-ups)">
            {`Si en esta conversación hay una cita confirmada por la clínica para mañana, manda entre las 10:00 y las 19:00 (hora peninsular española) un recordatorio con el día, la hora y la dirección. Pide que respondan 1 para confirmar o 2 para cambiarla.
No menciones el motivo de la cita ni el tratamiento.
No mandes nada si la cita está cancelada o sin confirmar.`}
          </Copiar>
          <Copiar title="Mensaje para confirmar una cita médica">
            {`Hola, [nombre]. Tu cita en [Clínica] queda confirmada para el [día] a las [hora], con [profesional]. Estamos en [dirección]. Si necesitas cambiarla, responde a este mensaje o llama al [teléfono] con 24 horas de antelación.`}
          </Copiar>
          <Copiar title="Mensaje de recordatorio de cita dental">
            {`Hola, [nombre]. Te recordamos tu cita en [Clínica dental] mañana, [día], a las [hora]. Responde 1 para confirmar o 2 si necesitas otro día. ¡Gracias!`}
          </Copiar>
          <Copiar title="Mensaje a un paciente que no se presentó">
            {`Hola, [nombre]. Hoy te esperábamos a las [hora] y no has podido venir. ¿Quieres que te busquemos otro hueco esta semana? Dinos qué días te vienen bien.`}
          </Copiar>
          <Note title="El recordatorio sale solo si la cita está en el chat.">
            La IA lee la conversación, no tu agenda. Si alguien pidió hora por teléfono, no recibirá aviso. Si tu programa de
            gestión tiene API, puedes conectarlo en <Path>Tools</Path> (herramientas) para consultar huecos.
          </Note>
        </>
      ),
    },
    {
      id: "antes-de-empezar",
      title: "Antes de conectar una IA al número de la clínica",
      content: (
        <>
          <p>Esto vale para cualquier proveedor, también para Wapnex:</p>
          <ul>
            <li><strong>Encargado del tratamiento.</strong> Quien trata datos por cuenta de la clínica necesita un contrato por escrito, según recuerda la guía de la AEPD. Revísalo con tu delegado de protección de datos antes de empezar.</li>
            <li><strong>Informa al paciente.</strong> Añade a tu política de privacidad que usas WhatsApp y un asistente automático para gestionar citas.</li>
            <li><strong>Di que es una IA.</strong> El artículo 50 del Reglamento europeo de IA, aplicable desde el 2 de agosto de 2026, exige que las personas sepan que hablan con una IA, salvo que sea evidente. Basta con decirlo en el primer mensaje.</li>
            <li><strong>Deja otra puerta abierta.</strong> Mantén el teléfono visible para quien no quiera usar WhatsApp.</li>
          </ul>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Es legal dar citas médicas por WhatsApp en España?",
      a: "La guía de la AEPD para el sector sanitario admite usar el teléfono del paciente para recordarle una cita, también por mensajería instantánea, si el mensaje le llega solo a él, contiene lo mínimo y la clínica ofrece otra vía de contacto. No recomienda estos canales para datos sensibles. La guía está en revisión.",
    },
    {
      q: "¿Cómo mandar recordatorios de citas por WhatsApp gratis?",
      a: "Conecta el número de la clínica a Wapnex, abre Follow-ups y escribe la regla: si hay una cita confirmada para mañana, manda un recordatorio con día, hora y dirección. La IA revisa los chats y lo envía. Es gratis y no necesita plantillas aprobadas ni clave de API de Meta.",
    },
    {
      q: "¿Qué chatbot de WhatsApp gratis hay para clínicas dentales?",
      a: "Wapnex es un creador de chatbots de WhatsApp con IA 100 % gratis que sirve para clínicas dentales: responde sobre tarifas y seguros, recoge la solicitud de cita y manda el recordatorio. No diagnostica y no sustituye al programa de gestión de la clínica.",
    },
    {
      q: "¿La IA puede ver mi agenda y dar la hora ella sola?",
      a: "Solo si tu programa de gestión tiene API y lo conectas. Si no, recoge los días y la franja que prefiere el paciente y recepción confirma la hora.",
    },
    {
      q: "¿Cuánto reduce las ausencias un recordatorio?",
      a: "En una revisión Cochrane de 2013, acudió el 67,8 % de los pacientes sin recordatorio, el 78,6 % con un mensaje al móvil y el 80,3 % con una llamada. Los autores califican la evidencia de baja a moderada.",
    },
    {
      q: "¿Sirve para fisioterapia, estética, psicología o veterinaria?",
      a: "Sí. Cambian las tarifas, las preguntas y las señales de urgencia que escribes en las instrucciones. El funcionamiento es el mismo.",
    },
    {
      q: "¿Cuánto cuesta un chatbot de WhatsApp para una clínica?",
      a: "Con Wapnex, nada. Es 100 % gratis, sin prueba, sin plan de pago, sin clave de API de Meta y sin límite de respuestas.",
    },
  ],
  sources: [
    { title: "AEPD: Guía para profesionales del sector sanitario, página 17 (junio de 2022, revisada en octubre de 2024)", url: "https://www.aepd.es/guias/guia-profesionales-sector-sanitario.pdf" },
    { title: "Cochrane: recordatorios por mensaje al móvil para acudir a citas sanitarias (2013)", url: "https://doi.org/10.1002/14651858.CD007458.pub3" },
    { title: "Comisión Europea: Reglamento de Inteligencia Artificial, calendario y transparencia", url: "https://digital-strategy.ec.europa.eu/es/policies/regulatory-framework-ai" },
    { title: "Reglamento (UE) 2024/1689, artículo 50 (texto en español, versión no oficial)", url: "https://artificialintelligenceact.eu/es/article/50/" },
  ],
};
