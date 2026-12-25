---
title: "Vyberte si karty"
description: "Nová firma má štyri karty. Ostatné si zapínajte podľa potreby. Ktoré zvoliť pre bežné druhy podnikania."
sourceHash: "6e2cf40a48ff"
---
Manager toho vie veľa a väčšina firiem potrebuje len časť. Nová firma preto zobrazuje štyri karty, ktoré sú tam vždy:

- `Summary`: vaša finančná situácia a zisk na jeden pohľad.
- `Journal Entries`: na účtovné úpravy.
- `Reports`: všetky výkazy.
- `Settings`: ako je firma nastavená.

Všetko ostatné sa zapína cez `Customize`.

## Zapínanie a vypínanie kariet

1. Kliknite na `Customize` pod kartami vľavo.
2. Zaškrtnite karty, ktoré chcete.
3. Kliknite na `Update`.

Niektoré karty sa v zozname objavia až po zaškrtnutí karty, od ktorej závisia. Karty `Receipts` a `Payments` potrebujú kartu `Bank and Cash Accounts`. Karta `Sales Invoices` potrebuje kartu `Customers`. Karta `Credit Notes` potrebuje kartu `Sales Invoices`.

Vypnutím karty sa nikdy nič nevymaže. Karta, ktorá obsahuje záznamy, zostáva viditeľná, aj keď jej zaškrtnutie zrušíte.

## Odporúčania podľa druhu podnikania

| Ste | Začnite s týmito kartami |
|---|---|
| Živnostník na voľnej nohe alebo konzultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Pozrite si [Jednočlenná firma poskytujúca služby](/start/service-business/) |
| Obchod, ktorý predáva za hotové | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Obchodná alebo veľkoobchodná firma | To isté a navyše `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Firma so zamestnancami | Pridajte `Employees` a `Payslips` |
| Firma so zariadením alebo vozidlami | Pridajte `Fixed Assets` a `Depreciation Entries` |
| Spoločnosť viacerých spoločníkov alebo jediný vlastník, ktorý do firmy vkladá peniaze a vyberá ich | Pridajte `Capital Accounts` |

Začnite v malom. Kartu môžete pridať kedykoľvek a skoršie záznamy to neovplyvní.

Menej kariet znamená aj jednoduchší program všade inde. Účty, výkazy, nastavenia a polia formulárov, ktoré patria ku karte, sa zobrazia až po jej zapnutí.

## Karty, ktoré možno nepotrebujete

| Karta | Zaobídete sa bez nej, ak |
|---|---|
| `Customers`, `Sales Invoices` | Každý vám platí na mieste. Zaznamenajte príjem a napíšte meno kupujúceho |
| `Suppliers`, `Purchase Invoices` | Za všetko platíte hneď pri nákupe, aj keď vám predajca odovzdá faktúru. Zaznamenajte platbu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Túto administratívu nepotrebujete. Žiadny z týchto dokladov nemení vaše účty |
| `Inter Account Transfers` | Máte jediný bankový alebo hotovostný účet |
| `Inventory Transfers` | Všetky zásoby sú na jednom mieste |
| `Production Orders` | Všetko, čo predávate, nakupujete hotové |
| `Employees`, `Payslips` | Mzdy vám spracúva niekto iný a vy zaznamenávate len súčty |
| `Capital Accounts` | Firma je spoločnosť s akcionármi alebo podielnikmi. Pozrite si [Kapitálové účty](/assets/capital-accounts/) |

## Všetky karty

| Karta | Na čo slúži | Potrebuje |
|---|---|---|
| `Summary` | Súvaha a výkaz ziskov a strát na jednej obrazovke | Vždy zapnutá |
| `Bank and Cash Accounts` | Vaše bankové účty, pokladne, kreditné karty | |
| `Receipts` | Prijaté peniaze | `Bank and Cash Accounts` |
| `Payments` | Zaplatené peniaze | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Peniaze presunuté medzi vašimi vlastnými účtami | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Kontrola vašich záznamov oproti bankovým výpisom | `Bank and Cash Accounts` |
| `Expense Claims` | Firemné náklady, ktoré niekto zaplatil z vlastného vrecka | |
| `Customers` | Ľudia a firmy, ktorým predávate na faktúru | |
| `Sales Quotes` | Ponuky, ktoré posielate zákazníkom | `Customers` |
| `Sales Orders` | Objednávky, ktoré zákazníci zadali | `Customers` |
| `Sales Invoices` | Faktúry, ktoré posielate zákazníkom | `Customers` |
| `Credit Notes` | Zníženia toho, čo zákazník dlhuje | `Sales Invoices` |
| `Late Payment Fees` | Poplatky za faktúry po splatnosti | `Sales Invoices` |
| `Delivery Notes` | Tovar odovzdaný zákazníkom | `Customers` |
| `Billable Time` | Hodiny odpracované pre zákazníkov, ktoré vyfakturujete neskôr | `Sales Invoices` |
| `Withholding Tax Receipts` | Potvrdenia o dani, ktorú zákazníci zrazili z platieb | `Sales Invoices` |
| `Suppliers` | Ľudia a firmy, od ktorých nakupujete na faktúru | |
| `Purchase Quotes` | Ponuky, ktoré od dodávateľov dostávate alebo si ich žiadate | `Suppliers` |
| `Purchase Orders` | Objednávky, ktoré zadávate dodávateľom | `Suppliers` |
| `Purchase Invoices` | Faktúry, ktoré dostávate od dodávateľov | `Suppliers` |
| `Debit Notes` | Zníženia toho, čo dlhujete dodávateľovi | `Purchase Invoices` |
| `Goods Receipts` | Tovar, ktorý prišiel od dodávateľov | `Suppliers` |
| `Inventory Items` | Tovar, ktorý nakupujete, vyrábate a predávate | |
| `Inventory Transfers` | Zásoby presunuté medzi skladmi | `Inventory Items` |
| `Inventory Write-offs` | Stratené, poškodené alebo spotrebované zásoby | `Inventory Items` |
| `Production Orders` | Premena materiálu na hotové výrobky | `Inventory Items` |
| `Projects` | Výnosy a náklady jednotlivých zákaziek | |
| `Employees` | Ľudia, ktorým vyplácate mzdu | |
| `Payslips` | Čo každý zamestnanec zarobil vo výplatnom období | `Employees` |
| `Investments` | Akcie a iné cenné papiere, ktoré firma drží | |
| `Fixed Assets` | Zariadenie, vozidlá, budovy | |
| `Depreciation Entries` | Ročné opotrebenie dlhodobého majetku | `Fixed Assets` |
| `Intangible Assets` | Softvér, licencie, patenty | |
| `Amortization Entries` | Ročné opotrebenie nehmotného majetku | `Intangible Assets` |
| `Capital Accounts` | Podiel každého vlastníka na firme | |
| `Special Accounts` | Pôžičky, zálohy a iné účty, ktorých potrebujete veľa | |
| `Journal Entries` | Ručné zápisy na stranu debet a kredit | Vždy zapnutá |
| `Folders` | Zoskupovanie súvisiacich záznamov | |
| `Reports` | Všetky výkazy | Vždy zapnutá |
| `Settings` | Nastavenie | Vždy zapnutá |

Každú kartu vysvetľuje jej vlastný návod. Odkazy nájdete v prehľade [Všetky karty](/reference/tabs/).
