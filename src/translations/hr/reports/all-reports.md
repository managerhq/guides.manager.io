---
title: "Svi izvještaji"
description: "Svaki ugrađeni izvještaj, grupiran kao na kartici Izvještaji, s opisom što prikazuje i kada ga koristiti."
sourceHash: "c36742b912e4"
---
Kartica `Reports` grupira izvještaje pod naslovima. Izvještaj se pojavljuje samo kada se koristi mogućnost kojoj pripada: izvještaji o zalihama pojavljuju se kada imate karticu `Inventory Items`, porezni izvještaji kada imate poreznu stopu.

Kako kreirati, klonirati i dijeliti izvještaj pogledajte u vodiču [Financijski izvještaji](/reports/financial-statements/).

## Financijski izvještaji

| Izvještaj | Prikazuje |
|---|---|
| `Profit and Loss Statement` | Prihode, rashode i neto dobit za razdoblje |
| `Profit and Loss Statement by Group` | Pojedinosti jedne grupe računa dobiti i gubitka |
| `Balance Sheet` | Imovinu, obveze i kapital na određeni datum |
| `Balance Sheet by Group` | Pojedinosti jedne grupe bilance |
| `Cash Flow Statement` | Novčane tokove po poslovnim, investicijskim i financijskim aktivnostima |
| `Statement of Changes in Equity` | Početno stanje, dobit, ostale promjene i završno stanje svakog konta kapitala |

## Prognoze

| Izvještaj | Prikazuje |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | Ostvarene iznose u usporedbi s planiranim iznosima koje unesete u izvještaj |
| `Forecast Profit & Loss Statement` | Predviđeni račun dobiti i gubitka na temelju vaših prognoza. Pojavljuje se kada postoji prognoza u `Settings` → `Forecasts` |

Pogledajte [Planovi i prognoze](/reports/financial-statements/#budgets-and-forecasts).

## Novac i novčani ekvivalenti

| Izvještaj | Prikazuje |
|---|---|
| `Receipts & Payments Summary` | Primljeni i isplaćeni novac po kontima za razdoblje |
| `Bank Account Summary` | Početno stanje, uplate, isplate i završno stanje svakog bankovnog računa |

## Glavna knjiga

| Izvještaj | Prikazuje |
|---|---|
| `Trial Balance` | Dugovni ili potražni saldo svakog konta |
| `General Ledger Summary` | Početno stanje, dugovni promet, potražni promet i završno stanje svakog konta |
| `General Ledger Transactions` | Svako knjiženje, po želji samo za jedan konto |

## Porezne stope

| Izvještaj | Prikazuje |
|---|---|
| `Tax Audit` | Neto iznose i porez za svaku poreznu stopu, s mogućnošću raščlambe klikom |
| `Tax Summary` | Obračunati i plaćeni porez za svaku poreznu stopu te razliku |
| `Tax Totals` | Ukupan iznos bez poreza, porez i ukupan iznos s porezom za svaku poreznu stopu |
| `Tax Reconciliation` | Promet na poreznim kontima |
| `Tax Transactions` | Svaki oporezovani redak |
| `Taxable Sales per Customer` | Oporezivu prodaju po kupcima |
| `Taxable Purchases per Supplier` | Oporezivu nabavu po dobavljačima |

Pogledajte [Porezni izvještaji](/tax/tax-reports/).

## Kupci

| Izvještaj | Prikazuje | Koristite ga da |
|---|---|---|
| `Aged Receivables` | Neplaćene račune grupirane prema tome koliko kasne | Požurite naplatu |
| `Customer Summary` | Početno stanje, fakturirano, naplaćeno i završno stanje po kupcu | Pregledate razdoblje |
| `Customer Statements (Unpaid Invoices)` | Otvorene račune jednog kupca | Pošaljete opomenu |
| `Customer Statements (Transactions)` | Promet jednog kupca s tekućim saldom | Uskladite saldo s kupcem |

## Dobavljači

| Izvještaj | Prikazuje |
|---|---|
| `Aged Payables` | Neplaćene račune dobavljača po starosti |
| `Supplier Summary` | Početno stanje, fakturirano, plaćeno i završno stanje po dobavljaču |
| `Supplier Statements (Unpaid Invoices)` | Otvorene račune jednog dobavljača |
| `Supplier Statements (Transactions)` | Promet jednog dobavljača |

## Izlazni računi

| Izvještaj | Prikazuje |
|---|---|
| `Sales Invoice Totals by Customer` | Prodaju po kupcima |
| `Sales Invoice Totals by Item` | Prodaju po artiklima |
| `Sales Invoice Totals by Custom Field` | Prodaju grupiranu po jednom od vaših prilagođenih polja |

## Artikli

| Izvještaj | Prikazuje |
|---|---|
| `Inventory Value Summary` | Početnu vrijednost, nabavu, proizvodnju, usklađenja, trošak prodaje i završnu vrijednost po artiklu |
| `Inventory Quantity Summary` | Isto to u jedinicama |
| `Inventory Profit Margin` | Prodaju, trošak prodaje, dobit i maržu po artiklu |
| `Inventory Price List` | Prodajne cijene |
| `Inventory Costing Calculation Worksheet` | Završnu količinu i vrijednost prema odabranoj metodi vrednovanja |
| `Inventory Quantity by Location` | Količinu na raspolaganju po lokaciji |

Pogledajte [Osnove zaliha](/inventory/basics/).

## Osnovna sredstva i Nematerijalna imovina

| Izvještaj | Prikazuje |
|---|---|
| `Fixed Asset Summary` | Trošak nabave, amortizaciju i knjigovodstvenu vrijednost po sredstvu |
| `Depreciation Calculation Worksheet` | Izračunatu amortizaciju za razdoblje i ono što još treba unijeti |
| `Intangible Asset Summary` | Trošak nabave, amortizaciju i knjigovodstvenu vrijednost |
| `Amortization Calculation Worksheet` | Izračunatu amortizaciju nematerijalne imovine za razdoblje |

## Zaposlenici i Obračunska lista

| Izvještaj | Prikazuje |
|---|---|
| `Employee Summary` | Zbrojeve obračunskih lista po zaposleniku |
| `Employee Statements (Transactions)` | Obračunske liste i isplate jednog zaposlenika |
| `Payslip Summary` | Zbrojeve po stavci obračunske liste |
| `Payslip Totals per Item and Employee` | Zbrojeve po stavci, raščlanjene po zaposlenicima |

## Ostalo

| Naslov | Izvještaj | Prikazuje |
|---|---|---|
| Potraživanja za troškove | `Expense Claims Summary` | Potraživanja za troškove koja su platili platitelji troškova, po platitelju. Ona koja su platili zaposlenici i vlasnici nisu uključena |
| Kapitalni računi | `Capital Accounts Summary` | Promjene na računu svakog vlasnika |
| Vrijeme naplate | `Billable Time Summary` | Vrijeme po kupcu i statusu |
| Podjele | `Division Exception Report` | Transakcije bez odjela |
| Investicije | `Realized investment gains (losses)` | Dobitke ostvarene prodajom investicija |
| Valute | `Realized Currency Gains and Losses` | Tečajne razlike ostvarene na podmirenim saldima |
| Prilagođeni izvještaji | `Custom Reports` | Izvještaje koje sami oblikujete |

## Koji izvještaj odgovara na moje pitanje?

| Pitanje | Izvještaj |
|---|---|
| Zarađujem li? | `Profit and Loss Statement` |
| Što imam i što dugujem? | `Balance Sheet` |
| Kamo je otišao novac? | `Cash Flow Statement` |
| Tko mi duguje i koliko kasni? | `Aged Receivables` |
| Što moram uskoro platiti? | `Aged Payables` |
| Koliko poreza dugujem? | `Tax Summary` |
| Koji proizvodi donose najviše dobiti? | `Inventory Profit Margin` |
| Tko su moji najveći kupci? | `Sales Invoice Totals by Customer` |
| Koliko su stajale plaće? | `Payslip Summary` |
| Što treba mojem računovođi? | `Trial Balance`, `General Ledger Transactions` i [sigurnosna kopija](/admin/backup/) |

Ako nijedan ne odgovara, pogledajte [Prilagođeni izvještaji i napredni upiti](/reports/custom-reports/).
