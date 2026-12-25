---
title: "Alla flikar"
description: "Referens: alla flikar i den ordning de visas, vad var och en är till för, vad den kräver och vilken guide som förklarar den."
sourceHash: "befda6fa3c38"
---
Flikar slås på och av med `Customize`, under fliklistan. Fyra är alltid på. En flik som innehåller poster förblir synlig även när den inte är ikryssad. Se [Välj dina flikar](/start/tabs/).

| Flik | Innehåller | Påverkar konton | Kräver | Guide |
|---|---|---|---|---|
| `Summary` | – | – | Alltid på | [Fliken Sammanfattning](/reports/summary/) |
| `Bank and Cash Accounts` | Bankkonton, kassor, kort | – | | [Bank- och kontantkonton](/banking/bank-accounts/) |
| `Receipts` | Mottagna pengar | Ja | `Bank and Cash Accounts` | [Inbetalningar och betalningar](/banking/receipts-and-payments/) |
| `Payments` | Utbetalda pengar | Ja | `Bank and Cash Accounts` | [Inbetalningar och betalningar](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Pengar som flyttats mellan dina konton | Ja | `Bank and Cash Accounts` | [Överföringar mellan konton](/banking/transfers/) |
| `Bank Reconciliations` | Saldon på kontoutdrag att stämma av mot | Nej | `Bank and Cash Accounts` | [Bankavstämning](/banking/reconciliation/) |
| `Expense Claims` | Kostnader som någon har betalat ur egen ficka | Ja | | [Kostnadsutlägg](/purchases/expense-claims/) |
| `Customers` | De du säljer till på kredit | – | | [Kunder](/sales/customers/) |
| `Sales Quotes` | Erbjudanden till kunder | Nej | `Customers` | [Offerter och kundorder](/sales/quotes-and-orders/) |
| `Sales Orders` | Kundernas beställningar | Nej | `Customers` | [Offerter och kundorder](/sales/quotes-and-orders/) |
| `Sales Invoices` | Räkningar till kunder | Ja | `Customers` | [Fakturor](/sales/sales-invoices/) |
| `Credit Notes` | Minskningar av kunders skulder | Ja | `Sales Invoices` | [Kreditnotor och återbetalningar](/sales/credit-notes/) |
| `Late Payment Fees` | Avgifter på förfallna fakturor | Ja | `Sales Invoices` | [Förseningsavgifter och rabatter för tidig betalning](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Varor som lämnats över till kunder | Nej | `Customers` | [Följesedlar](/sales/delivery-notes/) |
| `Billable Time` | Timmar att fakturera | Ja | `Sales Invoices` | [Fakturerbar tid och faktureringsbara kostnader](/sales/billable-time/) |
| `Withholding Tax Receipts` | Skatteintyg från kunder | Ja | `Sales Invoices` | [Källskatt](/tax/withholding-tax/) |
| `Suppliers` | De du köper från på kredit | – | | [Leverantörer](/purchases/suppliers/) |
| `Purchase Quotes` | Erbjudanden från leverantörer | Nej | `Suppliers` | [Inköpsorder och godsmottagningar](/purchases/purchase-orders/) |
| `Purchase Orders` | Dina beställningar hos leverantörer | Nej | `Suppliers` | [Inköpsorder och godsmottagningar](/purchases/purchase-orders/) |
| `Purchase Invoices` | Fakturor från leverantörer | Ja | `Suppliers` | [Inköpsfakturor](/purchases/purchase-invoices/) |
| `Debit Notes` | Minskningar av det du är skyldig | Ja | `Purchase Invoices` | [Debetnotor](/purchases/debit-notes/) |
| `Goods Receipts` | Varor som har kommit | Nej | `Suppliers` | [Inköpsorder och godsmottagningar](/purchases/purchase-orders/) |
| `Inventory Items` | Varor som du lagerför | – | | [Grunderna i lagerhantering](/inventory/basics/) |
| `Inventory Transfers` | Lager som flyttats mellan lagerplatser | Nej | `Inventory Items` | [Lagerplatser, överföringar och nedskrivningar](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Lager som gått förlorat eller förbrukats | Ja | `Inventory Items` | [Lagerplatser, överföringar och nedskrivningar](/inventory/locations-and-write-offs/) |
| `Production Orders` | Tillverkade varor | Ja | `Inventory Items` | [Lagerpaket och produktionsordrar](/inventory/kits-and-production/) |
| `Projects` | Uppdrag som du vill mäta lönsamheten på | – | | [Avdelningar och projekt](/accountants/divisions-and-projects/) |
| `Employees` | De du betalar lön till | – | | [Medarbetare](/payroll/employees/) |
| `Payslips` | Lön för en period | Ja | `Employees` | [Lönespecifikationer](/payroll/payslips/) |
| `Investments` | Värdepapper som du innehar | – | | [Investeringar](/assets/investments/) |
| `Fixed Assets` | Utrustning, fordon, byggnader | – | | [Anläggningstillgångar](/assets/fixed-assets/) |
| `Depreciation Entries` | Gjorda avskrivningar | Ja | `Fixed Assets` | [Anläggningstillgångar](/assets/fixed-assets/) |
| `Intangible Assets` | Programvara, licenser, goodwill | – | | [Immateriella tillgångar](/assets/intangible-assets/) |
| `Amortization Entries` | Gjorda avskrivningar på immateriella tillgångar | Ja | `Intangible Assets` | [Immateriella tillgångar](/assets/intangible-assets/) |
| `Capital Accounts` | Ägarnas andelar | – | | [Kapitalkonton](/assets/capital-accounts/) |
| `Special Accounts` | Lån, depositioner och liknande | – | | [Specialkonton](/assets/special-accounts/) |
| `Journal Entries` | Manuella debet- och kreditbokningar | Ja | Alltid på | [Journalposter](/accountants/journal-entries/) |
| `Folders` | Platser där du kan bifoga filer som inte hör till en enskild transaktion | Nej | | [Listor och massverktyg](/customize/lists-and-bulk-tools/) |
| `Reports` | Sparade rapporter | – | Alltid på | [Alla rapporter](/reports/all-reports/) |
| `Settings` | Inställningar | – | Alltid på | [Alla inställningar](/reference/settings/) |

”Påverkar konton” anger om posterna på fliken ändrar saldon i dina finansiella rapporter. Flikar märkta ”–” innehåller grunddata (kunder, artiklar, tillgångar) eller skärmar, inte transaktioner.

## När fliken inte är en flik

En del saker som folk letar efter bland flikarna är inställningar eller konton:

| Du letar efter | Det är |
|---|---|
| Faktureringsbara kostnader | Ett konto, som slås på under `Settings` → `Billable Expenses` |
| Icke-lagerartiklar, lagerpaket | `Settings` |
| Återkommande transaktioner | `Settings` → `Recurring Transactions` |
| Momskoder, valutor, kontoplan | `Settings` |
| Bankregler | `Settings` → `Bank Rules` |
| Användare | Det övre fältet, i server- och molnversionerna |
