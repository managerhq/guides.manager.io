---
title: "Zgjidhni skedat tuaja"
description: "Një biznes i ri ka katër skeda. Të tjerat i aktivizoni kur ju duhen. Cilat të zgjidhni për llojet e zakonshme të biznesit."
sourceHash: "6e2cf40a48ff"
---
Manager mund të bëjë shumë gjëra, por shumicës së bizneseve u duhet vetëm një pjesë e tyre. Prandaj një biznes i ri shfaq katër skeda që janë gjithmonë aty:

- `Summary`: gjendja juaj financiare dhe fitimi me një shikim.
- `Journal Entries`: për rregullimet kontabël.
- `Reports`: të gjitha raportet.
- `Settings`: si është konfiguruar biznesi.

Gjithçka tjetër aktivizohet me `Customize`.

## Aktivizimi dhe çaktivizimi i skedave

1. Klikoni `Customize` poshtë skedave në të majtë.
2. Shënoni skedat që dëshironi.
3. Klikoni `Update`.

Disa skeda shfaqen në listë vetëm pasi të shënoni atë nga e cila varen. `Receipts` dhe `Payments` kërkojnë `Bank and Cash Accounts`. `Sales Invoices` kërkon `Customers`. `Credit Notes` kërkon `Sales Invoices`.

Çaktivizimi i një skede nuk fshin kurrë asgjë. Një skedë që përmban regjistrime mbetet e dukshme edhe nëse ia hiqni shenjën.

## Sugjerime sipas llojit të biznesit

| Ju jeni | Filloni me këto skeda |
|---|---|
| Profesionist i lirë ose konsulent | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Shihni [Një biznes shërbimesh me një person](/start/service-business/) |
| Dyqan që shet me para në dorë | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Biznes tregtar ose shumicë | Të mësipërmet, si dhe `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Biznes me punonjës | Shtoni `Employees` dhe `Payslips` |
| Biznes me pajisje ose automjete | Shtoni `Fixed Assets` dhe `Depreciation Entries` |
| Ortakëri, ose pronar i vetëm që fut dhe tërheq para | Shtoni `Capital Accounts` |

Filloni me pak. Një skedë mund ta shtoni në çdo kohë, dhe regjistrimet e mëparshme nuk preken.

Më pak skeda do të thotë edhe një program më i thjeshtë kudo tjetër. Llogaritë, raportet, konfigurimet dhe fushat e formularëve që i përkasin një skede shfaqen vetëm pasi skeda të jetë aktivizuar.

## Skeda që mund të mos ju duhen

| Skeda | Mund të bëni pa të nëse |
|---|---|
| `Customers`, `Sales Invoices` | Të gjithë ju paguajnë në çast. Regjistroni një arkëtim dhe shkruani emrin e blerësit |
| `Suppliers`, `Purchase Invoices` | Paguani për gjithçka në çastin e blerjes, edhe nëse shitësi ju jep një faturë. Regjistroni një pagesë |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Nuk ju duhen këto dokumente. Asnjëri prej tyre nuk i ndryshon llogaritë tuaja |
| `Inter Account Transfers` | Keni vetëm një llogari bankare ose një arkë |
| `Inventory Transfers` | I gjithë stoku është në një vend |
| `Production Orders` | Gjithçka që shisni e blini të gatshme |
| `Employees`, `Payslips` | Pagat i përgatit dikush tjetër dhe ju regjistroni vetëm totalet |
| `Capital Accounts` | Biznesi është një shoqëri me aksionarë. Shihni [Llogaritë e kapitalit](/assets/capital-accounts/) |

## Të gjitha skedat

| Skeda | Për çfarë shërben | Kërkon |
|---|---|---|
| `Summary` | Bilanci dhe pasqyra e të ardhurave në një ekran | Gjithmonë aktive |
| `Bank and Cash Accounts` | Llogaritë tuaja bankare, arkat, kartat e kreditit | |
| `Receipts` | Paratë e arkëtuara | `Bank and Cash Accounts` |
| `Payments` | Paratë e paguara | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Paratë e lëvizura ndërmjet llogarive tuaja | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Krahasimi i regjistrimeve tuaja me pasqyrat bankare | `Bank and Cash Accounts` |
| `Expense Claims` | Shpenzime të biznesit që dikush i ka paguar nga xhepi i vet | |
| `Customers` | Personat dhe bizneset të cilëve u shisni me afat pagese | |
| `Sales Quotes` | Ofertat që u dërgoni klientëve | `Customers` |
| `Sales Orders` | Porositë që kanë bërë klientët | `Customers` |
| `Sales Invoices` | Faturat që u dërgoni klientëve | `Customers` |
| `Credit Notes` | Zvogëlime të shumës që ju ka borxh një klient | `Sales Invoices` |
| `Late Payment Fees` | Tarifa për faturat me afat të kaluar | `Sales Invoices` |
| `Delivery Notes` | Mallrat e dorëzuara te klientët | `Customers` |
| `Billable Time` | Orët e punuara për klientët, për t'u faturuar më vonë | `Sales Invoices` |
| `Withholding Tax Receipts` | Vërtetime për tatimin që klientët e kanë mbajtur nga pagesat | `Sales Invoices` |
| `Suppliers` | Personat dhe bizneset nga të cilët blini me afat pagese | |
| `Purchase Quotes` | Ofertat që merrni ose kërkoni nga furnitorët | `Suppliers` |
| `Purchase Orders` | Porositë që u bëni furnitorëve | `Suppliers` |
| `Purchase Invoices` | Faturat që merrni nga furnitorët | `Suppliers` |
| `Debit Notes` | Zvogëlime të shumës që i keni borxh një furnitori | `Purchase Invoices` |
| `Goods Receipts` | Mallrat që kanë mbërritur nga furnitorët | `Suppliers` |
| `Inventory Items` | Mallrat që blini, prodhoni dhe shisni | |
| `Inventory Transfers` | Stoku i lëvizur ndërmjet lokacioneve | `Inventory Items` |
| `Inventory Write-offs` | Stoku i humbur, i dëmtuar ose i përdorur | `Inventory Items` |
| `Production Orders` | Shndërrimi i materialeve në produkte të gatshme | `Inventory Items` |
| `Projects` | Të ardhurat dhe kostot e punëve të veçanta | |
| `Employees` | Personat që paguani | |
| `Payslips` | Sa ka fituar çdo punonjës në një periudhë page | `Employees` |
| `Investments` | Aksione dhe letra të tjera me vlerë që zotëron biznesi | |
| `Fixed Assets` | Pajisje, automjete, ndërtesa | |
| `Depreciation Entries` | Konsumimi vjetor i aseteve fikse | `Fixed Assets` |
| `Intangible Assets` | Programe kompjuterike, licenca, patenta | |
| `Amortization Entries` | Shpenzimi vjetor i vlerës së aseteve jomateriale | `Intangible Assets` |
| `Capital Accounts` | Pjesa e çdo pronari në biznes | |
| `Special Accounts` | Hua, depozita dhe llogari të tjera, prej të cilave ju duhen shumë | |
| `Journal Entries` | Debi dhe kredi të futura me dorë | Gjithmonë aktive |
| `Folders` | Grupimi i regjistrimeve që lidhen me njëri-tjetrin | |
| `Reports` | Të gjitha raportet | Gjithmonë aktive |
| `Settings` | Konfigurimi | Gjithmonë aktive |

Çdo skedë shpjegohet në udhëzuesin e vet. Për lidhjet shihni [Të gjitha skedat](/reference/tabs/).
