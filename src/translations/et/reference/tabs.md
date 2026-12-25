---
title: "Kõik vahekaardid"
description: "Teatmik: kõik vahekaardid ekraanil kuvatavas järjekorras, milleks igaüks on, mida see eeldab ja milline juhend seda selgitab."
sourceHash: "befda6fa3c38"
---
Vahekaarte lülitatakse sisse ja välja valikuga `Customize`, mis asub vahekaartide loendi all. Neli on alati sees. Vahekaart, millel on kirjeid, jääb nähtavale ka siis, kui selle märge on eemaldatud. Vaata [Vali oma vahekaardid](/start/tabs/).

| Vahekaart | Kirjed | Mõjutab kontosid | Eeldab | Juhend |
|---|---|---|---|---|
| `Summary` | – | – | Alati sees | [Vahekaart „Kokkuvõte“](/reports/summary/) |
| `Bank and Cash Accounts` | Pangakontod, kassad, kaardid | – | | [Panga- ja kassakontod](/banking/bank-accounts/) |
| `Receipts` | Laekunud raha | Jah | `Bank and Cash Accounts` | [Laekumised ja tasumised](/banking/receipts-and-payments/) |
| `Payments` | Välja makstud raha | Jah | `Bank and Cash Accounts` | [Laekumised ja tasumised](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Sinu kontode vahel liigutatud raha | Jah | `Bank and Cash Accounts` | [Kontodevahelised ümberkanded](/banking/transfers/) |
| `Bank Reconciliations` | Väljavõtete saldod, millega arvestust võrrelda | Ei | `Bank and Cash Accounts` | [Panga saldeerimine](/banking/reconciliation/) |
| `Expense Claims` | Kulud, mille eest keegi tasus isiklikult | Jah | | [Kuluaruanded](/purchases/expense-claims/) |
| `Customers` | Need, kellele müüd arvega | – | | [Kliendid](/sales/customers/) |
| `Sales Quotes` | Pakkumised klientidele | Ei | `Customers` | [Pakkumised ja tellimused](/sales/quotes-and-orders/) |
| `Sales Orders` | Klientide tellimused | Ei | `Customers` | [Pakkumised ja tellimused](/sales/quotes-and-orders/) |
| `Sales Invoices` | Arved klientidele | Jah | `Customers` | [Müügiarved](/sales/sales-invoices/) |
| `Credit Notes` | Klientide võlgade vähendamised | Jah | `Sales Invoices` | [Kreeditarved ja tagasimaksed](/sales/credit-notes/) |
| `Late Payment Fees` | Tasud tähtaja ületanud arvete eest | Jah | `Sales Invoices` | [Viivised ja varase tasumise allahindlused](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Klientidele üle antud kaup | Ei | `Customers` | [Saatelehed](/sales/delivery-notes/) |
| `Billable Time` | Tunnid, mille kohta esitada arve | Jah | `Sales Invoices` | [Tasustatav aeg ja hüvitatavad kulud](/sales/billable-time/) |
| `Withholding Tax Receipts` | Klientidelt saadud maksutõendid | Jah | `Sales Invoices` | [Kinnipeetav maks](/tax/withholding-tax/) |
| `Suppliers` | Need, kellelt ostad arvega | – | | [Tarnijad](/purchases/suppliers/) |
| `Purchase Quotes` | Pakkumised tarnijatelt | Ei | `Suppliers` | [Tellimused ja kauba sissetulekud](/purchases/purchase-orders/) |
| `Purchase Orders` | Sinu tellimused tarnijatele | Ei | `Suppliers` | [Tellimused ja kauba sissetulekud](/purchases/purchase-orders/) |
| `Purchase Invoices` | Arved tarnijatelt | Jah | `Suppliers` | [Ostuarved](/purchases/purchase-invoices/) |
| `Debit Notes` | Sinu võlgade vähendamised | Jah | `Purchase Invoices` | [Ostu-kreeditarved](/purchases/debit-notes/) |
| `Goods Receipts` | Saabunud kaup | Ei | `Suppliers` | [Tellimused ja kauba sissetulekud](/purchases/purchase-orders/) |
| `Inventory Items` | Kaubad, mida hoiad laos | – | | [Laoarvestuse alused](/inventory/basics/) |
| `Inventory Transfers` | Asukohtade vahel liigutatud laovaru | Ei | `Inventory Items` | [Asukohad, ümberkanded ja mahakandmised](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Kadunud või ära kasutatud laovaru | Jah | `Inventory Items` | [Asukohad, ümberkanded ja mahakandmised](/inventory/locations-and-write-offs/) |
| `Production Orders` | Toodetud kaubad | Jah | `Inventory Items` | [Komplektid ja tootmistellimused](/inventory/kits-and-production/) |
| `Projects` | Tööd, mille kasumlikkust soovid mõõta | – | | [Osakonnad ja projektid](/accountants/divisions-and-projects/) |
| `Employees` | Inimesed, kellele maksad palka | – | | [Töötajad](/payroll/employees/) |
| `Payslips` | Perioodi palk | Jah | `Employees` | [Palgalipikud](/payroll/payslips/) |
| `Investments` | Sulle kuuluvad väärtpaberid | – | | [Investeeringud](/assets/investments/) |
| `Fixed Assets` | Seadmed, sõidukid, hooned | – | | [Põhivarad](/assets/fixed-assets/) |
| `Depreciation Entries` | Arvestatud kulum | Jah | `Fixed Assets` | [Põhivarad](/assets/fixed-assets/) |
| `Intangible Assets` | Tarkvara, litsentsid, firmaväärtus | – | | [Immateriaalsed põhivarad](/assets/intangible-assets/) |
| `Amortization Entries` | Arvestatud amortisatsioon | Jah | `Intangible Assets` | [Immateriaalsed põhivarad](/assets/intangible-assets/) |
| `Capital Accounts` | Omanike osalused | – | | [Kapitalikontod](/assets/capital-accounts/) |
| `Special Accounts` | Laenud, tagatisrahad ja muu sarnane | – | | [Erikontod](/assets/special-accounts/) |
| `Journal Entries` | Käsitsi sisestatud deebetid ja kreeditid | Jah | Alati sees | [Pearaamatu kanded](/accountants/journal-entries/) |
| `Folders` | Kohad failide lisamiseks, mis ei kuulu ühegi konkreetse tehingu juurde | Ei | | [Loendid ja hulgitööriistad](/customize/lists-and-bulk-tools/) |
| `Reports` | Salvestatud aruanded | – | Alati sees | [Kõik aruanded](/reports/all-reports/) |
| `Settings` | Seadistamine | – | Alati sees | [Kõik seaded](/reference/settings/) |

„Mõjutab kontosid“ ütleb, kas vahekaardi kirjed muudavad saldosid sinu finantsaruannetes. Vahekaardid, mille juures on „–“, sisaldavad põhiandmeid (kliendid, artiklid, varad) või ekraanivaateid, mitte tehinguid.

## Kui vahekaart ei olegi vahekaart

Mõni asi, mida otsitakse vahekaartide hulgast, on tegelikult seade või konto:

| Otsid | See on |
|---|---|
| Hüvitatavad kulud | Konto, mis lülitatakse sisse kohas `Settings` → `Billable Expenses` |
| Teenuste artiklid, laoartikli komplektid | `Settings` |
| Korduvad tehingud | `Settings` → `Recurring Transactions` |
| Käibemaksu koodid, valuutad, kontoplaan | `Settings` |
| Panga reeglid | `Settings` → `Bank Rules` |
| Kasutajad | Ülemine riba, serveri- ja pilveversioonis |
