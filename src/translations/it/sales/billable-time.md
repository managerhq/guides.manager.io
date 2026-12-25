---
title: "Tempo fatturabile e spese fatturabili"
navTitle: "Tempo e spese fatturabili"
description: "Registrare man mano le ore lavorate e i costi sostenuti per conto di un cliente, e fatturarli in seguito in un solo passaggio."
sourceHash: "ae06c467bf8b"
---
Chi lavora a tariffa oraria, o sostiene costi per un cliente e poi glieli riaddebita, ha bisogno di un posto in cui raccogliere quegli importi fino alla fatturazione. Manager ne ha uno per ciascun caso.

## Tempo fatturabile

### Impostarlo

Attivare `Billable Time` con `Customize`. Se un cliente ha una tariffa oraria abituale, inserirla nell'anagrafica del cliente in `Autofill` → `Billable Time` → `Hourly rate`.

### Registrare il tempo

Aprire `Billable Time` e fare clic su `New Billable Time`.

| Campo | Che cosa inserire |
|---|---|
| `Date` | Il giorno in cui è stato svolto il lavoro |
| `Customer` | Per chi è stato svolto |
| `Description` | Che cosa è stato fatto. Diventa il testo della riga della fattura |
| `Hourly rate` | Compilato dall'anagrafica del cliente |
| `Hours`, `Minutes` | Il tempo impiegato |
| `Status` | All'inizio è `Uninvoiced`. Non toccarlo: lo cambia la fatturazione |

Il tempo fatturabile è una registrazione del lavoro da addebitare. Non è un rilevatore di presenze: non ha orari di inizio e di fine e non alimenta le buste paga.

Per registrare chi ha svolto il lavoro o di che tipo di lavoro si trattava, aggiungere [campi personalizzati](/customize/custom-fields/) al tempo fatturabile, per esempio il nome di un collaboratore o un elenco di tipi di servizio. Possono comparire come colonne nella scheda, dove si può cercare e ordinare in base ad essi.

### Fatturarlo

1. Aprire la scheda `Customers`. La colonna `Uninvoiced` mostra, per ogni cliente, il valore del tempo non ancora fatturato.
2. Fare clic sull'importo. Manager elenca le registrazioni.
3. Spuntare quelle da fatturare e fare clic su `New Sales Invoice`.

Manager crea una fattura con una riga per ogni registrazione e porta quelle registrazioni allo stato `Invoiced`. Ogni registrazione mostra ora la fattura in cui è confluita.

La fattura è una fattura normale. Usare `Edit` per aggiungere altre righe, cambiare un prezzo o concedere uno sconto prima di inviarla. Partire dall'elenco `Uninvoiced` e aggiungere le altre righe dopo: nella fattura non c'è un pulsante per richiamare il tempo.

### Addebitare meno di quanto registrato

| Quando | Che cosa fare |
|---|---|
| Prima della fatturazione, non verrà mai fatturato | Modificare la registrazione e impostare `Status` su `Written-off` |
| Prima della fatturazione, se ne fatturerà una parte | Modificare la registrazione e ridurre il tempo o la tariffa |
| Durante la fatturazione | Modificare la nuova fattura e abbassare il prezzo oppure inserire un valore in `Discount` sulla riga |
| Dopo la fatturazione | Una [nota di credito](/sales/credit-notes/) con una riga su `Billable time - invoiced`, con la fattura selezionata. Se il cliente semplicemente non può pagare, stralciare invece il credito: vedere [Scritture contabili](/accountants/journal-entries/) |

### Stati

| Stato | Significato |
|---|---|
| `Uninvoiced` | Registrato e in attesa di fatturazione |
| `Invoiced` | Presente in una fattura di vendita |
| `Written-off` | Non verrà fatturato. Modificare la registrazione, impostare lo stato e la data in cui vi si è rinunciato |

### Che cosa fa in contabilità

::: accountant
Il tempo fatturabile è rilevato come ricavo quando il lavoro viene svolto, non quando viene fatturato.

Quando si registra un lavoro di 300:

| Conto | Dare | Avere |
|---|--:|--:|
| Tempo fatturabile (attivo) | 300.00 | |
| Tempo fatturabile - movimento (ricavi) | | 300.00 |

Quando viene fatturato, quella scrittura viene stornata alla data della fattura e la riga della fattura accredita `Billable time - invoiced`:

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti | 300.00 | |
| Tempo fatturato (ricavi) | | 300.00 |
| Tempo fatturabile - movimento (ricavi) | 300.00 | |
| Tempo fatturabile (attivo) | | 300.00 |

Il ricavo netto dei due passaggi è 300, rilevato quando il lavoro è stato svolto. `Billable time` nello stato patrimoniale rappresenta i lavori in corso non ancora fatturati. Uno stralcio storna la prima scrittura alla data dello stralcio.

Se si cambia il prezzo sulla fattura, cambia solo la riga `Billable time - invoiced`. Lo storno è sempre per i 300 registrati. Fatturando il tempo a 250, il ricavo finale è 250: i 300 rilevati in precedenza, meno i 300 stornati, più i 250 fatturati.
:::

In parole semplici: il tempo non fatturato compare come attività nella scheda `Summary` e conta già come ricavo.

`Reports` → `Billable Time Summary` fornisce i totali per cliente.

## Spese fatturabili

Una spesa fatturabile è un costo che si sostiene per un cliente e che gli verrà riaddebitato: un corriere, un diritto di deposito, i materiali per il suo lavoro.

### Impostarle

Andare in `Settings` → `Billable Expenses` e spuntare `Enabled`. Manager aggiunge il conto `Billable expenses`.

### Registrarne una

Quando si registra il pagamento, la fattura d'acquisto o la nota spese relativi al costo, scegliere `Billable expenses` come conto sulla riga e poi scegliere il cliente in `Customer`.

A questo punto il costo non è una spesa dell'azienda. Resta nello stato patrimoniale come importo da recuperare.

Lo stesso si può fare su una riga di una scrittura contabile. Anche una [nota di addebito](/purchases/debit-notes/) del fornitore per un costo reso fatturabile va su `Billable expenses` e sullo stesso cliente. Compare come importo negativo da riaddebitare.

::: note L'imposta sul costo
- **Imposta recuperabile** (IVA o GST sugli acquisti): usare come di consueto il codice di tassazione sulla riga d'acquisto. L'imposta va sul conto dell'imposta e solo il costo netto diventa fatturabile.
- **Imposta non recuperabile**: non usare alcun codice di tassazione e inserire il prezzo intero. L'imposta fa parte del costo che si riaddebita.
:::

### Fatturarle

Compaiono nella stessa colonna `Uninvoiced` della scheda `Customers`, insieme al tempo fatturabile. Fare clic sull'importo, spuntare le spese e fare clic su `New Sales Invoice`.

::: accountant
Alla fatturazione, la riga della fattura accredita `Billable expenses - invoiced` (ricavi) e il costo originario passa dal conto dell'attivo `Billable expenses` a `Billable expenses - cost` (costi). Il conto economico mostra così il riaddebito e il relativo costo su righe separate.
:::

Se l'elenco comprende un importo negativo proveniente da una nota di addebito, spuntarlo insieme al costo a cui si riferisce. Altrimenti si fattura al cliente il costo intero e si trattiene l'accredito del fornitore.

### Ricarico e riduzione

La riga della fattura parte dal costo. Cambiare il prezzo sulla fattura se si aggiunge un margine o si decide di assorbire una parte del costo. Cambia solo l'importo che va su `Billable expenses - invoiced`. L'importo che passa a `Billable expenses - cost` è sempre quanto è stato pagato, quindi la differenza fra i due conti è l'utile o la perdita sui riaddebiti.

::: example
Sono stati pagati 350 di materiali per un cliente, fatturati poi a 400. `Billable expenses - invoiced` mostra 400, `Billable expenses - cost` mostra 350 e l'utile è 50.
:::

### Un costo che non verrà recuperato

| Quando | Che cosa fare |
|---|---|
| Prima della fatturazione | Modificare il pagamento o la fattura d'acquisto e cambiare il conto sulla riga da `Billable expenses` a un normale conto di costo. Diventa una spesa propria |
| Durante la fatturazione | Abbassare il prezzo oppure inserire un valore in `Discount` sulla riga della fattura. Uno sconto del 100% equivale a regalare il costo |
| Dopo la fatturazione | Una [nota di credito](/sales/credit-notes/) con una riga su `Billable expenses - invoiced`. Riduce quanto deve il cliente e lascia il costo com'era. In una nota di credito non si può scegliere direttamente `Billable expenses` |

### Inserire a mano un costo in una fattura

L'elenco `Uninvoiced` è la strada sicura. Se il riaddebito viene digitato a mano in una fattura, scegliere `Billable expenses - invoiced` come conto sulla riga. Poi indicare a Manager a quale costo si riferisce:

- **Il costo era già stato registrato.** Modificare il pagamento o la fattura d'acquisto. Sulla riga `Billable expenses`, cambiare `Invoice` da `Uninvoiced` a quella fattura di vendita.
- **Il costo arriva dopo.** Quando lo si registra, scegliere `Billable expenses`, il cliente e quella fattura di vendita in `Invoice`.

::: warning
Se si salta questo passaggio, il costo resta in `Billable expenses` come se fosse ancora da fatturare. L'attivo e l'utile risultano entrambi sopravvalutati finché non lo si collega.
:::
