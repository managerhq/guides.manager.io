---
title: "Scegliere le schede"
description: "Una nuova azienda ha quattro schede. Le altre si attivano man mano che servono. Quali scegliere per i tipi di attività più comuni."
sourceHash: "6e2cf40a48ff"
---
Manager sa fare molte cose, e alla maggior parte delle aziende ne serve solo una parte. Per questo una nuova azienda mostra quattro schede, che sono sempre presenti:

- `Summary`: la situazione finanziaria e l'utile a colpo d'occhio.
- `Journal Entries`: per le rettifiche contabili.
- `Reports`: tutti i rendiconti.
- `Settings`: come è configurata l'azienda.

Tutto il resto si attiva con `Customize`.

## Attivare e disattivare le schede

1. Fare clic su `Customize`, sotto le schede a sinistra.
2. Selezionare le schede desiderate.
3. Fare clic su `Update`.

Alcune schede compaiono nell'elenco solo dopo aver selezionato quella da cui dipendono. `Receipts` e `Payments` richiedono `Bank and Cash Accounts`. `Sales Invoices` richiede `Customers`. `Credit Notes` richiede `Sales Invoices`.

Disattivare una scheda non elimina mai nulla. Una scheda che contiene registrazioni resta visibile anche se viene deselezionata.

## Suggerimenti per tipo di attività

| Tipo di attività | Schede con cui iniziare |
|---|---|
| Libero professionista o consulente | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Vedere [Un'attività di servizi individuale](/start/service-business/) |
| Negozio che vende in contanti | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Azienda commerciale o grossista | Le precedenti più `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Azienda con personale | Aggiungere `Employees` e `Payslips` |
| Azienda con attrezzature o veicoli | Aggiungere `Fixed Assets` e `Depreciation Entries` |
| Società di persone, o titolare unico che versa e preleva denaro | Aggiungere `Capital Accounts` |

Conviene iniziare con poco. Una scheda si può aggiungere in qualsiasi momento, senza effetti sulle registrazioni precedenti.

Meno schede significa anche un programma più semplice in ogni altra parte. I conti, i rendiconti, le impostazioni e i campi dei moduli che appartengono a una scheda compaiono solo quando la scheda è attiva.

## Schede che potrebbero non servire

| Scheda | Se ne può fare a meno se |
|---|---|
| `Customers`, `Sales Invoices` | Tutti pagano subito. Basta registrare un incasso e digitare il nome dell'acquirente |
| `Suppliers`, `Purchase Invoices` | Si paga tutto al momento dell'acquisto, anche quando il venditore consegna una fattura. Basta registrare un pagamento |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Questi documenti non servono. Nessuno di essi modifica i conti |
| `Inter Account Transfers` | Si ha un solo conto bancario o in contanti |
| `Inventory Transfers` | Tutta la merce è in un unico luogo |
| `Production Orders` | Tutto ciò che si vende viene acquistato già pronto |
| `Employees`, `Payslips` | Le paghe sono elaborate da qualcun altro e si registrano solo i totali |
| `Capital Accounts` | L'azienda è una società di capitali con soci. Vedere [Conti capitale](/assets/capital-accounts/) |

## Tutte le schede

| Scheda | A che cosa serve | Richiede |
|---|---|---|
| `Summary` | Stato patrimoniale e conto economico in un'unica schermata | Sempre attiva |
| `Bank and Cash Accounts` | Conti bancari, casse, carte di credito | |
| `Receipts` | Denaro ricevuto | `Bank and Cash Accounts` |
| `Payments` | Denaro pagato | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Denaro spostato tra i propri conti | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Confronto tra le proprie registrazioni e gli estratti conto bancari | `Bank and Cash Accounts` |
| `Expense Claims` | Costi aziendali che qualcuno ha pagato di tasca propria | |
| `Customers` | Persone e aziende a cui si vende a credito | |
| `Sales Quotes` | Preventivi inviati ai clienti | `Customers` |
| `Sales Orders` | Ordini di vendita ricevuti dai clienti | `Customers` |
| `Sales Invoices` | Fatture inviate ai clienti | `Customers` |
| `Credit Notes` | Riduzioni di quanto deve un cliente | `Sales Invoices` |
| `Late Payment Fees` | Addebiti sulle fatture scadute | `Sales Invoices` |
| `Delivery Notes` | Merci consegnate ai clienti | `Customers` |
| `Billable Time` | Ore lavorate per i clienti, da fatturare in seguito | `Sales Invoices` |
| `Withholding Tax Receipts` | Certificazioni delle imposte che i clienti hanno trattenuto sui pagamenti | `Sales Invoices` |
| `Suppliers` | Persone e aziende da cui si acquista a credito | |
| `Purchase Quotes` | Offerte ricevute dai fornitori o richieste a loro | `Suppliers` |
| `Purchase Orders` | Ordini effettuati presso i fornitori | `Suppliers` |
| `Purchase Invoices` | Fatture ricevute dai fornitori | `Suppliers` |
| `Debit Notes` | Riduzioni di quanto si deve a un fornitore | `Purchase Invoices` |
| `Goods Receipts` | Merci arrivate dai fornitori | `Suppliers` |
| `Inventory Items` | Merci acquistate, prodotte e vendute | |
| `Inventory Transfers` | Merce spostata tra posizioni | `Inventory Items` |
| `Inventory Write-offs` | Merce persa, danneggiata o consumata | `Inventory Items` |
| `Production Orders` | Trasformazione dei materiali in prodotti finiti | `Inventory Items` |
| `Projects` | Ricavi e costi delle singole commesse | |
| `Employees` | Le persone a cui si paga la retribuzione | |
| `Payslips` | Quanto ha guadagnato ogni dipendente in un periodo di paga | `Employees` |
| `Investments` | Azioni e altri titoli detenuti dall'azienda | |
| `Fixed Assets` | Attrezzature, veicoli, fabbricati | |
| `Depreciation Entries` | Il logorio annuale delle immobilizzazioni materiali | `Fixed Assets` |
| `Intangible Assets` | Software, licenze, brevetti | |
| `Amortization Entries` | Il consumo annuale delle immobilizzazioni immateriali | `Intangible Assets` |
| `Capital Accounts` | La quota di ogni titolare nell'azienda | |
| `Special Accounts` | Prestiti, depositi e altri conti di cui ne servono molti | |
| `Journal Entries` | Registrazioni manuali in dare e in avere | Sempre attiva |
| `Folders` | Raggruppamento di registrazioni collegate | |
| `Reports` | Tutti i rendiconti | Sempre attiva |
| `Settings` | Configurazione | Sempre attiva |

Ogni scheda è spiegata in una guida dedicata. I collegamenti sono in [Tutte le schede](/reference/tabs/).
