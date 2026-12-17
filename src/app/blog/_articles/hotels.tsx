import Link from "next/link";
import { CopyText } from "../copy-text";

export const hotels = [
  {
    id: "midnight",
    title: "Which night should a guest book for a 1 am arrival?",
    content: (
      <>
        <p>
          A guest lands just after midnight on 12 June. They choose 12 June in your booking
          engine and expect to sleep as soon as they arrive. Your rooms for that date open
          for check-in at 2 pm. The guest and the hotel are thirteen hours apart.
        </p>
        <p>
          Ask for the local date and time the guest expects to reach the hotel. Then ask
          whether they need immediate access to the room. At the example hotel below, the
          team can arrange a late arrival against the previous night’s reservation if the
          guest contacts reception in advance.
        </p>
        <table>
          <caption>Two guests reaching the same hotel on 12 June</caption>
          <thead><tr><th scope="col">Arrival</th><th scope="col">What reception should check</th></tr></thead>
          <tbody>
            <tr><th scope="row">1 am</th><td>Check the night of 11 June and arrange late arrival so the room is held.</td></tr>
            <tr><th scope="row">1 pm</th><td>Check the night of 12 June and offer luggage storage until 2 pm.</td></tr>
          </tbody>
        </table>
        <p>
          Use your own overnight policy. Some properties close reception entirely. Explain
          how guests can reach a person before they make a booking that depends on late access.
        </p>
      </>
    ),
  },
  {
    id: "language",
    title: "Can Wapnex answer guests in their own language?",
    content: (
      <>
        <p>
          Yes. Wapnex can reply in the language the guest uses. Test it with the phrases
          guests actually send. Here an English-speaking reservations team wants the AI
          assistant to clarify an arrival time in Spanish.
        </p>
        <blockquote lang="es">
          <p><strong>Huésped</strong> — Llegamos el 12 de junio a la una de la madrugada. ¿Reservamos desde el día 12?</p>
          <p><strong>Asistente</strong> — El registro de entrada del día 12 empieza a las 14:00. ¿Necesitan la habitación en cuanto lleguen a la 1:00 de la madrugada?</p>
          <p><strong>Huésped</strong> — Sí, vamos directamente al hotel.</p>
          <p><strong>Asistente</strong> — En ese caso, consulten con recepción la disponibilidad para la noche del 11 de junio y avisen de su llegada de madrugada.</p>
        </blockquote>
        <p>
          The assistant checks whether they need the room immediately, then asks them to
          contact reception about the night of 11 June. Check the month and hour in each
          language. Writing the month in words avoids confusion over whether 06/12 means
          June or December.
        </p>
      </>
    ),
  },
  {
    id: "booking-link",
    title: "How do I send a direct booking link?",
    content: (
      <>
        <p>
          Add the public reservation page to your hotel profile. Open it on a phone and
          see if it defaults to one guest, one room or today’s date. Guests may need to
          change all three to see a relevant rate.
        </p>
        <CopyText>{`You’re the AI assistant for Bayview Hotel. Use hotel local time. Standard check-in starts at 2 pm and checkout is at 11 am. Reception stores luggage before check-in.

For a new stay, ask for arrival and departure dates, number of rooms and guests. For arrivals before dawn, ask when the guest needs room access and refer them to [front desk number] to arrange late arrival.

Share [booking page] for live prices and room types. Ask guests to check dates and occupancy there. Only reservations staff can confirm special requests or change an existing stay.`}</CopyText>
      </>
    ),
  },
  {
    id: "two-beds",
    title: "Does a room for two come with two beds?",
    content: (
      <>
        <p>
          Capacity and bed layout are separate facts. Add both to the
          {" "}<Link href="/blog/train-whatsapp-chatbot-on-business-faqs">hotel FAQ</Link>.
          If a couple asks for “a double for two, separate beds please,” explain which
          room type has twin beds and where to select it.
        </p>
        <p>
          If the site only lets guests request a bed type, say so. When a guest asks
          for a WhatsApp update, have reception check the allocation and follow up with
          the verified arrangement before they travel.
        </p>
      </>
    ),
  },
];
