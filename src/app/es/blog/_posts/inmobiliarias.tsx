import { Conversacion, Copiar, Note, Path, PruebaGratis, Steps, Table, type PostContent } from "../_parts/es";

export const inmobiliarias: PostContent = {
  sections: [
    {
      id: "por-que-rapido",
      title: "Por qué se pierden contactos en una inmobiliaria",
      content: (
        <>
          <p>
            Porque quien enseña el piso es la misma persona que contesta el móvil. A 1 de enero de 2026 había en España
            275.396 empresas de actividades inmobiliarias, y 202.586 no tenían ningún asalariado, según el INE. Es casi tres de
            cada cuatro.
          </p>
          <p>
            Y hay trabajo: en 2025 se inscribieron 714.237 compraventas de vivienda, un 11,5 % más que en 2024 (dato
            provisional del INE). La rapidez cuenta. Un estudio publicado en Harvard Business Review vio que las empresas que
            intentaban contactar en la primera hora tenían casi siete veces más probabilidades de cualificar al interesado que
            las que esperaban una hora más. No era un estudio del sector inmobiliario, pero quien busca piso también escribe a
            varios anuncios seguidos.
          </p>
        </>
      ),
    },
    {
      id: "que-preguntar",
      title: "Qué preguntar y cuándo: compra, alquiler y captación",
      content: (
        <>
          <Table
            caption="Datos que conviene pedir en cada fase"
            head={["Fase", "Compra", "Alquiler", "Propietario que vende o alquila"]}
            rows={[
              ["Por WhatsApp, antes de la visita", "Zona, presupuesto, si necesita hipoteca, para cuándo", "Zona, presupuesto, fecha de entrada, cuántas personas, mascotas", "Zona, metros, si está vacío, para cuándo"],
              ["En la visita", "Nombre y teléfono", "Nombre y teléfono", "Nota simple y fotos"],
              ["Si hay interés en firme", "Documentación para la reserva", "Ingresos, por ejemplo las últimas nóminas", "Encargo por escrito"],
              ["Para el contrato", "DNI", "DNI", "DNI y escritura"],
            ]}
          />
          <p>
            Cuatro preguntas bastan para saber si una visita tiene sentido. La nómina y el DNI no hacen falta para enseñar un
            piso. El RGPD obliga a tratar solo los datos precisos para cada fin, lo que la AEPD llama principio de
            minimización, y a borrarlos cuando ya no se necesitan. Si pides la documentación más tarde, tendrás menos papeles
            que custodiar y que borrar.
          </p>
          <Note title="Esta tabla es una recomendación nuestra.">
            No hemos encontrado una lista cerrada de la AEPD sobre qué puede pedir una agencia en cada fase. Aplica el
            principio de minimización a tu caso y consúltalo con quien te lleve la protección de datos.
          </Note>
        </>
      ),
    },
    {
      id: "que-dice-la-ley",
      title: "Tres cosas que la IA de una inmobiliaria no debe hacer en España",
      content: (
        <ul>
          <li>
            <strong>Cobrar la gestión al inquilino.</strong> El Ministerio de Consumo recuerda que «los gastos de gestión
            inmobiliaria y los de formalización del contrato serán a cargo del arrendador», por la Ley 12/2023. Escríbelo en las
            instrucciones para que la IA no improvise.
          </li>
          <li>
            <strong>Filtrar por origen, religión o apellido.</strong> El artículo 20 de la Ley 15/2022 prohíbe discriminar en el
            acceso a la vivienda, tanto a empresas como a particulares, y también inducir a otro a hacerlo. Si un propietario
            te lo pide, la respuesta es no. Filtra por presupuesto, fechas y condiciones del piso.
          </li>
          <li>
            <strong>Hacerse pasar por una persona.</strong> El artículo 50 del Reglamento europeo de IA, aplicable desde el 2 de
            agosto de 2026, exige que la gente sepa que habla con una IA, salvo que sea evidente. Que lo diga en el saludo.
          </li>
        </ul>
      ),
    },
    {
      id: "ejemplo",
      title: "Ejemplo: una compradora a las 21:40",
      content: (
        <>
          <Conversacion
            label="Ejemplo de conversación con una inmobiliaria"
            lines={[
              { who: "Carmen", text: "Hola, sigue disponible el piso de la calle Sagasta? ref 2041" },
              { who: "Inmobiliaria Portales", ai: true, text: "¡Hola, Carmen! Soy el asistente con IA de la agencia. Sí, sigue a la venta: 78 m², 2 habitaciones, tercero con ascensor, 246.000 €. Te mando el plano. ¿Buscas para vivir o para invertir?" },
              { who: "Inmobiliaria Portales", ai: true, text: "📄 Plano-Sagasta-2041.pdf" },
              { who: "Carmen", text: "Para vivir. Cuánto es la comunidad? tiene garaje?" },
              { who: "Inmobiliaria Portales", ai: true, text: "La comunidad son 65 € al mes. No incluye garaje. ¿Necesitarías hipoteca, o ya la tienes hablada con el banco?" },
              { who: "Carmen", text: "Ya me dieron el ok hasta 200" },
              { who: "Inmobiliaria Portales", ai: true, text: "Estupendo. Álvaro enseña este piso. ¿Te va mejor entre semana por la tarde o el sábado por la mañana? Él te confirma la hora." },
              { who: "Carmen", text: "sábado" },
            ]}
          />
          <p>
            Álvaro recibe en su WhatsApp la referencia, la finalidad, la hipoteca aprobada hasta 200.000 € y el día. Sabe a
            quién llamar primero, y no ha tenido que contestar cuánto es la comunidad.
          </p>
        </>
      ),
    },
    {
      id: "como-montarlo",
      title: "Cómo montar la IA de tu inmobiliaria, gratis",
      content: (
        <>
          <Steps>
            <li>Crea una cuenta gratis en Wapnex y conecta el número de la agencia con el código QR, como en WhatsApp Web. No necesitas una clave de API de Meta.</li>
            <li>En <Path>Knowledge Base</Path> (base de conocimiento) añade la dirección de tu web o una ficha por inmueble: referencia, zona, metros, precio, comunidad, planta, ascensor, certificado energético y requisitos. Borra las fichas vendidas.</li>
            <li>En <Path>Images & Files</Path> (imágenes y archivos) sube planos y fotos, y di con qué referencia va cada archivo.</li>
            <li>Pega el guion de abajo en el <Path>System prompt</Path> (instrucciones) del agente.</li>
            <li>En <Path>Human Intervention</Path> (intervención humana) pide que avise cuando alguien quiera visitar, hacer una oferta o vender su piso, y pon el WhatsApp del agente.</li>
            <li>Pon el enlace de WhatsApp en tu web, en el escaparate con un código QR, en Instagram, en tu perfil de Google y en el correo con el que contestas a los portales.</li>
          </Steps>
          <Copiar title="Guion de la IA para inmobiliarias">
            {`Eres el asistente con IA de [Agencia], en [ciudad]. Dilo en tu primer mensaje.
Da solo los datos de la ficha del inmueble. Si falta un dato, di que el agente lo confirma. No uses frases como «inversión segura» ni prometas rentabilidad.
Averigua, con una o dos preguntas por mensaje:
- Compra: zona, presupuesto, si necesita hipoteca y para cuándo.
- Alquiler: zona, presupuesto, fecha de entrada, número de personas y mascotas, si la ficha pone condiciones.
- Propietario: dirección aproximada, metros, si está vacío y para cuándo quiere vender o alquilar.
No pidas DNI, nóminas, contrato de trabajo ni cuenta bancaria. Di que eso se ve después de la visita.
No preguntes por nacionalidad, religión, estado civil ni salud, y no descartes a nadie por eso.
En alquiler de vivienda, si preguntan por honorarios, di que la gestión la paga el propietario.
Si encaja, propón dos franjas para la visita y di que [agente] confirma la hora. Si no encaja, dilo con amabilidad y ofrece otra ficha que cumpla.`}
          </Copiar>
          <PruebaGratis>
            Contesta el próximo mensaje aunque estés enseñando un piso. Wapnex es 100 % gratis, sin clave de API de Meta y sin
            límite de respuestas.
          </PruebaGratis>
        </>
      ),
    },
    {
      id: "mensajes",
      title: "Mensajes de WhatsApp para inmobiliarias",
      content: (
        <>
          <Copiar title="Respuesta por correo a un contacto de un portal">
            {`Hola, [nombre]. Gracias por tu interés en el piso de [zona] (ref. [referencia]). Te paso los datos y el plano al momento por WhatsApp, y ahí mismo puedes elegir día para verlo: https://wa.me/34[número]?text=Hola,%20me%20interesa%20la%20ref.%20[referencia]`}
          </Copiar>
          <Copiar title="Mensaje después de la visita">
            {`Hola, [nombre]. Soy [agente], de [Agencia]. ¿Qué te ha parecido el piso de [zona]? Si te encaja, te explico los siguientes pasos. Si no, dime qué le faltaba y te aviso cuando entre algo parecido.`}
          </Copiar>
          <Copiar title="Regla de seguimiento (para Follow-ups)">
            {`Si la persona preguntó por un inmueble, no concertó visita y lleva 2 días sin contestar, manda un solo mensaje corto: pregunta si sigue buscando y ofrece dos franjas para la visita.
No escribas a quien haya dicho que ya encontró piso o que no le interesa.`}
          </Copiar>
          <Copiar title="Mensaje de captación para quien ya te ha contactado">
            {`Hola, [nombre]. Me dijiste que estabas pensando en vender tu piso de [zona]. Si quieres, te preparo una valoración con ventas recientes del barrio, gratis y sin compromiso. ¿Te va bien que me pase esta semana?`}
          </Copiar>
          <Note title="No uses estos mensajes con anuncios de particulares.">
            El artículo 21 de la LSSI prohíbe mandar publicidad por medios electrónicos a quien no la ha pedido ni autorizado.
            La AEPD ya lo ha aplicado a mensajes de WhatsApp. Escribe solo a quien ya te ha contactado o te ha dado permiso.
          </Note>
        </>
      ),
    },
    {
      id: "crm-o-ia",
      title: "¿Necesitas un CRM, una IA de WhatsApp o los dos?",
      content: (
        <Table
          caption="CRM inmobiliario comparado con una IA de WhatsApp"
          head={["", "CRM inmobiliario", "WhatsApp con Wapnex"]}
          ours
          rows={[
            ["Publicar en portales y llevar la cartera", "Sí", "No"],
            ["Contestar por WhatsApp en segundos", "Depende del programa", "Sí, a cualquier hora"],
            ["Filtrar por presupuesto y fechas", "Con formularios", "Sí, en la conversación"],
            ["Mandar planos y fichas", "Normalmente por correo", "Sí, dentro del chat"],
            ["Conectarse con idealista o Fotocasa", "Muchos sí", "No. El contacto llega por tu enlace de WhatsApp"],
            ["Precio", "Cuota mensual habitual", "0 €"],
          ]}
        />
      ),
    },
  ],
  faqs: [
    {
      q: "¿Qué puede hacer una IA en una inmobiliaria?",
      a: "Contestar al momento sobre cada piso, mandar planos y fotos, preguntar presupuesto, zona y fechas, proponer la visita y avisar al agente cuando alguien encaja. No sustituye al agente ni al CRM.",
    },
    {
      q: "¿Hay una IA gratis para inmobiliarias?",
      a: "Sí. Wapnex es un creador de chatbots de WhatsApp con IA 100 % gratis. Conectas el número de la agencia con un código QR, añades tus fichas y la IA contesta. No hay plan de pago, límite de respuestas ni clave de API de Meta.",
    },
    {
      q: "¿Se conecta con idealista o Fotocasa?",
      a: "No directamente. Pon tu enlace de WhatsApp en la respuesta por correo a esos contactos, en tu web, en el escaparate y en tu perfil de Google. A partir de ahí contesta la IA.",
    },
    {
      q: "¿Cómo filtrar inquilinos sin saltarse la ley?",
      a: "Pregunta por presupuesto, fecha de entrada, número de personas y condiciones del piso. No preguntes por nacionalidad o religión, porque la Ley 15/2022 prohíbe discriminar en el acceso a la vivienda. Deja nóminas y DNI para cuando haya un interés en firme.",
    },
    {
      q: "¿Quién paga la comisión de la inmobiliaria en un alquiler?",
      a: "En el alquiler de vivienda, el arrendador. Desde la Ley 12/2023, los gastos de gestión inmobiliaria y de formalización del contrato son a su cargo, y Consumo ha investigado a agencias que se los cobraban al inquilino.",
    },
    {
      q: "¿La IA puede concertar la visita ella sola?",
      a: "Propone franjas y recoge la preferencia. La hora la confirma el agente, salvo que conectes tu calendario o tu CRM por API.",
    },
    {
      q: "¿Funciona con WhatsApp Business?",
      a: "Sí, con WhatsApp y con WhatsApp Business. Mantienes el número y los chats, y puedes contestar tú cuando quieras o pausar la IA en una conversación.",
    },
  ],
  sources: [
    { title: "INE: Directorio Central de Empresas a 1 de enero de 2026 (11 de diciembre de 2026)", url: "https://www.ine.es/dyngs/Prensa/DIRCE2026.htm" },
    { title: "INE: transmisiones de derechos de la propiedad, diciembre y año 2025 (20 de febrero de 2026)", url: "https://www.ine.es/dyngs/Prensa/ETDP1225.htm" },
    { title: "Harvard Business Review: The short life of online sales leads (2011)", url: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
    { title: "Ministerio de Consumo: nota sobre agencias inmobiliarias y la Ley 12/2023 (23 de octubre de 2024, PDF)", url: "https://portal-cec.consumo.gob.es/sites/default/files/documentos/NI_AGENCIAS_INMOBILIARIAS_23_10_2024.pdf" },
    { title: "CEDRE, Ministerio de Igualdad: recomendación sobre discriminación en la vivienda y la Ley 15/2022 (PDF)", url: "https://igualdadynodiscriminacion.igualdad.gob.es/wp-content/uploads/2025/03/Recomendacion-CEDRE-vivienda.pdf" },
    { title: "AEPD: principios del tratamiento de datos, minimización", url: "https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/principios" },
    { title: "AEPD: resolución A/00093/2017, sobre publicidad por WhatsApp y el artículo 21 de la LSSI (PDF)", url: "https://www.aepd.es/documento/a-00093-2017.pdf" },
    { title: "Comisión Europea: Reglamento de Inteligencia Artificial, calendario y transparencia", url: "https://digital-strategy.ec.europa.eu/es/policies/regulatory-framework-ai" },
  ],
};
