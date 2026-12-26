---
title: "Fatture d'acquisto"
description: "Inserire le fatture inviate dai fornitori, in modo che il costo sia rilevato alla data giusta e si sappia quanto si deve."
sourceHash: "508da6b0f6c5"
---
Una fattura d'acquisto è una fattura di un fornitore che verrà pagata in seguito. Non la crea l'azienda: la crea il fornitore. La si inserisce in Manager perché la contabilità mostri il costo e il debito.

::: note Pagamento immediato? La fattura d'acquisto non serve
Se si paga al momento dell'acquisto, non c'è alcun debito da registrare. Inserire invece un pagamento e scegliere sulla sua riga il conto di costo o l'articolo: vedere [Scegliere il conto](/banking/receipts-and-payments/#choosing-the-account). L'eccezione è un acquisto con ritenuta d'acconto, che deve essere una fattura anche se viene pagato subito.
:::

Attivare `Suppliers` e `Purchase Invoices` con `Customize`.

## Inserire una fattura d'acquisto

Aprire `Purchase Invoices` e fare clic su `New Purchase Invoice`.

| Campo | Che cosa inserire |
|---|---|
| `Issue date` | La data stampata sulla fattura del fornitore |
| `Due date` | `Immediate`, `Net` con un numero di giorni, oppure `By` con una data |
| `Reference` | Il numero della fattura del fornitore |
| `Supplier` | Chi l'ha emessa |
| `Purchase Quote`, `Purchase Order` | Collegamenti facoltativi |
| `Description` | Facoltativo |

Le righe:

| Colonna | Che cosa inserire |
|---|---|
| `Item` | Un articolo d'inventario o un articolo non inventariato, se li si usa. Gli articoli non inventariati funzionano anche per gli acquisti: per qualcosa che si compra regolarmente, assegnare a un articolo un conto d'acquisto e un prezzo in `Settings` → `Non-inventory Items`; scegliendolo, la riga viene compilata |
| `Account` | Che cos'era l'acquisto: un conto di costo, oppure un'attività come `Fixed assets, at cost` |
| `Description` | Dettaglio facoltativo |
| `Qty`, `Unit price` | Quantità e prezzo unitario |
| `Discount` | Se la colonna dello sconto è attiva |
| `Tax Code` | L'imposta sulla riga, se la si può detrarre |
| `Project`, `Division` | Se li si usa |

Opzioni sotto le righe:

| Opzione | Che cosa fa |
|---|---|
| `Amounts are tax inclusive` | I prezzi digitati comprendono l'imposta |
| `Freight-in` | Aggiunge le spese di spedizione e costi simili al costo degli articoli d'inventario della fattura. Vedere [Valorizzazione dell'inventario](/inventory/costing/). Se la spedizione è fatturata da un soggetto diverso dal fornitore della merce, vedere [Trasporto fatturato da terzi](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Se, pagando questo fornitore, si deve operare una ritenuta |
| `Also acts as goods receipt` | Per gli articoli d'inventario: la merce è arrivata insieme a questa fattura. Vedere [Le quantità che Manager tiene sotto controllo](/inventory/quantities/) |
| `Closed invoice` | Nasconde la fattura dagli elenchi in cui si sceglie una fattura |

Fare clic su `Create`.

::: warning I numeri del fornitore o i propri, non entrambi
Il campo `Reference` può contenere il numero di fattura del fornitore, oppure si può selezionare `Automatic reference` e lasciare che sia Manager a numerare le fatture. La numerazione automatica prende il numero più alto già usato e aggiunge uno, quindi un solo numero di fattura di un fornitore come 884213 fa sì che il successivo numero automatico sia 884214. Scegliere un metodo e mantenerlo.
:::

Per una fattura simile a una già inserita, aprire la fattura precedente e fare clic su `Clone`. Se è stato emesso un ordine d'acquisto, aprirlo e usare `Copy to` → `New Purchase Invoice`. Vedere [Preventivi d'acquisto, ordini e ricevute di beni](/purchases/purchase-orders/).

::: tip Allegare l'originale
Dopo il salvataggio, allegare dalla schermata di visualizzazione una scansione o una foto della fattura del fornitore. Sarà sempre possibile ritrovarla, e il commercialista potrà vederla senza doverla chiedere.
:::

## Che cosa fa ai conti

Una fattura di 500 per riparazioni più il 10% di imposta:

| Conto | Dare | Avere |
|---|--:|--:|
| Riparazioni e manutenzione | 500.00 | |
| Imposte Dovute | 50.00 | |
| Debiti vs. Fornitori (il fornitore) | | 550.00 |

L'imposta pagata riduce quanto si deve all'erario, ed è per questo che va in dare del conto `Tax payable`.

Se una riga contiene un articolo d'inventario, l'importo va nel conto `Inventory on hand` anziché in un costo. Diventa un costo quando la merce viene venduta.

## Quale conto scegliere

| La fattura riguarda | Conto |
|---|---|
| Un costo di esercizio: affitto, energia, telefono, riparazioni | Il conto di costo |
| Merce destinata alla rivendita, gestita a magazzino | Scegliere l'articolo d'inventario sulla riga |
| Attrezzature, veicoli, mobili | `Fixed assets, at cost`, poi il bene. Creare prima il bene nella scheda `Fixed Assets` |
| Qualcosa che sarà riaddebitato a un cliente | `Billable expenses`, poi il cliente. Vedere [Tempo fatturabile e spese fatturabili](/sales/billable-time/) |
| Un costo che copre i mesi futuri, come un'assicurazione annuale | Un conto dell'attivo «Risconti attivi», rilasciato mese per mese con una [scrittura contabile](/accountants/journal-entries/) |

## Stati

Gli stessi delle fatture di vendita, visti dal lato di chi acquista:

| Stato | Significato |
|---|---|
| `Coming due` | Non pagata, non ancora scaduta |
| `Overdue` | Non pagata, oltre la data di scadenza |
| `Paid in full` | Non resta nulla da pagare |
| `Overpaid` | È stato pagato più del totale della fattura |

Il pagamento è trattato in [Pagare i fornitori](/purchases/paying-suppliers/).

### Una fattura con stato Sovrapagato

`Overpaid` su una fattura significa che le è stato imputato più del suo totale. Fare clic sull'importo `Balance due` della fattura per vedere tutte le transazioni che le sono state applicate. Di solito la causa è una di queste:

| Causa | Rimedio |
|---|---|
| Il pagamento è stato digitato con l'importo sbagliato | Modificare il pagamento |
| Il pagamento è stato applicato alla fattura sbagliata | Modificare il pagamento e scegliere la fattura giusta |
| È stato davvero pagato troppo | Modificare il pagamento e dividerlo in due righe: una per il totale della fattura, con la fattura selezionata, e una per l'eccedenza, con il campo `Invoice` lasciato su `Automatic`. L'eccedenza va alle altre fatture non pagate del fornitore, a partire dalla scadenza più vecchia, oppure resta in attesa come credito per la successiva |
| È arrivata una nota di addebito dopo che la fattura era stata pagata | Farsi rimborsare e registrare l'incasso sulla fattura, oppure modificare la nota di addebito e svuotare il campo `Purchase Invoice`, in modo che il credito sia tenuto per la fattura successiva |

Comunicare al fornitore che cosa si preferisce: un rimborso, oppure il credito mantenuto sul proprio conto.

## Quando il proprio totale differisce di un centesimo da quello del fornitore

Manager calcola sconto e imposta riga per riga e arrotonda ogni riga. Alcuni fornitori sommano prima le righe e poi applicano lo sconto o l'imposta una sola volta. I due metodi possono differire di uno o due centesimi.

::: example
Due righe di 11.55 e 24.59 con uno sconto del 3%.

- Riga per riga: 11.20 + 23.85 = **35.05**
- Sul totale: 36.14 × 0.97 = 35.0558, arrotondato a **35.06**
:::

La fattura inserita deve corrispondere a quella del fornitore, altrimenti il suo estratto conto e il conto `Accounts payable` non quadreranno mai. In questo caso non usare uno sconto in percentuale. In alternativa:

- digitare i prezzi già scontati nel campo `Unit price` e aggiungere a uno di essi il centesimo mancante, oppure
- impostare la colonna `Discount` su `Exact amount` e inserire sconti la cui somma dia la cifra del fornitore.

Non importa quale riga riceve il centesimo.

Se la differenza dipende dall'imposta, selezionare `Amounts are tax inclusive` e inserire i prezzi comprensivi di imposta indicati sulla fattura del fornitore.

## Fatture che si ripetono

Affitti, abbonamenti e canoni di leasing possono essere impostati come fatture d'acquisto ricorrenti in `Settings` → `Recurring Transactions`. Vedere [Transazioni ricorrenti](/customize/recurring-transactions/).

## Inserire rapidamente molte fatture

`Batch Create` nella scheda `Purchase Invoices` permette di incollare righe da un foglio di calcolo. Vedere [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/).
