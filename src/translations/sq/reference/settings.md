---
title: "Të gjitha konfigurimet"
description: "Referencë: gjithçka në skedën Konfigurimet, sipas radhës së shfaqjes, me atë që bën dhe udhëzuesin që e shpjegon."
sourceHash: "6cd77df801e3"
---
Skeda `Settings` shfaq pllakëza sipas rendit alfabetik. Ato që janë në përdorim ndodhen lart; ato që nuk i keni përdorur shfaqen të zbehta poshtë një vije. Disa shfaqen vetëm kur aktivizohet skeda nga e cila varen.

| Konfigurimi | Çfarë bën | Kërkon | Udhëzuesi |
|---|---|---|---|
| `Access Tokens` | Kode sekrete që u lejojnë programeve të tjera të përdorin API-në | | [API](/admin/api/) |
| `Bank Rules` | Rregulla që kategorizojnë transaksionet bankare të importuara | `Receipts` ose `Payments` | [Rregullat bankare](/banking/bank-rules/) |
| `Billable Expenses` | Aktivizon ndjekjen e kostove që do t'u rifaturohen klientëve | `Customers` | [Orët dhe shpenzimet e faturueshme](/sales/billable-time/) |
| `Business Details` | Emri, adresa dhe logoja që printohen në dokumente | | [Instalimi dhe krijimi i një biznesi](/start/install/) |
| `Capital subaccounts` | Kategori brenda çdo llogarie kapitali, si p.sh. tërheqjet | `Capital Accounts` | [Llogaritë e kapitalit](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | Grupe për pasqyrën e rrjedhës së parasë | `Bank and Cash Accounts` | [Pasqyrat financiare](/reports/financial-statements/) |
| `Chart of Accounts` | Llogaritë, grupet dhe totalet tuaja | | [Plani i llogarive](/accountants/chart-of-accounts/) |
| `Control Accounts` | Llogari kontrolli shtesë për të ndarë librat ndihmës në bilanc | Skeda përkatëse | [Llogaritë e kontrollit](/accountants/control-accounts/) |
| `Currencies` | Valuta bazë, valutat e huaja, kurset e këmbimit | | [Konfigurimi i valutave](/currencies/setup/) |
| `Custom Buttons` | Butona që hapin një shtesë në një ekran të zgjedhur | | [Shtesat](/customize/extensions/) |
| `Custom Fields` | Fushat tuaja në formularë | | [Fushat e përshtatura](/customize/custom-fields/) |
| `Customer Portals` | Qasje online për një klient në dokumentet e veta | `Customers` | [Klientët](/sales/customers/) |
| `Date & Number Format` | Si shfaqen datat, orët dhe numrat; dita e parë e javës | | [Instalimi dhe krijimi i një biznesi](/start/install/) |
| `Divisions` | Degë ose departamente për raportim të veçantë | | [Sektorët dhe projektet](/accountants/divisions-and-projects/) |
| `Email Settings` | Serveri i postës dhe shabllonet e emailit | | [Email](/customize/email/) |
| `Expense Claim Payers` | Persona, përveç punonjësve dhe pronarëve, që i paguajnë kostot nga xhepi i tyre | `Expense Claims` | [Rimbursimi i shpenzimeve](/purchases/expense-claims/) |
| `Footers` | Blloqe teksti për fundin e dokumenteve | | [Pamjet dhe fundet e faqes](/customize/themes-and-footers/) |
| `Forecasts` | Të ardhura dhe shpenzime të parashikuara, me interval përsëritjeje dhe normë rritjeje, për raportin `Forecast Profit & Loss Statement` | | [Pasqyrat financiare](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | Grupe artikujsh që shiten si një rresht i vetëm | `Inventory Items` | [Pakot dhe porositë e prodhimit](/inventory/kits-and-production/) |
| `Inventory Locations` | Vendet ku mbahet stoku | | [Lokacionet, transferimet dhe shlyerjet](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | Kosto për njësi me datë, të përdorura për të llogaritur koston e shitjeve; `Inventory Cost Correction` | `Inventory Items` | [Kostoja e stokut](/inventory/costing/) |
| `Investment Market Prices` | Çmime me datë, të përdorura për të vlerësuar investimet | | [Investimet](/assets/investments/) |
| `Lock Date` | Mbron periudhat e përfunduara nga ndryshimet | | [Data e mbylljes](/accountants/lock-date/) |
| `Non-inventory Items` | Rreshta të ripërdorshëm për shërbime dhe tarifa | | [Faturat e shitjeve](/sales/sales-invoices/) |
| `Obsolete Features` | Funksione të mbajtura vetëm që bizneset e vjetra të vazhdojnë të funksionojnë | | – |
| `Payslip Items` | Të ardhurat, zbritjet dhe kontributet | `Payslips` | [Listëpagesat](/payroll/payslips/) |
| `Recurring Transactions` | Shabllone për dokumentet që përsëriten | | [Transaksionet e përsëritura](/customize/recurring-transactions/) |
| `Starting Balances` | Gjendjet e çeljes kur kaloni nga një sistem tjetër | | [Gjendjet fillestare](/accountants/starting-balances/) |
| `Tax Codes` | Normat tatimore që zbatohen në rreshta | | [Kodet tatimore](/tax/tax-codes/) |
| `Themes` | Paraqitje për dokumentet e printuara | | [Pamjet dhe fundet e faqes](/customize/themes-and-footers/) |
| `User Permissions` | Çfarë mund të bëjë secili përdorues i kufizuar në këtë biznes | Edicioni server ose cloud | [Përdoruesit dhe qasjet](/admin/users-and-permissions/) |
| `Web Services` | Marrja e kurseve të këmbimit | | [Konfigurimi i valutave](/currencies/setup/) |
| `Withholding tax` | Aktivizon tatimin në burim të arkëtueshëm dhe të pagueshëm | | [Tatimi në burim](/tax/withholding-tax/) |

## Konfigurime që ndodhen diku tjetër

| Kërkoni | Ku ndodhet |
|---|---|
| Cilat skeda shfaqen | `Customize`, poshtë listës së skedave |
| Vlerat e parazgjedhura për regjistrimet e reja | `Form Defaults`, në fund të çdo liste |
| Cilat kolona shfaq një listë | `Edit columns`, në fund të çdo liste |
| Periudha e shfaqur te `Summary` | `Edit` në skedën `Summary` |
| Përdoruesit dhe fjalëkalimet | `Users` në shiritin e sipërm |
| Gjuha, modaliteti i errët | Shiriti i sipërm |
| Dosja e të dhënave (desktop) | Menyja `File` |
| Riemërtimi i biznesit | `Rename`, pranë emrit të biznesit |
| Kopjet rezervë | `Backup`, lart djathtas te biznesi |
