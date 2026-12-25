---
title: "Alle faner"
description: "Opslag: alle faner i den rækkefølge, de vises, hvad hver bruges til, hvad den kræver, og hvilken vejledning der forklarer den."
sourceHash: "befda6fa3c38"
---
Faner slås til og fra med `Customize` under fanelisten. Fire er altid slået til. En fane, der indeholder poster, bliver ved med at være synlig, selv om fluebenet er fjernet. Se [Vælg dine faner](/start/tabs/).

| Fane | Registrerer | Påvirker konti | Kræver | Vejledning |
|---|---|---|---|---|
| `Summary` | – | – | Altid slået til | [Fanen Sum](/reports/summary/) |
| `Bank and Cash Accounts` | Bankkonti, kontantkasser, kort | – | | [Bank- og kontantkonti](/banking/bank-accounts/) |
| `Receipts` | Modtagne penge | Ja | `Bank and Cash Accounts` | [Indbetalinger og betalinger](/banking/receipts-and-payments/) |
| `Payments` | Betalte penge | Ja | `Bank and Cash Accounts` | [Indbetalinger og betalinger](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Penge flyttet mellem dine konti | Ja | `Bank and Cash Accounts` | [Overførsler mellem konti](/banking/transfers/) |
| `Bank Reconciliations` | Kontoudtogssaldi at afstemme mod | Nej | `Bank and Cash Accounts` | [Bankafstemning](/banking/reconciliation/) |
| `Expense Claims` | Udgifter, som nogen selv har lagt ud for | Ja | | [Udgiftsbilag](/purchases/expense-claims/) |
| `Customers` | Dem, du sælger til på kredit | – | | [Kunder](/sales/customers/) |
| `Sales Quotes` | Tilbud til kunder | Nej | `Customers` | [Tilbud og ordrer](/sales/quotes-and-orders/) |
| `Sales Orders` | Kundernes ordrer | Nej | `Customers` | [Tilbud og ordrer](/sales/quotes-and-orders/) |
| `Sales Invoices` | Regninger til kunder | Ja | `Customers` | [Salgsfakturaer](/sales/sales-invoices/) |
| `Credit Notes` | Nedsættelser af kunders gæld | Ja | `Sales Invoices` | [Kreditnotaer og tilbagebetalinger](/sales/credit-notes/) |
| `Late Payment Fees` | Gebyrer på forfaldne fakturaer | Ja | `Sales Invoices` | [Rykkergebyrer og rabat for tidlig betaling](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Varer udleveret til kunder | Nej | `Customers` | [Følgesedler](/sales/delivery-notes/) |
| `Billable Time` | Timer, der skal faktureres | Ja | `Sales Invoices` | [Fakturerbar tid og fakturerbare udgifter](/sales/billable-time/) |
| `Withholding Tax Receipts` | Skattedokumentation fra kunder | Ja | `Sales Invoices` | [Tilbageholdt skat](/tax/withholding-tax/) |
| `Suppliers` | Dem, du køber hos på kredit | – | | [Leverandører](/purchases/suppliers/) |
| `Purchase Quotes` | Tilbud fra leverandører | Nej | `Suppliers` | [Ordrer og varemodtagelser](/purchases/purchase-orders/) |
| `Purchase Orders` | Dine ordrer til leverandører | Nej | `Suppliers` | [Ordrer og varemodtagelser](/purchases/purchase-orders/) |
| `Purchase Invoices` | Regninger fra leverandører | Ja | `Suppliers` | [Købsfakturaer](/purchases/purchase-invoices/) |
| `Debit Notes` | Nedsættelser af det, du skylder | Ja | `Purchase Invoices` | [Debetnotaer](/purchases/debit-notes/) |
| `Goods Receipts` | Ankomne varer | Nej | `Suppliers` | [Ordrer og varemodtagelser](/purchases/purchase-orders/) |
| `Inventory Items` | Varer, du har på lager | – | | [Grundlæggende om lager](/inventory/basics/) |
| `Inventory Transfers` | Lager flyttet mellem lagerlokationer | Nej | `Inventory Items` | [Lokationer, overførsler og afskrivninger](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Lager, der er gået tabt eller brugt | Ja | `Inventory Items` | [Lokationer, overførsler og afskrivninger](/inventory/locations-and-write-offs/) |
| `Production Orders` | Fremstillede varer | Ja | `Inventory Items` | [Sæt og produktionsordrer](/inventory/kits-and-production/) |
| `Projects` | Opgaver, du vil måle overskuddet på | – | | [Afdelinger og projekter](/accountants/divisions-and-projects/) |
| `Employees` | Dem, du betaler løn til | – | | [Medarbejdere](/payroll/employees/) |
| `Payslips` | Løn for en periode | Ja | `Employees` | [Lønsedler](/payroll/payslips/) |
| `Investments` | Værdipapirer i behold | – | | [Investeringer](/assets/investments/) |
| `Fixed Assets` | Udstyr, køretøjer, bygninger | – | | [Anlægsaktiver](/assets/fixed-assets/) |
| `Depreciation Entries` | Foretagne afskrivninger | Ja | `Fixed Assets` | [Anlægsaktiver](/assets/fixed-assets/) |
| `Intangible Assets` | Software, licenser, goodwill | – | | [Immaterielle aktiver](/assets/intangible-assets/) |
| `Amortization Entries` | Foretagne afskrivninger på immaterielle aktiver | Ja | `Intangible Assets` | [Immaterielle aktiver](/assets/intangible-assets/) |
| `Capital Accounts` | Ejernes andele | – | | [Kapitalkonti](/assets/capital-accounts/) |
| `Special Accounts` | Lån, deposita og lignende | – | | [Særlige konti](/assets/special-accounts/) |
| `Journal Entries` | Manuelle debet- og kreditposter | Ja | Altid slået til | [Posteringer](/accountants/journal-entries/) |
| `Folders` | Steder til at vedhæfte filer, der ikke hører til én bestemt transaktion | Nej | | [Lister og masseværktøjer](/customize/lists-and-bulk-tools/) |
| `Reports` | Gemte rapporter | – | Altid slået til | [Alle rapporter](/reports/all-reports/) |
| `Settings` | Opsætning | – | Altid slået til | [Alle indstillinger](/reference/settings/) |

»Påvirker konti« fortæller, om poster på fanen ændrer saldi i dine regnskabsopgørelser. Faner markeret med »–« indeholder stamdata (kunder, varer, aktiver) eller skærmbilleder, ikke transaktioner.

## Når fanen ikke er en fane

Noget af det, folk leder efter som faner, er indstillinger eller konti:

| Du leder efter | Det er |
|---|---|
| Fakturerbare udgifter | En konto, der slås til under `Settings` → `Billable Expenses` |
| Ikke-lagerførte varer, varesæt | `Settings` |
| Gentagne transaktioner | `Settings` → `Recurring Transactions` |
| Momskoder, valutaer, kontoplan | `Settings` |
| Bankregler | `Settings` → `Bank Rules` |
| Brugere | Den øverste bjælke, i server- og cloududgaven |
