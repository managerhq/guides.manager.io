---
title: "Svi izvještaji"
description: "Svaki ugrađeni izvještaj, grupisan kao na kartici Izvještaji, uz opis šta prikazuje i kada ga koristiti."
sourceHash: "c36742b912e4"
---
Kartica `Reports` grupiše izvještaje pod naslovima. Izvještaj se pojavljuje samo kada se koristi funkcija kojoj pripada: izvještaji o zalihama pojavljuju se kada imate karticu `Inventory Items`, a porezni izvještaji kada imate šifru poreza.

Kako se izvještaj izrađuje, klonira i dijeli, pogledajte u vodiču [Finansijski izvještaji](/reports/financial-statements/).

## Finansijski izvještaji

| Izvještaj | Prikazuje |
|---|---|
| `Profit and Loss Statement` | Prihode, rashode i neto dobit za period |
| `Profit and Loss Statement by Group` | Detalje jedne grupe bilansa uspjeha |
| `Balance Sheet` | Imovinu, obaveze i kapital na određeni datum |
| `Balance Sheet by Group` | Detalje jedne grupe bilansa stanja |
| `Cash Flow Statement` | Kretanja gotovine po poslovnim, investicijskim i finansijskim aktivnostima |
| `Statement of Changes in Equity` | Početno stanje, dobit, ostala kretanja i završno stanje svakog konta kapitala |

## Prognoze

| Izvještaj | Prikazuje |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | Stvarne iznose u poređenju s budžetskim iznosima koje unesete u izvještaj |
| `Forecast Profit & Loss Statement` | Projektovani bilans uspjeha na osnovu vaših prognoza. Pojavljuje se kada postoji prognoza pod `Settings` → `Forecasts` |

Pogledajte [Budžeti i prognoze](/reports/financial-statements/#budgets-and-forecasts).

## Novac i novčani ekvivalenti

| Izvještaj | Prikazuje |
|---|---|
| `Receipts & Payments Summary` | Prilive i odlive novca po kontima za period |
| `Bank Account Summary` | Početno stanje, priznanice, isplate i završno stanje svakog bankovnog računa |

## Glavna knjiga

| Izvještaj | Prikazuje |
|---|---|
| `Trial Balance` | Dugovni ili potražni saldo svakog konta |
| `General Ledger Summary` | Početno stanje, dugovni promet, potražni promet i završno stanje svakog konta |
| `General Ledger Transactions` | Svako knjiženje, po želji samo za jedan konto |

## Šifre poreza

| Izvještaj | Prikazuje |
|---|---|
| `Tax Audit` | Neto iznose i porez za svaku šifru poreza, s uvidom u detalje |
| `Tax Summary` | Naplaćeni i plaćeni porez za svaku šifru te njihovu razliku |
| `Tax Totals` | Ukupan iznos bez poreza, porez i ukupan iznos s porezom za svaku šifru |
| `Tax Reconciliation` | Promet na kontima poreza |
| `Tax Transactions` | Svaki oporezovani red |
| `Taxable Sales per Customer` | Oporezivu prodaju po kupcima |
| `Taxable Purchases per Supplier` | Oporezive nabavke po dobavljačima |

Pogledajte [Porezni izvještaji](/tax/tax-reports/).

## Kupci

| Izvještaj | Prikazuje | Koristite ga da |
|---|---|---|
| `Aged Receivables` | Neplaćene fakture grupisane prema tome koliko kasne | Tražite naplatu |
| `Customer Summary` | Početno stanje, fakturisano, naplaćeno i završno stanje po kupcu | Pregledate period |
| `Customer Statements (Unpaid Invoices)` | Otvorene fakture jednog kupca | Pošaljete opomenu |
| `Customer Statements (Transactions)` | Promet jednog kupca s tekućim saldom | Usaglasite saldo s kupcem |

## Dobavljači

| Izvještaj | Prikazuje |
|---|---|
| `Aged Payables` | Neplaćene račune dobavljača po starosti |
| `Supplier Summary` | Početno stanje, fakturisano, plaćeno i završno stanje po dobavljaču |
| `Supplier Statements (Unpaid Invoices)` | Otvorene račune jednog dobavljača |
| `Supplier Statements (Transactions)` | Promet jednog dobavljača |

## Prodajni računi

| Izvještaj | Prikazuje |
|---|---|
| `Sales Invoice Totals by Customer` | Prodaju po kupcima |
| `Sales Invoice Totals by Item` | Prodaju po stavkama |
| `Sales Invoice Totals by Custom Field` | Prodaju grupisanu po jednom od vaših dodatnih polja |

## Artikli na zalihi

| Izvještaj | Prikazuje |
|---|---|
| `Inventory Value Summary` (vrijednost) | Početnu vrijednost, nabavke, proizvodnju, korekcije, trošak prodaje i završnu vrijednost po artiklu |
| `Inventory Quantity Summary` (količine) | Isto to u jedinicama. Manager oba izvještaja prikazuje pod istim nazivom |
| `Inventory Profit Margin` | Prodaju, trošak prodaje, dobit i maržu po artiklu |
| `Inventory Price List` | Prodajne cijene |
| `Inventory Costing Calculation Worksheet` | Završnu količinu i vrijednost prema odabranoj metodi vrednovanja |
| `Inventory Quantity by Location` | Količinu koja se fizički nalazi na svakoj lokaciji |

Pogledajte [Osnove zaliha](/inventory/basics/).

## Stalna sredstva i Nematerijalna imovina

| Izvještaj | Prikazuje |
|---|---|
| `Fixed Asset Summary` | Nabavnu vrijednost, amortizaciju i knjigovodstvenu vrijednost po sredstvu |
| `Depreciation Calculation Worksheet` | Obračunatu amortizaciju za period i ono što još treba unijeti |
| `Intangible Asset Summary` | Nabavnu vrijednost, amortizaciju i knjigovodstvenu vrijednost |
| `Amortization Calculation Worksheet` | Obračunatu amortizaciju za period |

## Zaposlenici i Platne liste

| Izvještaj | Prikazuje |
|---|---|
| `Employee Summary` | Zbirove platnih lista po zaposleniku |
| `Employee Statements (Transactions)` | Platne liste i isplate za jednog zaposlenika |
| `Payslip Summary` | Zbirove po stavci platne liste |
| `Payslip Totals per Item and Employee` | Zbirove po stavci, raščlanjene po zaposlenicima |

## Drugo

| Naslov | Izvještaj | Prikazuje |
|---|---|---|
| Potraživanje troškova | `Expense Claims Summary` | Zahtjeve koje su platili platioci zahtjeva za nadoknadu troškova, po platiocu. Zahtjevi koje su platili zaposlenici i vlasnici nisu uključeni |
| Kapitalni troškovi (konta kapitala) | `Capital Accounts Summary` | Promet na kontu svakog vlasnika |
| Naplativo vrijeme | `Billable Time Summary` | Vrijeme po kupcu i statusu |
| Podjele (divizije) | `Division Exception Report` | Transakcije bez divizije |
| Investicije | `Realized investment gains (losses)` | Dobitke ostvarene prodajom investicija |
| Valute | `Realized Currency Gains and Losses` | Kursne dobitke ostvarene na izmirenim saldima |
| Prilagođeni izvještaji | `Custom Reports` | Izvještaje koje sami osmislite |

## Koji izvještaj odgovara na moje pitanje?

| Pitanje | Izvještaj |
|---|---|
| Zarađujem li? | `Profit and Loss Statement` |
| Šta posjedujem, a šta dugujem? | `Balance Sheet` |
| Kuda je otišla gotovina? | `Cash Flow Statement` |
| Ko mi duguje i koliko kasni? | `Aged Receivables` |
| Šta uskoro moram platiti? | `Aged Payables` |
| Koliko poreza dugujem? | `Tax Summary` |
| Koji proizvodi donose najviše dobiti? | `Inventory Profit Margin` |
| Ko su moji najveći kupci? | `Sales Invoice Totals by Customer` |
| Koliko su koštale plate? | `Payslip Summary` |
| Šta treba mom računovođi? | `Trial Balance`, `General Ledger Transactions` i [sigurnosna kopija](/admin/backup/) |

Ako nijedan ne odgovara, pogledajte [Prilagođeni izvještaji i napredni upiti](/reports/custom-reports/).
