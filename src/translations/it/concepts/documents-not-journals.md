---
title: "Come Manager tiene la contabilità al posto dell'utente"
navTitle: "Come Manager tiene la contabilità"
description: "Si registra ciò che è accaduto come incasso, pagamento o fattura. Manager lo trasforma in partita doppia. Ecco come le due cose si collegano."
sourceHash: "1e9c951303ec"
---
I sistemi contabili più vecchi, e la maggior parte dei manuali, partono dal libro giornale: si scrive una scrittura e poi la si riporta nel libro mastro. Manager funziona al contrario. Si registra **ciò che è accaduto**, usando il tipo di documento che un'azienda ha già, e Manager ne ricava la scrittura.

## Si registrano documenti

| Che cosa è accaduto | Che cosa si inserisce in Manager | Scheda |
|---|---|---|
| È arrivato denaro su un conto bancario o in contanti | Un incasso | `Receipts` |
| È uscito denaro da un conto bancario o in contanti | Un pagamento | `Payments` |
| Si è spostato denaro tra i propri conti | Un trasferimento tra conti | `Inter Account Transfers` |
| Si è fatturato a un cliente che pagherà in seguito | Una fattura di vendita | `Sales Invoices` |
| Un fornitore ha emesso una fattura che si pagherà in seguito | Una fattura d'acquisto | `Purchase Invoices` |
| Si è rimborsato un cliente o si è ridotto quanto deve | Una nota di credito | `Credit Notes` |
| Un fornitore ha ridotto quanto gli si deve | Una nota di addebito | `Debit Notes` |
| Qualcuno ha pagato di tasca propria un costo aziendale | Una nota spese | `Expense Claims` |
| Si è calcolata la retribuzione di un dipendente | Una busta paga | `Payslips` |
| Tutto ciò che non rientra in nessun altro caso | Una scrittura contabile | `Journal Entries` |

Ogni scheda si attiva solo quando serve. Un'azienda che vende in contanti e non ha magazzino potrebbe usare `Bank and Cash Accounts`, `Receipts` e `Payments` e nient'altro. Vedere [Scegliere le schede](/start/tabs/).

## Manager crea le scritture

Ogni documento segue uno schema fisso. Alcuni esempi, ciascuno per un importo di 100 senza imposte:

**Un pagamento dell'affitto dal conto bancario**

| Conto | Dare | Avere |
|---|--:|--:|
| Affitti | 100.00 | |
| Disponibilità Liquide in Cassa | | 100.00 |

**Una fattura di vendita per una consulenza**

| Conto | Dare | Avere |
|---|--:|--:|
| Crediti vs. Clienti | 100.00 | |
| Ricavi da consulenze | | 100.00 |

**Un incasso da quel cliente, che paga la fattura**

| Conto | Dare | Avere |
|---|--:|--:|
| Disponibilità Liquide in Cassa | 100.00 | |
| Crediti vs. Clienti | | 100.00 |

Nei documenti si è scelto soltanto «quale conto bancario», «quale cliente» e «quale conto di ricavo o di costo». L'altro lato era implicito nel tipo di documento.

L'elenco completo è in [Che cosa registra ogni transazione](/reference/postings/).

## Il libro mastro è sempre aggiornato

Manager non memorizza le registrazioni del libro mastro. Le ricava dai documenti ogni volta che mostra una cifra. Ne derivano tre conseguenze utili:

- **Non esiste un passaggio di «contabilizzazione».** Un documento incide sui rendiconti nel momento stesso in cui viene salvato.
- **Una modifica sistema tutto.** Se in una vecchia fattura si cambia l'importo, la data o il conto, ogni rendiconto riflette la modifica. Non c'è nulla da stornare e reinserire.
- **L'eliminazione rimuove davvero.** Un documento eliminato non lascia traccia nei conti.

Proprio per questa libertà Manager ha anche una [data di chiusura](/accountants/lock-date/): quando un periodo è definitivo lo si blocca, così che nessuno lo modifichi per errore.

## Vedere le scritture dietro qualsiasi numero

Nella scheda `Summary` ogni saldo è un collegamento. Facendo clic sulla cifra accanto a `Accounts receivable`, Manager mostra chi deve il denaro. Facendo clic sul saldo di un cliente, elenca le fatture e gli incassi che lo compongono. Facendo clic sulla cifra accanto a un conto di costo si vedono tutte le transazioni che contiene, con le colonne `Debit` e `Credit`.

Quando un numero sembra sbagliato, è così che se ne scopre il motivo: farvi clic, e continuare a fare clic fino ad arrivare al documento.

## Conti che non occorre mai creare

Alcuni conti compaiono da soli quando si inizia a usare una funzione:

| Quando si aggiunge | Manager aggiunge il conto |
|---|---|
| Un conto bancario o in contanti | `Cash & cash equivalents` |
| Un cliente | `Accounts receivable` |
| Un fornitore | `Accounts payable` |
| Un articolo di inventario | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Un dipendente | `Employee clearing account` |
| Un'immobilizzazione | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Un codice di tassazione | `Tax payable` |

Ognuno è una sola riga dello stato patrimoniale che somma molti saldi più piccoli. `Accounts receivable` è il totale dovuto da tutti i clienti; l'importo di ciascun cliente è nella scheda `Customers`. I contabili li chiamano **conti di controllo**. Si possono rinominare e si possono suddividere, ma non eliminare finché la funzione è in uso. Maggiori dettagli in [Conti di controllo](/accountants/control-accounts/).

I conti di ricavo e di costo, invece, si progettano liberamente. Vedere [Piano dei conti](/accountants/chart-of-accounts/).

## Quando Manager non sa dove collocare qualcosa

Se si salva una riga senza scegliere un conto, l'importo finisce in un conto chiamato `Suspense`. Compare nella scheda `Summary` solo quando contiene qualcosa. Va trattato come un elenco di cose da fare: fare clic sul saldo, aprire ogni transazione e scegliere il conto giusto. Una contabilità completa non ha alcun saldo nel conto `Suspense`. Vedere [Il conto Sospeso](/accountants/suspense/).
