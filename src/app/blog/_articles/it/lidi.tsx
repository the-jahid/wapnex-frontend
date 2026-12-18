import { CopyText } from "../../copy-text";

export const lidi = [
  {
    id: "listino",
    title: "Quanto costa un ombrellone con due lettini?",
    content: (
      <>
        <p>
          Per dare un prezzo utile su WhatsApp, il chatbot del lido deve conoscere il periodo, la fila e
          la durata della permanenza. Una famiglia che arriva dopo pranzo potrebbe chiedere «mezza
          giornata» anche se la tariffa pomeridiana parte un’ora più tardi.
        </p>
        <p>
          Immagina uno stabilimento sulla Riviera romagnola che a luglio applica queste tariffe. Ogni
          postazione comprende un ombrellone e due lettini. Il terzo costa 6 € per turno e va autorizzato
          dalla direzione.
        </p>
        <table>
          <caption>Listino di esempio per una postazione a luglio</caption>
          <thead><tr><th scope="col">Fila</th><th scope="col">Giornata intera</th><th scope="col">Dalle 14:30</th></tr></thead>
          <tbody>
            <tr><th scope="row">Prima e seconda</th><td>38 €</td><td>26 €</td></tr>
            <tr><th scope="row">Dalla terza</th><td>30 €</td><td>20 €</td></tr>
          </tbody>
        </table>
        <p>
          Nelle istruzioni di Wapnex indica se la mezza giornata è prenotabile in anticipo, se esistono
          limiti per i lettini extra e quali servizi si pagano a parte. Associa ogni listino a date
          precise per evitare che l’assistente usi il prezzo di luglio a Ferragosto.
        </p>
      </>
    ),
  },
  {
    id: "pomeriggio",
    title: "Come rispondere a chi arriva prima del turno pomeridiano?",
    content: (
      <>
        <blockquote>
          <p><strong>Cliente</strong> — Il 18 luglio arriviamo alle due. Ci serve un ombrellone con tre lettini vicino al mare. Riusciamo a stare sui 30 euro?</p>
          <p><strong>Assistente</strong> — La tariffa pomeridiana parte alle 14:30. Vi andrebbe bene occupare la postazione da quell’ora?</p>
          <p><strong>Cliente</strong> — Sì, per mezz’ora ci fermiamo al bar.</p>
          <p><strong>Assistente</strong> — Con il terzo lettino spendereste 32 € nelle prime due file oppure 26 € dalla terza in poi. Volete chiedere la terza fila? La direzione deve verificare il posto e lo spazio per il lettino in più.</p>
        </blockquote>
        <p>
          Qui la terza fila è una preferenza. Il cliente potrebbe accettare anche la quarta, purché abbia
          il lettino extra. Chiedere quale delle due condizioni conta di più aiuta chi lavora in cassa a
          proporre un’alternativa.
        </p>
      </>
    ),
  },
  {
    id: "chatbot",
    title: "Come creare un assistente WhatsApp per il lido",
    content: (
      <>
        <p>
          Inserisci nel profilo di Wapnex il listino, il recapito della cassa e il collegamento alla
          mappa pubblica, se disponibile. Puoi collegare WhatsApp Business scansionando il codice QR da
          Dispositivi collegati. Sostituisci le indicazioni di esempio con quelle del tuo stabilimento.
        </p>
        <CopyText lang="it">{`Sei l’assistente virtuale di [lido e località]. Per una richiesta di ombrellone chiedi data, orario di arrivo, numero di postazioni e lettini totali. Verifica la fila preferita e se il cliente accetta alternative.

Usa soltanto le tariffe pubblicate per il periodo richiesto. Indica cosa è incluso e separa gli extra. Se l’arrivo precede il turno pomeridiano, spiega da che ora si può occupare il posto a tariffa ridotta.

Mostra [pagina di prenotazione] o [contatto della cassa]. Non assegnare numeri di ombrellone. Le richieste di posti vicini, modifiche e rimborsi vanno verificate dalla direzione.`}</CopyText>
      </>
    ),
  },
  {
    id: "vicini",
    title: "Può garantire due ombrelloni vicini?",
    content: (
      <>
        <p>
          La conferma spetta alla cassa, che può vedere le assegnazioni aggiornate. Scrivi al chatbot
          «Vorrei il 27 e il 28 per tutto il weekend». Un buon primo messaggio chiarisce se i due numeri
          indicano le date o le postazioni.
        </p>
        <p>
          Fai una seconda prova con una famiglia che vuole cambiare fila solo la domenica. Il riepilogo
          deve distinguere i due giorni, così l’addetto può controllare entrambi sulla mappa prima di
          rispondere.
        </p>
      </>
    ),
  },
];
