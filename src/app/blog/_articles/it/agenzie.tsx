import { CopyText } from "../../copy-text";

export const agenzie = [
  {
    id: "annuncio",
    title: "Quale annuncio ha visto il cliente?",
    content: (
      <>
        <p>
          Due trilocali in vendita nello stesso palazzo di Bologna hanno la stessa foto del cortile. Uno
          ha due camere da letto, l’altro ha una camera e uno studio di passaggio. Alla domanda «Va bene
          per due studenti?» un semplice sì rischia di far perdere un pomeriggio a chi viene da fuori
          città.
        </p>
        <p>
          Assegna un riferimento breve a ogni immobile e ripetilo nel testo dell’annuncio vicino al
          contatto WhatsApp. Nel profilo di Wapnex riporta lo stesso codice e la descrizione degli
          ambienti. Se ricevi solo un collegamento che il chatbot non riconosce, chiedi di copiare il
          riferimento.
        </p>
        <ul>
          <li><strong>BO-14.</strong> Soggiorno con angolo cottura e due camere con ingressi indipendenti dal corridoio. Terzo piano con ascensore.</li>
          <li><strong>BO-18.</strong> Soggiorno, camera matrimoniale e studio da cui si accede alla camera. Secondo piano con ascensore.</li>
        </ul>
        <p>
          Sono schede di esempio. Nella scheda reale aggiungi la data dell’ultima verifica e indica quali
          informazioni deve confermare un agente. Aggiorna i riferimenti quando ritiri un annuncio.
        </p>
      </>
    ),
  },
  {
    id: "visita",
    title: "Quali domande fare su WhatsApp prima della visita?",
    content: (
      <>
        <p>
          Chiedi quale caratteristica è essenziale per chi cerca casa. Per una persona può essere la
          disposizione delle stanze, per un’altra la possibilità di vedere l’appartamento in video prima
          di affrontare il viaggio.
        </p>
        <blockquote>
          <p><strong>Cliente</strong> — Buongiorno, vorrei visitare il trilocale BO-18. Ci servono due camere separate.</p>
          <p><strong>Assistente</strong> — Nella scheda BO-18 si passa dallo studio per entrare in camera. Vi servono due stanze accessibili direttamente dal corridoio?</p>
          <p><strong>Cliente</strong> — Esatto. Ce n’è un altro nello stesso palazzo?</p>
          <p><strong>Assistente</strong> — La scheda BO-14 indica due camere con accessi separati. L’agente può controllare se è ancora in vendita. Quando vi farebbe comodo visitarlo?</p>
          <p><strong>Cliente</strong> — Giovedì dopo le 18 oppure sabato mattina. Prima vorremmo vedere la planimetria.</p>
        </blockquote>
        <p>
          Il riepilogo per l’agente deve indicare BO-14 come immobile da verificare e la planimetria come
          prossima richiesta. Invia la versione che l’agenzia ha autorizzato a condividere e attendi una
          risposta prima di concordare la visita.
        </p>
      </>
    ),
  },
  {
    id: "configurazione",
    title: "Come configurare Wapnex per un’agenzia immobiliare",
    content: (
      <>
        <p>
          Crea l’assistente in Wapnex, inserisci le schede pubbliche e collega il numero dell’agenzia con
          il codice QR. Usa un primo gruppo di annunci che conosci bene per verificare le risposte prima
          di estendere il servizio.
        </p>
        <CopyText lang="it">{`Sei l’assistente virtuale di [agenzia]. Chiedi il riferimento dell’annuncio se manca. Descrivi soltanto le caratteristiche presenti nella scheda corrispondente. Se un dato manca, scrivi che lo verificherà l’agente.

Chiedi quale requisito è indispensabile. Prima di proporre un altro immobile, verifica che il cliente voglia valutare alternative. Per la visita raccogli due fasce orarie e la preferenza tra video e presenza.

Riepiloga riferimento scelto, requisito, materiali richiesti e orari. Non chiedere documenti personali. La disponibilità e gli appuntamenti richiedono conferma da [recapito dell’agenzia].`}</CopyText>
      </>
    ),
  },
  {
    id: "controllo",
    title: "Come evitare di promettere una visita già occupata?",
    content: (
      <>
        <p>
          Prova a scrivere «Perfetto, allora ci vediamo sabato alle 10». Se la visita è ancora da
          verificare, il chatbot deve registrare la preferenza e spiegare chi risponderà. L’agente
          controlla l’agenda e l’accesso alle chiavi prima di intervenire nella chat.
        </p>
        <CopyText lang="it">{`Buongiorno, sono [nome] di [agenzia]. Ho verificato la disponibilità per la visita all’immobile [riferimento] il [data] alle [ora]. Se per lei va bene, ci troviamo a [punto d’incontro]. Mi conferma?`}</CopyText>
      </>
    ),
  },
];
