---
title: "Všetky karty"
description: "Referenčný prehľad: všetky karty v poradí, v akom sa zobrazujú, na čo každá slúži, čo vyžaduje a ktorý návod ju vysvetľuje."
sourceHash: "befda6fa3c38"
---
Karty sa zapínajú a vypínajú pomocou `Customize` pod zoznamom kariet. Štyri sú zapnuté vždy. Karta, ktorá obsahuje záznamy, zostáva viditeľná, aj keď nie je označená. Pozrite si [Vyberte si karty](/start/tabs/).

| Karta | Zaznamenáva | Ovplyvňuje účty | Vyžaduje | Návod |
|---|---|---|---|---|
| `Summary` | – | – | Vždy zapnutá | [Karta Súhrn](/reports/summary/) |
| `Bank and Cash Accounts` | Bankové účty, pokladne, karty | – | | [Bankové a hotovostné účty](/banking/bank-accounts/) |
| `Receipts` | Prijaté peniaze | Áno | `Bank and Cash Accounts` | [Príjmy a platby](/banking/receipts-and-payments/) |
| `Payments` | Zaplatené peniaze | Áno | `Bank and Cash Accounts` | [Príjmy a platby](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Peniaze presunuté medzi vašimi účtami | Áno | `Bank and Cash Accounts` | [Prevody medzi účtami](/banking/transfers/) |
| `Bank Reconciliations` | Zostatky na výpisoch, s ktorými sa porovnáva | Nie | `Bank and Cash Accounts` | [Odsúhlasenie bankového účtu](/banking/reconciliation/) |
| `Expense Claims` | Náklady, ktoré niekto zaplatil z vlastných peňazí | Áno | | [Nároky na výdavky](/purchases/expense-claims/) |
| `Customers` | Tí, ktorým predávate na faktúru | – | | [Zákazníci](/sales/customers/) |
| `Sales Quotes` | Ponuky zákazníkom | Nie | `Customers` | [Ponuky a objednávky](/sales/quotes-and-orders/) |
| `Sales Orders` | Objednávky od zákazníkov | Nie | `Customers` | [Ponuky a objednávky](/sales/quotes-and-orders/) |
| `Sales Invoices` | Faktúry zákazníkom | Áno | `Customers` | [Predajné faktúry](/sales/sales-invoices/) |
| `Credit Notes` | Zníženia dlhov zákazníkov | Áno | `Sales Invoices` | [Dobropisy a vrátenie peňazí](/sales/credit-notes/) |
| `Late Payment Fees` | Poplatky za faktúry po splatnosti | Áno | `Sales Invoices` | [Poplatky za oneskorenú platbu a zľavy za skorú platbu](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Tovar odovzdaný zákazníkom | Nie | `Customers` | [Dodacie listy](/sales/delivery-notes/) |
| `Billable Time` | Hodiny na vyfakturovanie | Áno | `Sales Invoices` | [Fakturovateľný čas a výdavky](/sales/billable-time/) |
| `Withholding Tax Receipts` | Potvrdenia o dani od zákazníkov | Áno | `Sales Invoices` | [Zrážková daň](/tax/withholding-tax/) |
| `Suppliers` | Tí, od ktorých nakupujete na faktúru | – | | [Dodávatelia](/purchases/suppliers/) |
| `Purchase Quotes` | Ponuky od dodávateľov | Nie | `Suppliers` | [Objednávky a príjemky](/purchases/purchase-orders/) |
| `Purchase Orders` | Vaše objednávky u dodávateľov | Nie | `Suppliers` | [Objednávky a príjemky](/purchases/purchase-orders/) |
| `Purchase Invoices` | Faktúry od dodávateľov | Áno | `Suppliers` | [Nákupné faktúry](/purchases/purchase-invoices/) |
| `Debit Notes` | Zníženia toho, čo dlhujete | Áno | `Purchase Invoices` | [Ťarchopisy](/purchases/debit-notes/) |
| `Goods Receipts` | Tovar, ktorý prišiel | Nie | `Suppliers` | [Objednávky a príjemky](/purchases/purchase-orders/) |
| `Inventory Items` | Tovar, ktorý držíte na sklade | – | | [Základy skladových položiek](/inventory/basics/) |
| `Inventory Transfers` | Zásoby presunuté medzi skladmi | Nie | `Inventory Items` | [Sklady, prenosy a odpisy](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Stratené alebo spotrebované zásoby | Áno | `Inventory Items` | [Sklady, prenosy a odpisy](/inventory/locations-and-write-offs/) |
| `Production Orders` | Vyrobený tovar | Áno | `Inventory Items` | [Sety a výrobné príkazy](/inventory/kits-and-production/) |
| `Projects` | Zákazky, pri ktorých chcete merať zisk | – | | [Divízie a projekty](/accountants/divisions-and-projects/) |
| `Employees` | Ľudia, ktorým vyplácate mzdu | – | | [Zamestnanci](/payroll/employees/) |
| `Payslips` | Mzda za obdobie | Áno | `Employees` | [Výplatné pásky](/payroll/payslips/) |
| `Investments` | Cenné papiere v držbe | – | | [Investície](/assets/investments/) |
| `Fixed Assets` | Vybavenie, vozidlá, budovy | – | | [Dlhodobý majetok](/assets/fixed-assets/) |
| `Depreciation Entries` | Zaúčtované odpisy | Áno | `Fixed Assets` | [Dlhodobý majetok](/assets/fixed-assets/) |
| `Intangible Assets` | Softvér, licencie, goodwill | – | | [Nehmotný majetok](/assets/intangible-assets/) |
| `Amortization Entries` | Zaúčtované odpisy nehmotného majetku | Áno | `Intangible Assets` | [Nehmotný majetok](/assets/intangible-assets/) |
| `Capital Accounts` | Podiely vlastníkov | – | | [Kapitálové účty](/assets/capital-accounts/) |
| `Special Accounts` | Pôžičky, zálohy a podobne | – | | [Špeciálne účty](/assets/special-accounts/) |
| `Journal Entries` | Ručne zadané debety a kredity | Áno | Vždy zapnutá | [Účtovné zápisy](/accountants/journal-entries/) |
| `Folders` | Miesta na priloženie súborov, ktoré nepatria k jednej transakcii | Nie | | [Zoznamy a hromadné nástroje](/customize/lists-and-bulk-tools/) |
| `Reports` | Uložené výkazy | – | Vždy zapnutá | [Všetky výkazy](/reports/all-reports/) |
| `Settings` | Nastavenie programu | – | Vždy zapnutá | [Všetky nastavenia](/reference/settings/) |

Stĺpec „Ovplyvňuje účty“ hovorí, či záznamy na karte menia zostatky vo vašich finančných výkazoch. Karty označené „–“ obsahujú kmeňové záznamy (zákazníkov, položky, majetok) alebo obrazovky, nie transakcie.

## Keď karta nie je karta

Niektoré veci, ktoré ľudia hľadajú medzi kartami, sú v skutočnosti nastavenia alebo účty:

| Čo hľadáte | Čo to je |
|---|---|
| Fakturovateľné výdavky | Účet, ktorý sa zapína v časti `Settings` → `Billable Expenses` |
| Mimoskladové položky, skladové sety | `Settings` |
| Opakujúce sa transakcie | `Settings` → `Recurring Transactions` |
| Daňové kódy, meny, rozvrh účtov | `Settings` |
| Bankové pravidlá | `Settings` → `Bank Rules` |
| Používatelia | Horná lišta, v serverovej a cloudovej verzii |
