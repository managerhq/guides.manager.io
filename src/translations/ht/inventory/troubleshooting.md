---
title: "Pwoblèm envantè ak kijan pou rezoud yo"
navTitle: "Pwoblèm envantè"
description: "Kantite negatif, kou vant ki zewo, yon balans nan Netwayaj envantè negatif, ak kantite ki pa janm desann."
sourceHash: "2d39c5898243"
---
Pifò pwoblèm envantè soti nan youn nan twa kòz sa yo: dokiman ki antre nan move lòd, kaz «aji kòm … tou» a, oswa kou inite ki pa ajou. Paj sa a bay lis sentòm yo ak solisyon pou chak.

## Kte nan men pa janm desann (oswa pa janm monte)

**Sentòm.** Ou gen plizyè mwa depi w ap vann epi `Qty on hand` pa chanje. `Qty to deliver` gwo.

**Kòz.** Fakti vant ou yo pa gen `Also acts as delivery note` koche, epi ou pa antre nòt livrezon. Menm pwoblèm nan sou bò acha yo: `Qty to receive` gwo paske fakti acha yo pa gen `Also acts as goods receipt` koche.

**Solisyon.**

1. Pou lavni, koche kaz la nan `Form Defaults` nan tab `Sales Invoices` ak `Purchase Invoices`.
2. Pou fakti ki la deja yo, sèvi ak `Batch Update` nan tab sa yo pou koche kaz la sou yo tout yon sèl kou. Gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/).

Gade [Kantite Manager swiv yo](/inventory/quantities/).

## Kou vant lan se zewo, oswa pwofi a sanble twò wo

**Sentòm.** `Inventory - cost` se zewo oswa li twò ba anpil. `Inventory Profit Margin` montre yon maj ki prèske 100%.

**Kòz.** Itèm yo pa gen kou inite, oswa kou inite yo pa ajou.

**Solisyon.** Lanse `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, epi `Apply Changes`. Gade [Kalkil kou envantè](/inventory/costing/).

## Kte posede oswa Kte nan men negatif

**Sentòm.** Yon kantite anba zewo, li parèt an wouj.

**Kòz.** Selon dosye ou yo, ou vann oswa ou livre plis pase sa ou te janm achte oswa resevwa. Manager kite sa fèt, paske nan lavi reyèl vant lan souvan antre anvan acha a. Rezon ki pi kouran yo:

| Rezon | Solisyon |
|---|---|
| Acha a poko antre | Antre l |
| Acha a gen yon dat ki vin apre vant lan | Korije dat la |
| Acha a te antre sou yon lòt itèm | Modifye acha a epi chwazi bon itèm nan |
| Yon vant te antre de fwa | Efase doub la |
| Te gen estòk anvan ou kòmanse sèvi ak Manager | Antre yon balans douvèti pou itèm nan |
| Inite yo pa koresponn: achte pa bwat, vann youn pa youn | Sèvi ak yon sèl inite toutan, oswa konvèti ak yon kòmann pwodiksyon |

Klike sou kantite a pou wè tranzaksyon yo nan lòd dat yo epi jwenn ki kote li te vin negatif premye fwa.

::: note Vant kach machandiz ou poko genyen
Yon resi toujou retire machandiz yo sou etajè a touswit. Si ou pran peman pou yon bagay ki pa an estòk, itèm nan vin negatif, epi anyen pa parèt nan `Qty to deliver` pou fè w sonje kliyan an toujou ap tann. Kenbe pwòp nòt pa w sou sa ou dwe. Oswa anrejistre vant lan kòm yon fakti vant san `Also acts as delivery note`, ak yon resi sou fakti sa a: lè sa a machandiz yo parèt nan `Qty to deliver` jiskaske ou remèt yo.
:::

## Yon balans nan Netwayaj envantè negatif

**Sentòm.** Yon kont ki rele `Negative inventory clearing` montre yon balans nan tab `Summary`.

**Sa li ye.** Lè kantite posede yon itèm se zewo oswa negatif, pa gen anyen sou etajè a pou `Inventory on hand` evalye. Nenpòt montan kou ki toujou kole ak itèm nan parèt nan `Negative inventory clearing` pito, pou `Inventory on hand` toujou montre sèlman valè estòk ki pou ou toutbon.

Yon balans la vle di: itèm sa yo gen yon kantite zewo oswa mwens, epi kou yo poko regle.

**Solisyon.**

1. Klike sou balans lan. Manager bay lis itèm ki konsène yo.
2. Regle kòz la: dabitid se yon acha ki manke oswa ki antre an reta, tankou nan tablo ki anwo a.
3. Klike sou `Recalculate` pou lanse `Inventory Cost Correction`.

Yon fwa itèm nan gen estòk ankò epi kou li yo rekalkile, balans lan disparèt pou kont li.

Si yon ti montan rete pou yon itèm ou pa kenbe an estòk ankò, menm ekran an gen yon bouton `New Journal Entry`. Li prepare yon antre ki deplase balans ou chwazi yo nan `Inventory - cost`.

## Kou total nan tab Itèm Envantè pa koresponn ak bilan an

**Verifye.**

- `Negative inventory clearing`: montan ki la yo pa nan `Inventory on hand`.
- Kont kontwòl pèsonalize: itèm ki afekte nan yon lòt kont kontwòl parèt sou yon lòt liy nan bilan an.
- Dat: tab la montre sitiyasyon jodi a; bilan ou ka pou yon lòt dat.

`Reports` → `Inventory Value Summary` rapwoche valè nan kòmansman, mouvman yo ak valè nan fen pou chak itèm.

## Kou mwayen yon itèm sanble pa bon

Klike sou `Total cost` oswa `Qty owned` itèm nan pou wè lis chak tranzaksyon ak montan li.

| Sa ou wè | Sa li vle di |
|---|---|
| Yon acha ki gen yon kantite san montan, oswa yon montan san kantite | Yon liy ki mal antre. Modifye dokiman an |
| Yon acha nan yon deviz etranje ak yon valè ki dwòl | To chanj ki sou fakti sa a pa bon |
| Yon fakti acha ak pri ki gen taks ladan yo epi san kòd taks | Taks la antre nan kou a |
| Vant ki resevwa kou inite ki diferan anpil nan dat ki pre youn ak lòt | Kou inite yo te antre alamen, oswa yon koreksyon an reta. Lanse `Inventory Cost Correction` |

## Mwen chanje yon ansyen acha epi anyen pa rive nan kou vant lan

Kou inite yo mete ajou sèlman lè ou lanse `Inventory Cost Correction`. Lanse l.

Si peryòd la bloke, kou inite ki ladan l yo p ap chanje. Gade [Dat bloke](/accountants/lock-date/).

## Mwen pa ka efase yon itèm envantè

Li sèvi sou omwen yon dokiman. Manager bay lis yo. Koche `Inactive` sou itèm nan pito: li disparèt nan lis yo epi istorik li rete.
