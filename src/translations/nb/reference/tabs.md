---
title: "Alle faner"
description: "Oppslag: alle fanene i den rekkefølgen de vises, hva hver av dem er til, hva den krever, og veiledningen som forklarer den."
sourceHash: "befda6fa3c38"
---
Faner slås av og på med `Customize`, under fanelisten. Fire er alltid på. En fane som inneholder poster, forblir synlig selv om krysset er fjernet. Se [Velg fanene dine](/start/tabs/).

| Fane | Registrerer | Påvirker kontoer | Krever | Veiledning |
|---|---|---|---|---|
| `Summary` | – | – | Alltid på | [Fanen Sammendrag](/reports/summary/) |
| `Bank and Cash Accounts` | Bankkontoer, kasser, kort | – | | [Bank- og kontantkontoer](/banking/bank-accounts/) |
| `Receipts` | Mottatte penger | Ja | `Bank and Cash Accounts` | [Innbetalinger og betalinger](/banking/receipts-and-payments/) |
| `Payments` | Utbetalte penger | Ja | `Bank and Cash Accounts` | [Innbetalinger og betalinger](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Penger flyttet mellom kontoene dine | Ja | `Bank and Cash Accounts` | [Overføringer mellom kontoer](/banking/transfers/) |
| `Bank Reconciliations` | Saldoer fra kontoutskrifter å kontrollere mot | Nei | `Bank and Cash Accounts` | [Bankavstemming](/banking/reconciliation/) |
| `Expense Claims` | Kostnader som noen har betalt av egen lomme | Ja | | [Utlegg](/purchases/expense-claims/) |
| `Customers` | Dem du selger til på kreditt | – | | [Kunder](/sales/customers/) |
| `Sales Quotes` | Tilbud til kunder | Nei | `Customers` | [Pristilbud og salgsordrer](/sales/quotes-and-orders/) |
| `Sales Orders` | Ordrer fra kunder | Nei | `Customers` | [Pristilbud og salgsordrer](/sales/quotes-and-orders/) |
| `Sales Invoices` | Regninger til kunder | Ja | `Customers` | [Salgsfakturaer](/sales/sales-invoices/) |
| `Credit Notes` | Reduksjoner av kundenes gjeld | Ja | `Sales Invoices` | [Kreditnotaer og tilbakebetalinger](/sales/credit-notes/) |
| `Late Payment Fees` | Gebyrer på forfalte fakturaer | Ja | `Sales Invoices` | [Forsinkelsesgebyrer og rabatt for tidlig betaling](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Varer overlevert til kunder | Nei | `Customers` | [Pakksedler](/sales/delivery-notes/) |
| `Billable Time` | Timer som skal faktureres | Ja | `Sales Invoices` | [Fakturerbar tid og fakturerbare utgifter](/sales/billable-time/) |
| `Withholding Tax Receipts` | Skattebekreftelser fra kunder | Ja | `Sales Invoices` | [Kildeskatt](/tax/withholding-tax/) |
| `Suppliers` | Dem du kjøper fra på kreditt | – | | [Leverandører](/purchases/suppliers/) |
| `Purchase Quotes` | Tilbud fra leverandører | Nei | `Suppliers` | [Ordrer og varemottak](/purchases/purchase-orders/) |
| `Purchase Orders` | Dine ordrer til leverandører | Nei | `Suppliers` | [Ordrer og varemottak](/purchases/purchase-orders/) |
| `Purchase Invoices` | Regninger fra leverandører | Ja | `Suppliers` | [Kjøpsfakturaer](/purchases/purchase-invoices/) |
| `Debit Notes` | Reduksjoner av det du skylder | Ja | `Purchase Invoices` | [Debetnotaer](/purchases/debit-notes/) |
| `Goods Receipts` | Ankomne varer | Nei | `Suppliers` | [Ordrer og varemottak](/purchases/purchase-orders/) |
| `Inventory Items` | Varer du lagerfører | – | | [Grunnleggende om lager](/inventory/basics/) |
| `Inventory Transfers` | Varer flyttet mellom lagersteder | Nei | `Inventory Items` | [Lagersteder, overføringer og avskrivninger](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Varer som er tapt eller forbrukt | Ja | `Inventory Items` | [Lagersteder, overføringer og avskrivninger](/inventory/locations-and-write-offs/) |
| `Production Orders` | Produserte varer | Ja | `Inventory Items` | [Varesett og produksjonsordrer](/inventory/kits-and-production/) |
| `Projects` | Oppdrag du vil måle lønnsomheten på | – | | [Avdelinger og prosjekter](/accountants/divisions-and-projects/) |
| `Employees` | Dem du betaler lønn til | – | | [Ansatte](/payroll/employees/) |
| `Payslips` | Lønn for en periode | Ja | `Employees` | [Lønnsslipper](/payroll/payslips/) |
| `Investments` | Verdipapirer du eier | – | | [Investeringer](/assets/investments/) |
| `Fixed Assets` | Utstyr, kjøretøy, bygninger | – | | [Anleggsmidler](/assets/fixed-assets/) |
| `Depreciation Entries` | Førte avskrivninger | Ja | `Fixed Assets` | [Anleggsmidler](/assets/fixed-assets/) |
| `Intangible Assets` | Programvare, lisenser, goodwill | – | | [Immaterielle eiendeler](/assets/intangible-assets/) |
| `Amortization Entries` | Ført amortisering | Ja | `Intangible Assets` | [Immaterielle eiendeler](/assets/intangible-assets/) |
| `Capital Accounts` | Eiernes andeler | – | | [Kapitalkontoer](/assets/capital-accounts/) |
| `Special Accounts` | Lån, depositum og lignende | – | | [Spesielle kontoer](/assets/special-accounts/) |
| `Journal Entries` | Manuelle debet- og kreditføringer | Ja | Alltid på | [Posteringer](/accountants/journal-entries/) |
| `Folders` | Steder å legge ved filer som ikke hører til én bestemt transaksjon | Nei | | [Lister og masseverktøy](/customize/lists-and-bulk-tools/) |
| `Reports` | Lagrede rapporter | – | Alltid på | [Alle rapporter](/reports/all-reports/) |
| `Settings` | Oppsett | – | Alltid på | [Alle innstillinger](/reference/settings/) |

«Påvirker kontoer» sier om poster på fanen endrer saldoer i regnskapsoppstillingene dine. Faner merket med «–» inneholder stamdata (kunder, varer, eiendeler) eller skjermbilder, ikke transaksjoner.

## Når fanen ikke er en fane

Noe av det folk leter etter som faner, er innstillinger eller kontoer:

| Du leter etter | Det er |
|---|---|
| Fakturerbare utgifter | En konto, som slås på under `Settings` → `Billable Expenses` |
| Ikke-lagerførte varer, varesett | `Settings` |
| Gjentakende transaksjoner | `Settings` → `Recurring Transactions` |
| Skattekoder, valutaer, kontoplan | `Settings` |
| Bankregler | `Settings` → `Bank Rules` |
| Brukere | Topplinjen, i server- og skyutgaven |
