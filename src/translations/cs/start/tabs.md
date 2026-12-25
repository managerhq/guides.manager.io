---
title: "Vyberte si karty"
description: "Nová firma má čtyři karty. Ostatní zapínejte, až je budete potřebovat. Které zvolit pro běžné druhy firem."
sourceHash: "6e2cf40a48ff"
---
Manager toho umí hodně a většina firem z toho potřebuje jen část. Nová firma proto zobrazuje čtyři karty, které jsou tam vždy:

- `Summary`: vaše finanční situace a zisk na první pohled.
- `Journal Entries`: pro účetní úpravy.
- `Reports`: všechny sestavy.
- `Settings`: jak je firma nastavena.

Vše ostatní se zapíná pomocí `Customize`.

## Zapínání a vypínání karet

1. Klikněte na `Customize` pod kartami vlevo.
2. Zaškrtněte karty, které chcete.
3. Klikněte na `Update`.

Některé karty se v seznamu objeví až poté, co zaškrtnete kartu, na které závisejí. Karty `Receipts` a `Payments` vyžadují kartu `Bank and Cash Accounts`. Karta `Sales Invoices` vyžaduje kartu `Customers`. Karta `Credit Notes` vyžaduje kartu `Sales Invoices`.

Vypnutím karty se nikdy nic nesmaže. Karta, která obsahuje záznamy, zůstane viditelná, i když její zaškrtnutí zrušíte.

## Doporučení podle druhu firmy

| Jste | Začněte s těmito kartami |
|---|---|
| Člověk na volné noze nebo konzultant | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Viz [Jednočlenná firma poskytující služby](/start/service-business/) |
| Obchod prodávající za hotové | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Obchodní firma nebo velkoobchod | Totéž a navíc `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Firma se zaměstnanci | Přidejte `Employees` a `Payslips` |
| Firma s vybavením nebo vozidly | Přidejte `Fixed Assets` a `Depreciation Entries` |
| Společnost více společníků nebo jediný vlastník, který peníze vkládá a vybírá | Přidejte `Capital Accounts` |

Začněte v malém. Kartu můžete přidat kdykoli a dřívějších záznamů se to nedotkne.

Méně karet také znamená jednodušší program všude jinde. Účty, sestavy, nastavení a pole formulářů, která ke kartě patří, se objeví teprve tehdy, když je karta zapnutá.

## Karty, které možná nepotřebujete

| Karta | Obejdete se bez ní, pokud |
|---|---|
| `Customers`, `Sales Invoices` | Všichni vám platí na místě. Zaznamenejte příjem a napište jméno kupujícího |
| `Suppliers`, `Purchase Invoices` | Za vše platíte při nákupu, i když vám prodávající předá fakturu. Zaznamenejte platbu |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Tyto doklady nepotřebujete. Žádný z nich nemění vaše účty |
| `Inter Account Transfers` | Máte jediný bankovní nebo hotovostní účet |
| `Inventory Transfers` | Všechny zásoby jsou na jednom místě |
| `Production Orders` | Vše, co prodáváte, nakupujete hotové |
| `Employees`, `Payslips` | Mzdy vám zpracovává někdo jiný a vy zaznamenáváte jen souhrnné částky |
| `Capital Accounts` | Firma je obchodní společnost s akcionáři nebo společníky. Viz [Kapitálové účty](/assets/capital-accounts/) |

## Všechny karty

| Karta | K čemu slouží | Vyžaduje |
|---|---|---|
| `Summary` | Rozvaha a výkaz zisku a ztráty na jedné obrazovce | Vždy zapnutá |
| `Bank and Cash Accounts` | Vaše bankovní účty, pokladny, kreditní karty | |
| `Receipts` | Přijaté peníze | `Bank and Cash Accounts` |
| `Payments` | Vydané peníze | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Peníze převedené mezi vašimi vlastními účty | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Kontrola vašich záznamů podle bankovních výpisů | `Bank and Cash Accounts` |
| `Expense Claims` | Firemní náklady, které někdo zaplatil z vlastní kapsy | |
| `Customers` | Lidé a firmy, kterým prodáváte na fakturu | |
| `Sales Quotes` | Nabídky, které posíláte zákazníkům | `Customers` |
| `Sales Orders` | Objednávky, které zákazníci zadali | `Customers` |
| `Sales Invoices` | Faktury, které posíláte zákazníkům | `Customers` |
| `Credit Notes` | Snížení částky, kterou zákazník dluží | `Sales Invoices` |
| `Late Payment Fees` | Poplatky za faktury po splatnosti | `Sales Invoices` |
| `Delivery Notes` | Zboží předané zákazníkům | `Customers` |
| `Billable Time` | Hodiny odpracované pro zákazníky, které vyfakturujete později | `Sales Invoices` |
| `Withholding Tax Receipts` | Potvrzení o dani, kterou zákazníci srazili z plateb | `Sales Invoices` |
| `Suppliers` | Lidé a firmy, od kterých nakupujete na fakturu | |
| `Purchase Quotes` | Nabídky, které od dodavatelů dostáváte nebo si je vyžádáte | `Suppliers` |
| `Purchase Orders` | Objednávky, které zadáváte dodavatelům | `Suppliers` |
| `Purchase Invoices` | Faktury, které dostáváte od dodavatelů | `Suppliers` |
| `Debit Notes` | Snížení částky, kterou dlužíte dodavateli | `Purchase Invoices` |
| `Goods Receipts` | Zboží, které dorazilo od dodavatelů | `Suppliers` |
| `Inventory Items` | Zboží, které nakupujete, vyrábíte a prodáváte | |
| `Inventory Transfers` | Zásoby přesunuté mezi sklady | `Inventory Items` |
| `Inventory Write-offs` | Zásoby ztracené, poškozené nebo spotřebované | `Inventory Items` |
| `Production Orders` | Přeměna materiálu na hotové výrobky | `Inventory Items` |
| `Projects` | Výnosy a náklady jednotlivých zakázek | |
| `Employees` | Lidé, kterým vyplácíte mzdu | |
| `Payslips` | Co si každý zaměstnanec vydělal ve výplatním období | `Employees` |
| `Investments` | Akcie a jiné cenné papíry, které firma drží | |
| `Fixed Assets` | Vybavení, vozidla, budovy | |
| `Depreciation Entries` | Každoroční opotřebení dlouhodobého majetku | `Fixed Assets` |
| `Intangible Assets` | Software, licence, patenty | |
| `Amortization Entries` | Každoroční spotřebovávání nehmotného majetku | `Intangible Assets` |
| `Capital Accounts` | Podíl každého vlastníka na firmě | |
| `Special Accounts` | Úvěry, zálohy a další účty, kterých potřebujete mnoho | |
| `Journal Entries` | Ručně zadané zápisy na stranu Má dáti a Dal | Vždy zapnutá |
| `Folders` | Seskupování souvisejících záznamů | |
| `Reports` | Všechny sestavy | Vždy zapnutá |
| `Settings` | Nastavení | Vždy zapnutá |

Každá karta je vysvětlena ve vlastním návodu. Odkazy najdete na stránce [Všechny karty](/reference/tabs/).
