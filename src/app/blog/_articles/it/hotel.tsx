import { CopyText } from "../../copy-text";

export const hotel = [
  {
    id: "preventivo",
    title: "Che cosa serve per un preventivo di soggiorno?",
    content: (
      <>
        <p>
          «Avete posto dal 10 al 13 luglio? Siamo in cinque, forse sei per la cena del sabato». Se usi
          l’ultimo numero per cercare le camere, rischi di proporre una sistemazione troppo grande. Per
          prima cosa chiedi quante persone dormiranno in struttura. Poi dividi gli ospiti per camera e
          verifica chi si fermerà a cena.
        </p>
        <p>
          In un agriturismo nelle Langhe, per esempio, il ristorante potrebbe essere aperto al pubblico
          solo nel fine settimana. Inserisci in Wapnex i giorni di apertura, i pasti inclusi nelle
          tariffe e le regole per gli ospiti esterni. Specifica anche se la richiesta di un tavolo va
          fatta a parte.
        </p>
        <ol>
          <li><strong>Soggiorno.</strong> Fai ripetere le date con il mese in lettere. Dal 10 al 13 luglio sono tre pernottamenti.</li>
          <li><strong>Camere.</strong> Chiedi come distribuire gli ospiti e se servono letti separati. Se la tariffa varia per età, indica le fasce previste dal listino.</li>
          <li><strong>Trattamento.</strong> Distingui la colazione dalla mezza pensione e annota le cene extra con il relativo giorno.</li>
        </ol>
      </>
    ),
  },
  {
    id: "conversazione",
    title: "Come rispondere a una famiglia che chiede due camere?",
    content: (
      <>
        <p>
          In questo esempio la famiglia vorrebbe portare a cena un parente che abita in zona.
          Alla reception servono due numeri, uno per le camere e uno per il ristorante.
        </p>
        <blockquote>
          <p><strong>Ospite</strong> — Dal 10 al 13 luglio vorremmo due camere con mezza pensione. Siamo in cinque. Sabato a cena forse saremo in sei.</p>
          <p><strong>Assistente</strong> — Come vorreste dividervi nelle due camere? La sesta persona si ferma solo a cena?</p>
          <p><strong>Ospite</strong> — Sì, mio fratello viene solo sabato sera. Per noi una matrimoniale e una tripla con tre letti singoli.</p>
          <p><strong>Assistente</strong> — Ho annotato tre notti per cinque persone in mezza pensione, una matrimoniale e una tripla con letti separati. Per sabato chiedete un coperto in più. La reception deve verificare la disposizione dei letti e il posto a tavola.</p>
        </blockquote>
        <p>
          Se il ristorante è al completo, la reception può proporre comunque il soggiorno e spiegare
          quali pasti sono possibili. Prima di inviare il preventivo, controlla se il prezzo riportato è
          per camera, per persona o per l’intero periodo.
        </p>
      </>
    ),
  },
  {
    id: "istruzioni",
    title: "Come configurare Wapnex per le prenotazioni dirette",
    content: (
      <>
        <p>
          Crea il profilo della struttura in Wapnex, inserisci il collegamento alla pagina di
          prenotazione e adatta queste istruzioni. Dal telefono apri i dispositivi collegati di WhatsApp
          e scansiona il codice QR mostrato da Wapnex. Puoi usare il numero che gli ospiti già conoscono.
        </p>
        <CopyText lang="it">{`Sei l’assistente virtuale di [struttura]. Rispondi nella lingua dell’ospite. Per un preventivo chiedi solo i dati mancanti su arrivo, partenza, persone per camera, letti e pasti.

Per la mezza pensione usa [regole e giorni di apertura]. Annota a parte i coperti per ospiti esterni. Se manca un’informazione, indica [contatto della reception].

Riepiloga la richiesta e condividi [pagina di prenotazione] per consultare le tariffe. Non garantire prezzi, camere comunicanti, letti specifici o tavoli. La reception verifica le richieste particolari.`}</CopyText>
      </>
    ),
  },
  {
    id: "lingue",
    title: "Il chatbot risponde anche ai turisti stranieri?",
    content: (
      <>
        <p>
          Sì. Wapnex risponde nella lingua del messaggio ricevuto. Secondo{" "}
          <a href="https://www.istat.it/comunicato-stampa/i-flussi-turistici-anno-2024/">Istat</a>, nel
          2024 le presenze della clientela straniera in Italia sono cresciute dell’8,4% rispetto al 2023.
          Per scegliere le lingue da provare, parti dalle richieste che arrivano davvero alla tua
          struttura.
        </p>
        <p>
          Prima di attivare le risposte automatiche per tutti gli ospiti, prova la stessa richiesta in
          due lingue. Controlla che la tripla rimanga una camera con tre letti separati e che il sesto
          commensale compaia solo per la cena di sabato.
        </p>
      </>
    ),
  },
];
