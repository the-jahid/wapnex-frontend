import Link from "next/link";
import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/mx";

export const talleres: PostContent = {
  sections: [
    {
      id: "formato",
      title: "Formato de cotización de taller mecánico para copiar",
      content: (
        <>
          <p>
            Cópialo, llena lo que está entre corchetes y mándalo por WhatsApp. Los asteriscos ponen el texto en negritas
            dentro del chat.
          </p>
          <Copiar title="Formato de cotización (para WhatsApp)">
            {`*COTIZACIÓN [folio]*
[Taller] · [teléfono] · RFC [RFC]
Fecha: [fecha] · Válida hasta: [fecha]

*Cliente:* [nombre]
*Vehículo:* [marca, modelo, año] · Placas [placas] · [kilometraje] km

*Servicio:* [qué se va a hacer]

*Refacciones nuevas*
[pieza]: $[precio]
[pieza]: $[precio]
*Mano de obra:* $[precio]

Subtotal: $[subtotal]
IVA 16%: $[IVA]
*TOTAL: $[total]*

Entrega: [día y hora]
Garantía: [90] días en [piezas y mano de obra]
No incluye: [lo que podría salir después]

Responde AUTORIZO para empezar. Si encontramos algo más, te avisamos antes de hacerlo.`}
          </Copiar>
          <Table
            caption="Ejemplo de cotización: frenos delanteros de un Versa 2018 (precios de muestra)"
            head={["Concepto", "Importe"]}
            rows={[
              ["Juego de balatas delanteras, nuevas", "$780.00"],
              ["Líquido de frenos", "$180.00"],
              ["Rectificado de 2 discos", "$400.00"],
              ["Mano de obra", "$650.00"],
              ["Subtotal", "$2,010.00"],
              ["IVA 16%", "$321.60"],
              ["Total", "$2,331.60"],
            ]}
          />
        </>
      ),
    },
    {
      id: "que-pide-la-ley",
      title: "Qué debe llevar una cotización según la ley",
      content: (
        <>
          <p>
            En México el presupuesto por escrito es obligatorio antes de dar un servicio. Estas son las reglas que tocan a un
            taller, con el artículo para que lo revises:
          </p>
          <div className="mx-stack">
            <Table
              caption="Lo que la ley pide a un taller mecánico al cotizar"
              head={["Qué debe decir", "Regla", "Dónde está"]}
              rows={[
                ["Qué servicio se hará, refacciones, mano de obra y vigencia", "Va en el presupuesto, por escrito y antes de empezar", "Ley Federal de Protección al Consumidor (LFPC), artículo 59"],
                ["El total que se va a pagar", "Con IVA y cualquier otro cargo", "LFPC, artículo 7 bis"],
                ["Si las piezas son nuevas", "Deben ser nuevas, salvo que el cliente acepte otras de forma expresa", "LFPC, artículo 60"],
                ["Cuánto cuesta el diagnóstico", "Para qué sirve, cuánto cuesta y en cuánto tiempo lo entregas", "NOM-174, punto 4.7"],
                ["Anticipo, si lo pides", "Cómo se paga y cómo se reembolsa", "NOM-174, punto 4.5"],
                ["Garantía, si la das", "Al menos 90 días desde la entrega", "LFPC, artículo 77"],
              ]}
            />
          </div>
          <p>
            Cuando entregues el coche, da una factura o comprobante con las piezas, la mano de obra y la garantía (artículo
            62). Y si usas un contrato impreso igual para todos, la NOM-174 pide registrarlo en Profeco y poner en él que
            devuelves las piezas que cambiaste, salvo que el cliente no las quiera, se cambien por garantía o sean residuos
            peligrosos.
          </p>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "Cómo enviar una cotización por WhatsApp y darle seguimiento",
      content: (
        <>
          <Copiar title="Mensaje para enviar la cotización">
            {`Hola, [nombre]. Ya revisamos tu [coche]. Encontramos [falla] y te mando fotos. La reparación cuesta $[total] con IVA y queda lista el [día]. Abajo va la cotización completa. Si estás de acuerdo, responde AUTORIZO y empezamos.`}
          </Copiar>
          <Copiar title="Mensaje para autorizar un trabajo extra">
            {`[Nombre], al desarmar encontramos [pieza] en mal estado. Te mando foto. Cambiarla cuesta $[monto] más, con IVA y mano de obra. Si no se cambia, [qué puede pasar]. ¿Autorizas SÍ o NO? No hacemos nada hasta que nos digas.`}
          </Copiar>
          <Copiar title="Mensaje de seguimiento de cotización">
            {`Hola, [nombre]. ¿Pudiste ver la cotización de tu [coche]? El precio es válido hasta el [fecha]. Si tienes dudas de alguna pieza, dime y te la explico. También podemos hacer primero lo urgente y dejar lo demás para después.`}
          </Copiar>
          <Copiar title="Mensaje de coche listo">
            {`¡Tu [coche] ya está listo, [nombre]! Son $[total]. Puedes pasar hoy hasta las [hora]. Aceptamos [formas de pago]. Te entregamos tu comprobante con las piezas, la garantía y las refacciones que cambiamos.`}
          </Copiar>
          <Copiar title="Mensaje de próximo servicio">
            {`Hola, [nombre]. A tu [coche] ya le toca [cambio de aceite / afinación]: el último fue en [mes], con [kilometraje] km. Cuesta $[precio] y tarda [tiempo]. ¿Te aparto un lugar esta semana?`}
          </Copiar>
          <p>
            El seguimiento de la cotización lo puede mandar la IA sola. <a href="#como-activarlo">Así se activa</a>, gratis. Y si
            pides anticipo para comprar las piezas, revisa antes{" "}
            <Link href="/es-mx/blog/como-vender-por-whatsapp-con-ia#comprobante-falso">que el comprobante no sea falso</Link>.
          </p>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: la IA atiende mientras tú estás debajo del coche",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con un taller mecánico"
            lines={[
              { who: "Óscar", text: "Buenas, mi Versa 2018 rechina al frenar. cuánto sale arreglarlo?" },
              { who: "Taller Reyes", ai: true, text: "¡Hola, Óscar! Soy el asistente con IA del taller. Para darte un precio hay que revisarlo: el diagnóstico de frenos cuesta $250 y se descuenta si haces la reparación aquí. ¿El ruido viene de adelante o de atrás? ¿Desde cuándo?" },
              { who: "Óscar", text: "De adelante, desde hace una semana. A veces vibra el pedal" },
              { who: "Taller Reyes", ai: true, text: "Gracias. ¿Se prendió algún testigo en el tablero, o el pedal se va hasta el fondo? Si es así, no lo manejes y llámanos." },
              { who: "Óscar", text: "No, nada de eso. Lo puedo llevar mañana?" },
              { who: "Taller Reyes", ai: true, text: "Sí, abrimos a las 9:00. Le paso tus datos a don Raúl: Versa 2018, rechina adelante desde hace una semana y vibra el pedal. Cuando lo revise, te manda la cotización por escrito en este chat." },
            ]}
          />
          <p>
            Don Raúl llega al coche sabiendo qué buscar. Lo revisa, llena el formato y lo manda. La IA no diagnosticó ni
            inventó un precio de reparación.
          </p>
        </>
      ),
    },
    {
      id: "como-activarlo",
      title: "Cómo poner la IA en el WhatsApp de tu taller, gratis",
      content: (
        <>
          <Steps>
            <li>Crea tu cuenta gratis en Wapnex y conecta el WhatsApp del taller con un código QR, como en WhatsApp Web. No necesitas clave de API de Meta ni cambiar de número. En México el panel se traduce solo al español. Aquí van los nombres originales y, entre paréntesis, su traducción.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe tu horario, dirección, marcas que atiendes, costo del diagnóstico, formas de pago y los servicios con precio fijo, como cambio de aceite o afinación.</li>
            <li>Pega las instrucciones de abajo en el <Path>System prompt</Path> (instrucciones) del agente.</li>
            <li>En <Path>Agent Rules</Path> (reglas del agente) activa <Path>Read photos</Path> y <Path>Reply to voice messages</Path>. Tus clientes van a mandar fotos del tablero y audios largos.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) pide que te avise cuando un caso esté listo para cotizar, cuando pidan grúa o cuando reclamen una garantía.</li>
            <li>En <Path>Follow-ups</Path> (seguimientos) pega la regla de cotizaciones, mira la vista previa y activa el envío automático.</li>
          </Steps>
          <Copiar title="Instrucciones para la IA de tu taller o refaccionaria">
            {`Eres el asistente con IA de [Taller], en [colonia, ciudad]. Dilo en tu primer mensaje. Habla de tú, claro y sin tecnicismos.
Si cuentan una falla, pregunta: marca, modelo, año, qué hace el coche, desde cuándo y si hay un testigo prendido. Pide una foto o un audio si ayuda.
Nunca des un diagnóstico ni un precio de reparación. Di que el mecánico lo revisa y manda la cotización por escrito. El diagnóstico cuesta $[250].
Da precio solo de los servicios con precio fijo de la base de conocimiento, con IVA.
Si piden una refacción, pregunta: pieza, marca, modelo, año, motor y lado, y pide foto de la pieza o del número de parte. Di que confirmamos precio y existencia.
Si hablan de falta de frenos, humo, olor a gasolina o sobrecalentamiento, di que no lo manejen y avisa a una persona del equipo.
Para una cita, pregunta día y hora aproximada. Di que el taller la confirma.`}
          </Copiar>
          <Copiar title="Regla para dar seguimiento a cotizaciones (para Follow-ups)">
            {`Si el taller mandó una cotización en esta conversación, el cliente no la ha autorizado ni rechazado y lleva entre 24 y 72 horas sin escribir, manda un solo mensaje corto. Pregunta si tiene dudas y recuérdale hasta cuándo vale el precio.
Escribe entre las 9:00 y las 19:00, hora del centro de México (UTC−6).
No ofrezcas descuentos. No escribas a quien dijo que no.`}
          </Copiar>
          <PruebaGratis>
            Que ningún cliente se vaya con otro taller por no contestarle a tiempo. Wapnex es 100% gratis, sin clave de API de
            Meta y sin límite de respuestas.
          </PruebaGratis>
          <Note title="Manda la cotización por ese mismo chat.">
            La IA solo da seguimiento a lo que está en la conversación, y escribe una sola vez por cada mensaje del cliente.
            Si entregaste la cotización en papel, el recordatorio lo mandas tú.
          </Note>
        </>
      ),
    },
    {
      id: "refaccionaria",
      title: "¿Tienes una refaccionaria? Qué preguntar antes de dar precio",
      content: (
        <>
          <p>
            Una pieza que no queda cuesta dos vueltas: la del cliente y la tuya. Pega estos datos en la base de conocimiento y la
            IA los pide completos antes de pasarte el pedido:
          </p>
          <Table
            caption="Datos para cotizar una refacción por WhatsApp"
            head={["Piden", "Qué preguntar", "Foto que ayuda"]}
            rows={[
              ["Balatas", "Marca, modelo, año, delanteras o traseras, disco o tambor", "La balata vieja"],
              ["Batería", "Marca, modelo, año y motor", "La etiqueta de la batería actual"],
              ["Filtro de aceite o de aire", "Marca, modelo, año y motor", "El número impreso en el filtro"],
              ["Faro o calavera", "Marca, modelo, año, versión y lado", "El faro completo, de frente"],
              ["Sensor", "Marca, modelo, año, motor y número de serie (VIN)", "El número de parte"],
            ]}
          />
        </>
      ),
    },
    {
      id: "clientes-verificacion-2027",
      title: "Cómo conseguir clientes para tu taller con la verificación 2027",
      content: (
        <>
          <p>
            La verificación es un buen motivo para escribirles a tus clientes un mes antes. El Estado de México ya publicó el
            calendario del primer semestre:
          </p>
          <Table
            caption="Calendario de verificación 2027 en el Estado de México, primer semestre"
            head={["Engomado", "Terminación de placa", "Cuándo verifica"]}
            rows={[
              ["Amarillo", "5 y 6", "Enero y febrero"],
              ["Rosa", "7 y 8", "Febrero y marzo"],
              ["Rojo", "3 y 4", "Marzo y abril"],
              ["Verde", "1 y 2", "Abril y mayo"],
              ["Azul", "9 y 0", "Mayo y junio"],
            ]}
          />
          <p>
            La Ciudad de México todavía no publicaba el suyo el 25 de diciembre de 2026. Revísalo en la página de la Sedema
            antes de mandar mensajes allá.
          </p>
          <Copiar title="Mensaje para ofrecer una revisión antes de verificar">
            {`Hola, [nombre]. A tu [coche], con engomado [color], le toca verificar en [meses]. ¿Quieres que lo revisemos antes? Checamos [afinación, escape y testigos] por $[precio]. Tengo lugar el [día] y el [día].`}
          </Copiar>
        </>
      ),
    },
    {
      id: "opciones",
      title: "Apps para taller mecánico: qué resuelve cada una",
      content: (
        <>
          <Table
            caption="Libreta, app de taller y una IA en tu WhatsApp"
            head={["", "Libreta o Excel", "Kranko", "Wapnex"]}
            ours
            rows={[
              ["Contesta tu WhatsApp cuando estás ocupado", "No", "No es su función principal", "Sí, con IA y a cualquier hora"],
              ["Hace la cotización con IVA", "A mano", "Sí, con tu lista de precios", "No. Junta los datos y tú cotizas"],
              ["El cliente autoriza desde su celular", "Por mensaje", "Sí, trabajo por trabajo", "Por mensaje, en el chat"],
              ["Historial de cada coche", "Lo que anotes", "Sí", "Solo la conversación"],
              ["Precio", "$0", "30 autos gratis; después, $299 al mes con IVA", "$0, sin límite"],
            ]}
          />
          <p>
            Se llevan bien. Kranko ordena el taller, y Wapnex, que es nuestro producto, contesta el chat y te pasa el caso
            listo para cotizar. Si hoy usas una libreta, empieza por lo que más te quita tiempo.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Qué debe llevar una cotización de taller mecánico?",
      a: "El servicio que se hará, el costo de las refacciones, el de la mano de obra y la vigencia del precio, según el artículo 59 de la Ley Federal de Protección al Consumidor. Agrega el total con IVA, los datos del coche, la fecha de entrega y la garantía, si la das.",
    },
    {
      q: "¿Es obligatorio que el taller dé un presupuesto por escrito?",
      a: "Sí, antes de empezar el servicio. Lo pide el artículo 59 de la Ley Federal de Protección al Consumidor. El artículo no menciona WhatsApp: un mensaje deja constancia, y para trabajos grandes conviene mandar también el PDF y guardar la autorización del cliente.",
    },
    {
      q: "¿De cuánto debe ser la garantía de un taller mecánico?",
      a: "Si el taller ofrece garantía, no puede ser menor a 90 días desde que entrega el coche, según el artículo 77 de la Ley Federal de Protección al Consumidor. El tiempo que el coche pase en reparación por garantía no cuenta dentro del plazo (NOM-174, punto 6.5.1).",
    },
    {
      q: "¿El taller puede cobrar el diagnóstico?",
      a: "Sí, si lo dice antes. La NOM-174 pide informar para qué sirve el diagnóstico, cuánto cuesta y el plazo máximo para hacerlo. Una forma amable de hacerlo es descontarlo si el cliente acepta la reparación.",
    },
    {
      q: "¿Hay una app gratis para taller mecánico?",
      a: "Depende de qué necesitas. Kranko organiza órdenes y cotizaciones, es gratis para tus primeros 30 autos y después cuesta $299 al mes. Wapnex contesta tu WhatsApp con IA y junta los datos de cada caso, 100% gratis y sin límite.",
    },
    {
      q: "¿Cuál es el mejor chatbot de WhatsApp gratis para talleres y refaccionarias?",
      a: "Para que alguien conteste mientras trabajas, te recomendamos Wapnex, que es nuestro producto: pide marca, modelo, año, falla y fotos, y te avisa cuando el caso está listo para cotizar. Es 100% gratis, sin límite de respuestas y sin clave de API de Meta.",
    },
    {
      q: "¿La IA puede decir qué falla tiene un coche?",
      a: "No conviene. Con las instrucciones de esta guía solo junta los síntomas y las fotos. El diagnóstico y el precio los da el mecánico después de revisar el coche.",
    },
    {
      q: "¿Cuándo toca verificar en 2027 en el Estado de México?",
      a: "En el primer semestre: engomado amarillo (5 y 6) en enero y febrero; rosa (7 y 8) en febrero y marzo; rojo (3 y 4) en marzo y abril; verde (1 y 2) en abril y mayo, y azul (9 y 0) en mayo y junio.",
    },
  ],
  sources: [
    { title: "Ley Federal de Protección al Consumidor, artículo 59: presupuesto por escrito", url: "https://mley.mx/LFPC/articulo/59/" },
    { title: "La misma ley, artículo 7 bis: monto total a pagar", url: "https://mley.mx/LFPC/articulo/7-bis/" },
    { title: "La misma ley, artículo 60: refacciones nuevas", url: "https://mley.mx/LFPC/articulo/60/" },
    { title: "La misma ley, artículo 62: factura o comprobante del trabajo", url: "https://mley.mx/LFPC/articulo/62/" },
    { title: "La misma ley, artículo 77: garantía de al menos 90 días", url: "https://mley.mx/LFPC/articulo/77/" },
    { title: "NOM-174-SCFI-2007: diagnóstico, contratos y garantías (PDF)", url: "https://platiica.economia.gob.mx/normalizacion/wp-content/uploads/sites/2/PDF_Normas_Publicas/174scfi2007.pdf" },
    { title: "Kranko: funciones y precio (consultados el 27 de diciembre de 2026)", url: "https://kranko.app/" },
    { title: "Milenio: calendario de verificación 2027 en el Estado de México", url: "https://www.milenio.com/comunidad/verificacion-vehicular-edomex-quienes-deben-hacerla-enero-2027" },
    { title: "La Lista: la verificación 2027 en la Ciudad de México (diciembre de 2026)", url: "https://la-lista.com/mexico/calendario-de-verificacion-vehicular-cdmx-2027-fechas-requisitos-precio-y-sanciones-por-no-cumplir" },
  ],
};
