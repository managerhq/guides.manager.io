---
title: "Konfigire pou tout bon"
navTitle: "Lis etap konfigirasyon"
description: "Yon lis etap pou konfigire yon vrè biznis nan Manager, nan lòd ki fè ou refè mwens travay."
sourceHash: "f716d3b98d47"
---
Pase sou lis sa a yon sèl fwa. Pifò etap yo pran yon minit. Chak etap gen yon lyen ki mennen nan gid ki eksplike l la.

## Anvan ou antre anyen

| Etap | Kote | Gid |
|---|---|---|
| Antre non biznis la, adrès li ak logo li | `Settings` → `Business Details` | [Enstale epi kreye yon biznis](/start/install/) |
| Chwazi deviz prensipal la | `Settings` → `Currencies` → `Base Currency` | [Konfigire deviz yo](/currencies/setup/) |
| Chwazi fòma dat ak fòma chif yo | `Settings` → `Date & Number Format` | |
| Aktive tab ou bezwen yo | `Customize` | [Chwazi tab ou yo](/start/tabs/) |
| Enstale konfigirasyon taks peyi ou, si genyen youn | `Extensions` nan ba anlè a | [Ekstansyon](/customize/extensions/) |

## Bati kad la

| Etap | Kote | Gid |
|---|---|---|
| Kreye kont revni ak kont depans | `Settings` → `Chart of Accounts` | [Plan kontab](/accountants/chart-of-accounts/) |
| Kreye kòd taks, si ou faktire taks oswa ou reklame taks | `Settings` → `Tax Codes` | [Kòd taks](/tax/tax-codes/) |
| Ajoute kont labank ak kont lajan kach | `Bank and Cash Accounts` | [Kont labank ak kont lajan kach](/banking/bank-accounts/) |
| Ajoute pwopriyetè yo | `Capital Accounts` | [Kont kapital](/assets/capital-accounts/) |
| Ajoute kliyan ak founisè | `Customers`, `Suppliers` | [Kliyan](/sales/customers/), [Founisè](/purchases/suppliers/) |
| Ajoute itèm envantè, si ou kenbe estòk | `Inventory Items` | [Baz envantè a](/inventory/basics/) |
| Ajoute anplwaye ak itèm souch pewòl, si ou gen anplwaye | `Employees`, `Settings` → `Payslip Items` | [Anplwaye](/payroll/employees/) |
| Ajoute imobilizasyon | `Fixed Assets` | [Imobilizasyon ak depresyasyon](/assets/fixed-assets/) |

## Antre sitiyasyon ou nan kòmansman an

Sote pati sa a si biznis la fèk kreye.

Chwazi yon dat kòmansman, anjeneral premye jou yon ane fiskal oswa premye jou yon mwa. Apre sa, antre sa biznis la te genyen ak sa li te dwe jou ki vin anvan dat sa a.

| Etap | Kote |
|---|---|
| Balans labank yo | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Fakti kliyan ki poko peye | Antre chak fakti nan `Sales Invoices` ak dat orijinal li |
| Fakti founisè ki poko peye | Antre chak fakti nan `Purchase Invoices` ak dat orijinal li |
| Kantite ak kou estòk la | `Settings` → `Starting Balances` → `Inventory Items` |
| Imobilizasyon: pri acha ak depresyasyon jouk dat sa a | `Settings` → `Starting Balances` → `Fixed Assets` |
| Prè, balans pwopriyetè yo ak lòt kont bilan | `Settings` → `Starting Balances` |

Tout enstriksyon yo nan [Balans douvèti](/accountants/starting-balances/).

## Bay dokiman yo bon aparans

| Etap | Kote | Gid |
|---|---|---|
| Aktive nimewo fakti otomatik ak kondisyon peman pa defo | `Form Defaults` nan tab `Sales Invoices` | [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/) |
| Ajoute enstriksyon peman sou fakti yo | `Settings` → `Footers` | [Tèm ak pye paj](/customize/themes-and-footers/) |
| Konfigire imel | `Settings` → `Email Settings` | [Imèl](/customize/email/) |

## Pwoteje travay ou

| Etap | Gid |
|---|---|
| Fè yon bakòp, epi deside chak konbyen tan w ap fè youn | [Fè bakòp epi restore](/admin/backup/) |
| Nan edisyon sèvè oswa edisyon cloud, ajoute itilizatè epi fikse sa chak moun gen dwa fè | [Itilizatè ak pèmisyon](/admin/users-and-permissions/) |

## Verifye l

Louvri tab `Summary`.

- Èske `Cash & cash equivalents` egal ak total vrè balans labank ou yo nan dat kòmansman an, plis oswa mwens sa ou antre depi lè sa a?
- Èske `Accounts receivable` ak `Accounts payable` koresponn ak sa kliyan yo dwe ou ak sa ou dwe founisè yo?
- Èske gen yon liy `Suspense`? Si wi, klike sou li epi korije sa ki ladan l. Gade [Kont An atant lan](/accountants/suspense/).
