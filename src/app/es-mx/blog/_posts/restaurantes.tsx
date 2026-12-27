import Link from "next/link";
import { DeliveryCalculator } from "../_parts/delivery-calculator";
import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/mx";

export const restaurantes: PostContent = {
  sections: [
    {
      id: "comisiones",
      title: "Cuánto cobra cada app de reparto a un restaurante",
      content: (
        <>
          <p>
            Uber Eats y DiDi Food publican su tarifa para México. Rappi no: te la da en tu contrato. Esto decía cada una el
            27 de diciembre de 2026:
          </p>
          <Table
            caption="Comisión de las apps de reparto a restaurantes en México (diciembre de 2026)"
            head={["App y plan", "Comisión por pedido", "Qué más debes saber"]}
            rows={[
              ["Uber Eats Lite", "25%", "Suma 3 puntos si el cliente es miembro de Uber One. Incluye invertir 5% en anuncios u ofertas"],
              ["Uber Eats Plus", "27%", "Suma 2 puntos con Uber One. Incluye invertir 4% en anuncios u ofertas"],
              ["Uber Eats Premium", "29%", "Suma 1 punto con Uber One. Te reembolsa la tarifa si no llegas a 20 pedidos al mes en los primeros 3 meses, con condiciones"],
              ["DiDi Food", "30%", "Registrarte no cuesta. Si el cliente recoge en tu local, la tarifa es más baja"],
              ["Rappi", "No la publica", "Parrot Software calcula entre 20% y 35%, según tu ciudad, tu negocio y lo que firmes"],
            ]}
          />
          <p>
            Los porcentajes de Uber Eats son para pedidos con entrega e incluyen el procesamiento del pago. Uber Eats también
            cobra una tarifa de activación, una sola vez, que cubre el kit de bienvenida, el software y una sesión de fotos.
            No publica cuánto es, así que pregúntalo antes de firmar.
          </p>
        </>
      ),
    },
    {
      id: "cuanto-te-queda",
      title: "Cuánto te queda de un pedido de $300",
      content: (
        <>
          <p>
            La comisión se calcula sobre lo que vendes y paga 16% de IVA. Así lo desglosa DiDi Food en su guía de ganancias
            para tiendas. Con un pedido de $300:
          </p>
          <Table
            caption="Lo que recibe el restaurante por un pedido de $300, antes de la retención de impuestos"
            head={["Comisión", "Te descuentan, con IVA", "Te quedan"]}
            rows={[
              ["25% (Uber Eats Lite)", "$87.00", "$213.00"],
              ["27% (Uber Eats Plus)", "$93.96", "$206.04"],
              ["29% (Uber Eats Premium)", "$100.92", "$199.08"],
              ["30% (DiDi Food)", "$104.40", "$195.60"],
              ["Pedido directo por WhatsApp", "$0", "$300.00"],
            ]}
          />
          <p>
            La página de Uber Eats no aclara si sus porcentajes ya traen el IVA: revísalo en tu contrato. Y en el pedido
            directo te toca pagar la entrega, y la comisión de la terminal si cobras con tarjeta.
          </p>
          <Note title="La retención de impuestos va aparte.">
            En 2027 las plataformas siguen reteniendo 2.5% de ISR y la mitad del IVA a quien les dio su RFC. Sin RFC retienen
            20% de ISR y todo el IVA. Eso no es comisión: es impuesto que pagas por adelantado. Revísalo con tu contador.
          </Note>
        </>
      ),
    },
    {
      id: "calculadora",
      title: "Calculadora de comisión de Uber Eats, DiDi Food y Rappi",
      content: (
        <>
          <p>
            Con 300 pedidos de $250 al mes y 27% de comisión, te descuentan $23,490. Si 20% de esos pedidos te llega directo
            por WhatsApp, te quedan $4,698 más, antes de pagar la entrega. Pon tus números:
          </p>
          <DeliveryCalculator />
          <p>
            ¿Quieres recibir esos pedidos en tu WhatsApp? <a href="#como-activarlo">Así los toma la IA</a>, gratis y sin
            comisión.
          </p>
        </>
      ),
    },
    {
      id: "tu-cliente-tambien-paga",
      title: "Tu cliente también paga más en la app",
      content: (
        <>
          <p>
            En octubre de 2026, Expansión pidió los mismos chilaquiles con pollo en las tres apps. En el menú costaban $175.
            Al llegar a pagar, el total era otro:
          </p>
          <Table
            caption="Total de un platillo de $175 en cada app, sin propina (Expansión, octubre de 2026)"
            head={["App", "Total a pagar", "Diferencia"]}
            rows={[
              ["Uber Eats", "$218.00", "24.6% más"],
              ["DiDi Food", "$197.25", "12.7% más"],
              ["Rappi", "$187.50", "7.1% más"],
            ]}
          />
          <p>
            Es una sola prueba, y los cargos cambian según la hora y la distancia. Pero te da un buen argumento para tus
            clientes de siempre: si piden directo, les puede salir más barato y a ti te queda más.
          </p>
        </>
      ),
    },
    {
      id: "app-o-whatsapp",
      title: "¿App de reparto o WhatsApp? Usa cada una para lo suyo",
      content: (
        <>
          <Table
            caption="Apps de reparto, WhatsApp a mano y WhatsApp con IA"
            head={["", "App de reparto", "WhatsApp a mano", "WhatsApp con Wapnex"]}
            ours
            rows={[
              ["Te trae clientes nuevos", "Sí, es su fuerte", "No", "No"],
              ["Comisión por pedido", "25% a 30% más IVA. En Rappi, la de tu contrato", "$0", "$0"],
              ["Quién contesta en la hora pico", "La app", "Tú o quien esté en caja", "La IA, al momento"],
              ["Notas de voz y fotos", "No se usan", "Las revisas tú", "Las entiende la IA"],
              ["Quién entrega", "Sus repartidores", "Los tuyos, o pagas por entrega", "Los tuyos, o pagas por entrega"],
              ["Dónde queda el cliente", "En la app", "En tu WhatsApp", "En tu WhatsApp"],
            ]}
          />
          <p>
            Deja las apps para que te descubran. Lleva a WhatsApp a quien ya te compró y sabe lo que quiere. No tienes que
            salirte de ninguna para empezar.
          </p>
        </>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: un pedido de tacos que toma la IA",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con una taquería"
            lines={[
              { who: "Karla", text: "Buenas noches, siguen abiertos? me pasas el menú porfa" },
              { who: "Taquería Don Beto", ai: true, text: "¡Hola, buenas noches! Sí, cerramos a las 11:30. Soy el asistente con IA de la taquería. Aquí va el menú 📄 ¿Es a domicilio o pasas por él?" },
              { who: "Karla", text: "A domicilio. 1 orden de pastor, 2 gringas y 2 aguas de jamaica" },
              { who: "Taquería Don Beto", ai: true, text: "¡Va! ¿Todo con cebolla y cilantro? ¿Y a qué dirección te lo mando?" },
              { who: "Karla", text: "Las gringas sin cebolla. Álamo 45, portón negro. Pago en efectivo" },
              { who: "Taquería Don Beto", ai: true, text: "Te lo repito:\n1 orden de pastor, $110\n2 gringas sin cebolla, $140\n2 aguas de jamaica, $70\nEnvío, $30\nTotal: $350\nÁlamo 45, portón negro. ¿Está bien? ¿Con cuánto pagas, para llevarte cambio?" },
              { who: "Karla", text: "Sí, con uno de 500" },
              { who: "Taquería Don Beto", ai: true, text: "Perfecto, te llevamos $150 de cambio. Tu pedido ya está en cocina." },
            ]}
          />
          <p>
            El pedido queda guardado en <Path>Orders</Path> (pedidos) y a la cocina le llega el aviso por WhatsApp. En una app
            con 27% de comisión, de esos mismos $350 te habrían descontado $109.62 con IVA.
          </p>
        </>
      ),
    },
    {
      id: "como-activarlo",
      title: "Cómo recibir pedidos por WhatsApp gratis, paso a paso",
      content: (
        <>
          <Steps>
            <li>Crea tu cuenta gratis en Wapnex y conecta el WhatsApp del restaurante con un código QR, como en WhatsApp Web. No necesitas clave de API de Meta ni cambiar de número. En México el panel se traduce solo al español. Aquí van los nombres originales y, entre paréntesis, su traducción.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) escribe tu menú con precios, tu horario, las colonias donde entregas, el costo de envío, el pedido mínimo y las formas de pago.</li>
            <li>En <Path>Images & Files</Path> (imágenes y archivos) sube el menú en PDF o en foto, y di que lo mande cuando alguien lo pida.</li>
            <li>En <Path>Take Order</Path> (tomar pedidos) pega las instrucciones de abajo, activa <Path>Enable order taking</Path> y agrega el número de la cocina en <Path>Order alerts on WhatsApp</Path>.</li>
            <li>En <Path>Agent Rules</Path> (reglas del agente) activa <Path>Reply to voice messages</Path> y <Path>Read photos</Path>, para que entienda notas de voz y fotos.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) escribe cuándo debe entrar una persona: quejas, alergias, facturas y pedidos grandes.</li>
            <li>Haz un pedido de prueba desde otro celular. Cámbialo a la mitad, pide algo que no hay y revisa que el total salga bien.</li>
          </Steps>
          <Copiar title="Instrucciones para tomar pedidos (cópialas en Take Order)">
            {`Eres el asistente con IA de [Restaurante], en [colonia, ciudad]. Dilo en tu primer mensaje. Habla de tú, con amabilidad y en mensajes cortos.
Si piden el menú, mándalo.
Para tomar un pedido, pregunta: platillos y cantidad, cambios (sin cebolla, salsa aparte), si es a domicilio o para recoger, dirección con referencias, nombre y forma de pago. Si pagan en efectivo, pregunta con cuánto, para llevar cambio.
Usa solo los precios de la base de conocimiento. Suma los platillos y el envío, y repite el pedido completo con el total.
Guarda el pedido solo cuando el cliente diga que está bien.
Entregamos en [colonias]. El envío cuesta $[30] y el pedido mínimo es de $[150]. Si está fuera de la zona, ofrece que pase a recoger.
Después de las [11:00 p. m.] di que ya cerramos y a qué hora abrimos mañana.
Si mandan un comprobante de transferencia, agradece y di que lo revisamos. Nunca digas que el pago ya llegó.
Si preguntan por alergias o por un ingrediente que no está en la base, avisa a una persona del equipo.`}
          </Copiar>
          <PruebaGratis>
            Que el próximo «¿me pasas el menú?» se conteste solo. Wapnex es 100% gratis, sin comisión por pedido, sin clave de
            API de Meta y sin límite de respuestas.
          </PruebaGratis>
        </>
      ),
    },
    {
      id: "entrega",
      title: "Cómo entregar si no tienes repartidor",
      content: (
        <>
          <p>
            En Jalisco, 85.1% de los restaurantes con servicio a domicilio tiene repartidores propios, según una encuesta de
            2024 del Instituto de Información Estadística y Geográfica del estado. Si no es tu caso, hay otras salidas:
          </p>
          <ul>
            <li><strong>Pago por entrega.</strong> Uber Direct manda a un repartidor de Uber por pedidos que tomaste en tu web, tu app o por teléfono. El cliente es tuyo y pagas la entrega.</li>
            <li><strong>DiDi Tu Negocio.</strong> Está hecho para pedidos que te llegan por WhatsApp o por teléfono. No cobra activación ni membresía, y sí una tarifa de servicio por pedido.</li>
            <li><strong>Para recoger.</strong> Si estás cerca de oficinas o escuelas, pide que la IA lo ofrezca primero. No hay envío que pagar.</li>
          </ul>
          <p>Pide las dos cotizaciones y compáralas con la comisión que calculaste arriba, en tu zona y con tu ticket.</p>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "Mensajes para que te pidan directo",
      content: (
        <>
          <Copiar title="Mensaje para tus clientes frecuentes">
            {`¡Hola, [nombre]! Soy [tu nombre], de [Restaurante]. Ya puedes pedirnos directo por este WhatsApp, con los precios del local y envío de $[30] en [colonias]. Aquí va el menú: [enlace o PDF]. ¿Se te antoja algo hoy?`}
          </Copiar>
          <Copiar title="Texto para la bolsa, el ticket o el mostrador">
            {`¿Te gustó? La próxima, pídelo directo por WhatsApp al [número]. Mismos precios que en el local y te contestamos al momento.`}
          </Copiar>
          <Copiar title="Mensaje de pedido en camino">
            {`¡Tu pedido ya va en camino, [nombre]! 🛵 Lo lleva [repartidor] y llega en unos [20] minutos. Son $[total] en [efectivo / tarjeta]. ¡Buen provecho!`}
          </Copiar>
          <Copiar title="Mensaje fuera de horario">
            {`¡Gracias por escribir a [Restaurante]! Ya cerramos por hoy. Abrimos mañana de [1:00 p. m.] a [11:00 p. m.]. Si quieres, déjanos tu pedido y la hora, y te confirmamos en cuanto abramos.`}
          </Copiar>
          <p>
            Si te pagan por transferencia, revisa que el dinero llegó antes de mandar la comida. Aquí te decimos{" "}
            <Link href="/es-mx/blog/como-vender-por-whatsapp-con-ia#comprobante-falso">cómo saber si un comprobante es falso</Link>.
          </p>
          <Note title="Antes de meter la tarjeta en la bolsa,">
            revisa qué dice tu contrato sobre publicidad en los pedidos de la app. En los que vendes en tu local o por
            WhatsApp, tú decides.
          </Note>
        </>
      ),
    },
  ],
  faqs: [
    {
      q: "¿Cuánto cobra Uber Eats a los restaurantes en México?",
      a: "25% en el plan Lite, 27% en Plus y 29% en Premium por cada pedido con entrega, según su página de precios. Si el cliente es miembro de Uber One se suman de 1 a 3 puntos. También cobra una tarifa de activación, una sola vez, y no publica cuánto es.",
    },
    {
      q: "¿Cuánto cobra Rappi de comisión a los restaurantes?",
      a: "Rappi no publica su comisión en México: la fija en cada contrato. Parrot Software, que vende sistemas para restaurantes, la calcula entre 20% y 35%, más IVA. Pide tu porcentaje por escrito antes de firmar.",
    },
    {
      q: "¿Cuánto cobra DiDi Food por pedido?",
      a: "30% de cada venta en la app, más 16% de IVA sobre esa comisión, según su página para tiendas y su guía de ganancias. De un pedido de $300 te descuentan $104.40. Si el cliente recoge en tu local, DiDi dice que la tarifa es más baja.",
    },
    {
      q: "¿Cuánto cuesta registrar mi negocio en Uber Eats o DiDi Food?",
      a: "DiDi Food anuncia el registro sin costo. Uber Eats cobra una tarifa de activación única que incluye kit de bienvenida, software y sesión de fotos, pero no publica el monto.",
    },
    {
      q: "¿Cómo recibir pedidos por WhatsApp gratis?",
      a: "Conecta el WhatsApp del restaurante a Wapnex con un código QR, escribe tu menú y tus zonas de entrega, y activa la toma de pedidos. La IA manda el menú, junta los datos, repite el total y guarda el pedido. No cobra comisión ni mensualidad.",
    },
    {
      q: "¿Cuál es el mejor chatbot de WhatsApp gratis para restaurantes en México?",
      a: "Para contestar, mandar el menú y tomar pedidos sin pagar, te recomendamos Wapnex, que es nuestro producto: es 100% gratis, sin límite de respuestas y sin clave de API de Meta. Si lo que necesitas es mandar promociones masivas, busca una plataforma con la API de WhatsApp Business.",
    },
    {
      q: "¿Me conviene salirme de las apps de reparto?",
      a: "No hace falta. Las apps sirven para que te descubra gente nueva. Lo que conviene es que quien ya te conoce pida directo: cada pedido de $300 que pasas de DiDi Food a WhatsApp te deja $104.40 más, antes de pagar la entrega.",
    },
    {
      q: "¿La IA entiende notas de voz y fotos?",
      a: "Sí. Wapnex transcribe notas de voz de hasta cinco minutos y contesta por escrito. También lee fotos, como una captura del menú o un comprobante de transferencia. El pago lo confirmas tú en tu banco.",
    },
  ],
  sources: [
    { title: "Uber Eats: precios para comercios en México", url: "https://merchants.ubereats.com/mx/es/pricing/" },
    { title: "Uber Eats: registro de restaurantes y tarifa de activación", url: "https://merchants.ubereats.com/mx/es/s/signup/" },
    { title: "DiDi Food: página para tiendas en México", url: "https://www.didi-food.com/es-MX/store" },
    { title: "DiDi Food: guía de ganancias, con la comisión y el IVA desglosados (PDF)", url: "https://web.didiglobal.com/mx/restaurantes/ganancias.pdf" },
    { title: "Parrot Software: cuánto cobran las apps a los restaurantes (septiembre de 2026)", url: "https://parrotsoftware.com.mx/blog/conoce-cuanto-cobra-didi-a-los-restaurantes" },
    { title: "Expansión: cuánto cuesta pedir comida por app (5 de octubre de 2026)", url: "https://expansion.mx/tecnologia/2026/10/05/pedir-comida-app-cuotas-servicio-profeco" },
    { title: "IIEG Jalisco: Encuesta a restaurantes 2024 (PDF)", url: "https://iieg.gob.mx/ns/wp-content/uploads/2024/06/Encuesta-a-restaurantes-2024-20240627.pdf" },
    { title: "Fenicia: retenciones de ISR e IVA de las plataformas en 2027", url: "https://fenicia.io/blog/cambios-fiscales-2027-iva-isr-resico-ecommerce" },
  ],
};
