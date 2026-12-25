---
title: "Všechny sestavy"
description: "Všechny vestavěné sestavy, seskupené jako na kartě Zprávy, s popisem, co která ukazuje a kdy ji použít."
sourceHash: "c36742b912e4"
---
Karta `Reports` řadí sestavy pod nadpisy. Sestava se objeví jen tehdy, když se používá funkce, ke které patří: sestavy o zásobách se objeví, jakmile máte kartu `Inventory Items`, daňové sestavy, jakmile máte daňový kód.

Jak sestavu vytvořit, naklonovat a sdílet, se dočtete v návodu [Finanční výkazy](/reports/financial-statements/).

## Finanční Výkazy

| Sestava | Ukazuje |
|---|---|
| `Profit and Loss Statement` | Výnosy, náklady a čistý zisk za období |
| `Profit and Loss Statement by Group` | Podrobnosti jedné skupiny výkazu zisku a ztráty |
| `Balance Sheet` | Aktiva, závazky a vlastní kapitál k určitému datu |
| `Balance Sheet by Group` | Podrobnosti jedné skupiny rozvahy |
| `Cash Flow Statement` | Pohyby peněz podle provozní, investiční a finanční činnosti |
| `Statement of Changes in Equity` | Počáteční zůstatek, zisk, ostatní pohyby a konečný zůstatek každého účtu vlastního kapitálu |

## Prognózy

| Sestava | Ukazuje |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | Skutečné hodnoty proti rozpočtovým částkám, které zadáte v sestavě |
| `Forecast Profit & Loss Statement` | Předpokládaný zisk a ztrátu podle vašich prognóz. Objeví se, jakmile v `Settings` → `Forecasts` existuje nějaká prognóza |

Viz [Rozpočty a prognózy](/reports/financial-statements/#budgets-and-forecasts).

## Hotovost a ekvivalenty hotovosti

| Sestava | Ukazuje |
|---|---|
| `Receipts & Payments Summary` | Přijaté a vydané peníze podle účtů za období |
| `Bank Account Summary` | Počáteční zůstatek, příjmy, platby a konečný zůstatek každého bankovního účtu |

## Hlavní kniha

| Sestava | Ukazuje |
|---|---|
| `Trial Balance` | Zůstatek každého účtu na straně Má dáti nebo Dal |
| `General Ledger Summary` | Počáteční zůstatek, obraty stran Má dáti a Dal a konečný zůstatek každého účtu |
| `General Ledger Transactions` | Každý zápis, volitelně jen pro jeden účet |

## Daňové kódy

| Sestava | Ukazuje |
|---|---|
| `Tax Audit` | Čisté částky a daň pro každý daňový kód, s možností rozkliknutí |
| `Tax Summary` | Vybranou a zaplacenou daň pro každý kód a jejich rozdíl |
| `Tax Totals` | Součet bez daně, daň a součet včetně daně pro každý kód |
| `Tax Reconciliation` | Pohyby na daňových účtech |
| `Tax Transactions` | Každý řádek s daní |
| `Taxable Sales per Customer` | Zdanitelné prodeje podle zákazníků |
| `Taxable Purchases per Supplier` | Zdanitelné nákupy podle dodavatelů |

Viz [Daňové sestavy](/tax/tax-reports/).

## Zákazníci

| Sestava | Ukazuje | K čemu ji použít |
|---|---|---|
| `Aged Receivables` | Neuhrazené faktury seskupené podle toho, jak dlouho jsou po splatnosti | Vymáhání plateb |
| `Customer Summary` | Počáteční zůstatek, fakturaci, přijaté platby a konečný zůstatek za každého zákazníka | Zhodnocení období |
| `Customer Statements (Unpaid Invoices)` | Neuhrazené faktury jednoho zákazníka | Odeslání upomínky |
| `Customer Statements (Transactions)` | Pohyby jednoho zákazníka s průběžným zůstatkem | Odsouhlasení zůstatku se zákazníkem |

## Dodavatelé

| Sestava | Ukazuje |
|---|---|
| `Aged Payables` | Neuhrazené faktury dodavatelů podle stáří |
| `Supplier Summary` | Počáteční zůstatek, fakturaci, uhrazené platby a konečný zůstatek za každého dodavatele |
| `Supplier Statements (Unpaid Invoices)` | Neuhrazené faktury jednoho dodavatele |
| `Supplier Statements (Transactions)` | Pohyby jednoho dodavatele |

## Prodejní Faktury

| Sestava | Ukazuje |
|---|---|
| `Sales Invoice Totals by Customer` | Prodeje podle zákazníků |
| `Sales Invoice Totals by Item` | Prodeje podle položek |
| `Sales Invoice Totals by Custom Field` | Prodeje seskupené podle některého z vašich vlastních polí |

## Skladové Položky

| Sestava | Ukazuje |
|---|---|
| `Inventory Value Summary` | Počáteční hodnotu, nákupy, výrobu, úpravy, náklady na prodané zboží a konečnou hodnotu za každou položku |
| `Inventory Quantity Summary` | Totéž v jednotkách |
| `Inventory Profit Margin` | Prodeje, náklady na prodané zboží, zisk a marži za každou položku |
| `Inventory Price List` | Prodejní ceny |
| `Inventory Costing Calculation Worksheet` | Konečné množství a hodnotu podle zvolené metody oceňování |
| `Inventory Quantity by Location` | Množství na skladě podle místa skladování |

Viz [Základy skladových zásob](/inventory/basics/).

## Dlouhodobý majetek a Nehmotný Majetek

| Sestava | Ukazuje |
|---|---|
| `Fixed Asset Summary` | Pořizovací cenu, odpisy a účetní hodnotu každého majetku |
| `Depreciation Calculation Worksheet` | Vypočtené odpisy za období a co ještě zbývá zadat |
| `Intangible Asset Summary` | Pořizovací cenu, odpisy nehmotného majetku a účetní hodnotu |
| `Amortization Calculation Worksheet` | Vypočtené odpisy nehmotného majetku za období |

## Zaměstnanci a Výplatní páska

| Sestava | Ukazuje |
|---|---|
| `Employee Summary` | Součty výplatních pásek za každého zaměstnance |
| `Employee Statements (Transactions)` | Výplatní pásky a platby jednoho zaměstnance |
| `Payslip Summary` | Součty za každou položku výplatní pásky |
| `Payslip Totals per Item and Employee` | Součty za každou položku v členění podle zaměstnanců |

## Ostatní

| Nadpis | Sestava | Ukazuje |
|---|---|---|
| Nároky na výdaje | `Expense Claims Summary` | Nároky zaplacené platiteli nákladů, podle platitele. Nároky zaplacené zaměstnanci a vlastníky zahrnuty nejsou |
| Kapitálové účty | `Capital Accounts Summary` | Pohyby na účtu každého vlastníka |
| Fakturovatelný Čas | `Billable Time Summary` | Čas podle zákazníka a stavu |
| Divize | `Division Exception Report` | Transakce bez divize |
| Investice | `Realized investment gains (losses)` | Zisky dosažené prodejem investic |
| Měny | `Realized Currency Gains and Losses` | Kurzové zisky dosažené na vyrovnaných zůstatcích |
| Vlastní sestavy | `Custom Reports` | Sestavy, které si navrhnete sami |

## Která sestava odpoví na moji otázku?

| Otázka | Sestava |
|---|---|
| Vydělávám? | `Profit and Loss Statement` |
| Co vlastním a co dlužím? | `Balance Sheet` |
| Kam se poděly peníze? | `Cash Flow Statement` |
| Kdo mi dluží a jak dlouho je po splatnosti? | `Aged Receivables` |
| Co musím brzy zaplatit? | `Aged Payables` |
| Kolik dlužím na dani? | `Tax Summary` |
| Které výrobky přinášejí největší zisk? | `Inventory Profit Margin` |
| Kdo jsou moji největší zákazníci? | `Sales Invoice Totals by Customer` |
| Kolik stály mzdy? | `Payslip Summary` |
| Co potřebuje můj účetní? | `Trial Balance`, `General Ledger Transactions` a [zálohu](/admin/backup/) |

Pokud se nehodí žádná, viz [Vlastní sestavy a rozšířené dotazy](/reports/custom-reports/).
