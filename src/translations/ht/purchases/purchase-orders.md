---
title: "Pwofòma acha, bon kòmann ak resi machandiz"
navTitle: "Bon kòmann ak resi machandiz"
description: "Mande founisè yo pri, pase kòmann, epi anrejistre rive machandiz yo apa de fakti a."
sourceHash: "5aa6aea78fda"
---
Twa dokiman sa yo antoure fakti acha a. Okenn nan yo pa touche kont ou yo.

| Dokiman | Sa li di | Li touche kont yo | Li touche kantite estòk yo |
|---|---|---|---|
| Pwofòma acha | «Konbyen sa ta koute?» oswa «Men sa founisè a ofri» | Non | Non |
| Bon kòmann | «N ap kòmande sa» | Non | `Qty on order` |
| Fakti acha | «Nou dwe founisè a» | Wi | Wi |
| Resi machandiz | «Machandiz yo rive» | Non | Wi |

Sèvi sèlman ak sa ou bezwen. Yon biznis ki achte dirèkteman nan kontwa pa bezwen okenn nan yo.

## Chèn lan

Chak nan yo ka kopye nan sa ki vin apre a ak `Copy to`:

1. Pwofòma acha → `New Purchase Order`
2. Bon kòmann → `New Goods Receipt` lè machandiz yo rive
3. Bon kòmann → `New Purchase Invoice` lè fakti a rive

Nouvo dokiman an lye ak sa li soti ladan an.

`Copy to` pase tou soti nan vant pou ale nan acha. Si ou achte machandiz sèlman apre yon kliyan fin kòmande yo, louvri pwofòma vant lan, kòmann vant lan oswa fakti vant lan epi sèvi ak `Copy to` → `New Purchase Order`. Liy yo vini ansanm epi ou chwazi founisè a. Lè liy yo soti kay plizyè founisè, kopye yon fwa pou chak founisè epi efase liy ki pa konsène li yo.

## Pwofòma acha

Aktive `Purchase Quotes` (se non tab pwofòma acha yo). Sèvi ak yo pou anrejistre òf founisè yo, oswa pou voye yon demann.

Koche `Request for quotation` pou pwodui yon dokiman ki bay lis sa ou vle san pri, pou voye bay founisè yo.

Lè founisè a reponn, swa ou modifye demann lan, ou retire kòch la sou `Request for quotation` epi ou ranpli pri li yo, swa ou kite demann lan jan li ye epi ou antre òf li a kòm yon dezyèm pwofòma acha. Dezyèm fason an kenbe yon tras toude.

| Eta | Kilè |
|---|---|
| `Active` | Louvri |
| `Accepted` | Yon bon kòmann oswa yon fakti acha te kreye apati li |
| `Cancelled` | Ou te koche `Cancelled` |

## Bon kòmann

Aktive `Purchase Orders`. Klike sou `New Purchase Order`, antre founisè a ak liy yo, epi voye li bay founisè a ak `Email`, `PDF` oswa `Print`.

| Kolòn | Siyifikasyon |
|---|---|
| `Order Amount` | Valè kòmann nan |
| `Invoice Amount` | Total fakti acha ki lye ak li |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` oswa `Invoiced` |
| `Qty on order` | Pou itèm envantè: sa ki poko ni faktire ni resevwa |
| `Status` | `Pending`, `Completed` oswa `Cancelled` |

Yon bon kòmann pou itèm envantè ogmante `Qty on order` pou itèm sa yo, sa ki fè ou konnen gen estòk k ap vini anvan ou kòmande ankò pa erè.

`Status` di ou si kòmann nan toujou bezwen atansyon:

- `Pending` toutotan gen yon itèm envantè sou li ki poko ni faktire ni resevwa.
- `Completed` depi chak itèm envantè sou li swa faktire swa resevwa, sa ki rive anvan an.
- `Cancelled` si ou te koche `Cancelled`.

Youn nan de yo ase, paske apati moman sa a Manager swiv machandiz yo pou founisè a, se pa pou kòmann nan. Machandiz ki faktire men ki poko resevwa parèt nan `Qty to receive`. Machandiz ki resevwa men ki poko faktire parèt nan `Qty awaiting invoice`. Toude se kolòn nan tab `Suppliers` ak `Inventory Items`. Kidonk yon kòmann ki `Completed` ka toujou gen machandiz oswa yon fakti ki rete pou vini, epi se la pou ou chèche l. Pou rezon ki dèyè sa, gade [Poukisa li mache konsa](/inventory/quantities/#why-it-works-this-way).

Yon kòmann ki pa gen itèm envantè `Completed` depi fakti ki lye ak li yo rive nan `Order Amount`. Si yon kòmann gen ni itèm envantè ni lòt liy, `Status` swiv itèm envantè yo sèlman, kidonk gade `Invoice Status` tou.

Liy yon bon kòmann ka gen yon `Project`. Tab [Pwojè](/accountants/divisions-and-projects/) a montre bon kòmann ki poko faktire yo kòm depans ki angaje.

Koche `Cancelled` sou yon kòmann ki p ap egzekite.

## Resi machandiz

Yon resi machandiz anrejistre machandiz yo rive fizikman. Li gen kantite, li pa gen pri.

### Èske mwen bezwen resi machandiz?

| Sitiyasyon ou | Sèvi ak resi machandiz? |
|---|---|
| Ou pa kenbe estòk | Non |
| Machandiz ak fakti rive ansanm, oswa prèske ansanm | Non. Koche `Also acts as goods receipt` sou fakti acha yo |
| Machandiz rive anvan oswa apre fakti a, epi ou bezwen konnen sa ki poko rive | Wi |
| Ou gen plizyè lye envantè epi ou bezwen anrejistre ki kote machandiz yo ale | Wi |

::: warning Si ou achte itèm envantè, chwazi youn nan de yo
Yon fakti acha pou itèm envantè fè machandiz yo vin pou ou nan Manager, men li pa mete yo sou etajè ou. Yo rete tann nan `Qty to receive` jiskaske yon resi machandiz antre, oswa jiskaske fakti a gen `Also acts as goods receipt` koche.

Si ou pa vle resi machandiz, koche `Also acts as goods receipt` nan `Form Defaults` pou fakti acha yo.
:::

### Kreye yon resi machandiz

Aktive `Goods Receipts` (se non tab resi machandiz yo). Kopye apati bon kòmann nan oswa fakti a, oswa klike sou `New Goods Receipt`.

| Chan | Sa pou ou antre |
|---|---|
| `Date` | Kilè machandiz yo rive |
| `Reference` | Nimewo pa ou, oswa nimewo bon livrezon founisè a |
| `From` | Founisè a |
| `To` | Lye envantè kote machandiz yo antre a |
| Lyen ak kòmann ak fakti | Bon kòmann nan ak fakti acha a |
| Liy yo | `Item`, `Qty` |

Li ogmante `Qty on hand`. Si founisè a deja faktire machandiz yo, li diminye `Qty to receive`. Si se pa sa, li ogmante `Qty awaiting invoice`, ki desann ankò lè ou antre fakti acha a. Gade [Kantite Manager swiv yo](/inventory/quantities/).

## Livrezon ki pa konplè

Founisè a voye 80 sou 100 ou te kòmande.

1. Resi machandiz pou 80. `Qty on hand` monte 80, epi `Qty awaiting invoice` montre 80 jiskaske fakti a antre.
2. Si li faktire tout 100 yo, `Qty to receive` montre 20 jiskaske rès la rive.
3. Si li faktire 80 sèlman, kòmann nan montre `Partially Invoiced` epi `Qty on order` montre 20.
