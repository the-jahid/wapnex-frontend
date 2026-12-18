import { CopyText } from "../../copy-text";

export const gommisti = [
  {
    id: "richiesta",
    title: "Quale cambio gomme chiede il cliente?",
    content: (
      <>
        <p>
          «Ho già le gomme, posso passare domani?» può indicare tre lavori diversi. Il cliente può avere
          quattro ruote complete in garage, quattro pneumatici da montare sui cerchi dell’auto oppure un
          treno in custodia presso un’altra sede. Per il banco cambia ciò che va preparato prima del suo
          arrivo.
        </p>
        <p>
          Nelle risposte automatiche di WhatsApp usa le parole dei clienti. Una domanda come «Le gomme
          che vuoi montare hanno già i loro cerchi?» è più facile da capire di un elenco di lavorazioni
          con i relativi codici.
        </p>
        <table>
          <caption>Tre messaggi da usare per addestrare l’assistente</caption>
          <thead><tr><th scope="col">Messaggio</th><th scope="col">Domanda successiva</th></tr></thead>
          <tbody>
            <tr><th scope="row">«Le porto io»</th><td>Hanno già i cerchi o dobbiamo usare quelli che monti adesso?</td></tr>
            <tr><th scope="row">«Sono da voi»</th><td>In quale sede le hai lasciate l’ultima volta?</td></tr>
            <tr><th scope="row">«Vorrei quattro gomme nuove»</th><td>Per quale auto desideri un preventivo? Indica modello e anno, se li conosci.</td></tr>
          </tbody>
        </table>
      </>
    ),
  },
  {
    id: "deposito",
    title: "Come gestire una richiesta con gomme in deposito?",
    content: (
      <>
        <p>
          Pensa a un’officina con una sede a Modena e una a Carpi. La sede più comoda per l’appuntamento
          potrebbe essere diversa da quella che ha ritirato le gomme in primavera.
        </p>
        <blockquote>
          <p><strong>Cliente</strong> — Posso passare a Carpi per il cambio gomme venerdì in pausa pranzo? Le avete voi.</p>
          <p><strong>Assistente</strong> — Ricordi in quale sede le hai lasciate e se erano già montate sui cerchi?</p>
          <p><strong>Cliente</strong> — Le ho lasciate a Modena, complete di cerchi. Venerdì ho tempo dalle 12 alle 14.</p>
          <p><strong>Assistente</strong> — Hai chiesto il cambio a Carpi venerdì tra le 12 e le 14, con ruote complete lasciate a Modena. Se occorre più tempo per il trasferimento, hai un altro giorno disponibile?</p>
          <p><strong>Cliente</strong> — Anche lunedì dopo le 17.</p>
        </blockquote>
        <p>
          Con queste informazioni il banco può verificare il deposito e l’eventuale trasferimento prima
          di proporre una data. Se per identificare le ruote serve una ricevuta, sarà l’addetto a
          spiegare come presentarla.
        </p>
      </>
    ),
  },
  {
    id: "istruzioni",
    title: "Come impostare il chatbot WhatsApp per gommisti",
    content: (
      <>
        <p>
          Aggiungi a Wapnex gli indirizzi e gli orari delle officine, comprese eventuali chiusure a
          pranzo. Collega il tuo numero scansionando il codice QR con WhatsApp. Incolla le istruzioni e
          completa le informazioni sulle sedi.
        </p>
        <CopyText lang="it">{`Sei l’assistente virtuale di [officina]. Per il cambio stagionale chiedi se il cliente ha già le gomme, se sono montate sui cerchi e chi le custodisce. Tieni distinte la sede di deposito e quella desiderata per il lavoro.

Chiedi giorno e fascia oraria. Per un acquisto raccogli marca, modello e anno dell’auto se disponibili, poi lascia al gommista la verifica di misure, compatibilità, prezzo e disponibilità.

Riepiloga le informazioni mancanti. Indica [recapito] per parlare con il banco. Non promettere trasferimenti, tempi di attesa o appuntamenti.`}</CopyText>
      </>
    ),
  },
  {
    id: "test",
    title: "Quando deve intervenire l’officina?",
    content: (
      <>
        <p>
          Se il cliente chiede una conferma tecnica o scrive «Sono in strada, arrivo tra dieci minuti»,
          l’addetto deve poter intervenire subito nella conversazione. In Wapnex puoi mettere in pausa le
          risposte automatiche per quella chat.
        </p>
        <p>
          Prova anche un caso in cui il cliente cambia sede a metà conversazione. Se nel riepilogo
          sparisce il luogo di deposito, modifica le istruzioni e ripeti la prova. Il banco deve
          ritrovare entrambi i luoghi senza rileggere tutti i messaggi.
        </p>
      </>
    ),
  },
];
