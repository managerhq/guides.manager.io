---
title: "Minden beszámoló"
description: "Az összes beépített beszámoló a Beszámolók lap csoportosítása szerint, azzal együtt, hogy mit mutat, és mikor érdemes használni."
sourceHash: "c36742b912e4"
---
A `Reports` lap címsorok alá csoportosítja a beszámolókat. Egy beszámoló csak akkor jelenik meg, ha használatban van az a funkció, amelyhez tartozik: a készletbeszámolók akkor, ha megvan a `Inventory Items` lap, az adóbeszámolók akkor, ha van legalább egy adókód.

A beszámolók létrehozásáról, másolásáról és megosztásáról lásd: [Pénzügyi kimutatások](/reports/financial-statements/).

## Üzleti kimutatások

| Beszámoló | Mit mutat |
|---|---|
| `Profit and Loss Statement` | Egy időszak bevételeit, költségeit és nettó nyereségét |
| `Profit and Loss Statement by Group` | Az eredménykimutatás egy csoportjának részleteit |
| `Balance Sheet` | Az eszközöket, a kötelezettségeket és a saját tőkét egy adott napon |
| `Balance Sheet by Group` | A mérleg egy csoportjának részleteit |
| `Cash Flow Statement` | A pénzmozgásokat működési, befektetési és finanszírozási tevékenység szerint |
| `Statement of Changes in Equity` | Minden sajáttőke-számla nyitóegyenlegét, nyereségét, egyéb mozgásait és záróegyenlegét |

## Előrejelzések

| Beszámoló | Mit mutat |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | A tényleges számokat a beszámolóban megadott költségvetési összegekkel szemben |
| `Forecast Profit & Loss Statement` | Az előrejelzéseiből adódó várható eredménykimutatást. Akkor jelenik meg, ha a `Settings` → `Forecasts` alatt már van előrejelzés |

Lásd: [Költségvetések és előrejelzések](/reports/financial-statements/#budgets-and-forecasts).

## Készpénz és készpénz-helyettesítők

| Beszámoló | Mit mutat |
|---|---|
| `Receipts & Payments Summary` | Egy időszak beérkező és kimenő pénzét számlánként |
| `Bank Account Summary` | Minden bankszámla nyitóegyenlegét, pénzbevételeit, kifizetéseit és záróegyenlegét |

## Főkönyv

| Beszámoló | Mit mutat |
|---|---|
| `Trial Balance` | Minden számla tartozik vagy követel egyenlegét |
| `General Ledger Summary` | Minden számla nyitóegyenlegét, tartozik forgalmát, követel forgalmát és záróegyenlegét |
| `General Ledger Transactions` | Minden könyvelési tételt, igény szerint egyetlen számlára szűkítve |

## Adó azonosítók

| Beszámoló | Mit mutat |
|---|---|
| `Tax Audit` | Adókódonként a nettó összegeket és az adót, lefúrási lehetőséggel |
| `Tax Summary` | Adókódonként a beszedett és a megfizetett adót, valamint a különbözetüket |
| `Tax Totals` | Adókódonként az adó nélküli összeget, az adót és az adóval növelt összeget |
| `Tax Reconciliation` | Az adószámlák forgalmát |
| `Tax Transactions` | Minden adóval terhelt sort |
| `Taxable Sales per Customer` | Az adóköteles értékesítést ügyfelenként |
| `Taxable Purchases per Supplier` | Az adóköteles beszerzést beszállítónként |

Lásd: [Adóbeszámolók](/tax/tax-reports/).

## Ügyfelek

| Beszámoló | Mit mutat | Mire használja |
|---|---|---|
| `Aged Receivables` | A kifizetetlen számlákat aszerint csoportosítva, hogy mennyivel járt le a határidejük | Behajtásra |
| `Customer Summary` | Ügyfelenként a nyitóegyenleget, a kiszámlázott és a befolyt összeget, valamint a záróegyenleget | Egy időszak áttekintésére |
| `Customer Statements (Unpaid Invoices)` | Egy ügyfél kiegyenlítetlen számláit | Emlékeztető küldésére |
| `Customer Statements (Transactions)` | Egy ügyfél forgalmát göngyölített egyenleggel | Egyenlegegyeztetésre az ügyféllel |

## Beszállítók

| Beszámoló | Mit mutat |
|---|---|
| `Aged Payables` | A kifizetetlen beszállítói számlákat koruk szerint |
| `Supplier Summary` | Beszállítónként a nyitóegyenleget, a kiszámlázott és a kifizetett összeget, valamint a záróegyenleget |
| `Supplier Statements (Unpaid Invoices)` | Egy beszállító kiegyenlítetlen számláit |
| `Supplier Statements (Transactions)` | Egy beszállító forgalmát |

## Értékesítési számlák

| Beszámoló | Mit mutat |
|---|---|
| `Sales Invoice Totals by Customer` | Az értékesítést ügyfelenként |
| `Sales Invoice Totals by Item` | Az értékesítést cikkenként |
| `Sales Invoice Totals by Custom Field` | Az értékesítést valamelyik egyéni mezője szerint csoportosítva |

## Készletcikkek

| Beszámoló | Mit mutat |
|---|---|
| `Inventory Value Summary` | Cikkenként a nyitóértéket, a beszerzéseket, a gyártást, a korrekciókat, az értékesítés költségét és a záróértéket |
| `Inventory Quantity Summary` | Ugyanezt darabszámban |
| `Inventory Profit Margin` | Cikkenként az értékesítést, az értékesítés költségét, a nyereséget és az árrést |
| `Inventory Price List` | Az eladási árakat |
| `Inventory Costing Calculation Worksheet` | A zárómennyiséget és a záróértéket a kiválasztott értékelési módszer szerint |
| `Inventory Quantity by Location` | A készleten lévő mennyiséget helyszínenként |

Lásd: [A készletkezelés alapjai](/inventory/basics/).

## Befektetett eszközök és Immateriális javak

| Beszámoló | Mit mutat |
|---|---|
| `Fixed Asset Summary` | Eszközönként a bekerülési értéket, az értékcsökkenést és a könyv szerinti értéket |
| `Depreciation Calculation Worksheet` | Egy időszak kiszámított értékcsökkenését, és azt, amit még rögzíteni kell |
| `Intangible Asset Summary` | A bekerülési értéket, az amortizációt és a könyv szerinti értéket |
| `Amortization Calculation Worksheet` | Egy időszak kiszámított amortizációját |

## Alkalmazottak és Bérelszámolás

| Beszámoló | Mit mutat |
|---|---|
| `Employee Summary` | A bérelszámolások összegeit alkalmazottanként |
| `Employee Statements (Transactions)` | Egy alkalmazott bérelszámolásait és kifizetéseit |
| `Payslip Summary` | Az összegeket bérelszámolás-tételenként |
| `Payslip Totals per Item and Employee` | Az összegeket tételenként, alkalmazottak szerinti bontásban |

## Egyéb

| Címsor | Beszámoló | Mit mutat |
|---|---|---|
| Költségelszámolások | `Expense Claims Summary` | A költségelszámolási kifizetők által kifizetett költségelszámolásokat, kifizetőnként. Az alkalmazottak és a tulajdonosok által kifizetett költségelszámolások nincsenek benne |
| Tőkeszámlák | `Capital Accounts Summary` | Az egyes tulajdonosok számlájának mozgásait |
| Kiszámlázható óraszám | `Billable Time Summary` | Az időt ügyfél és állapot szerint |
| Részlegek | `Division Exception Report` | A részleg nélküli tranzakciókat |
| Befektetések | `Realized investment gains (losses)` | A befektetések eladásán elért nyereséget |
| Pénznemek | `Realized Currency Gains and Losses` | A kiegyenlített egyenlegeken elért árfolyamnyereséget |
| Egyéni beszámolók | `Custom Reports` | Azokat a beszámolókat, amelyeket Ön tervez |

## Melyik beszámoló válaszol a kérdésemre?

| Kérdés | Beszámoló |
|---|---|
| Nyereséges vagyok? | `Profit and Loss Statement` |
| Mim van, és mivel tartozom? | `Balance Sheet` |
| Hová lett a pénz? | `Cash Flow Statement` |
| Ki tartozik nekem, és mennyit késik? | `Aged Receivables` |
| Mit kell hamarosan kifizetnem? | `Aged Payables` |
| Mennyi adóval tartozom? | `Tax Summary` |
| Mely termékeken van a legnagyobb nyereség? | `Inventory Profit Margin` |
| Kik a legnagyobb ügyfeleim? | `Sales Invoice Totals by Customer` |
| Mennyibe került a bérszámfejtés? | `Payslip Summary` |
| Mire van szüksége a könyvelőmnek? | `Trial Balance`, `General Ledger Transactions` és egy [biztonsági mentés](/admin/backup/) |

Ha egyik sem felel meg, lásd: [Egyéni beszámolók és speciális lekérdezések](/reports/custom-reports/).
