import { CopyText } from "../../copy-text";

export const pizzerie = [
  {
    id: "menu",
    title: "Come preparare il menù della pizzeria per WhatsApp",
    content: (
      <>
        <p>
          Per il primo test di Wapnex bastano due pizze, una variante e un supplemento. Scegli una
          combinazione che al banco crea spesso dubbi. Per esempio, da te «doppia mozzarella» significa
          una porzione extra oppure una pizza con mozzarella di bufala? Scrivi nel profilo come la chiama
          il pizzaiolo e quanto costa.
        </p>
        <table>
          <caption>Menù di esempio per il ritiro in pizzeria</caption>
          <thead><tr><th scope="col">Voce</th><th scope="col">Prezzo</th><th scope="col">Regola</th></tr></thead>
          <tbody>
            <tr><th scope="row">Margherita</th><td>6 €</td><td>Pomodoro, mozzarella e basilico</td></tr>
            <tr><th scope="row">Diavola</th><td>8 €</td><td>Pomodoro, mozzarella e salame piccante</td></tr>
            <tr><th scope="row">Doppia mozzarella</th><td>+1,50 €</td><td>Una porzione extra sulla singola pizza</td></tr>
          </tbody>
        </table>
        <p>
          Aggiungi gli orari in cui accetti ordini da asporto, l’indirizzo esatto del punto di ritiro e
          chi conferma i tempi. Se hai più sedi, chiedi quale pizzeria deve preparare l’ordine prima di
          fornire indicazioni.
        </p>
      </>
    ),
  },
  {
    id: "modifica",
    title: "Come correggere una comanda senza aggiungere una pizza?",
    content: (
      <>
        <p>
          La parola «invece» cambia il conto. Insegna all’assistente a distinguere una sostituzione da
          un’aggiunta e a verificare a quale pizza si riferisce la modifica.
        </p>
        <blockquote>
          <p><strong>Cliente</strong> — Due margherite e una diavola per le otto e un quarto. Passo io.</p>
          <p><strong>Assistente</strong> — Per il ritiro di oggi alle 20:15 ho segnato due margherite e una diavola. Va bene così?</p>
          <p><strong>Cliente</strong> — Anzi, al posto di una margherita fammi un’altra diavola. Su una metti doppia mozzarella.</p>
          <p><strong>Assistente</strong> — La doppia mozzarella va sulla margherita o su una delle due diavole?</p>
          <p><strong>Cliente</strong> — Su una diavola, grazie.</p>
        </blockquote>
        <p>
          Il riepilogo da mostrare al cliente potrebbe essere questo.
        </p>
        <CopyText lang="it">{`Ritiro richiesto per oggi alle 20:15. Una margherita da 6 €, una diavola da 8 € e una diavola con doppia mozzarella da 9,50 €. Sono tre pizze per un totale indicativo di 23,50 €. Ti torna? Il banco deve ancora confermare l’orario.`}</CopyText>
      </>
    ),
  },
  {
    id: "prompt",
    title: "Istruzioni da copiare in Wapnex per gli ordini da asporto",
    content: (
      <>
        <p>
          Crea un assistente in Wapnex e aggiungi il menù aggiornato della tua pizzeria. Sostituisci i
          campi tra parentesi, collega il numero WhatsApp con il codice QR e prova una conversazione da
          un secondo telefono.
        </p>
        <CopyText lang="it">{`Sei l’assistente virtuale di [pizzeria]. Usa il menù e i supplementi di [sede]. Chiedi giorno, ora e modalità di ritiro se mancano. Tieni separate le pizze uguali con condimenti diversi.

Quando il cliente cambia idea, sostituisci la voce indicata e riscrivi l’intera comanda. Se una modifica può riguardare più pizze, chiedi quale. Mostra quantità, varianti e totale indicativo.

Attendi la conferma del banco per prezzo e orario. Per un ordine già accettato, una domanda sugli allergeni o una voce assente dal menù, invita a contattare [numero del banco].`}</CopyText>
      </>
    ),
  },
  {
    id: "forno",
    title: "Che cosa succede se il forno è già pieno?",
    content: (
      <>
        <p>
          Il banco può mettere in pausa l’IA nella chat e proporre un orario che ha appena verificato. Se
          la prossima infornata libera è alle 20:40, chiedi al cliente se il nuovo orario va bene prima
          di stampare la comanda.
        </p>
        <p>
          A fine serata rivedi le conversazioni in cui hai dovuto correggere le quantità. Se i clienti
          scrivono spesso «una rossa» e il tuo menù ne prevede due, aggiungi una domanda che chiarisca
          quale vogliono.
        </p>
      </>
    ),
  },
];
