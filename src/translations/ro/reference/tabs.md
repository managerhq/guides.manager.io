---
title: "Toate taburile"
description: "Referință: toate taburile în ordinea în care apar, la ce servește fiecare, de ce are nevoie și ghidul care îl explică."
sourceHash: "befda6fa3c38"
---
Taburile se activează și se dezactivează cu `Customize`, sub lista de taburi. Patru sunt active întotdeauna. Un tab care conține înregistrări rămâne vizibil chiar și când este debifat. Vedeți [Alegeți taburile](/start/tabs/).

| Tab | Ce conține | Afectează conturile | Are nevoie de | Ghid |
|---|---|---|---|---|
| `Summary` | – | – | Activ întotdeauna | [Tabul Total](/reports/summary/) |
| `Bank and Cash Accounts` | Conturi bancare, case de numerar, carduri | – | | [Conturi bancare și de numerar](/banking/bank-accounts/) |
| `Receipts` | Bani primiți | Da | `Bank and Cash Accounts` | [Chitanțe și plăți](/banking/receipts-and-payments/) |
| `Payments` | Bani plătiți | Da | `Bank and Cash Accounts` | [Chitanțe și plăți](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Bani mutați între conturile dumneavoastră | Da | `Bank and Cash Accounts` | [Transferuri între conturi](/banking/transfers/) |
| `Bank Reconciliations` | Soldurile din extrase cu care se face verificarea | Nu | `Bank and Cash Accounts` | [Reconcilierea bancară](/banking/reconciliation/) |
| `Expense Claims` | Costuri plătite de cineva din banii lui | Da | | [Deconturi de cheltuieli](/purchases/expense-claims/) |
| `Customers` | Cei cărora le vindeți pe credit | – | | [Clienți](/sales/customers/) |
| `Sales Quotes` | Oferte către clienți | Nu | `Customers` | [Oferte și comenzi](/sales/quotes-and-orders/) |
| `Sales Orders` | Comenzile clienților | Nu | `Customers` | [Oferte și comenzi](/sales/quotes-and-orders/) |
| `Sales Invoices` | Facturi către clienți | Da | `Customers` | [Facturi de vânzare](/sales/sales-invoices/) |
| `Credit Notes` | Reduceri ale datoriilor clienților | Da | `Sales Invoices` | [Note de credit și rambursări](/sales/credit-notes/) |
| `Late Payment Fees` | Penalități pentru facturile restante | Da | `Sales Invoices` | [Penalități de întârziere și reduceri pentru plata anticipată](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Bunuri predate clienților | Nu | `Customers` | [Note de livrare](/sales/delivery-notes/) |
| `Billable Time` | Ore de facturat | Da | `Sales Invoices` | [Timp și cheltuieli facturabile](/sales/billable-time/) |
| `Withholding Tax Receipts` | Certificate de impozit de la clienți | Da | `Sales Invoices` | [Impozit cu reținere la sursă](/tax/withholding-tax/) |
| `Suppliers` | Cei de la care cumpărați pe credit | – | | [Furnizori](/purchases/suppliers/) |
| `Purchase Quotes` | Oferte de la furnizori | Nu | `Suppliers` | [Comenzi și recipise de bunuri](/purchases/purchase-orders/) |
| `Purchase Orders` | Comenzile dumneavoastră către furnizori | Nu | `Suppliers` | [Comenzi și recipise de bunuri](/purchases/purchase-orders/) |
| `Purchase Invoices` | Facturi de la furnizori | Da | `Suppliers` | [Facturi de achiziții](/purchases/purchase-invoices/) |
| `Debit Notes` | Reduceri ale sumelor pe care le datorați | Da | `Purchase Invoices` | [Note de debit](/purchases/debit-notes/) |
| `Goods Receipts` | Bunuri sosite | Nu | `Suppliers` | [Comenzi și recipise de bunuri](/purchases/purchase-orders/) |
| `Inventory Items` | Bunuri pe care le țineți în stoc | – | | [Noțiuni de bază despre stocuri](/inventory/basics/) |
| `Inventory Transfers` | Stocuri mutate între locații | Nu | `Inventory Items` | [Locații, transferuri și scoateri din gestiune](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Stocuri pierdute sau consumate | Da | `Inventory Items` | [Locații, transferuri și scoateri din gestiune](/inventory/locations-and-write-offs/) |
| `Production Orders` | Bunuri fabricate | Da | `Inventory Items` | [Pachete și comenzi de producție](/inventory/kits-and-production/) |
| `Projects` | Lucrări pentru care măsurați profitul | – | | [Divizii și proiecte](/accountants/divisions-and-projects/) |
| `Employees` | Persoanele pe care le plătiți | – | | [Angajați](/payroll/employees/) |
| `Payslips` | Salariul pentru o perioadă | Da | `Employees` | [Fluturași de salariu](/payroll/payslips/) |
| `Investments` | Titluri de valoare deținute | – | | [Investiții](/assets/investments/) |
| `Fixed Assets` | Echipamente, vehicule, clădiri | – | | [Mijloace fixe](/assets/fixed-assets/) |
| `Depreciation Entries` | Amortizarea înregistrată | Da | `Fixed Assets` | [Mijloace fixe](/assets/fixed-assets/) |
| `Intangible Assets` | Programe informatice, licențe, fond comercial | – | | [Active intangibile](/assets/intangible-assets/) |
| `Amortization Entries` | Amortizarea înregistrată | Da | `Intangible Assets` | [Active intangibile](/assets/intangible-assets/) |
| `Capital Accounts` | Participațiile proprietarilor | – | | [Conturi de capital](/assets/capital-accounts/) |
| `Special Accounts` | Împrumuturi, depozite și altele asemănătoare | – | | [Conturi speciale](/assets/special-accounts/) |
| `Journal Entries` | Debite și credite introduse manual | Da | Activ întotdeauna | [Înregistrări în jurnal](/accountants/journal-entries/) |
| `Folders` | Locuri în care atașați fișiere care nu țin de o singură tranzacție | Nu | | [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/) |
| `Reports` | Rapoarte salvate | – | Activ întotdeauna | [Toate rapoartele](/reports/all-reports/) |
| `Settings` | Configurare | – | Activ întotdeauna | [Toate setările](/reference/settings/) |

„Afectează conturile” arată dacă înregistrările din tab modifică soldurile din situațiile dumneavoastră financiare. Taburile marcate cu „–” conțin înregistrări de bază (clienți, articole, active) sau ecrane, nu tranzacții.

## Când ceea ce căutați nu este un tab

Unele lucruri pe care oamenii le caută printre taburi sunt setări sau conturi:

| Ce căutați | Ce este |
|---|---|
| Cheltuieli facturabile | Un cont, activat din `Settings` → `Billable Expenses` |
| Articole din afara stocului, pachete de stoc | `Settings` |
| Tranzacții recurente | `Settings` → `Recurring Transactions` |
| Coduri de taxă, valute, planul de conturi | `Settings` |
| Reguli bancare | `Settings` → `Bank Rules` |
| Utilizatori | Bara de sus, în edițiile server și cloud |
