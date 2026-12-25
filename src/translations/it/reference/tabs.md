---
title: "Tutte le schede"
description: "Riferimento: tutte le schede nell'ordine in cui compaiono, a che cosa serve ciascuna, che cosa richiede e la guida che la spiega."
sourceHash: "befda6fa3c38"
---
Le schede si attivano e si disattivano con `Customize`, sotto l'elenco delle schede. Quattro sono sempre attive. Una scheda che contiene registrazioni resta visibile anche se la spunta viene tolta. Vedere [Scegliere le schede](/start/tabs/).

| Scheda | Che cosa registra | Incide sui conti | Richiede | Guida |
|---|---|---|---|---|
| `Summary` | – | – | Sempre attiva | [La scheda Sommario](/reports/summary/) |
| `Bank and Cash Accounts` | Conti bancari, casse contanti, carte | – | | [Conti bancari e in contanti](/banking/bank-accounts/) |
| `Receipts` | Il denaro ricevuto | Sì | `Bank and Cash Accounts` | [Incassi e pagamenti](/banking/receipts-and-payments/) |
| `Payments` | Il denaro pagato | Sì | `Bank and Cash Accounts` | [Incassi e pagamenti](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Il denaro spostato tra i propri conti | Sì | `Bank and Cash Accounts` | [Trasferimenti tra conti](/banking/transfers/) |
| `Bank Reconciliations` | I saldi degli estratti conto con cui fare il confronto | No | `Bank and Cash Accounts` | [Riconciliazione bancaria](/banking/reconciliation/) |
| `Expense Claims` | I costi pagati da qualcuno di tasca propria | Sì | | [Note spese](/purchases/expense-claims/) |
| `Customers` | Le persone a cui si vende a credito | – | | [Clienti](/sales/customers/) |
| `Sales Quotes` | I preventivi per i clienti | No | `Customers` | [Preventivi e ordini](/sales/quotes-and-orders/) |
| `Sales Orders` | Gli ordini di vendita dei clienti | No | `Customers` | [Preventivi e ordini](/sales/quotes-and-orders/) |
| `Sales Invoices` | Le fatture emesse ai clienti | Sì | `Customers` | [Fatture di vendita](/sales/sales-invoices/) |
| `Credit Notes` | Le riduzioni dei debiti dei clienti | Sì | `Sales Invoices` | [Note di credito e rimborsi](/sales/credit-notes/) |
| `Late Payment Fees` | Gli addebiti sulle fatture scadute | Sì | `Sales Invoices` | [Interessi di mora e sconti per pagamento anticipato](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | La merce consegnata ai clienti | No | `Customers` | [Documenti di trasporto](/sales/delivery-notes/) |
| `Billable Time` | Le ore da fatturare | Sì | `Sales Invoices` | [Tempo e spese fatturabili](/sales/billable-time/) |
| `Withholding Tax Receipts` | Le certificazioni fiscali ricevute dai clienti | Sì | `Sales Invoices` | [Ritenuta d'acconto](/tax/withholding-tax/) |
| `Suppliers` | Le persone da cui si acquista a credito | – | | [Fornitori](/purchases/suppliers/) |
| `Purchase Quotes` | Le offerte dei fornitori | No | `Suppliers` | [Ordini e ricevute di beni](/purchases/purchase-orders/) |
| `Purchase Orders` | I propri ordini ai fornitori | No | `Suppliers` | [Ordini e ricevute di beni](/purchases/purchase-orders/) |
| `Purchase Invoices` | Le fatture ricevute dai fornitori | Sì | `Suppliers` | [Fatture d'acquisto](/purchases/purchase-invoices/) |
| `Debit Notes` | Le riduzioni di quanto si deve ai fornitori | Sì | `Purchase Invoices` | [Note di addebito](/purchases/debit-notes/) |
| `Goods Receipts` | La merce arrivata | No | `Suppliers` | [Ordini e ricevute di beni](/purchases/purchase-orders/) |
| `Inventory Items` | Le merci tenute a magazzino | – | | [Nozioni di base sull'inventario](/inventory/basics/) |
| `Inventory Transfers` | Le scorte spostate da una posizione all'altra | No | `Inventory Items` | [Posizioni, trasferimenti e svalutazioni](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Le scorte perdute o consumate | Sì | `Inventory Items` | [Posizioni, trasferimenti e svalutazioni](/inventory/locations-and-write-offs/) |
| `Production Orders` | Le merci prodotte | Sì | `Inventory Items` | [Kit e ordini di produzione](/inventory/kits-and-production/) |
| `Projects` | I lavori di cui misurare l'utile | – | | [Divisioni e progetti](/accountants/divisions-and-projects/) |
| `Employees` | Le persone a cui si paga una retribuzione | – | | [Dipendenti](/payroll/employees/) |
| `Payslips` | La retribuzione di un periodo | Sì | `Employees` | [Buste paga](/payroll/payslips/) |
| `Investments` | I titoli posseduti | – | | [Investimenti](/assets/investments/) |
| `Fixed Assets` | Attrezzature, veicoli, fabbricati | – | | [Immobilizzazioni e ammortamento](/assets/fixed-assets/) |
| `Depreciation Entries` | L'ammortamento imputato | Sì | `Fixed Assets` | [Immobilizzazioni e ammortamento](/assets/fixed-assets/) |
| `Intangible Assets` | Software, licenze, avviamento | – | | [Immobilizzazioni immateriali](/assets/intangible-assets/) |
| `Amortization Entries` | L'ammortamento imputato | Sì | `Intangible Assets` | [Immobilizzazioni immateriali](/assets/intangible-assets/) |
| `Capital Accounts` | Le quote dei titolari | – | | [Conti capitale](/assets/capital-accounts/) |
| `Special Accounts` | Prestiti, depositi e simili | – | | [Conti speciali](/assets/special-accounts/) |
| `Journal Entries` | Registrazioni manuali in dare e in avere | Sì | Sempre attiva | [Scritture contabili](/accountants/journal-entries/) |
| `Folders` | Posti in cui allegare i file che non appartengono a una singola transazione | No | | [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/) |
| `Reports` | I rendiconti salvati | – | Sempre attiva | [Tutti i rendiconti](/reports/all-reports/) |
| `Settings` | La configurazione | – | Sempre attiva | [Tutte le impostazioni](/reference/settings/) |

«Incide sui conti» indica se le registrazioni della scheda modificano i saldi dei prospetti di bilancio. Le schede contrassegnate con «–» contengono anagrafiche (clienti, articoli, beni) o schermate, non transazioni.

## Quando la scheda non è una scheda

Alcune cose che si cercano tra le schede sono in realtà impostazioni o conti:

| Che cosa si cerca | Che cos'è |
|---|---|
| Spese fatturabili | Un conto, che si attiva in `Settings` → `Billable Expenses` |
| Articoli non inventariati, kit di inventario | `Settings` |
| Transazioni ricorrenti | `Settings` → `Recurring Transactions` |
| Codici di tassazione, valute, piano dei conti | `Settings` |
| Regole bancarie | `Settings` → `Bank Rules` |
| Utenti | La barra superiore, nelle edizioni server e cloud |
