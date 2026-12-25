---
title: "Kõik aruanded"
description: "Kõik sisseehitatud aruanded, rühmitatud nii nagu vahekaardil „Aruanded“, koos selgitusega, mida igaüks näitab ja millal seda kasutada."
sourceHash: "c36742b912e4"
---
Vahekaart `Reports` rühmitab aruanded pealkirjade alla. Aruanne ilmub alles siis, kui funktsioon, mille juurde see kuulub, on kasutusel: laoaruanded ilmuvad, kui sul on vahekaart `Inventory Items`, ja maksuaruanded, kui sul on mõni käibemaksu kood.

Kuidas aruannet luua, kloonida ja jagada, loe juhendist [Finantsaruanded](/reports/financial-statements/).

## Finantsaruanded

| Aruanne | Näitab |
|---|---|
| `Profit and Loss Statement` | Perioodi tulud, kulud ja netokasum |
| `Profit and Loss Statement by Group` | Ühe kasumiaruande grupi üksikasjad |
| `Balance Sheet` | Varad, kohustised ja omakapital kuupäeva seisuga |
| `Balance Sheet by Group` | Ühe bilansigrupi üksikasjad |
| `Cash Flow Statement` | Raha liikumine äritegevuse, investeerimistegevuse ja finantseerimistegevuse kaupa |
| `Statement of Changes in Equity` | Iga omakapitali konto algsaldo, kasum, muud muutused ja lõppsaldo |

## Prognoosid

| Aruanne | Näitab |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | Tegelikud arvud võrreldes eelarve summadega, mille sisestad aruandesse |
| `Forecast Profit & Loss Statement` | Sinu prognoosidest tulenev prognoositud kasumiaruanne. Ilmub siis, kui kohas `Settings` → `Forecasts` on olemas mõni prognoos |

Vaata [Eelarved ja prognoosid](/reports/financial-statements/#budgets-and-forecasts).

## Raha ja raha lähendid

| Aruanne | Näitab |
|---|---|
| `Receipts & Payments Summary` | Perioodi sisse ja välja liikunud raha kontode kaupa |
| `Bank Account Summary` | Iga pangakonto algsaldo, laekumised, tasumised ja lõppsaldo |

## Pearaamat

| Aruanne | Näitab |
|---|---|
| `Trial Balance` | Iga konto deebet- või kreeditsaldo |
| `General Ledger Summary` | Iga konto algsaldo, deebetkäive, kreeditkäive ja lõppsaldo |
| `General Ledger Transactions` | Kõik kanded, soovi korral ühe konto kohta |

## Käibemaksu koodid

| Aruanne | Näitab |
|---|---|
| `Tax Audit` | Iga käibemaksu koodi netosummad ja maks, süvitsi vaatamise võimalusega |
| `Tax Summary` | Iga koodi kogutud ja makstud maks ning nende vahe |
| `Tax Totals` | Iga koodi summa enne maksu, maks ja summa koos maksuga |
| `Tax Reconciliation` | Maksukontode liikumine |
| `Tax Transactions` | Kõik maksustatud read |
| `Taxable Sales per Customer` | Maksustatav müük klientide kaupa |
| `Taxable Purchases per Supplier` | Maksustatavad ostud tarnijate kaupa |

Vaata [Maksuaruanded](/tax/tax-reports/).

## Kliendid

| Aruanne | Näitab | Kasuta, et |
|---|---|---|
| `Aged Receivables` | Tasumata arved rühmitatuna selle järgi, kui kaua on tähtaeg ületatud | Nõuda makseid sisse |
| `Customer Summary` | Iga kliendi algsaldo, esitatud arved, laekumised ja lõppsaldo | Vaadata periood üle |
| `Customer Statements (Unpaid Invoices)` | Ühe kliendi tasumata arved | Saata meeldetuletus |
| `Customer Statements (Transactions)` | Ühe kliendi tehingud koos jooksva saldoga | Võrrelda saldot kliendiga |

## Tarnijad

| Aruanne | Näitab |
|---|---|
| `Aged Payables` | Tasumata tarnijate arved vanuse järgi |
| `Supplier Summary` | Iga tarnija algsaldo, saadud arved, tasumised ja lõppsaldo |
| `Supplier Statements (Unpaid Invoices)` | Ühe tarnija tasumata arved |
| `Supplier Statements (Transactions)` | Ühe tarnija tehingud |

## Müügiarved

| Aruanne | Näitab |
|---|---|
| `Sales Invoice Totals by Customer` | Müük klientide kaupa |
| `Sales Invoice Totals by Item` | Müük artiklite kaupa |
| `Sales Invoice Totals by Custom Field` | Müük rühmitatuna ühe sinu lisavälja järgi |

## Laoartiklid

| Aruanne | Näitab |
|---|---|
| `Inventory Value Summary` | Iga artikli algväärtus, ostud, tootmine, korrigeerimised, müüdud kaupade kulu ja lõppväärtus |
| `Inventory Quantity Summary` | Sama ühikutes |
| `Inventory Profit Margin` | Iga artikli müük, müüdud kaupade kulu, kasum ja marginaal |
| `Inventory Price List` | Müügihinnad |
| `Inventory Costing Calculation Worksheet` | Lõppkogus ja -väärtus valitud hindamismeetodi järgi |
| `Inventory Quantity by Location` | Laos olev kogus asukohtade kaupa |

Vaata [Laoarvestuse alused](/inventory/basics/).

## Põhivarad ja immateriaalsed põhivarad

| Aruanne | Näitab |
|---|---|
| `Fixed Asset Summary` | Iga vara soetusmaksumus, kulum ja jääkmaksumus |
| `Depreciation Calculation Worksheet` | Perioodi arvutuslik kulum ja see, mis on veel sisestamata |
| `Intangible Asset Summary` | Soetusmaksumus, amortisatsioon ja jääkmaksumus |
| `Amortization Calculation Worksheet` | Perioodi arvutuslik amortisatsioon |

## Töötajad ja palgalipikud

| Aruanne | Näitab |
|---|---|
| `Employee Summary` | Palgalipikute kogusummad töötajate kaupa |
| `Employee Statements (Transactions)` | Ühe töötaja palgalipikud ja maksed |
| `Payslip Summary` | Kogusummad palgalipiku artiklite kaupa |
| `Payslip Totals per Item and Employee` | Kogusummad artiklite kaupa, jaotatuna töötajate vahel |

## Muu

| Pealkiri | Aruanne | Näitab |
|---|---|---|
| Majanduskulude võlad | `Expense Claims Summary` | Kuluaruannete esitajate tasutud kulud esitajate kaupa. Töötajate ja omanike tasutud kulud ei ole siin sees |
| Kapitalikontod | `Capital Accounts Summary` | Iga omaniku konto liikumised |
| Tasustatav aeg | `Billable Time Summary` | Aeg klientide ja staatuse kaupa |
| Osakonnad | `Division Exception Report` | Tehingud, millel puudub osakond |
| Investeeringud | `Realized investment gains (losses)` | Investeeringute müügist saadud kasum |
| Vääringud | `Realized Currency Gains and Losses` | Tasutud saldodelt saadud kursikasum |
| Kohandatud aruanded | `Custom Reports` | Aruanded, mille kujundad ise |

## Milline aruanne vastab minu küsimusele?

| Küsimus | Aruanne |
|---|---|
| Kas ma teenin kasumit? | `Profit and Loss Statement` |
| Mis mul on ja mida ma võlgnen? | `Balance Sheet` |
| Kuhu raha kadus? | `Cash Flow Statement` |
| Kes on mulle võlgu ja kui kaua on tähtaeg ületatud? | `Aged Receivables` |
| Mida pean varsti tasuma? | `Aged Payables` |
| Kui palju maksu ma võlgnen? | `Tax Summary` |
| Millised tooted toovad kõige rohkem kasumit? | `Inventory Profit Margin` |
| Kes on mu suurimad kliendid? | `Sales Invoice Totals by Customer` |
| Kui palju palgaarvestus maksma läks? | `Payslip Summary` |
| Mida mu raamatupidaja vajab? | `Trial Balance`, `General Ledger Transactions` ja [varukoopiat](/admin/backup/) |

Kui ükski ei sobi, vaata [Kohandatud aruanded ja detailsed päringud](/reports/custom-reports/).
