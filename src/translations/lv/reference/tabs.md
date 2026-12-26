---
title: "Visas cilnes"
description: "Uzziņa: visas cilnes tādā secībā, kā tās redzamas, kam katra paredzēta, kas tai vajadzīgs un ceļvedis, kurā tā aprakstīta."
sourceHash: "befda6fa3c38"
---
Cilnes ieslēdz un izslēdz ar `Customize`, zem cilņu saraksta. Četras ir ieslēgtas vienmēr. Cilne, kurā ir ieraksti, paliek redzama arī tad, ja tās atzīme ir noņemta. Skatiet [Izvēlieties cilnes](/start/tabs/).

| Cilne | Ko tajā reģistrē | Ietekmē kontus | Kas vajadzīgs | Ceļvedis |
|---|---|---|---|---|
| `Summary` | – | – | Vienmēr ieslēgta | [Cilne „Kopsavilkums”](/reports/summary/) |
| `Bank and Cash Accounts` | Bankas konti, kases, kartes | – | | [Bankas un skaidras naudas konti](/banking/bank-accounts/) |
| `Receipts` | Saņemtā nauda | Jā | `Bank and Cash Accounts` | [Kvītis un maksājumi](/banking/receipts-and-payments/) |
| `Payments` | Samaksātā nauda | Jā | `Bank and Cash Accounts` | [Kvītis un maksājumi](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Nauda, kas pārvietota starp jūsu kontiem | Jā | `Bank and Cash Accounts` | [Pārskaitījumi starp kontiem](/banking/transfers/) |
| `Bank Reconciliations` | Izrakstu atlikumi, ar kuriem veikt saskaņošanu | Nē | `Bank and Cash Accounts` | [Bankas konta saskaņošana](/banking/reconciliation/) |
| `Expense Claims` | Izmaksas, ko kāds samaksājis no savas naudas | Jā | | [Izdevumu prasības](/purchases/expense-claims/) |
| `Customers` | Tie, kam pārdodat ar pēcapmaksu | – | | [Klienti](/sales/customers/) |
| `Sales Quotes` | Piedāvājumi klientiem | Nē | `Customers` | [Piedāvājumi un pasūtījumi](/sales/quotes-and-orders/) |
| `Sales Orders` | Klientu pasūtījumi | Nē | `Customers` | [Piedāvājumi un pasūtījumi](/sales/quotes-and-orders/) |
| `Sales Invoices` | Rēķini klientiem | Jā | `Customers` | [Pārdošanas rēķini](/sales/sales-invoices/) |
| `Credit Notes` | Klientu parādu samazinājumi | Jā | `Sales Invoices` | [Kredītrēķini un naudas atmaksa](/sales/credit-notes/) |
| `Late Payment Fees` | Maksas par kavētiem rēķiniem | Jā | `Sales Invoices` | [Kavējuma maksas un atlaides par agrīnu apmaksu](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Klientiem nodotās preces | Nē | `Customers` | [Piegādes pavadzīmes](/sales/delivery-notes/) |
| `Billable Time` | Stundas, par kurām jāizraksta rēķins | Jā | `Sales Invoices` | [Apmaksājamais laiks un pārrēķināmie izdevumi](/sales/billable-time/) |
| `Withholding Tax Receipts` | Klientu izsniegtie nodokļa apliecinājumi | Jā | `Sales Invoices` | [Ieturētais nodoklis](/tax/withholding-tax/) |
| `Suppliers` | Tie, no kā pērkat ar pēcapmaksu | – | | [Piegādātāji](/purchases/suppliers/) |
| `Purchase Quotes` | Piegādātāju piedāvājumi | Nē | `Suppliers` | [Pasūtījumi un preču saņemšana](/purchases/purchase-orders/) |
| `Purchase Orders` | Jūsu pasūtījumi piegādātājiem | Nē | `Suppliers` | [Pasūtījumi un preču saņemšana](/purchases/purchase-orders/) |
| `Purchase Invoices` | Piegādātāju rēķini | Jā | `Suppliers` | [Pirkuma rēķini](/purchases/purchase-invoices/) |
| `Debit Notes` | Jūsu parāda samazinājumi | Jā | `Purchase Invoices` | [Debeta piezīmes](/purchases/debit-notes/) |
| `Goods Receipts` | Saņemtās preces | Nē | `Suppliers` | [Pasūtījumi un preču saņemšana](/purchases/purchase-orders/) |
| `Inventory Items` | Preces, ko turat noliktavā | – | | [Krājumu uzskaites pamati](/inventory/basics/) |
| `Inventory Transfers` | Krājumi, kas pārvietoti starp atrašanās vietām | Nē | `Inventory Items` | [Atrašanās vietas, pārsūtīšana un norakstīšana](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Zudušie vai izlietotie krājumi | Jā | `Inventory Items` | [Atrašanās vietas, pārsūtīšana un norakstīšana](/inventory/locations-and-write-offs/) |
| `Production Orders` | Saražotās preces | Jā | `Inventory Items` | [Komplekti un ražošanas pasūtījumi](/inventory/kits-and-production/) |
| `Projects` | Darbi, kuru peļņu vēlaties izmērīt | – | | [Nodaļas un projekti](/accountants/divisions-and-projects/) |
| `Employees` | Cilvēki, kuriem maksājat algu | – | | [Darbinieki](/payroll/employees/) |
| `Payslips` | Darba samaksa par periodu | Jā | `Employees` | [Algas lapas](/payroll/payslips/) |
| `Investments` | Turējumā esošie vērtspapīri | – | | [Ieguldījumi](/assets/investments/) |
| `Fixed Assets` | Iekārtas, transportlīdzekļi, ēkas | – | | [Pamatlīdzekļi](/assets/fixed-assets/) |
| `Depreciation Entries` | Aprēķinātais nolietojums | Jā | `Fixed Assets` | [Pamatlīdzekļi](/assets/fixed-assets/) |
| `Intangible Assets` | Programmatūra, licences, nemateriālā vērtība | – | | [Nemateriālie aktīvi](/assets/intangible-assets/) |
| `Amortization Entries` | Aprēķinātā amortizācija | Jā | `Intangible Assets` | [Nemateriālie aktīvi](/assets/intangible-assets/) |
| `Capital Accounts` | Īpašnieku daļas | – | | [Kapitāla konti](/assets/capital-accounts/) |
| `Special Accounts` | Aizdevumi, depozīti un tamlīdzīgi | – | | [Īpašie konti](/assets/special-accounts/) |
| `Journal Entries` | Manuāli debeta un kredīta ieraksti | Jā | Vienmēr ieslēgta | [Žurnāla ieraksti](/accountants/journal-entries/) |
| `Folders` | Vietas, kur pievienot failus, kas neattiecas uz vienu konkrētu darījumu | Nē | | [Saraksti un pakešu rīki](/customize/lists-and-bulk-tools/) |
| `Reports` | Saglabātie pārskati | – | Vienmēr ieslēgta | [Visi pārskati](/reports/all-reports/) |
| `Settings` | Iestatīšana | – | Vienmēr ieslēgta | [Visi iestatījumi](/reference/settings/) |

Kolonna „Ietekmē kontus” norāda, vai cilnes ieraksti maina atlikumus jūsu finanšu pārskatos. Cilnēs, kas apzīmētas ar „–”, ir pamatdati (klienti, vienības, aktīvi) vai ekrāni, nevis darījumi.

## Kad meklētais nav cilne

Daļa no tā, ko cilvēki meklē starp cilnēm, ir iestatījumi vai konti:

| Ko meklējat | Kas tas ir |
|---|---|
| Klientiem pārrēķināmie izdevumi | Konts, ko ieslēdz sadaļā `Settings` → `Billable Expenses` |
| Bezkrājuma preces, inventāra komplekti | `Settings` |
| Atkārtotas transakcijas | `Settings` → `Recurring Transactions` |
| Nodokļu kodi, valūtas, kontu plāns | `Settings` |
| Bankas noteikumi | `Settings` → `Bank Rules` |
| Lietotāji | Augšējā josla, servera un mākoņa izdevumā |
