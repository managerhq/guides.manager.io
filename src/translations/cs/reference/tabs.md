---
title: "Všechny karty"
description: "Přehled: všechny karty v pořadí, v jakém se zobrazují, k čemu která slouží, co vyžaduje a který návod ji vysvětluje."
sourceHash: "befda6fa3c38"
---
Karty se zapínají a vypínají pomocí `Customize` pod seznamem karet. Čtyři jsou zapnuté vždy. Karta, která obsahuje záznamy, zůstává viditelná, i když není zaškrtnutá. Viz [Vyberte si karty](/start/tabs/).

| Karta | Zaznamenává | Ovlivňuje účty | Vyžaduje | Návod |
|---|---|---|---|---|
| `Summary` | – | – | Vždy zapnutá | [Karta Souhrn](/reports/summary/) |
| `Bank and Cash Accounts` | Bankovní účty, pokladny, karty | – | | [Bankovní a hotovostní účty](/banking/bank-accounts/) |
| `Receipts` | Přijaté peníze | Ano | `Bank and Cash Accounts` | [Příjmy a platby](/banking/receipts-and-payments/) |
| `Payments` | Zaplacené peníze | Ano | `Bank and Cash Accounts` | [Příjmy a platby](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Peníze převedené mezi vašimi účty | Ano | `Bank and Cash Accounts` | [Převody mezi účty](/banking/transfers/) |
| `Bank Reconciliations` | Zůstatky z výpisů, proti kterým se kontroluje | Ne | `Bank and Cash Accounts` | [Odsouhlasení bankovního účtu](/banking/reconciliation/) |
| `Expense Claims` | Náklady, které někdo zaplatil ze svého | Ano | | [Nároky na výdaje](/purchases/expense-claims/) |
| `Customers` | Ty, kterým prodáváte na fakturu | – | | [Zákazníci](/sales/customers/) |
| `Sales Quotes` | Nabídky zákazníkům | Ne | `Customers` | [Nabídky a objednávky](/sales/quotes-and-orders/) |
| `Sales Orders` | Objednávky zákazníků | Ne | `Customers` | [Nabídky a objednávky](/sales/quotes-and-orders/) |
| `Sales Invoices` | Faktury zákazníkům | Ano | `Customers` | [Prodejní faktury](/sales/sales-invoices/) |
| `Credit Notes` | Snížení dluhů zákazníků | Ano | `Sales Invoices` | [Dobropisy a vracení peněz](/sales/credit-notes/) |
| `Late Payment Fees` | Poplatky k fakturám po splatnosti | Ano | `Sales Invoices` | [Poplatky z prodlení a slevy](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Zboží předané zákazníkům | Ne | `Customers` | [Dodací listy](/sales/delivery-notes/) |
| `Billable Time` | Hodiny k vyfakturování | Ano | `Sales Invoices` | [Fakturovatelný čas a náklady](/sales/billable-time/) |
| `Withholding Tax Receipts` | Potvrzení o dani od zákazníků | Ano | `Sales Invoices` | [Srážková daň](/tax/withholding-tax/) |
| `Suppliers` | Ty, od kterých nakupujete na fakturu | – | | [Dodavatelé](/purchases/suppliers/) |
| `Purchase Quotes` | Nabídky od dodavatelů | Ne | `Suppliers` | [Objednávky a příjemky](/purchases/purchase-orders/) |
| `Purchase Orders` | Vaše objednávky u dodavatelů | Ne | `Suppliers` | [Objednávky a příjemky](/purchases/purchase-orders/) |
| `Purchase Invoices` | Faktury od dodavatelů | Ano | `Suppliers` | [Nákupní faktury](/purchases/purchase-invoices/) |
| `Debit Notes` | Snížení toho, co dlužíte | Ano | `Purchase Invoices` | [Vrubopisy](/purchases/debit-notes/) |
| `Goods Receipts` | Zboží, které dorazilo | Ne | `Suppliers` | [Objednávky a příjemky](/purchases/purchase-orders/) |
| `Inventory Items` | Zboží, které držíte skladem | – | | [Základy skladových zásob](/inventory/basics/) |
| `Inventory Transfers` | Zásoby přesunuté mezi místy skladování | Ne | `Inventory Items` | [Místa skladování, převody a odpisy](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Ztracené nebo spotřebované zásoby | Ano | `Inventory Items` | [Místa skladování, převody a odpisy](/inventory/locations-and-write-offs/) |
| `Production Orders` | Vyrobené zboží | Ano | `Inventory Items` | [Sady a výrobní příkazy](/inventory/kits-and-production/) |
| `Projects` | Zakázky, u kterých chcete měřit zisk | – | | [Divize a projekty](/accountants/divisions-and-projects/) |
| `Employees` | Lidé, kterým platíte mzdu | – | | [Zaměstnanci](/payroll/employees/) |
| `Payslips` | Mzda za období | Ano | `Employees` | [Výplatní pásky](/payroll/payslips/) |
| `Investments` | Držené cenné papíry | – | | [Investice](/assets/investments/) |
| `Fixed Assets` | Vybavení, vozidla, budovy | – | | [Dlouhodobý majetek](/assets/fixed-assets/) |
| `Depreciation Entries` | Zaúčtované odpisy | Ano | `Fixed Assets` | [Dlouhodobý majetek](/assets/fixed-assets/) |
| `Intangible Assets` | Software, licence, goodwill | – | | [Nehmotný majetek](/assets/intangible-assets/) |
| `Amortization Entries` | Zaúčtované odpisy nehmotného majetku | Ano | `Intangible Assets` | [Nehmotný majetek](/assets/intangible-assets/) |
| `Capital Accounts` | Podíly vlastníků | – | | [Kapitálové účty](/assets/capital-accounts/) |
| `Special Accounts` | Úvěry, kauce a podobně | – | | [Speciální účty](/assets/special-accounts/) |
| `Journal Entries` | Ruční zápisy na stranu Má dáti a Dal | Ano | Vždy zapnutá | [Účetní zápisy](/accountants/journal-entries/) |
| `Folders` | Místa pro přikládání souborů, které nepatří k jedné transakci | Ne | | [Seznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |
| `Reports` | Uložené sestavy | – | Vždy zapnutá | [Všechny sestavy](/reports/all-reports/) |
| `Settings` | Nastavení | – | Vždy zapnutá | [Všechna nastavení](/reference/settings/) |

Sloupec „Ovlivňuje účty“ říká, zda záznamy na kartě mění zůstatky ve vašich finančních výkazech. Karty označené „–“ obsahují kmenové záznamy (zákazníky, položky, majetek) nebo obrazovky, ne transakce.

## Kde karta není kartou

Některé věci, které lidé hledají jako karty, jsou ve skutečnosti nastavení nebo účty:

| Co hledáte | Je to |
|---|---|
| Fakturovatelné náklady | Účet, který se zapíná v `Settings` → `Billable Expenses` |
| Mimoskladové položky, skladové sady | `Settings` |
| Opakující se transakce | `Settings` → `Recurring Transactions` |
| Daňové kódy, měny, rozvrh účtů | `Settings` |
| Bankovní pravidla | `Settings` → `Bank Rules` |
| Uživatelé | Horní lišta, v serverové a cloudové edici |
