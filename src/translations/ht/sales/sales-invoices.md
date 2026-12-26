---
title: "Fakti vant"
description: "Kreye yon fakti, konprann chak opsyon ki sou fòm nan, epi li eta fakti yo."
sourceHash: "dc61139d94e2"
---
Yon fakti vant di yon kliyan sa li dwe ou epi pou ki dat. Nan liv ou yo, li fè de bagay nan dat emisyon li: li anrejistre revni an, epi li anrejistre kliyan an dwe ou.

::: note Yo peye ou touswit? Ou pa bezwen yon fakti
Yon fakti se pou yon kliyan ki peye pita. Si kliyan an peye nan moman lavant lan, anrejistre yon resi pito epi chwazi kont vant ou a oswa itèm nan sou liy li a: gade [Yon lavant kach](/banking/receipts-and-payments/#a-cash-sale). Eksepsyon an se yon lavant ki gen taks retni, ki dwe yon fakti menm si yo peye l touswit.
:::

Aktive `Customers` ak `Sales Invoices` ak `Customize`.

## Kreye yon fakti

Louvri `Sales Invoices` epi klike sou `New Sales Invoice`.

### Anwo fòm nan

| Chan | Sa pou ou antre |
|---|---|
| `Issue date` | Dat fakti a. Revni an konte apati dat sa a |
| `Due date` | `Immediate`, `Net` yon kantite jou apre dat emisyon an, oswa `By` yon dat fiks |
| `Reference` | Nimewo fakti a. Koche `Automatic reference` epi Manager sèvi ak nimewo ki vin apre pi gwo nimewo ki deja itilize a. Se sèlman chif ki nan referans ki egziste yo li li, kidonk evite prefiks tankou INV- ak nimewotasyon otomatik: gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Moun w ap faktire a. Kondisyon peman li ak adrès faktirasyon li ranpli |
| `Sales Quote`, `Sales Order` | Lyen opsyonèl ak pwofòma oswa kòmann fakti sa a soti ladan l. Yo parèt apre ou chwazi yon kliyan |
| `Billing address` | Li soti nan fich kliyan an. Ou ka chanje li pou fakti sa a |
| `Exchange rate` | Sèlman pou kliyan ki nan yon deviz etranje |
| `Description` | Yon tit opsyonèl pou tout fakti a |

### Liy yo

| Kolòn | Sa pou ou antre |
|---|---|
| `Item` | Yon itèm envantè, yon itèm non-envantè oswa yon kit. Lè ou chwazi youn, li ranpli deskripsyon an, pri a, kont lan ak kòd taks la |
| `Account` | Kont revni pou liy lan. Li ranpli si ou te chwazi yon itèm |
| `Description` | Sa w ap faktire a |
| `Qty` | Kantite |
| `Unit price` | Pri pou youn |
| `Discount` | Li parèt si ou aktive kolòn rabè a. Yon pousantaj oswa yon montan |
| `Tax Code` | Li parèt depi ou gen kòd taks |
| `Project`, `Division` | Yo parèt si ou sèvi ak yo |

Total liy lan = `Qty` × `Unit price` − `Discount`. Klike sou `Add line` pou plis liy.

Yon rabè ou antre nan kolòn `Discount` la pa pase nan yon kont apa. Li fè liy lan vin pi piti, kidonk mwens revni anrejistre, egzakteman kòmsi ou te tape yon pri ki pi ba. Si ou vle wè rabè ou bay yo kòm yon chif nan kont ou yo, pito ou ajoute yon liy apa: chwazi yon kont tankou «Rabè akòde», dekri rabè a epi antre li kòm yon `Unit price` negatif.

Ou pa bezwen itèm. Pou yon biznis ki senp, tape yon deskripsyon, chwazi kont vant ou a epi antre yon pri. Itèm yo evite ou tape lè ou vann menm bagay yo souvan: gade [Itèm non-envantè](#non-inventory-items) pi ba a.

### Opsyon yo

Anba liy yo gen yon lis kaz pou koche. Chak youn aktive yon fonksyon pou fakti sa a.

| Opsyon | Sa li fè |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Li montre kolòn sa yo |
| `Amounts are tax inclusive` | Pri ou tape yo deja gen taks ladan yo. Si li pa koche, taks la ajoute anwo yo |
| `Rounding` | Li awondi total fakti a. Diferans lan ale nan `Rounding expense` |
| `Withholding tax` | Pou kliyan ki dwe kenbe taks lè y ap peye ou. Gade [Taks retni](/tax/withholding-tax/) |
| `Early payment discount` | Li ofri yon rabè si fakti a peye nan yon sèten kantite jou |
| `Late payment fees` | Li faktire yon pousantaj chak mwa si fakti a peye an reta. Gade [Frè reta ak rabè pou peman bonè](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Pou fakti an deviz etranje, li enprime total la nan deviz prensipal ou tou |
| `Custom title` | Li ranplase mo «Fakti» ki anlè a, pa egzanp ak «Fakti fiskal» |
| `Custom theme` | Li sèvi ak yon lòt mizanpaj. Gade [Tèm ak pye paj](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Li retire yo sou fakti ki enprime a |
| `Show item images`, `Show tax amount column` | Li ajoute yo sou fakti ki enprime a |
| `Also acts as delivery note` | Pou fakti ki gen itèm envantè: machandiz yo soti nan estòk ou ak fakti sa a. Gade [Kantite Manager swiv yo](/inventory/quantities/) |
| `Footers` | Tèks anba paj la, tankou enfòmasyon labank |
| `Closed invoice` | Sou fakti ki deja egziste. Li kache fakti a nan lis kote ou chwazi yon fakti |

Klike sou `Create`. Ou wè fakti a fin fèt.

::: tip Fikse li yon sèl fwa
Si ou koche menm opsyon yo sou chak fakti, mete yo kòm valè pa defo. Nan lis `Sales Invoices` la, klike sou `Form Defaults`, ranpli fòm nan jan yon nouvo fakti dwe kòmanse, epi klike sou `Update`. Nimewotasyon otomatik, kondisyon peman ak pye paj se sa moun fikse pi souvan. Gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/).
:::

## Kòmanse apati yon dokiman ki deja egziste

Li ra pou ou bezwen tape yon fakti depi nan zewo.

| Pwen depa | Kijan |
|---|---|
| Yon fakti anvan pou menm bagay la | Louvri li epi klike sou `Clone` |
| Yon pwofòma, yon kòmann oswa yon nòt livrezon | Louvri li, `Copy to` → `New Sales Invoice`. Gade [Pwofòma ak kòmann](/sales/quotes-and-orders/) |
| Yon fakti acha pou machandiz w ap revann | Louvri li, `Copy to` → `New Sales Invoice`. Liy yo vini ak pri vant ou yo. Chwazi kliyan an |
| Tan ak depans faktirab | Apati kolòn `Uninvoiced` la nan tab `Customers`. Gade [Tan ak depans faktirab](/sales/billable-time/) |

::: tip Mete yon ansyen pri ajou
Yon fakti ki klone oswa ki kopye pote pri dokiman li soti ladan l lan. Si ou chanje pri yon itèm depi lè sa a, vide chan `Item` ki sou liy lan epi chwazi menm itèm nan ankò. Manager ranpli pri aktyèl itèm nan, ansanm ak deskripsyon, kantite ak kòd taks abityèl li, kidonk verifye yo apre. Sa mache sou tout fòm ki gen itèm.
:::

## Voye li

Apati ekran kote ou gade fakti a:

- `Print` enprime li.
- `PDF` telechaje li.
- `Email` voye li kòm yon PDF an pyès jwenn, depi [imèl](/customize/email/) fin konfigire.

## Sa fakti a fè nan kont ou yo

Yon fakti 1,000 plis 10% taks:

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa (kliyan an) | 1,100.00 | |
| Vant | | 1,000.00 |
| Taks peyab | | 100.00 |

Si liy yo gen itèm envantè, kou machandiz sa yo pase soti nan `Inventory on hand` pou ale nan `Inventory - cost` nan menm dat la. Gade [Kalkil kou envantè](/inventory/costing/).

## Eta yo

Kolòn `Status` la di ou kote chak fakti ye.

| Eta | Sa li vle di |
|---|---|
| `Coming due` | Li poko peye, epi dat echeyans lan poko pase |
| `Overdue` | Li poko peye, epi dat echeyans lan pase |
| `Paid in full` | Pa gen anyen ki rete pou peye |
| `Overpaid` | Yo resevwa plis sou fakti a pase total li |

`Balance due` montre sa ki poko peye toujou. Klike sou li pou wè peman ak kredi ki aplike sou fakti a. `Days to Due Date` ak `Days overdue` ede ou triye selon ijans.

Kijan pou anrejistre peman an eksplike nan [Resevwa peman](/sales/getting-paid/).

## Chanje oswa anile yon fakti

- **Yon erè, anvan kliyan an fè anyen ak li:** `Edit` fakti a epi korije li.
- **Kliyan an deja genyen li:** kite fakti a epi fè yon [nòt kredi](/sales/credit-notes/), pou dosye pa ou ak pa li montre menm dokiman yo.
- **Li kreye pa erè:** `Edit`, apre sa `Delete`. Yon fakti ki gen yon peman sou li pa ka efase toutotan peman an pa chanje.

Si dat fakti a tonbe nan yon peryòd ki bloke, gade [Dat bloke](/accountants/lock-date/).

## Itèm non-envantè

Si ou faktire menm sèvis yo souvan, kreye yo yon sèl fwa anba `Settings` → `Non-inventory Items`. Chak youn gen yon non, yon deskripsyon pa defo, yon pri vant, yon kont revni ak yon kòd taks. Lè ou chwazi itèm nan sou yon liy, li ranpli yo tout.

Yon itèm non-envantè pa gen kantite nan estòk ni kou. Pou machandiz ou kenbe nan estòk, sèvi ak [itèm envantè](/inventory/basics/).

## Fakti ki repete

Pou yon kliyan ou faktire menm montan an chak mwa, mete yon fakti vant ki repete sou pye anba `Settings` → `Recurring Transactions`, oswa louvri yon fakti ki deja egziste epi sèvi ak `Copy to` → `New Recurring Sales Invoice`. Gade [Tranzaksyon ki repete](/customize/recurring-transactions/).

## Rapò ki itil

| Rapò | Sa li montre |
|---|---|
| `Aged Receivables` | Fakti ki poko peye selon laj yo |
| `Sales Invoice Totals by Customer` | Kiyès ou vann plis nan yon peryòd |
| `Sales Invoice Totals by Item` | Kisa ou vann plis |
| `Sales Invoice Totals by Custom Field` | Vant yo gwoupe selon yon chan pa ou, tankou vandè a |

Twa rapò total yo konte fakti vant sèlman. Yon vant ki anrejistre kòm yon resi san fakti pa ladan yo, kidonk total yo ka pi ba pase kont vant ou yo.

`Sales Invoice Totals by Custom Field` ka gwoupe selon yon chan pèsonalize ki sou fakti a, sou liy fakti a, sou kliyan an, sou itèm envantè a oswa sou itèm non-envantè a. Sa kouvri pifò kesyon: vant pa vandè (yon chan sou fakti a), pa peyi (yon chan sou kliyan an), pa mak (yon chan sou itèm nan). Vant kote chan an vid pa parèt nan rapò a. Gade [Chan pèsonalize](/customize/custom-fields/).
