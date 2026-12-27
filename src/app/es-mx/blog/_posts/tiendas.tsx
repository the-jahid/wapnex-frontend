import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/mx";

export const tiendas: PostContent = {
  sections: [
    {
      id: "paso-a-paso",
      title: "Cómo vender por WhatsApp paso a paso, con ayuda de la IA",
      content: (
        <>
          <p>
            Cerca de 80% de los mexicanos le escribe a un negocio por mensajería al menos una vez por semana, y 65% se
            frustra si no hay chat, según un estudio de Kantar de 2026. Entre las empresas que venden por internet, 62.4%
            cierra ventas por WhatsApp, según la ASEM. Lo pesado es contestar todo eso. Así se reparte el trabajo:
          </p>
          <Table
            caption="Qué hace la IA y qué haces tú en cada etapa de la venta"
            head={["Etapa", "La IA", "Tú"]}
            rows={[
              ["Preguntan por un producto", "Da el precio, las medidas y el tiempo de entrega", "Nada"],
              ["Tienen dudas", "Contesta con tu información y manda fotos", "Entras si es un caso raro"],
              ["Quieren comprar", "Pide nombre, dirección, código postal y forma de pago", "Nada"],
              ["Van a pagar", "Manda tus datos de transferencia o tu enlace de pago", "Revisas que el dinero llegó"],
              ["Esperan el paquete", "Explica los tiempos de entrega", "Mandas el número de guía"],
              ["Preguntaron y no compraron", "Manda un seguimiento", "Escribes la regla una vez"],
            ]}
          />
        </>
      ),
    },
    {
      id: "que-responder-al-precio",
      title: "Qué responder cuando te preguntan el precio",
      content: (
        <>
          <p>
            Contesta el precio, completo y en el primer mensaje: producto, envío y total. Después di cuándo llega y haz una
            sola pregunta fácil. También es lo que pide la ley: el artículo 7 bis de la Ley Federal de Protección al
            Consumidor obliga a informar el monto total a pagar, con impuestos y cargos incluidos.
          </p>
          <Table
            caption="Qué responder a las cuatro preguntas más comunes"
            head={["Te escriben", "Evita", "Mejor"]}
            rows={[
              ["¿Precio?", "«Hola, ¿te interesa?»", "«¡Hola! Cuesta $389, más $89 de envío: $478 en total. Llega en 2 a 4 días. ¿A qué ciudad sería?»"],
              ["¿Es lo menos?", "«Sí»", "«Es el precio final. Si llevas dos, el envío va por mi cuenta. ¿Te aparto una o dos?»"],
              ["Está caro", "«Es lo que cuesta»", "«Te entiendo. Esta es de acero; la de aluminio cuesta $249. ¿Cuál te sirve más?»"],
              ["Luego te aviso", "«Ok»", "«Claro. Te la guardo hasta mañana a las 6. ¿Te escribo antes de soltarla?»"],
            ]}
          />
          <p>
            La última respuesta hace algo más: te da permiso de volver a escribir. Si dice que sí, tu mensaje de mañana ya no
            llega de sorpresa.
          </p>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "12 mensajes para vender por WhatsApp, listos para copiar",
      content: (
        <>
          <p>Cambia lo que está entre corchetes. Los cinco primeros abren la venta, los siguientes cinco la cierran y los dos últimos la repiten.</p>
          <Copiar title="1. Mensaje de bienvenida">
            {`¡Hola! Gracias por escribir a [Tienda]. Enviamos a todo México y entregamos en [ciudad]. ¿Qué producto buscas? Si tienes una foto, mándamela y te digo si lo tenemos.`}
          </Copiar>
          <Copiar title="2. Mensaje para dar el precio">
            {`¡Hola, [nombre]! [Producto] cuesta $[precio] e incluye [qué incluye]. El envío a [ciudad] es de $[envío] y llega en [días]. En total serían $[total]. ¿Te lo aparto?`}
          </Copiar>
          <Copiar title="3. Mensaje para ofrecer un producto">
            {`Hola, [nombre]. Hace unos días me preguntaste por [producto]. Ya llegó en [color o modelo] y cuesta $[precio] con envío incluido. Te mando foto. ¿Te guardo uno?`}
          </Copiar>
          <Copiar title="4. Mensaje de producto agotado">
            {`Por ahora [producto] está agotado y llega el [fecha]. Tengo [alternativa] en $[precio], que también [ventaja]. ¿Te mando foto, o prefieres que te avise cuando llegue el otro?`}
          </Copiar>
          <Copiar title="5. Mensaje cuando dicen que está caro">
            {`Te entiendo, [nombre]. El precio es por [material, duración o tamaño]. Si buscas algo más sencillo, [opción] cuesta $[precio]. ¿Para qué lo vas a usar? Así te recomiendo el que de verdad te sirve.`}
          </Copiar>
          <Copiar title="6. Mensaje para pedir los datos de envío">
            {`¡Perfecto! Para mandártelo necesito: nombre completo, calle y número, colonia, código postal, ciudad, referencias y un teléfono. Puedes escribir todo en un solo mensaje.`}
          </Copiar>
          <Copiar title="7. Mensaje con el resumen del pedido">
            {`Este es tu pedido:
[cantidad] x [producto], $[precio]
Envío a [ciudad], $[envío]
Total: $[total]
Llega entre el [fecha] y el [fecha]
¿Está todo bien? Con tu sí, lo preparo.`}
          </Copiar>
          <Copiar title="8. Mensaje con los datos para transferir">
            {`Puedes pagar por transferencia:
Banco: [banco]
CLABE: [18 dígitos]
A nombre de: [nombre]
Monto: $[total]
Concepto: [tu apellido]
Mándame el comprobante con la clave de rastreo y te confirmo en cuanto lo vea en la cuenta.`}
          </Copiar>
          <Copiar title="9. Mensaje de pago recibido">
            {`¡Listo, [nombre]! Tu pago de $[total] ya está en la cuenta. Hoy preparo tu paquete y mañana te paso el número de guía. ¡Gracias por tu compra!`}
          </Copiar>
          <Copiar title="10. Mensaje de pedido enviado">
            {`¡Tu pedido va en camino! 📦 Paquetería: [paquetería]. Guía: [número]. Rastreo: [enlace]. Llega entre el [fecha] y el [fecha]. Cualquier cosa, escríbeme por aquí.`}
          </Copiar>
          <Copiar title="11. Mensaje de seguimiento a quien preguntó y no compró">
            {`Hola, [nombre]. ¿Te quedó alguna duda sobre [producto]? Te lo puedo mandar esta semana. Si ya no lo necesitas, dime y no te escribo más. ¡Gracias!`}
          </Copiar>
          <Copiar title="12. Mensaje para recuperar clientes">
            {`¡Hola, [nombre]! ¿Qué tal te salió [producto que compró]? Me llegó [producto nuevo], que va muy bien con el tuyo, y cuesta $[precio]. ¿Te mando fotos?`}
          </Copiar>
          <p>
            Los mensajes 1, 2, 4, 6, 7 y 8 los puede contestar la IA sola, y el 11 sale como seguimiento.{" "}
            <a href="#como-activarlo">Así se activa</a>, gratis.
          </p>
        </>
      ),
    },
    {
      id: "comprobante-falso",
      title: "Cómo saber si un comprobante de transferencia es falso",
      content: (
        <>
          <p>
            Una captura de pantalla se edita en un minuto, así que no te dice si el dinero llegó. Antes de mandar el paquete:
          </p>
          <ol>
            <li>Abre la app de tu banco y busca el depósito. Si ya está en tu cuenta, terminaste.</li>
            <li>Si no aparece, pide la clave de rastreo (o el número de referencia) y el banco desde el que pagaron.</li>
            <li>Entra a <a href="https://www.banxico.org.mx/cep/">banxico.org.mx/cep</a>, de 9:30 a 23:00 cualquier día. Escribe la fecha, la clave de rastreo, los dos bancos, tu CLABE y el monto exacto.</li>
            <li>Si el banco ya confirmó el abono, puedes descargar el Comprobante Electrónico de Pago (CEP). Si sale «Operación no encontrada», SPEI no tiene un pago con esos datos: revisa que estén bien escritos y espera antes de enviar.</li>
          </ol>
          <Note title="La IA no ve tu cuenta de banco.">
            Puede leer la foto de un comprobante y anotar los datos, pero el pago lo confirmas tú. Por eso las instrucciones de
            abajo le prohíben decir que el dinero ya llegó.
          </Note>
        </>
      ),
    },
    {
      id: "opciones",
      title: "Qué IA usar para vender por WhatsApp en México",
      content: (
        <>
          <Table
            caption="Cuatro formas de contestar a tus clientes en WhatsApp (diciembre de 2026)"
            head={["", "App WhatsApp Business", "Agente de IA de Meta", "Chat Nube, de Tiendanube", "Wapnex"]}
            ours
            rows={[
              ["Contesta con IA", "No. Tiene mensajes fijos de bienvenida, de ausencia y respuestas rápidas", "Sí", "Sí", "Sí"],
              ["Quién lo puede usar", "Cualquier negocio", "Negocios seleccionados. Míralo en Herramientas, dentro de la app", "Tiendas de Tiendanube", "Cualquiera con WhatsApp o WhatsApp Business"],
              ["Qué cuesta", "Nada", "Gratis hasta un límite. Para más respuestas, Meta One desde $229 al mes", "Un cobro por cada mensaje de la IA, más los cargos de Meta", "$0"],
              ["Límite de respuestas de IA", "No aplica", "Sí, y no lo publica", "Sin límite fijo: pagas por uso", "Sin límite"],
            ]}
          />
          <p>
            Wapnex es nuestro producto, así que toma la tabla como punto de partida y pruébalos. Si tu tienda ya está en
            Tiendanube, calcula cuántos mensajes mandarías al mes con Chat Nube, que tiene 15 días de prueba. Si vendes por
            chat sin tienda en línea, o no quieres pagar por mensaje, Wapnex es 100% gratis.
          </p>
          <Note title="Usa un solo agente por número.">
            Wapnex funciona como un dispositivo vinculado, y al activar el agente de Meta se desconectan los dispositivos
            vinculados. Elige uno de los dos.
          </Note>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: una venta a las 10:40 de la noche",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con una tienda de artículos para cocina"
            lines={[
              { who: "Rosa", text: "Hola, precio de esta? 📷" },
              { who: "Casa Lupita", ai: true, text: "¡Hola! Soy el asistente con IA de Casa Lupita. Esa es la cafetera italiana de 6 tazas: cuesta $389, más $89 de envío a casi todo México. Llega en 2 a 4 días hábiles. ¿A qué ciudad sería?" },
              { who: "Rosa", text: "A Puebla. Sirve en estufa de inducción?" },
              { who: "Casa Lupita", ai: true, text: "Sí, la base es de acero y sirve en gas, eléctrica e inducción. En total serían $478 con el envío a Puebla. ¿Te la aparto?" },
              { who: "Rosa", text: "Sí porfa. Puedo pagar por transferencia?" },
              { who: "Casa Lupita", ai: true, text: "Claro. Pásame nombre completo, calle y número, colonia, código postal y un teléfono." },
              { who: "Rosa", text: "Rosa Méndez, Jacarandas 8, col. Centro, 72000, 222 000 0000" },
              { who: "Casa Lupita", ai: true, text: "¡Gracias, Rosa! Tu pedido:\n1 cafetera italiana de 6 tazas, $389\nEnvío a Puebla, $89\nTotal: $478\nAquí van los datos para transferir. Mándame el comprobante con la clave de rastreo. Mañana a las 9 revisamos el pago y sale tu paquete." },
            ]}
          />
          <p>
            A la mañana siguiente, el pedido está completo en <Path>Orders</Path> (pedidos). A la dueña le quedan dos cosas:
            ver que el dinero llegó y mandar el paquete.
          </p>
        </>
      ),
    },
    {
      id: "como-activarlo",
      title: "Cómo poner la IA en el WhatsApp de tu tienda, gratis",
      content: (
        <>
          <Steps>
            <li>Crea tu cuenta gratis en Wapnex y conecta el número de tu tienda con un código QR, como en WhatsApp Web. No necesitas clave de API de Meta, tienda en línea ni saber programar. En México el panel se traduce solo al español. Aquí van los nombres originales y, entre paréntesis, su traducción.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) pega tu lista de productos con precio, medidas y existencias, los costos de envío, los tiempos de entrega y cómo haces los cambios. Actualízala cada vez que cambie un precio.</li>
            <li>En <Path>Images & Files</Path> (imágenes y archivos) sube fotos de tus productos o tu catálogo en PDF, y di cuándo mandar cada uno.</li>
            <li>En <Path>Take Order</Path> (tomar pedidos) pega las instrucciones de abajo, activa <Path>Enable order taking</Path> y agrega tu WhatsApp en <Path>Order alerts on WhatsApp</Path>.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) escribe cuándo quieres entrar tú: quejas, facturas, mayoreo y devoluciones.</li>
            <li>En <Path>Follow-ups</Path> (seguimientos) pega la regla de seguimiento y mira la vista previa antes de activar el envío automático.</li>
            <li>Escríbele desde otro celular. Pregunta un precio, pide un descuento y manda una captura de un pago, para ver cómo contesta.</li>
          </Steps>
          <Copiar title="Instrucciones para vender (cópialas en Take Order)">
            {`Eres el asistente con IA de [Tienda]. Dilo en tu primer mensaje. Habla de tú, claro y en mensajes cortos.
Si preguntan un precio, contéstalo en ese mismo mensaje: producto, envío y total. Termina con una sola pregunta.
Usa solo los productos, precios y existencias de la base de conocimiento. Si algo no está, di que lo consultas y avisa a una persona del equipo.
No inventes descuentos ni digas que quedan pocas piezas si no lo sabes.
Para tomar un pedido, pregunta: producto, modelo o color, cantidad, nombre completo, calle y número, colonia, código postal, ciudad, teléfono y forma de pago.
Repite el pedido con el total y guárdalo solo cuando el cliente diga que está bien.
Para transferencia, da estos datos: [banco, CLABE, nombre] y pide el comprobante con la clave de rastreo.
Cuando manden un comprobante, agradece y di que lo revisamos. Nunca digas que el pago ya llegó.
Si quieren un cambio, una devolución o una factura, avisa a una persona del equipo.`}
          </Copiar>
          <Copiar title="Regla de seguimiento (para Follow-ups)">
            {`Si alguien preguntó por un producto, no compró y lleva entre 24 y 72 horas sin escribir, manda un solo mensaje corto y pregunta si le quedó alguna duda sobre ese producto.
Escribe solo entre las 10:00 y las 20:00, hora del centro de México (UTC−6).
No ofrezcas descuentos. No escribas a quien dijo que no o pidió que no le mandemos mensajes.`}
          </Copiar>
          <PruebaGratis>
            Que el próximo «¿precio?» no se quede sin respuesta. Wapnex es 100% gratis, sin clave de API de Meta, sin comisión
            por venta y sin límite de respuestas.
          </PruebaGratis>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Cómo vender por WhatsApp con inteligencia artificial?",
      a: "Conecta tu número a un asistente de IA y dale tu lista de productos, precios y envíos. Contesta las preguntas, arma el pedido y te avisa. Tú confirmas el pago y mandas el paquete. Con Wapnex lo haces gratis: escaneas un código QR y escribes tus instrucciones en español.",
    },
    {
      q: "¿Cuál es el mejor chatbot de WhatsApp gratis para vender en México?",
      a: "Para contestar, tomar pedidos y dar seguimiento sin pagar, te recomendamos Wapnex, que es nuestro producto: es 100% gratis, sin límite de respuestas y sin clave de API de Meta. Si quieres mandar campañas masivas, te conviene una plataforma de paga con la API de WhatsApp Business.",
    },
    {
      q: "¿Qué responder cuando preguntan el precio por WhatsApp?",
      a: "El precio completo en el primer mensaje: producto, envío y total. Luego di cuándo llega y haz una pregunta fácil, como «¿a qué ciudad sería?». La ley mexicana también pide informar el monto total a pagar.",
    },
    {
      q: "¿La IA puede cobrar?",
      a: "No cobra por ti. Manda tu CLABE o tu enlace de pago, recibe el comprobante y te avisa. Tú confirmas en tu banco que el dinero llegó antes de enviar.",
    },
    {
      q: "¿Cómo verificar una transferencia SPEI?",
      a: "Primero revisa tu cuenta. Si no aparece, consulta el pago en banxico.org.mx/cep con la fecha, la clave de rastreo, los dos bancos, tu CLABE y el monto. Funciona de 9:30 a 23:00 todos los días.",
    },
    {
      q: "¿Un cliente puede cancelar una compra que hizo por WhatsApp?",
      a: "En las ventas fuera del local, la Ley Federal de Protección al Consumidor da cinco días hábiles para cancelar, contados desde la entrega (artículos 51 y 56). Tú devuelves el precio y el cliente paga el flete. No aplica a productos perecederos pagados de contado. Si tienes dudas sobre tu caso, pregunta en Profeco.",
    },
    {
      q: "¿Funciona con mi WhatsApp Business de siempre?",
      a: "Sí, y también con WhatsApp normal. Conservas tu número y tus chats, y sigues usando el celular. Wapnex entra como un dispositivo vinculado, igual que WhatsApp Web.",
    },
    {
      q: "¿Puedo entrar yo a la conversación?",
      a: "Sí. Contestas desde tu celular cuando quieras y puedes pausar la IA en ese chat. También puedes pedirle que te avise por WhatsApp cuando haya una queja, una venta grande o algo que no sabe.",
    },
  ],
  sources: [
    { title: "Tiendanube: NubeCommerce México 2026, canales de venta de las tiendas (PDF)", url: "https://site.tiendanube.com/hubfs/%5BMX%5D%20Descargables%20Evoluci%C3%B3n/NubeCommerce_Mexico_2026.pdf" },
    { title: "Emprendedor: WhatsApp y la ASEM, con datos de la Radiografía del Emprendimiento en México 2026", url: "https://emprendedor.com/whatsapp-asem-capacitacion-gratis-inteligencia-artificial-pymes/" },
    { title: "ITSitio: el agente de Meta llega a México, con datos de Kantar 2026", url: "https://www.itsitio.com/mx/conectividad-networking/meta-business-agent-llega-a-mexico-que-es-y-como-ayudara-a-las-empresas/" },
    { title: "Banco de México: Comprobante Electrónico de Pago (CEP)", url: "https://www.banxico.org.mx/cep/" },
    { title: "Banco de México: qué datos pide el CEP y qué significan sus mensajes", url: "https://www.banxico.org.mx/servicios/mi-spei_-transferencias-ban.html" },
    { title: "Ley Federal de Protección al Consumidor, artículo 7 bis: monto total a pagar", url: "https://mley.mx/LFPC/articulo/7-bis/" },
    { title: "Ley Federal de Protección al Consumidor, artículo 56: cinco días hábiles para cancelar", url: "https://mley.mx/LFPC/articulo/56/" },
    { title: "Centro de ayuda de Tiendanube: cuánto cuesta usar Chat Nube (diciembre de 2026)", url: "https://ayuda.tiendanube.com/es_MX/activar-chat-nube/cual-es-el-costo-por-usar-chat-nube" },
    { title: "Meta: planes de Meta One para negocios, desde $229 al mes (septiembre de 2026)", url: "https://about.fb.com/ltam/news/2026/09/presentamos-meta-one-un-servicio-de-suscripcion-con-mas-funciones-e-ia-para-crear-conectar-y-destacar/" },
    { title: "Centro de ayuda de WhatsApp: el agente de Meta para chatear con clientes", url: "https://faq.whatsapp.com/291930066973116" },
  ],
};
