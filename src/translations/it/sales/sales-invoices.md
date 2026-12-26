---
title: "Fatture di vendita"
description: "Creare una fattura, capire ogni opzione del modulo e leggere gli stati delle fatture."
sourceHash: "dc61139d94e2"
---
Una fattura di vendita dice a un cliente quanto deve ed entro quando. In contabilità fa due cose alla data di emissione: registra il ricavo e registra il credito verso il cliente.

::: note Pagamento immediato? La fattura non serve
Una fattura è per un cliente che paga in seguito. Se il cliente paga al momento della vendita, registrare invece un incasso e scegliere sulla sua riga il conto delle vendite o l'articolo: vedere [Una vendita in contanti](/banking/receipts-and-payments/#a-cash-sale). L'eccezione è una vendita con ritenuta d'acconto, che deve essere una fattura anche se viene pagata subito.
:::

Attivare `Customers` e `Sales Invoices` con `Customize`.

## Creare una fattura

Aprire `Sales Invoices` e fare clic su `New Sales Invoice`.

### La parte superiore del modulo

| Campo | Che cosa inserire |
|---|---|
| `Issue date` | La data della fattura. Il ricavo decorre da questa data |
| `Due date` | `Immediate`, `Net` con un numero di giorni dalla data di emissione, oppure `By` con una data fissa |
| `Reference` | Il numero della fattura. Spuntando `Automatic reference`, Manager usa il numero successivo al più alto già utilizzato. Dei riferimenti esistenti vengono lette solo le cifre, quindi con la numerazione automatica evitare prefissi come INV-: vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Il cliente a cui si fattura. Le sue condizioni di pagamento e il suo indirizzo di fatturazione vengono compilati |
| `Sales Quote`, `Sales Order` | Collegamenti facoltativi al preventivo o all'ordine da cui deriva la fattura. Compaiono dopo aver scelto un cliente |
| `Billing address` | Dall'anagrafica del cliente. Si può cambiare per questa fattura |
| `Exchange rate` | Solo per i clienti in valuta estera |
| `Description` | Intestazione facoltativa per l'intera fattura |

### Le righe

| Colonna | Che cosa inserire |
|---|---|
| `Item` | Un articolo di inventario, un articolo non inventariato o un kit. Scegliendone uno vengono compilati descrizione, prezzo, conto e codice di tassazione |
| `Account` | Il conto di ricavo della riga. Compilato se è stato scelto un articolo |
| `Description` | Ciò che si addebita |
| `Qty` | Quantità |
| `Unit price` | Prezzo di un'unità |
| `Discount` | Compare se si attiva la colonna dello sconto. Una percentuale o un importo |
| `Tax Code` | Compare una volta creati i codici di tassazione |
| `Project`, `Division` | Compaiono se vengono usati |

Totale di riga = `Qty` × `Unit price` − `Discount`. Fare clic su `Add line` per aggiungerne altre.

Uno sconto inserito nella colonna `Discount` non viene registrato su un conto a sé. Riduce l'importo della riga, quindi viene registrato un ricavo inferiore, esattamente come se fosse stato digitato un prezzo più basso. Per vedere in contabilità gli sconti concessi come cifra separata, aggiungere invece una riga distinta: scegliere un conto come «Sconti concessi», descrivere lo sconto e inserirlo come `Unit price` negativo.

Gli articoli non sono indispensabili. Per un'attività semplice basta digitare una descrizione, scegliere il conto delle vendite e inserire un prezzo. Gli articoli fanno risparmiare battute quando si vendono ripetutamente le stesse cose: vedere [Articoli non inventariati](#non-inventory-items) più sotto.

### Le opzioni

Sotto le righe c'è un elenco di caselle di controllo. Ognuna attiva una funzione per questa fattura.

| Opzione | A cosa serve |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Mostra quelle colonne |
| `Amounts are tax inclusive` | I prezzi digitati comprendono già l'imposta. Senza la spunta, l'imposta viene aggiunta al prezzo |
| `Rounding` | Arrotonda il totale della fattura. La differenza va su `Rounding expense` |
| `Withholding tax` | Per i clienti che devono operare una ritenuta quando pagano. Vedere [Ritenuta d'acconto](/tax/withholding-tax/) |
| `Early payment discount` | Offre uno sconto se la fattura viene pagata entro un certo numero di giorni |
| `Late payment fees` | Addebita una percentuale mensile in caso di pagamento in ritardo. Vedere [Interessi di mora e sconti per pagamento anticipato](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Per le fatture in valuta estera, stampa il totale anche nella propria valuta |
| `Custom title` | Sostituisce la parola «Fattura» in alto, per esempio con «Fattura fiscale» |
| `Custom theme` | Usa un layout diverso. Vedere [Temi e piè di pagina](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Li omette dalla fattura stampata |
| `Show item images`, `Show tax amount column` | Li aggiunge alla fattura stampata |
| `Also acts as delivery note` | Per le fatture con articoli di inventario: con questa fattura la merce esce dal magazzino. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/) |
| `Footers` | Testo in fondo, per esempio le coordinate bancarie |
| `Closed invoice` | Sulle fatture esistenti. Nasconde la fattura dagli elenchi in cui si sceglie una fattura |

Fare clic su `Create`. Compare la fattura finita.

::: tip Impostarle una volta sola
Se su ogni fattura si spuntano le stesse opzioni, impostarle come valori predefiniti. Nell'elenco `Sales Invoices` fare clic su `Form Defaults`, compilare il modulo così come deve presentarsi una nuova fattura e fare clic su `Update`. Di solito si tratta di numerazione automatica, condizioni di pagamento e piè di pagina. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).
:::

## Partire da un documento esistente

Raramente occorre digitare una fattura da zero.

| Punto di partenza | Come |
|---|---|
| Una fattura precedente per la stessa cosa | Aprirla e fare clic su `Clone` |
| Un preventivo, un ordine o un documento di trasporto | Aprirlo, `Copy to` → `New Sales Invoice`. Vedere [Preventivi e ordini](/sales/quotes-and-orders/) |
| Una fattura d'acquisto per merce che viene rivenduta | Aprirla, `Copy to` → `New Sales Invoice`. Le righe vengono riportate ai prezzi di vendita. Scegliere il cliente |
| Tempo e spese fatturabili | Dalla colonna `Uninvoiced` della scheda `Customers`. Vedere [Tempo e spese fatturabili](/sales/billable-time/) |

::: tip Aggiornare un vecchio prezzo
Una fattura clonata o copiata riporta i prezzi del documento da cui deriva. Se nel frattempo il prezzo di un articolo è cambiato, svuotare il campo `Item` sulla riga e scegliere di nuovo lo stesso articolo. Manager inserisce il prezzo attuale dell'articolo, insieme alla descrizione, alla quantità e al codice di tassazione abituali, che vanno quindi ricontrollati. Funziona in ogni modulo che contiene articoli.
:::

## Inviarla

Dalla schermata di visualizzazione della fattura:

- `Print` la stampa.
- `PDF` la scarica.
- `Email` la invia come allegato PDF, una volta configurata l'[email](/customize/email/).

## Che cosa fa la fattura in contabilità

Una fattura di 1,000 più il 10% di imposta:

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti (il cliente) | 1,100.00 | |
| Vendite | | 1,000.00 |
| Imposte Dovute | | 100.00 |

Se le righe contengono articoli di inventario, il costo di quella merce passa da `Inventory on hand` a `Inventory - cost` alla stessa data. Vedere [Valorizzazione dell'inventario](/inventory/costing/).

## Stati

La colonna `Status` indica a che punto è ogni fattura.

| Stato | Significato |
|---|---|
| `Coming due` | Non pagata, e la scadenza non è ancora passata |
| `Overdue` | Non pagata, e la scadenza è passata |
| `Paid in full` | Non resta nulla da pagare |
| `Overpaid` | A fronte della fattura è stato ricevuto più del suo totale |

`Balance due` mostra quanto resta da pagare. Fare clic per vedere i pagamenti e gli accrediti applicati alla fattura. `Days to Due Date` e `Days overdue` aiutano a ordinare per urgenza.

La registrazione del pagamento è trattata in [Incassare i pagamenti](/sales/getting-paid/).

## Modificare o annullare una fattura

- **Un errore, prima che il cliente abbia agito in base alla fattura:** usare `Edit` e correggerla.
- **Il cliente l'ha già ricevuta:** lasciare la fattura ed emettere una [nota di credito](/sales/credit-notes/), così le proprie registrazioni e quelle del cliente mostrano gli stessi documenti.
- **Creata per errore:** `Edit`, poi `Delete`. Una fattura a cui è collegato un pagamento non può essere eliminata finché il pagamento non viene modificato.

Se la data della fattura cade in un periodo bloccato, vedere [Data di chiusura](/accountants/lock-date/).

## Articoli non inventariati

Se si fatturano ripetutamente gli stessi servizi, crearli una volta sola in `Settings` → `Non-inventory Items`. Ognuno ha un nome, una descrizione predefinita, un prezzo di vendita, un conto di ricavo e un codice di tassazione. Scegliendo l'articolo su una riga vengono compilati tutti.

Un articolo non inventariato non ha quantità di magazzino né costo. Per la merce tenuta a magazzino, usare gli [articoli di inventario](/inventory/basics/).

## Fatture che si ripetono

Per un cliente a cui si fattura lo stesso importo ogni mese, impostare una fattura di vendita ricorrente in `Settings` → `Recurring Transactions`, oppure aprire una fattura esistente e usare `Copy to` → `New Recurring Sales Invoice`. Vedere [Transazioni ricorrenti](/customize/recurring-transactions/).

## Rendiconti utili

| Rendiconto | Mostra |
|---|---|
| `Aged Receivables` | Le fatture non pagate per anzianità |
| `Sales Invoice Totals by Customer` | A chi si è venduto di più in un periodo |
| `Sales Invoice Totals by Item` | Che cosa si è venduto di più |
| `Sales Invoice Totals by Custom Field` | Le vendite raggruppate secondo un campo proprio, per esempio il venditore |

I tre rendiconti dei totali contano solo le fatture di vendita. Una vendita registrata come incasso senza fattura non vi compare, quindi i loro totali possono essere inferiori a quelli dei conti delle vendite.

`Sales Invoice Totals by Custom Field` può raggruppare in base a un campo personalizzato della fattura, della riga della fattura, del cliente, dell'articolo di inventario o dell'articolo non inventariato. Questo copre la maggior parte delle domande: vendite per venditore (un campo della fattura), per paese (un campo del cliente), per marca (un campo dell'articolo). Le vendite in cui il campo è vuoto sono escluse dal rendiconto. Vedere [Campi personalizzati](/customize/custom-fields/).
