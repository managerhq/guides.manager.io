---
title: "Konfigurimi për punë të vërtetë"
navTitle: "Lista e kontrollit për konfigurimin"
description: "Një listë kontrolli për konfigurimin e një biznesi të vërtetë në Manager, në radhën që kërkon më pak ripunim."
sourceHash: "f716d3b98d47"
---
Kalojeni këtë listë një herë. Shumica e hapave kërkojnë një minutë. Secili ju çon te udhëzuesi që e shpjegon.

## Përpara se të regjistroni diçka

| Hapi | Ku | Udhëzuesi |
|---|---|---|
| Vendosni emrin, adresën dhe logon e biznesit | `Settings` → `Business Details` | [Instalimi dhe krijimi i një biznesi](/start/install/) |
| Caktoni valutën bazë | `Settings` → `Currencies` → `Base Currency` | [Konfigurimi i valutave](/currencies/setup/) |
| Caktoni formatet e datës dhe të numrave | `Settings` → `Date & Number Format` | |
| Aktivizoni skedat që ju duhen | `Customize` | [Zgjidhni skedat tuaja](/start/tabs/) |
| Instaloni konfigurimin tatimor të vendit tuaj, nëse ekziston | `Extensions` në shiritin e sipërm | [Shtesat](/customize/extensions/) |

## Ndërtoni strukturën

| Hapi | Ku | Udhëzuesi |
|---|---|---|
| Krijoni llogaritë e të ardhurave dhe të shpenzimeve | `Settings` → `Chart of Accounts` | [Plani i llogarive](/accountants/chart-of-accounts/) |
| Krijoni kodet tatimore, nëse aplikoni ose zbritni tatim | `Settings` → `Tax Codes` | [Kodet tatimore](/tax/tax-codes/) |
| Shtoni llogaritë bankare dhe arkat | `Bank and Cash Accounts` | [Llogaritë bankare dhe arkat](/banking/bank-accounts/) |
| Shtoni pronarët | `Capital Accounts` | [Llogaritë e kapitalit](/assets/capital-accounts/) |
| Shtoni klientët dhe furnitorët | `Customers`, `Suppliers` | [Klientët](/sales/customers/), [Furnitorët](/purchases/suppliers/) |
| Shtoni artikujt e stokut, nëse mbani stok | `Inventory Items` | [Bazat e stokut](/inventory/basics/) |
| Shtoni punonjësit dhe artikujt e listëpagesës, nëse keni punonjës | `Employees`, `Settings` → `Payslip Items` | [Punonjësit](/payroll/employees/) |
| Shtoni asetet fikse | `Fixed Assets` | [Asetet fikse](/assets/fixed-assets/) |

## Sillni gjendjen tuaj fillestare

Kapërcejeni këtë pjesë nëse biznesi është krejt i ri.

Zgjidhni një datë fillimi, zakonisht ditën e parë të një viti financiar ose të një muaji. Pastaj vendosni çfarë kishte biznesi dhe çfarë kishte borxh një ditë më parë.

| Hapi | Ku |
|---|---|
| Gjendjet e bankave | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Faturat e papaguara të klientëve | Regjistroni secilën te `Sales Invoices` me datën e saj origjinale |
| Faturat e papaguara të furnitorëve | Regjistroni secilën te `Purchase Invoices` me datën e saj origjinale |
| Sasitë dhe kostoja e stokut | `Settings` → `Starting Balances` → `Inventory Items` |
| Asetet fikse: kostoja dhe zhvlerësimi deri më tani | `Settings` → `Starting Balances` → `Fixed Assets` |
| Huatë, gjendjet e pronarëve dhe llogaritë e tjera të bilancit | `Settings` → `Starting Balances` |

Udhëzimet e plota janë te [Gjendjet fillestare](/accountants/starting-balances/).

## Bëjini dokumentet të duken siç duhet

| Hapi | Ku | Udhëzuesi |
|---|---|---|
| Aktivizoni numërimin automatik të faturave dhe kushtet e paracaktuara të pagesës | `Form Defaults` në skedën `Sales Invoices` | [Listat dhe mjetet për veprime në grup](/customize/lists-and-bulk-tools/) |
| Shtoni udhëzimet e pagesës në fatura | `Settings` → `Footers` | [Pamjet dhe fundet e faqes](/customize/themes-and-footers/) |
| Konfiguroni emailin | `Settings` → `Email Settings` | [Email](/customize/email/) |

## Mbroni punën tuaj

| Hapi | Udhëzuesi |
|---|---|
| Bëni një kopje rezervë dhe vendosni sa shpesh do ta bëni | [Kopja rezervë dhe rikthimi](/admin/backup/) |
| Në edicionin server ose cloud, shtoni përdoruesit dhe caktoni çfarë lejohet të bëjë secili | [Përdoruesit dhe qasjet](/admin/users-and-permissions/) |

## Kontrollojeni

Hapni skedën `Summary`.

- A është `Cash & cash equivalents` e barabartë me totalin e gjendjeve tuaja të vërteta bankare në datën e fillimit, plus ose minus atë që keni regjistruar që atëherë?
- A përputhen `Accounts receivable` dhe `Accounts payable` me atë që ju kanë borxh klientët dhe me atë që u keni borxh furnitorëve?
- A ka një rresht të llogarisë `Suspense`? Nëse po, klikojeni dhe rregulloni çfarë ka në të. Shihni [Llogaria „Në pritje“](/accountants/suspense/).
