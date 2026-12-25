---
title: "Configurare l'azienda reale"
navTitle: "Lista di controllo per la configurazione"
description: "Una lista di controllo per configurare un'azienda reale in Manager, nell'ordine che riduce al minimo le correzioni successive."
sourceHash: "f716d3b98d47"
---
Questa lista va percorsa una volta sola. La maggior parte dei passaggi richiede un minuto. Ognuno rimanda alla guida che lo spiega.

## Prima di inserire qualsiasi dato

| Passaggio | Dove | Guida |
|---|---|---|
| Inserire nome, indirizzo e logo dell'azienda | `Settings` → `Business Details` | [Installare e creare un'azienda](/start/install/) |
| Impostare la valuta di riferimento | `Settings` → `Currencies` → `Base Currency` | [Configurare le valute](/currencies/setup/) |
| Impostare i formati di date e numeri | `Settings` → `Date & Number Format` | |
| Attivare le schede necessarie | `Customize` | [Scegliere le schede](/start/tabs/) |
| Installare la configurazione fiscale del proprio Paese, se esiste | `Extensions` nella barra superiore | [Estensioni](/customize/extensions/) |

## Costruire la struttura

| Passaggio | Dove | Guida |
|---|---|---|
| Creare i conti di ricavo e di costo | `Settings` → `Chart of Accounts` | [Piano dei conti](/accountants/chart-of-accounts/) |
| Creare i codici di tassazione, se si applicano o si detraggono imposte | `Settings` → `Tax Codes` | [Codici di tassazione](/tax/tax-codes/) |
| Aggiungere i conti bancari e in contanti | `Bank and Cash Accounts` | [Conti bancari e in contanti](/banking/bank-accounts/) |
| Aggiungere i titolari | `Capital Accounts` | [Conti capitale](/assets/capital-accounts/) |
| Aggiungere clienti e fornitori | `Customers`, `Suppliers` | [Clienti](/sales/customers/), [Fornitori](/purchases/suppliers/) |
| Aggiungere gli articoli di inventario, se si tiene merce in magazzino | `Inventory Items` | [Nozioni di base sull'inventario](/inventory/basics/) |
| Aggiungere i dipendenti e gli elementi della busta paga, se si ha personale | `Employees`, `Settings` → `Payslip Items` | [Dipendenti](/payroll/employees/) |
| Aggiungere le immobilizzazioni | `Fixed Assets` | [Immobilizzazioni e ammortamento](/assets/fixed-assets/) |

## Riportare la situazione di apertura

Saltare questa parte se l'azienda è appena nata.

Scegliere una data di inizio, di solito il primo giorno di un esercizio o di un mese. Poi inserire ciò che l'azienda possedeva e doveva il giorno precedente.

| Passaggio | Dove |
|---|---|
| Saldi bancari | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Fatture dei clienti non incassate | Inserirle una per una in `Sales Invoices` con la data originale |
| Fatture dei fornitori non pagate | Inserirle una per una in `Purchase Invoices` con la data originale |
| Quantità e costo della merce in magazzino | `Settings` → `Starting Balances` → `Inventory Items` |
| Immobilizzazioni: costo e ammortamento accumulato fino a quel momento | `Settings` → `Starting Balances` → `Fixed Assets` |
| Prestiti, saldi dei titolari e altri conti dello stato patrimoniale | `Settings` → `Starting Balances` |

Le istruzioni complete sono in [Saldi iniziali](/accountants/starting-balances/).

## Dare ai documenti l'aspetto giusto

| Passaggio | Dove | Guida |
|---|---|---|
| Attivare la numerazione automatica delle fatture e i termini di pagamento predefiniti | `Form Defaults` nella scheda `Sales Invoices` | [Elenchi e strumenti per operazioni in blocco](/customize/lists-and-bulk-tools/) |
| Aggiungere alle fatture le istruzioni di pagamento | `Settings` → `Footers` | [Temi e piè di pagina](/customize/themes-and-footers/) |
| Configurare l'email | `Settings` → `Email Settings` | [Email](/customize/email/) |

## Proteggere il lavoro

| Passaggio | Guida |
|---|---|
| Fare un backup e decidere con quale frequenza farlo | [Backup e ripristino](/admin/backup/) |
| Nell'edizione server o cloud, aggiungere gli utenti e stabilire che cosa può fare ciascuno | [Utenti e permessi](/admin/users-and-permissions/) |

## Verificare

Aprire la scheda `Summary`.

- La voce `Cash & cash equivalents` è uguale al totale dei saldi bancari reali alla data di inizio, più o meno quanto inserito da allora?
- Le voci `Accounts receivable` e `Accounts payable` corrispondono a quanto devono i clienti e a quanto si deve ai fornitori?
- C'è una riga `Suspense`? In tal caso, farvi clic e correggere ciò che contiene. Vedere [Il conto Sospeso](/accountants/suspense/).
