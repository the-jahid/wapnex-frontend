import { NoShowCalculator } from "../_parts/calculators";
import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/es";

export const restaurantes: PostContent = {
  sections: [
    {
      id: "como-funciona",
      title: "Cómo funciona una reserva por WhatsApp con IA",
      content: (
        <>
          <p>
            En España, el 95,3 % de los usuarios de internet usa WhatsApp para enviar mensajes, según el Panel de Hogares de
            la CNMC del segundo trimestre de 2026. Tus clientes ya están ahí. El problema es que escriben cuando la sala está
            llena o el local está cerrado. La IA se queda con lo repetitivo, y la decisión sobre la mesa sigue siendo tuya.
          </p>
          <Table
            caption="Qué hace la IA y qué hace la sala en una reserva por WhatsApp"
            head={["Momento", "IA", "Sala"]}
            rows={[
              ["Primer mensaje", "Contesta en segundos, también con el local cerrado", "Nada"],
              ["Datos de la reserva", "Pide nombre, día, hora, comensales, alergias, trona o terraza", "Recibe el aviso en su WhatsApp"],
              ["Confirmación", "Dice que la solicitud está recibida, no que la mesa esté dada", "Mira el libro y confirma"],
              ["Carta y dudas", "Manda la carta en PDF y responde sobre horario, parking, perros o menú de grupos", "Nada"],
              ["Víspera", "Manda el recordatorio y pide un sí o un no", "Libera las mesas que se caen"],
              ["Grupos grandes, quejas, alergias graves", "Avisa a una persona", "Sigue la conversación"],
            ]}
          />
        </>
      ),
    },
    {
      id: "plantones",
      title: "Cuánto cuestan los plantones y cuánto evita un recordatorio",
      content: (
        <>
          <p>
            La tasa media de reservas que no se presentan bajó en España del 3,6 % en 2024 al 3,3 % en 2025, según datos de
            TheFork. Cada mesa vacía deja de facturar 78,30 € de media. CoverManager midió además qué pasa según cómo se
            protege la reserva, con 9.500 restaurantes en el Día del Padre de 2025:
          </p>
          <Table
            caption="Reservas que no se presentan según la protección (CoverManager, Día del Padre de 2025)"
            head={["Protección", "No se presentan", "Diferencia"]}
            rows={[
              ["Ninguna", "1,92 %", "–"],
              ["Recordatorio automático por SMS", "1,52 %", "21 % menos"],
              ["Tarjeta o pago por adelantado", "0,66 %", "66 % menos"],
            ]}
          />
          <p>
            La tarjeta es lo que más frena los plantones, y el 21 % de los restaurantes ya la pide. Pero también añade un
            paso al reservar. El recordatorio no complica la reserva, así que es lo primero que conviene activar. Prueba con tus números:
          </p>
          <NoShowCalculator what="Reservas" count="500" missed="3.3" value="78" valueLabel="Lo que factura una mesa (€)" saved="21" />
          <p>
            El 21 % viene de la prueba con SMS. No hemos encontrado un estudio igual de amplio con WhatsApp, así que tómalo
            como referencia y cámbialo por tu propio dato cuando lo tengas.
          </p>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: una mesa para seis pedida a medianoche",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con un restaurante"
            lines={[
              { who: "Lucía", text: "Hola! Tenéis mesa el sábado para 6? Uno es celíaco" },
              { who: "Casa Marcial", ai: true, text: "¡Hola, Lucía! Soy el asistente con IA de Casa Marcial. El sábado abrimos de 13:00 a 16:00 y de 20:00 a 23:30. ¿A qué hora os viene bien? ¿Dentro o en la terraza?" },
              { who: "Lucía", text: "a las 14:30, terraza si puede ser" },
              { who: "Casa Marcial", ai: true, text: "Apuntado:\nSábado, 14:30, 6 personas, terraza si hay sitio.\n1 persona celíaca.\nA nombre de Lucía.\n¿Está todo bien?" },
              { who: "Lucía", text: "Siii" },
              { who: "Casa Marcial", ai: true, text: "Solicitud enviada a la sala. Ahora estamos cerrados: mañana antes de las 12:00 te confirman la mesa por aquí. Cocina revisará también el tema del gluten contigo." },
            ]}
          />
          <p>
            El encargado encuentra el aviso en su móvil por la mañana, mira el libro de reservas y contesta «Confirmado» en
            ese mismo chat. La IA no ha prometido una mesa que quizá no había.
          </p>
        </>
      ),
    },
    {
      id: "como-montarlo",
      title: "Cómo montar las reservas por WhatsApp gratis, paso a paso",
      content: (
        <>
          <Steps>
            <li>Crea una cuenta gratis en Wapnex y conecta el número del restaurante con el código QR, igual que en WhatsApp Web. No necesitas una clave de API de Meta. En España el panel se traduce solo al español; aquí van los nombres originales.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe horario, dirección, aparcamiento, menú del día, menús de grupo, política de cancelación y si admites perros o hay tronas.</li>
            <li>En <Path>Images & Files</Path> (imágenes y archivos) sube la carta en PDF y la carta de alérgenos, y di cuándo hay que mandar cada una.</li>
            <li>En <Path>Take Order</Path> (tomar pedidos) activa la opción y pega las instrucciones de abajo. Sirve igual para reservas: cada solicitud se guarda y puedes recibir un aviso en el WhatsApp de la sala.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) describe cuándo avisar a una persona: grupos de más de diez, alergias graves, quejas y eventos.</li>
            <li>En <Path>Follow-ups</Path> (seguimientos) pega la regla del recordatorio, mira primero la vista previa y después activa el envío automático. Que revise los chats cada una o dos horas.</li>
          </Steps>
          <Copiar title="Instrucciones para apuntar reservas">
            {`Eres el asistente con IA de [Restaurante], en [ciudad]. Dilo en tu primer mensaje.
Cuando alguien quiera reservar, consigue estos datos sin hacer más de dos preguntas por mensaje: nombre, día, hora, número de comensales, zona preferida (sala o terraza) y si hay alergias, niños o movilidad reducida.
Comprueba que el día y la hora están dentro del horario de la base de conocimiento. Si no lo están, ofrece la hora más cercana en la que abrimos.
Repite la reserva completa y guárdala solo cuando el cliente diga que está bien.
Nunca digas que la mesa está confirmada. Di que la sala lo confirma por este mismo chat [antes de las 12:00 / en menos de una hora].
Para más de [10] personas o para un evento, avisa a una persona del equipo.
Si preguntan por alérgenos, manda la carta de alérgenos. Nunca asegures que un plato es apto para una persona alérgica: di que cocina se lo confirma.`}
          </Copiar>
          <PruebaGratis>
            Deja de perder reservas mientras la sala está llena. Wapnex es 100 % gratis, sin comisión por comensal, sin clave
            de API de Meta y sin límite de respuestas.
          </PruebaGratis>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "Mensajes de reserva para copiar",
      content: (
        <>
          <Copiar title="Regla del recordatorio (para Follow-ups)">
            {`Si en esta conversación hay una mesa confirmada para mañana, manda entre las 11:00 y las 20:00 (hora peninsular española) un recordatorio con el día, la hora y el número de personas. Pide que respondan SÍ para mantenerla o NO para liberarla.
Si la reserva sigue sin confirmar por la sala, no mandes nada.
No escribas a quien haya cancelado.`}
          </Copiar>
          <Copiar title="Mensaje para confirmar una reserva">
            {`¡Hola, [nombre]! Tu mesa en [Restaurante] está confirmada: [día] a las [hora], [número] personas, [sala/terraza]. Te la guardamos 15 minutos. Si os surge algo, avísanos por aquí y se la damos a otra persona. ¡Nos vemos!`}
          </Copiar>
          <Copiar title="Mensaje cuando no hay mesa">
            {`¡Hola, [nombre]! El [día] a las [hora] estamos completos. Tenemos sitio a las [hora 1] o a las [hora 2]. Si prefieres la hora que pedías, te apunto en la lista de espera y te escribo si se libera una mesa. ¿Qué te viene mejor?`}
          </Copiar>
          <Copiar title="Mensaje para reservas de grupo">
            {`¡Hola, [nombre]! Para grupos de más de [10] trabajamos con menú cerrado. Te paso las opciones en PDF, desde [precio] € por persona. Para bloquear la sala pedimos una señal de [importe] €, que se descuenta de la cuenta. ¿Cuántos seréis y qué día?`}
          </Copiar>
          <Note title="El recordatorio solo ve lo que está en el chat.">
            Las reservas que entran por teléfono, por tu web o por una plataforma no pasan por esta conversación. Tampoco
            salen recordatorios en los chats donde la IA está en pausa. Para esos casos usa el aviso de tu libro de reservas.
          </Note>
        </>
      ),
    },
    {
      id: "alergenos",
      title: "Alérgenos: qué puede contestar la IA",
      content: (
        <>
          <p>
            Hay 14 alérgenos de declaración obligatoria. En los alimentos sin envasar, como los platos de un restaurante, la
            norma es el Real Decreto 126/2015. Si vendes a distancia, por ejemplo comida para llevar pedida por WhatsApp, la
            información sobre alérgenos se da siempre antes de la compra y sin coste, y acompaña también a la entrega, según
            la AESAN y la guía de la Comunidad de Madrid.
          </p>
          <p>
            Lo más seguro es que la IA mande tu carta de alérgenos tal cual y que el caso concreto lo cierre cocina. Una IA
            no sabe si hoy se ha frito el calamar en el mismo aceite que las croquetas.
          </p>
        </>
      ),
    },
    {
      id: "comparativa",
      title: "¿TheFork, un libro de reservas o WhatsApp con IA?",
      content: (
        <>
          <p>
            Resuelven cosas distintas, y muchos restaurantes usan más de una. TheFork no publica sus tarifas. Según la guía
            de Menuveo, que revisó su web el 31 de octubre de 2026 y vende un sistema competidor, cobra un plan más un
            porcentaje del ticket medio por cada cliente que llega desde su aplicación. Las reservas de tu propia web van
            incluidas en el plan.
          </p>
          <Table
            caption="Comparativa de formas de recibir reservas en un restaurante"
            head={["", "TheFork", "Libro de reservas digital", "WhatsApp con Wapnex"]}
            ours
            rows={[
              ["Te trae clientes nuevos", "Sí", "No", "No"],
              ["Contesta preguntas por WhatsApp", "No es su función", "Depende del programa", "Sí, a cualquier hora"],
              ["Ve qué mesas quedan libres", "Sí", "Sí", "Solo si conectas tu sistema por API"],
              ["Confirma la mesa solo", "Sí", "Sí", "No, la confirma la sala"],
              ["Coste", "Plan y comisión, según contrato", "Cuota mensual habitual", "0 €"],
            ]}
          />
          <p>
            Si llenas gracias a gente que te descubre en una app, mantén TheFork. Si la mayoría ya te conoce y te escribe,
            WhatsApp con IA te ahorra las llamadas sin pagar por cada comensal.
          </p>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Cómo se gestionan reservas por WhatsApp en un restaurante?",
      a: "Conecta una IA al número del restaurante. Ella pide nombre, día, hora, comensales y alergias, guarda la solicitud y avisa a la sala, que confirma la mesa en el mismo chat. El día antes manda un recordatorio para que el cliente confirme o cancele.",
    },
    {
      q: "¿Hay un chatbot de WhatsApp gratis para restaurantes?",
      a: "Sí. Wapnex es 100 % gratis: no hay prueba, plan de pago, comisión por comensal ni límite de respuestas. Funciona con el WhatsApp o WhatsApp Business que ya usas y no necesita una clave de API de Meta.",
    },
    {
      q: "¿La IA puede confirmar la mesa ella sola?",
      a: "No, salvo que conectes tu sistema de reservas por API. Por defecto recoge la solicitud y la confirma una persona, para no dar dos veces la misma mesa.",
    },
    {
      q: "¿Cuánto cobra TheFork a un restaurante?",
      a: "TheFork no publica sus tarifas. Según la guía de Menuveo, revisada el 31 de octubre de 2026, cobra un plan más un porcentaje del ticket medio por cada cliente que llega desde su aplicación. El importe exacto está en tu contrato.",
    },
    {
      q: "¿Qué porcentaje de reservas no se presenta en España?",
      a: "El 3,3 % en 2025, frente al 3,6 % de 2024, según TheFork. Cada mesa vacía supone de media unos 78 € menos de facturación.",
    },
    {
      q: "¿La IA también puede tomar pedidos para llevar?",
      a: "Sí. Puede mandar la carta, apuntar los platos, repetir el pedido completo y guardarlo cuando el cliente confirma. Recuerda dar la información de alérgenos antes de la compra.",
    },
    {
      q: "¿Entiende notas de voz y otros idiomas?",
      a: "Sí. Wapnex transcribe audios de hasta cinco minutos y contesta por escrito en el idioma del cliente, algo útil si trabajas con turistas.",
    },
  ],
  sources: [
    { title: "CNMC: Panel de Hogares, usos de internet, segundo trimestre de 2026 (30 de octubre de 2026)", url: "https://cnmc.es/prensa/panel-hogares-usos-internet-servicios-ott-20261030" },
    { title: "Infobae: los restaurantes plantan cara al no-show, con datos de TheFork (2 de marzo de 2026)", url: "https://www.infobae.com/espana/2026/03/02/los-restaurantes-plantan-cara-al-no-show-mas-de-un-20-ya-pide-datos-bancarios-para-evitar-las-reservas-fantasma/" },
    { title: "Merca2: las reservas fantasma y el coste por mesa vacía (12 de julio de 2026)", url: "https://www.merca2.es/2026/07/12/no-shows-hosteleria-perdidas-15500-euros-2415698/" },
    { title: "Periodista Digital: la prueba de CoverManager con 9.500 restaurantes (27 de agosto de 2026)", url: "https://www.periodistadigital.com/por-todo-lo-alto/20260827/reservas-fantasma-coste-hosteleria-no-show-689405239701/" },
    { title: "Menuveo: cuánto cobra TheFork a un restaurante (octubre de 2026)", url: "https://menuveo.es/guias/comisiones-thefork-cuanto-pagas" },
    { title: "AESAN: etiquetado general, alimentos no envasados y venta a distancia", url: "https://aesan.gob.es/seguridad-alimentaria/informacion-alimentaria/etiquetado-general" },
    { title: "Comunidad de Madrid: información sobre alérgenos en alimentos sin envasar (PDF)", url: "https://gestiona3.madrid.org/bvirtual/BVCM017779.pdf" },
  ],
};
