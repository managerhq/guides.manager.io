---
title: "Alle tabbladen"
description: "Naslag: alle tabbladen in de volgorde waarin ze verschijnen, waarvoor elk dient, wat het nodig heeft en de handleiding die het uitlegt."
sourceHash: "befda6fa3c38"
---
Tabbladen schakel je in en uit met `Customize`, onder de lijst met tabbladen. Vier staan er altijd aan. Een tabblad dat records bevat, blijft zichtbaar, ook als het niet is aangevinkt. Zie [Kies je tabbladen](/start/tabs/).

| Tabblad | Legt vast | Beïnvloedt rekeningen | Vereist | Handleiding |
|---|---|---|---|---|
| `Summary` | – | – | Altijd aan | [Het tabblad Overzicht](/reports/summary/) |
| `Bank and Cash Accounts` | Bankrekeningen, kassa's, kaarten | – | | [Bank- en kasrekeningen](/banking/bank-accounts/) |
| `Receipts` | Ontvangen geld | Ja | `Bank and Cash Accounts` | [Ontvangsten en betalingen](/banking/receipts-and-payments/) |
| `Payments` | Betaald geld | Ja | `Bank and Cash Accounts` | [Ontvangsten en betalingen](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Geld dat tussen je eigen rekeningen is overgeboekt | Ja | `Bank and Cash Accounts` | [Overboekingen tussen rekeningen](/banking/transfers/) |
| `Bank Reconciliations` | Saldi van afschriften om mee te vergelijken | Nee | `Bank and Cash Accounts` | [Bankafstemming](/banking/reconciliation/) |
| `Expense Claims` | Kosten die iemand uit eigen zak heeft betaald | Ja | | [Onkostendeclaraties](/purchases/expense-claims/) |
| `Customers` | Mensen aan wie je op rekening verkoopt | – | | [Klanten](/sales/customers/) |
| `Sales Quotes` | Aanbiedingen aan klanten | Nee | `Customers` | [Offertes en orders](/sales/quotes-and-orders/) |
| `Sales Orders` | Bestellingen van klanten | Nee | `Customers` | [Offertes en orders](/sales/quotes-and-orders/) |
| `Sales Invoices` | Rekeningen aan klanten | Ja | `Customers` | [Verkoopfacturen](/sales/sales-invoices/) |
| `Credit Notes` | Verlagingen van schulden van klanten | Ja | `Sales Invoices` | [Creditnota's en terugbetalingen](/sales/credit-notes/) |
| `Late Payment Fees` | Toeslagen op vervallen facturen | Ja | `Sales Invoices` | [Toeslagen voor te late betaling en kortingen](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Goederen die aan klanten zijn overhandigd | Nee | `Customers` | [Pakbonnen](/sales/delivery-notes/) |
| `Billable Time` | Uren die nog gefactureerd moeten worden | Ja | `Sales Invoices` | [Factureerbare tijd en kosten](/sales/billable-time/) |
| `Withholding Tax Receipts` | Belastingverklaringen van klanten | Ja | `Sales Invoices` | [Bronbelasting](/tax/withholding-tax/) |
| `Suppliers` | Mensen bij wie je op rekening koopt | – | | [Leveranciers](/purchases/suppliers/) |
| `Purchase Quotes` | Aanbiedingen van leveranciers | Nee | `Suppliers` | [Orders en goederenontvangsten](/purchases/purchase-orders/) |
| `Purchase Orders` | Je bestellingen bij leveranciers | Nee | `Suppliers` | [Orders en goederenontvangsten](/purchases/purchase-orders/) |
| `Purchase Invoices` | Rekeningen van leveranciers | Ja | `Suppliers` | [Inkoopfacturen](/purchases/purchase-invoices/) |
| `Debit Notes` | Verlagingen van wat je schuldig bent | Ja | `Purchase Invoices` | [Debetnota's](/purchases/debit-notes/) |
| `Goods Receipts` | Aangekomen goederen | Nee | `Suppliers` | [Orders en goederenontvangsten](/purchases/purchase-orders/) |
| `Inventory Items` | Goederen die je op voorraad houdt | – | | [Basisprincipes van voorraad](/inventory/basics/) |
| `Inventory Transfers` | Voorraad die tussen locaties is verplaatst | Nee | `Inventory Items` | [Locaties, verplaatsingen en afschrijvingen](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Verloren of verbruikte voorraad | Ja | `Inventory Items` | [Locaties, verplaatsingen en afschrijvingen](/inventory/locations-and-write-offs/) |
| `Production Orders` | Geproduceerde goederen | Ja | `Inventory Items` | [Pakketten en productieorders](/inventory/kits-and-production/) |
| `Projects` | Klussen waarvan je de winst wilt meten | – | | [Divisies en projecten](/accountants/divisions-and-projects/) |
| `Employees` | Mensen die je loon betaalt | – | | [Werknemers](/payroll/employees/) |
| `Payslips` | Loon over een periode | Ja | `Employees` | [Loonstroken](/payroll/payslips/) |
| `Investments` | Effecten in bezit | – | | [Beleggingen](/assets/investments/) |
| `Fixed Assets` | Apparatuur, voertuigen, gebouwen | – | | [Vaste activa](/assets/fixed-assets/) |
| `Depreciation Entries` | Geboekte afschrijvingen | Ja | `Fixed Assets` | [Vaste activa](/assets/fixed-assets/) |
| `Intangible Assets` | Software, licenties, goodwill | – | | [Immateriële vaste activa](/assets/intangible-assets/) |
| `Amortization Entries` | Geboekte afschrijvingen op immateriële vaste activa | Ja | `Intangible Assets` | [Immateriële vaste activa](/assets/intangible-assets/) |
| `Capital Accounts` | De aandelen van de eigenaren in het bedrijf | – | | [Kapitaalrekeningen](/assets/capital-accounts/) |
| `Special Accounts` | Leningen, waarborgsommen en dergelijke | – | | [Bijzondere rekeningen](/assets/special-accounts/) |
| `Journal Entries` | Handmatige debet- en creditboekingen | Ja | Altijd aan | [Memoriaalboekingen](/accountants/journal-entries/) |
| `Folders` | Plekken om bestanden te bewaren die niet bij één transactie horen | Nee | | [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/) |
| `Reports` | Opgeslagen rapporten | – | Altijd aan | [Alle rapporten](/reports/all-reports/) |
| `Settings` | Inrichting | – | Altijd aan | [Alle instellingen](/reference/settings/) |

“Beïnvloedt rekeningen” geeft aan of records op het tabblad saldi in je financiële overzichten veranderen. Tabbladen met “–” bevatten stamgegevens (klanten, artikelen, activa) of schermen, geen transacties.

## Wat je als tabblad zoekt maar geen tabblad is

Sommige dingen die mensen als tabblad zoeken, zijn instellingen of rekeningen:

| Je zoekt | Het is |
|---|---|
| Factureerbare kosten | Een rekening, ingeschakeld bij `Settings` → `Billable Expenses` |
| Niet-voorraadartikelen, voorraadpakketten | `Settings` |
| Terugkerende transacties | `Settings` → `Recurring Transactions` |
| Btw-tarieven, valuta, rekeningschema | `Settings` |
| Bankregels | `Settings` → `Bank Rules` |
| Gebruikers | De bovenste balk, in de server- en cloudeditie |
