---
title: "Të gjitha skedat"
description: "Referencë: të gjitha skedat sipas radhës së shfaqjes, për çfarë shërben secila, çfarë kërkon dhe udhëzuesi që e shpjegon."
sourceHash: "befda6fa3c38"
---
Skedat aktivizohen dhe çaktivizohen me `Customize`, poshtë listës së skedave. Katër janë gjithmonë të aktivizuara. Një skedë që përmban regjistrime mbetet e dukshme edhe kur i hiqet shenja. Shihni [Zgjidhni skedat tuaja](/start/tabs/).

| Skeda | Regjistron | Ndikon në llogari | Kërkon | Udhëzuesi |
|---|---|---|---|---|
| `Summary` | – | – | Gjithmonë e aktivizuar | [Skeda Përmbledhje](/reports/summary/) |
| `Bank and Cash Accounts` | Llogari bankare, arka, karta | – | | [Llogaritë bankare dhe arkat](/banking/bank-accounts/) |
| `Receipts` | Paratë e arkëtuara | Po | `Bank and Cash Accounts` | [Arkëtimet dhe pagesat](/banking/receipts-and-payments/) |
| `Payments` | Paratë e paguara | Po | `Bank and Cash Accounts` | [Arkëtimet dhe pagesat](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Paratë e lëvizura ndërmjet llogarive tuaja | Po | `Bank and Cash Accounts` | [Transfertat ndërmjet llogarive](/banking/transfers/) |
| `Bank Reconciliations` | Gjendjet e pasqyrave bankare me të cilat bëhet kontrolli | Jo | `Bank and Cash Accounts` | [Barazimi bankar](/banking/reconciliation/) |
| `Expense Claims` | Kostot e paguara nga dikush nga xhepi i vet | Po | | [Rimbursimi i shpenzimeve](/purchases/expense-claims/) |
| `Customers` | Personat të cilëve u shisni me afat pagese | – | | [Klientët](/sales/customers/) |
| `Sales Quotes` | Ofertat për klientët | Jo | `Customers` | [Ofertat dhe porositë](/sales/quotes-and-orders/) |
| `Sales Orders` | Porositë e klientëve | Jo | `Customers` | [Ofertat dhe porositë](/sales/quotes-and-orders/) |
| `Sales Invoices` | Faturat për klientët | Po | `Customers` | [Faturat e shitjeve](/sales/sales-invoices/) |
| `Credit Notes` | Uljet e borxheve të klientëve | Po | `Sales Invoices` | [Notat e kreditimit dhe kthimi i parave](/sales/credit-notes/) |
| `Late Payment Fees` | Tarifat për faturat e vonuara | Po | `Sales Invoices` | [Kamatëvonesat dhe zbritjet](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Mallrat e dorëzuara te klientët | Jo | `Customers` | [Fletëdërgesat](/sales/delivery-notes/) |
| `Billable Time` | Orët për t'u faturuar | Po | `Sales Invoices` | [Orët dhe shpenzimet e faturueshme](/sales/billable-time/) |
| `Withholding Tax Receipts` | Vërtetimet tatimore nga klientët | Po | `Sales Invoices` | [Tatimi në burim](/tax/withholding-tax/) |
| `Suppliers` | Personat nga të cilët blini me afat pagese | – | | [Furnitorët](/purchases/suppliers/) |
| `Purchase Quotes` | Ofertat nga furnitorët | Jo | `Suppliers` | [Porositë dhe fletëhyrjet](/purchases/purchase-orders/) |
| `Purchase Orders` | Porositë tuaja te furnitorët | Jo | `Suppliers` | [Porositë dhe fletëhyrjet](/purchases/purchase-orders/) |
| `Purchase Invoices` | Faturat nga furnitorët | Po | `Suppliers` | [Faturat e blerjeve](/purchases/purchase-invoices/) |
| `Debit Notes` | Uljet e shumës që keni borxh | Po | `Purchase Invoices` | [Notat e debitimit](/purchases/debit-notes/) |
| `Goods Receipts` | Mallrat e mbërritura | Jo | `Suppliers` | [Porositë dhe fletëhyrjet](/purchases/purchase-orders/) |
| `Inventory Items` | Mallrat që mbani në stok | – | | [Bazat e stokut](/inventory/basics/) |
| `Inventory Transfers` | Stoku i lëvizur ndërmjet lokacioneve | Jo | `Inventory Items` | [Lokacionet, transferimet dhe shlyerjet](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Stoku i humbur ose i përdorur | Po | `Inventory Items` | [Lokacionet, transferimet dhe shlyerjet](/inventory/locations-and-write-offs/) |
| `Production Orders` | Mallrat e prodhuara | Po | `Inventory Items` | [Pakot dhe porositë e prodhimit](/inventory/kits-and-production/) |
| `Projects` | Punët për të cilat matet fitimi | – | | [Sektorët dhe projektet](/accountants/divisions-and-projects/) |
| `Employees` | Personat që paguani | – | | [Punonjësit](/payroll/employees/) |
| `Payslips` | Paga për një periudhë | Po | `Employees` | [Listëpagesat](/payroll/payslips/) |
| `Investments` | Letrat me vlerë që zotëroni | – | | [Investimet](/assets/investments/) |
| `Fixed Assets` | Pajisje, automjete, ndërtesa | – | | [Asetet fikse](/assets/fixed-assets/) |
| `Depreciation Entries` | Zhvlerësimi i llogaritur | Po | `Fixed Assets` | [Asetet fikse](/assets/fixed-assets/) |
| `Intangible Assets` | Programe kompjuterike, licenca, emër i mirë | – | | [Asetet jomateriale](/assets/intangible-assets/) |
| `Amortization Entries` | Amortizimi i llogaritur | Po | `Intangible Assets` | [Asetet jomateriale](/assets/intangible-assets/) |
| `Capital Accounts` | Pjesët e pronarëve | – | | [Llogaritë e kapitalit](/assets/capital-accounts/) |
| `Special Accounts` | Hua, depozita e të ngjashme | – | | [Llogaritë e veçanta](/assets/special-accounts/) |
| `Journal Entries` | Debi dhe kredi të vendosura me dorë | Po | Gjithmonë e aktivizuar | [Regjistrimet kontabël](/accountants/journal-entries/) |
| `Folders` | Vende për të bashkëngjitur skedarë që nuk i përkasin një transaksioni të vetëm | Jo | | [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/) |
| `Reports` | Raportet e ruajtura | – | Gjithmonë e aktivizuar | [Të gjitha raportet](/reports/all-reports/) |
| `Settings` | Konfigurimi | – | Gjithmonë e aktivizuar | [Të gjitha konfigurimet](/reference/settings/) |

„Ndikon në llogari“ tregon nëse regjistrimet në atë skedë i ndryshojnë gjendjet në pasqyrat tuaja financiare. Skedat e shënuara me „–“ përmbajnë regjistrime bazë (klientë, artikuj, asete) ose ekrane, jo transaksione.

## Kur skeda nuk është skedë

Disa gjëra që njerëzit i kërkojnë si skedë janë në të vërtetë konfigurime ose llogari:

| Kërkoni | Është |
|---|---|
| Shpenzimet e faturueshme | Një llogari, që aktivizohet te `Settings` → `Billable Expenses` |
| Artikujt jo-stok, pakot e stokut | `Settings` |
| Transaksionet e përsëritura | `Settings` → `Recurring Transactions` |
| Kodet tatimore, valutat, plani i llogarive | `Settings` |
| Rregullat bankare | `Settings` → `Bank Rules` |
| Përdoruesit | Shiriti i sipërm, në edicionet server dhe cloud |
