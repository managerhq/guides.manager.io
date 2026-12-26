---
title: "Baz envantè a"
description: "Sa yon itèm envantè ye, kijan pou kreye youn, ak sa ki pase lè ou achte l epi ou vann li."
sourceHash: "8b1343ea0c40"
---
Yon itèm envantè se yon bagay fizik ou achte oswa ou fabrike, ou kenbe, epi ou vann. Manager swiv de bagay sou li: **konbyen** ou genyen, ak **konbyen yo koute w**.

Sèvi ak itèm envantè lè ou bezwen konnen kantite yo oswa pwofi ou fè sou chak pwodui. Si ou vann sèvis sèlman, oswa si ou achte machandiz epi ou sèvi ak yo touswit, ou pa bezwen yo. Pou sèvis ak frè ou faktire souvan, sèvi ak itèm non-envantè: gade [Fakti vant](/sales/sales-invoices/).

## Lide a nan yon sèl paragraf

Achte estòk se pa yon depans. Ou chanje lajan pou machandiz, epi machandiz yo rete nan bilan ou, nan kont `Inventory on hand`. Lè ou vann yon itèm, de bagay rive: pri vant lan se yon revni (`Inventory - sales`), epi kou itèm sa a soti nan `Inventory on hand` pou l tounen yon depans (`Inventory - cost`). Diferans lan se pwofi brit ou sou vant lan.

## Kreye yon itèm

Aktive `Inventory Items` ak `Customize`. Louvri l epi klike sou `New Inventory Item`.

| Chan | Sa li fè |
|---|---|
| `Item code` | Pa obligatwa. Yon kòd estòk oswa yon SKU. Li parèt sou fòm «kòd - non». Pa sèvi ak nimewo seri: chak inite ta tounen yon itèm apa |
| `Item name` | Non itèm nan pote sou dokiman yo |
| `Unit Name` | Pa obligatwa: pyès, bwat, kg, mèt. Li enprime apre kantite yo. Yon itèm gen yon sèl inite, kidonk achte l, vann li epi konte l nan inite sa a |
| `Valuation method` | Yon etikèt ki note metòd ou sèvi a. Gade [Kalkil kou envantè](/inventory/costing/) pou wè kijan Manager kalkile kou a |
| `Division` | Si ou sèvi ak divizyon |
| `Control account` | Si ou te kreye kont kontwòl pèsonalize pou envantè |
| `Reorder point` | Koche l pou fikse `Qty desired`: nivo ou vle kenbe a. Apre sa, Manager di w konbyen pou kòmande |
| `Custom income account` | Koche l pou voye vant itèm sa a nan yon lòt kont ki pa `Inventory - sales` |
| `Custom expense account` | Koche l pou voye kou vant li nan yon lòt kont ki pa `Inventory - cost` |
| `Autofill` → `Line description` | Tèks ki mete sou yon liy lè yo chwazi itèm nan |
| `Autofill` → `Purchases` → `Unit price` | Pri ou konn achte l |
| `Autofill` → `Sales` → `Unit price` | Pri ou konn vann li |
| `Autofill` → `Tax Code` | Kòd taks ki mete sou liy lan |
| `Hide item name on printed documents` | Li enprime kòd la sèlman |
| `Inactive` | Li kache yon itèm ou pa vann ankò |

Si ou chanje pri oswa tèks ranplisaj otomatik yon itèm pita, sa touche nouvo dokiman yo sèlman. Dokiman ou te deja antre yo kenbe chif pa yo.

Yon nouvo itèm pa gen okenn kantite. Pou estòk ou genyen deja, antre yon balans douvèti: gade [Balans douvèti](/accountants/starting-balances/).

Lè ou ajoute premye itèm ou, kat kont parèt nan plan kontab ou:

| Kont | Kalite | Sa li genyen |
|---|---|---|
| `Inventory on hand` | Aktif | Kou estòk ki pou ou |
| `Inventory - sales` | Revni | Vant itèm envantè yo |
| `Inventory - cost` | Depans | Kou itèm ou vann yo |
| `Negative inventory clearing` | Aktif | Dabitid li vid. Gade [Pwoblèm envantè](/inventory/troubleshooting/) |

## Achte estòk

Chwazi itèm nan sou liy yon fakti acha (oswa yon peman, si ou peye sou plas). Antre kantite a ak pri ou peye a.

Yon acha 10 inite a 5.00:

| Kont | Debi | Kredi |
|---|--:|--:|
| Envantè fizik | 50.00 | |
| Kont a peye | | 50.00 |

Poko gen depans.

## Vann estòk

Chwazi itèm nan sou liy yon fakti vant (oswa yon resi, pou yon vant kach). Antre kantite a ak pri vant lan.

Yon vant 4 inite a 12.00, ki te koute 5.00 chak:

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa | 48.00 | |
| Envantè Vant | | 48.00 |
| Envantè - kou | 20.00 | |
| Envantè fizik | | 20.00 |

Pwofi brit: 28.00. Ou pa janm tape dezyèm pè liy yo. Se Manager ki ajoute yo, ak kou inite itèm nan nan dat vant lan.

::: warning De bagay ou dwe fè pou sa mache
**1. Di Manager ki lè machandiz yo rive ak ki lè yo soti toutbon.** Yon fakti chanje moun ki mèt machandiz yo. Li pa mete yo sou etajè ou ni li pa retire yo, sof si ou koche `Also acts as goods receipt` (fakti acha) oswa `Also acts as delivery note` (fakti vant), oswa si ou antre resi machandiz ak nòt livrezon apa. Gade [Kantite Manager swiv yo](/inventory/quantities/).

**2. Kenbe kou inite yo ajou.** Kou yon vant soti nan kou inite itèm nan, epi kou inite yo mete ajou lè ou lanse `Inventory Cost Correction`. Si yon itèm pa gen kou inite, vant li yo anrejistre ak yon kou zewo. Gade [Kalkil kou envantè](/inventory/costing/).
:::

## Retou ak echanj

Machandiz yon kliyan ou te faktire voye tounen anrejistre ak yon [nòt kredi](/sales/credit-notes/). Machandiz ou voye tounen bay yon founisè ki te faktire w anrejistre ak yon [nòt debi](/purchases/debit-notes/).

Lè pa gen fakti ki konsène, paske machandiz yo te peye sou plas, ou ka anrejistre yon echanj nan yon sèl dokiman. Bay chak itèm liy pa l, epi antre yon kantite **negatif** pou itèm k ap tounen an.

| Kiyès | Dokiman | Kantite pozitif | Kantite negatif |
|---|---|---|---|
| Yon kliyan chanje yon itèm | Resi | Itèm kliyan an pran an | Itèm kliyan an pote tounen an |
| Ou chanje yon itèm ak yon founisè | Peman | Itèm ou resevwa a | Itèm ou voye tounen an |

Sou itèm ki tounen an, mete menm pri ak menm kòd taks ki te sou vant oswa acha orijinal la. Total la se diferans pri a. Yon total negatif vle di lajan an ale nan lòt sans lan: sou yon resi, se ou ki ranbouse kliyan an.

::: example
Yon kliyan ki te peye 195 kach pou yon lanp pote l tounen epi li pran yon kit lanp ki koute 87 nan plas li. Antre yon resi ak de liy: kit lanp, kantite 1, pri 87, ak lanp, kantite −1, pri 195. Total la se −108, montan ou remèt kliyan an. Lanp yo monte ak youn, kit lanp yo desann ak youn.
:::

Sèvi ak yon resi pou yon kliyan ak yon peman pou yon founisè, pa lekontrè. Yon resi konsidere liy li yo kòm vant, kidonk itèm ki tounen an anile revni an ak kou vant lan. Yon peman konsidere liy li yo kòm acha, kidonk itèm ki tounen an soti nan `Inventory on hand` nan pri ou antre a.

## Li tab Itèm Envantè a

Lis la kòmanse ak kolòn sa yo:

| Kolòn | Sa li vle di |
|---|---|
| `Item name` | |
| `Qty owned` | Konbyen ki pou ou |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Sa estòk ki pou ou a koute w. Total kolòn sa a se `Inventory on hand` ou |

Gen anpil lòt kolòn kantite. Ajoute yo ak `Edit columns`. Yo tout eksplike nan [Kantite Manager swiv yo](/inventory/quantities/).

Klike sou nenpòt chif pou wè tranzaksyon ki dèyè l yo.

## Yon konfigirasyon senp ki mache

Pou yon ti boutik oswa yon ti komèsan ki pa bezwen nòt livrezon ni resi machandiz:

1. Aktive `Inventory Items`, `Suppliers`, `Purchase Invoices`, epi `Customers` ak `Sales Invoices` si ou vann sou kredi.
2. Nan `Form Defaults` pou fakti acha yo, koche `Also acts as goods receipt`. Nan `Form Defaults` pou fakti vant yo, koche `Also acts as delivery note`.
3. Kreye itèm ou yo ak pri vant yo.
4. Antre acha ak vant yo amezi yo fèt.
5. Yon fwa pa mwa, oswa anvan ou gade pwofi a, lanse `Inventory Cost Correction`.
6. Konte estòk ou tanzantan, epi retire diferans lan nan envantè a. Gade [Lye, transfè ak anlèvman](/inventory/locations-and-write-offs/).

## Rapò

| Rapò | Sa li montre |
|---|---|
| `Inventory Value Summary` | Pou chak itèm sou yon peryòd: valè nan kòmansman, acha, pwodiksyon, ajisteman, kou vant, valè nan fen |
| `Inventory Quantity Summary` | Menm bagay la an inite |
| `Inventory Profit Margin` | Vant, kou vant, pwofi ak maj pou chak itèm |
| `Inventory Price List` | Pri vant ou yo |
| `Inventory Quantity by Location` | Kantite ki la toutbon nan chak lye |
