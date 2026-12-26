---
title: "Kalkil kou envantè"
description: "Kijan Manager jwenn sa machandiz ou vann yo te koute w. Kou mwayen, kou inite, ak Koreksyon Pri Envantè ou dwe lanse a."
sourceHash: "88594c6d35e8"
---
Lè ou vann yon itèm, Manager bezwen konnen konbyen itèm sa a te koute w, pou l ka montre pwofi a. Si ou te achte menm itèm nan nan plizyè pri diferan ak tan, ki pri ki konte?

## Kou mwayen

Manager sèvi ak yon **mwayèn pondere mobil**. Tout inite yon itèm konsidere kòm yon sèl pil. Chak acha ajoute kantite pa l ak kou pa l nan pil la. Kou yon inite se kou total pil la divize pa kantite ki ladan l. Chak vant retire inite yo nan mwayèn sa a.

::: example
Ou achte 10 a 5.00, epi apre sa 10 a 7.00. Ou gen 20 inite ki koute 120.00, kidonk mwayèn nan se 6.00. Ou vann 8: kou yo se 48.00. Ou rete ak 12 inite a 6.00, ki vo 72.00.
:::

Eseye l. Achte nan pri diferan epi vann, epi gade mwayèn nan.

<div data-widget="average-cost"></div>

Bagay pou remake:

- Yon acha nan yon nouvo pri deplase mwayèn nan pou tout sa ki an estòk.
- Yon vant pa deplase mwayèn nan.
- Pri vant lan pa gen anyen pou l wè ak kou a.

## Kote Manager kenbe kou a: kou inite yo

Manager anrejistre kou pa inite chak itèm sou fòm yon lis ki gen dat, anba `Settings` → `Inventory Unit Costs`. Chak antre gen yon `Date`, yon `Inventory Item` ak yon `Unit cost` nan deviz prensipal ou.

Lè ou vann yon itèm, ou retire l nan envantè a oswa ou sèvi ak li nan pwodiksyon, Manager chèche kou inite itèm nan **nan dat tranzaksyon an oswa anvan**, epi li pran sa ki pi resan an. Yon antre rete valab jiskaske yon lòt ki gen yon dat pi ta ranplase l.

| Si | Alò |
|---|---|
| Itèm nan gen yon kou inite nan dat vant lan oswa anvan | Kou vant lan = kantite × kou inite sa a |
| Itèm nan pa gen okenn kou inite | Kou vant lan = zewo. Kantite yo kontinye deplase. Pwofi ou parèt pi wo pase sa l ye toutotan ou pa korije sa |

## Koreksyon Pri Envantè

Kou inite yo **pa** mete ajou otomatikman chak fwa ou achte. Se ou ki mete yo ajou lè ou lanse `Inventory Cost Correction`.

Li pase sou chak acha, chak vant, chak anlèvman ak chak kòmann pwodiksyon pou chak itèm, nan lòd dat yo, li kalkile mwayèn mobil la nan chak pwen, epi li konpare rezilta a ak kou inite ou genyen yo. Apre sa, li montre w sa li pwopoze pou chanje.

### Lanse l

1. Ale nan `Settings` → `Inventory Unit Costs` epi klike sou `Inventory Cost Correction`. Oswa, nan tab `Inventory Items`, klike sou `Recalculate` anlè kolòn `Total cost`.
2. Manager bay lis kou inite li ta kreye, mete ajou oswa efase, itèm pa itèm.
3. Kite sa ou aksepte yo koche epi klike sou `Apply Changes`.

Rapò ou yo chanje touswit: kou vant, pwofi ak valè estòk la tout sèvi ak nouvo kou inite yo.

### Ki lè pou lanse l

- Anvan ou gade pwofi yon peryòd: omwen chak mwa.
- Apre ou fin antre oswa korije acha ki gen dat nan tan pase.
- Apre ou fin antre kòmann pwodiksyon.
- Nan fen ane a, anvan ou bloke peryòd la.

### Poukisa li pa otomatik

Yon chanjman nan yon sèl acha ka chanje kou tout vant itèm sa a ki vin apre, ak kou tout sa ki fabrike ak li. Si sa te fèt an silans, chak fwa ou anrejistre yon dokiman, chif tan pase yo ta deplase san avètisman. Lè se ou menm ki lanse l, se ou ki kontwole ki lè chif yo chanje.

Li respekte [dat bloke](/accountants/lock-date/) a: li pa manyen kou inite ki nan yon peryòd bloke.

### Ou ka fikse kou inite yo alamen tou

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Sa itil pou kou estanda, oswa pou bay yon itèm premye kou li jou ou kòmanse a.

## Menm egzanp lan ak dat

| Dat | Dokiman | Kte | Valè | Kte posede | Kou total | Mwayèn |
|---|---|--:|--:|--:|--:|--:|
| 1 mas | Fakti acha, 10 a 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mas | Fakti acha, 10 a 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mas | Fakti vant, 8 a 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` kreye yon sèl kou inite pou itèm nan: 15 mas, 6.00. Lè sa a, vant 15 mas la pase ekriti sa yo:

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa | 96.00 | |
| Envantè Vant | | 96.00 |
| Envantè - kou | 48.00 | |
| Envantè fizik | | 48.00 |

Toutotan ou pa lanse l, itèm nan pa gen kou inite epi de dènye liy yo rete a zewo.

## Sa ki antre nan kou a

| Dokiman | Efè sou kou a |
|---|---|
| Fakti acha, peman oswa reklamasyon depans ki gen itèm nan | Li ajoute montan liy lan, konvèti nan deviz prensipal la ak to chanj dokiman an, nan `Inventory on hand` |
| `Freight-in` sou yon fakti acha | Li ajoute transpò, dwa ladwàn ak lòt kou konsa sou itèm envantè ki sou fakti sa a, li pataje yo selon valè chak liy |
| Yon liy acha ki gen itèm nan ak yon `Qty` vid | Li ajoute montan an sou valè itèm nan san li pa chanje kantite a. Gade [Transpò yon lòt moun faktire](#freight-billed-by-someone-else) |
| Nòt debi | Li retire montan ki tounen an |
| Kòmann pwodiksyon | Kou itèm fini an se materyo ki sèvi yo plis nenpòt lòt kou ou ajoute. Gade [Kit ak kòmann pwodiksyon](/inventory/kits-and-production/) |
| Balans douvèti | Kantite posede × kou mwayen ou antre a |

Taks ou ka reklame tounen pa fè pati kou a.

### Egzanp transpò sou acha

Yon fakti acha gen de liy: itèm A pou 600 ak itèm B pou 400. Transpò a se 100. Koche `Freight-in` epi ajoute yon liy 100.

- Kou itèm A vin 600 + 60 = 660.
- Kou itèm B vin 400 + 40 = 440.

### Transpò yon lòt moun faktire

`Freight-in` mache sèlman lè transpò a sou menm fakti acha ak machandiz yo. Souvan se pa konsa: yon konpayi transpò, yon koutye ladwàn oswa biwo ladwàn nan faktire w apa, oswa ou peye yo sou plas.

Ajoute kou sa yo sou itèm yo ou menm. Sou fakti acha oswa peman pou transpò a:

1. Ajoute yon liy epi chwazi itèm envantè kou a konsène a.
2. Efase chan `Qty` a, pou l rete vid.
3. Antre kou a kòm montan, epi di sa li ye nan deskripsyon an.

Montan an ajoute sou valè itèm nan nan `Inventory on hand`. Kantite a pa chanje, kidonk kou mwayen itèm nan monte. Ajoute yon liy pou chak itèm ki pataje kou a.

::: example
Ou achte 100 inite a 4.00 nan men yon founisè. Yon sèvis livrezon faktire w 20.00 pou l pote yo ba ou. Sou fakti sèvis livrezon an, ajoute yon liy ak itèm nan, san kantite, ak 20.00. Kounye a itèm nan gen 100 inite ki koute 420.00: yon mwayèn 4.20.
:::

Menm kalite liy sa a mache sou fakti founisè a li menm tou, nan plas `Freight-in`, lè kou a pa dwe pataje selon valè. Yon itèm ki lou epi ki bon mache ka merite plis nan transpò a pase yon itèm ki lejè epi ki chè. Se ou ki deside pataj la.

De dokiman yo ka gen dat diferan. Kou anplis la konte apati dat dokiman transpò a. Lanse `Inventory Cost Correction` apre sa.

## Ki lè kou a rekonèt

Kou vant lan anrejistre nan **dat fakti a** (oswa nan dat resi a, pou yon vant kach), pa nan dat livrezon an. Revni an ak kou li tonbe nan menm peryòd la.

## Yon balans douvèti bezwen yon kou inite tou

Yon balans douvèti fikse kantite ak valè ou kòmanse avèk yo. Li pa kreye yon kou inite. Apre ou fin antre balans douvèti yo, swa ou lanse `Inventory Cost Correction` yon fwa ou gen kèk tranzaksyon, swa ou ajoute pou chak itèm yon kou inite ki gen dat jou ou kòmanse a, egal ak kou mwayen li nan kòmansman an.

## Chan Metòd evalyasyon an

Chak itèm gen yon `Valuation method` ak chwa `First in, first out`, `Weighted average cost` ak `Manual`. Li note ki metòd ou sèvi pou itèm nan, epi li ka parèt kòm yon kolòn. `Inventory Cost Correction` kalkile yon mwayèn pondere mobil.

Rapò `Inventory Costing Calculation Worksheet` ka evalye estòk ou nan fen peryòd la, nan yon dat, swa selon metòd premye antre, premye soti, swa selon mwayèn pondere. Se yon èd pou kalkil, li pa chanje kont ou yo.

## Pou kontab yo

::: accountant
- Sistèm nan se envantè pèmanan. Acha yo kapitalize nan kont kontwòl envantè a; kou vant lan libere nan dat vant lan, ak kou inite ki gen dat la.
- Kou inite a se yon seri kwonolojik nan done debaz yo, se pa yon kouch nan nivo tranzaksyon. Lè ou chanje oswa efase yon anrejistreman kou inite, sa rekalkile kou tout sòti ki nan fenèt li.
- Koreksyon an pase sou chak itèm nan lòd kwonolojik, li kenbe kantite ak valè kimile yo, li fikse kou inite a chak jou ki gen sòti a valè ÷ kantite, epi li fizyone kou ki egal youn dèyè lòt. Li repete kalkil la pou chèn kòmann pwodiksyon yo ka konvèje.
- Sòti ki ta fè kantite a desann anba zewo resevwa kou yo yon fwa antre ki vin pita remete yon kantite ki pa negatif.
- Lè rapò yo ap kalkile, nenpòt itèm ki gen yon kantite posede zewo oswa negatif ak yon valè ki rete, valè sa a deplase nan `Negative inventory clearing`. Gade [Pwoblèm envantè](/inventory/troubleshooting/).
- `Inventory Value Summary` dwe dakò ak kont kontwòl envantè yo nan bilan an.
:::
