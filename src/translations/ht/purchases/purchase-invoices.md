---
title: "Fakti acha"
description: "Antre fakti founisè yo voye ba ou, pou depans lan konte nan bon dat la epi pou ou konnen sa ou dwe."
sourceHash: "508da6b0f6c5"
---
Yon fakti acha se yon fakti yon founisè voye ba ou pou ou peye pita. Se pa ou ki kreye li: se founisè a. Ou antre li nan Manager pou liv kontab ou yo montre depans lan ak dèt la.

::: note Ou peye touswit? Ou pa bezwen yon fakti acha
Si ou peye nan moman ou achte a, pa gen dèt pou anrejistre. Antre yon peman pito epi chwazi kont depans lan oswa itèm nan sou liy li a: gade [Chwazi kont lan](/banking/receipts-and-payments/#choosing-the-account). Eksepsyon an se yon acha ki gen taks retni, ki dwe yon fakti menm si ou peye l touswit.
:::

Aktive `Suppliers` ak `Purchase Invoices` ak `Customize`.

## Antre yon fakti acha

Louvri `Purchase Invoices` epi klike sou `New Purchase Invoice`.

| Chan | Sa pou ou antre |
|---|---|
| `Issue date` | Dat ki enprime sou fakti founisè a |
| `Due date` | `Immediate`, `Net` ak yon kantite jou, oswa `By` ak yon dat |
| `Reference` | Nimewo fakti founisè a |
| `Supplier` | Founisè ki voye li a |
| `Purchase Quote`, `Purchase Order` | Lyen opsyonèl |
| `Description` | Opsyonèl |

Liy yo:

| Kolòn | Sa pou ou antre |
|---|---|
| `Item` | Yon itèm envantè oswa yon itèm non-envantè, si ou sèvi ak yo. Itèm non-envantè mache pou acha tou: bay youn yon kont acha ak yon pri nan `Settings` → `Non-inventory Items`, pou yon bagay ou achte regilyèman, epi lè ou chwazi li, liy lan ranpli poukont li |
| `Account` | Sa acha a te ye: yon kont depans, oswa yon aktif tankou `Fixed assets, at cost` |
| `Description` | Detay opsyonèl |
| `Qty`, `Unit price` | Kantite ak pri pou chak inite |
| `Discount` | Si kolòn rabè a aktive |
| `Tax Code` | Taks ki sou liy lan, si ou ka reklame li |
| `Project`, `Division` | Si ou sèvi ak yo |

Opsyon ki anba liy yo:

| Opsyon | Sa li fè |
|---|---|
| `Amounts are tax inclusive` | Pri ou tape yo gen taks ladan yo |
| `Freight-in` | Li ajoute frè transpò ak lòt frè konsa sou kou itèm envantè ki sou fakti a. Gade [Kalkil kou envantè](/inventory/costing/). Si se yon lòt moun ki faktire transpò a, pa founisè machandiz yo, gade [Transpò yon lòt moun faktire](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Si ou dwe kenbe taks lè w ap peye founisè sa a |
| `Also acts as goods receipt` | Pou itèm envantè: machandiz yo rive ansanm ak fakti sa a. Gade [Kantite Manager swiv yo](/inventory/quantities/) |
| `Closed invoice` | Kache fakti a nan lis kote ou chwazi yon fakti |

Klike sou `Create`.

::: warning Nimewo founisè a oswa pa ou, pa toude
`Reference` ka kenbe nimewo fakti founisè a, oswa ou ka koche `Automatic reference` epi kite Manager nimewote fakti yo. Nimewotasyon otomatik la pran pi gwo nimewo ki deja itilize a epi li ajoute youn, kidonk yon sèl nimewo fakti founisè tankou 884213 fè pwochen nimewo otomatik la vin 884214. Chwazi yon sèl metòd epi rete sou li.
:::

Pou yon fakti ki sanble ak youn ou te deja antre, louvri ansyen fakti a epi klike sou `Clone`. Si ou te fè yon bon kòmann, louvri li epi sèvi ak `Copy to` → `New Purchase Invoice`. Gade [Pwofòma acha, bon kòmann ak resi machandiz](/purchases/purchase-orders/).

::: tip Atache orijinal la
Apre ou fin anrejistre, atache yon eskanè oswa yon foto fakti founisè a apati ekran afichaj la. W ap toujou ka jwenn li, epi kontab ou ka wè li san li pa bezwen mande.
:::

## Sa li fè nan kont ou yo

Yon fakti pou 500 reparasyon plis 10% taks:

| Kont | Debi | Kredi |
|---|--:|--:|
| Reparasyon ak antretyen | 500.00 | |
| Taks peyab | 50.00 | |
| Kont a peye (founisè a) | | 550.00 |

Taks ou peye a diminye sa ou dwe otorite fiskal la, se pou sa li se yon debi sou `Tax payable`.

Si yon liy gen yon itèm envantè, montan an ale sou `Inventory on hand` olye yon depans. Li vin tounen yon depans lè machandiz yo vann.

## Ki kont pou ou chwazi

| Fakti a se pou | Kont |
|---|---|
| Yon depans kouran: lwaye, kouran, telefòn, reparasyon | Kont depans lan |
| Machandiz pou revann ou swiv kòm estòk | Chwazi itèm envantè a sou liy lan |
| Ekipman, machin, mèb | `Fixed assets, at cost`, apre sa imobilizasyon an. Kreye imobilizasyon an anvan nan tab `Fixed Assets` la |
| Yon bagay ou pral faktire bay yon kliyan | `Billable expenses`, apre sa kliyan an. Gade [Tan ak depans faktirab](/sales/billable-time/) |
| Yon depans ki kouvri mwa k ap vini yo, tankou yon asirans anyèl | Yon kont aktif «Depans peye davans», ou pase an depans mwa apre mwa ak yon [antre jounal](/accountants/journal-entries/) |

## Eta yo

Menm ak pa fakti vant yo, men sou bò pa ou:

| Eta | Siyifikasyon |
|---|---|
| `Coming due` | Poko peye, dat echeyans lan poko rive |
| `Overdue` | Poko peye, dat echeyans lan pase |
| `Paid in full` | Pa gen anyen ki rete pou peye |
| `Overpaid` | Ou peye plis pase total fakti a |

Peman an eksplike nan [Peye founisè](/purchases/paying-suppliers/).

### Yon fakti ki montre «Peye twòp»

`Overpaid` sou yon fakti vle di yo aplike plis sou li pase total li. Klike sou `Balance due` fakti a pou wè tout tranzaksyon ki aplike sou li. Anjeneral, kòz la se youn nan sa yo:

| Kòz | Solisyon |
|---|---|
| Yo te tape peman an ak yon move montan | Modifye peman an |
| Peman an te aplike sou move fakti a | Modifye peman an epi chwazi bon fakti a |
| Ou te peye twòp tout bon | Modifye peman an epi separe li an de liy: youn pou total fakti a ak fakti a chwazi, youn pou sa ki an plis la ak `Invoice` ki rete sou `Automatic`. Sa ki an plis la ale sou lòt fakti founisè a ki poko peye, sa ki gen dat echeyans pi ansyen an anvan, oswa li rete tann kòm yon kredi pou pwochen an |
| Yon nòt debi rive apre fakti a te fin peye | Swa ou jwenn yon ranbousman epi ou anrejistre resi a sou fakti a, swa ou modifye nòt debi a epi ou vide chan `Purchase Invoice` li pou kredi a rete tann pwochen fakti a |

Di founisè a kilès ou vle: yon ranbousman, oswa kredi a rete sou kont ou.

## Lè total ou diferan de pa founisè a pa yon santim

Manager kalkile rabè ak taks liy pa liy epi li awondi chak liy. Gen founisè ki adisyone liy yo anvan, epi apre sa yo aplike rabè a oswa taks la yon sèl fwa. De metòd yo ka bay yon diferans yon santim oswa de.

::: example
De liy 11.55 ak 24.59 ak yon rabè 3%.

- Liy pa liy: 11.20 + 23.85 = **35.05**
- Sou total la: 36.14 × 0.97 = 35.0558, awondi a **35.06**
:::

Fakti ou a dwe koresponn ak pa founisè a, sinon etadkont li ak `Accounts payable` ou p ap janm dakò. Pa sèvi ak yon rabè an pousantaj nan ka sa a. Swa:

- tape pri ak rabè ki deja retire yo nan `Unit price` epi ajoute santim ki manke a sou youn nan yo, oswa
- mete kolòn `Discount` la sou `Exact amount` epi antre rabè ki bay menm chif ak founisè a lè ou adisyone yo.

Kèlkeswa liy ki pran santim lan, sa pa gen enpòtans.

Si diferans lan soti nan taks la, koche `Amounts are tax inclusive` epi antre pri ak taks ladan yo ki sou fakti founisè a.

## Fakti ki repete

Lwaye, abònman ak kontra lokasyon ka kreye kòm fakti acha ki repete nan `Settings` → `Recurring Transactions`. Gade [Tranzaksyon ki repete](/customize/recurring-transactions/).

## Antre anpil fakti rapid

`Batch Create` nan tab `Purchase Invoices` la pèmèt ou kole ranje ki soti nan yon fèy kalkil. Gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/).
