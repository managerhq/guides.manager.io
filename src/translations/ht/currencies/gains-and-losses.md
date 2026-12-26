---
title: "Pwofi ak pèt sou chanj"
description: "Kote chif ki nan kont pwofi (pèt) sou chanj lan soti, diferans ant reyalize ak poko reyalize, epi kijan pou verifye l."
sourceHash: "4ab156596423"
---
Si ou gen balans an deviz etranje, deklarasyon pèt ak pwofi ou gen yon liy ki rele `Foreign exchange gains (losses)`. Ou pa janm anrejistre anyen ladan l ou menm. Paj sa a eksplike kijan Manager rive jwenn chif la.

## Kalkil la

Chak fwa yon rapò prepare pou yon dat, Manager fè sa pou chak kont labank, kliyan, founisè, anplwaye ak kont espesyal ki nan deviz etranje:

1. Li adisyone balans lan nan **deviz etranje** a rive nan dat rapò a.
2. Li adisyone valè balans sa a anrejistre nan **deviz prensipal** la, ak to chak tranzaksyon te antre avè l la.
3. Li konvèti balans an deviz etranje a ak **to fèmti** a: dènye to chanj ki nan dat rapò a oswa anvan l.
4. Diferans ant 3 ak 2 se pwofi a oswa pèt la.

Bilan an montre balans lan ak valè li nan to fèmti a. Pwofi a oswa pèt la ale nan `Foreign exchange gains (losses)`.

Pou yon peryòd, deklarasyon pèt ak pwofi a montre **chanjman** ki fèt nan chif sa a ant jou ki vin anvan peryòd la kòmanse a ak jou li fini an.

::: example
Yon kont labank an ewo gen 5,000 EUR ladan l. Ewo yo te rive lè to a te 1.08, kidonk liv yo pote yo a 5,400 USD.

| Dat rapò a | To fèmti | Valè nan bilan an | Pwofi (pèt) jiska dat la |
|---|--:|--:|--:|
| 31 mas | 1.10 | 5,500 | 100 |
| 30 avril | 1.07 | 5,350 | (50) |

Deklarasyon pèt ak pwofi mwa avril la montre yon pèt 150: mouvman ki soti nan +100 pou rive nan −50.
:::

## Reyalize ak poko reyalize

| | Sa li vle di |
|---|---|
| **Poko reyalize** | Balans lan louvri toujou. Pwofi a egziste sou papye epi l ap chanje ak pwochen to a |
| **Reyalize** | Balans lan regle oswa konvèti. Pwofi a definitif |

Deklarasyon pèt ak pwofi a **pa** separe de yo. `Foreign exchange gains (losses)` se total la.

Pou wè pati ki reyalize a, sèvi ak `Reports` → `Realized Currency Gains and Losses`. Li bay lis regleman yo ak `Acquisition cost`, `Settlement amount` ak `Realized Gain` yo. Pati ki poko reyalize a se chif deklarasyon pèt ak pwofi a mwens total rapò sa a.

::: accountant
Rapò sou pwofi ak pèt reyalize a mete tout balans yo ansanm **pou chak deviz**, pa pou chak kont, epi li evalye chak rediksyon nan mas la ak to mwayen mas la. Kidonk yon transfè ant de kont ki nan menm deviz etranje a pa yon reyalizasyon. Si règ fiskal ou egzije yon lòt metòd, tankou premye antre, premye soti pa fakti, kalkile l andeyò Manager.
:::

## To ki pi enpòtan an: to fèmti a

Valè chak balans an deviz etranje nan bilan an depann de dènye to chanj ki nan dat rapò a oswa anvan l. Si dènye to ou genyen pou ewo a se sa janvye a epi ou prepare yon bilan pou jen, ewo yo evalye ak to janvye a.

Anvan ou prepare rapò fen peryòd, antre to pou dat fen peryòd la. Gade [Konfigire deviz yo](/currencies/setup/).

Si pa gen okenn to ditou, Manager sèvi ak to chanj douvèti a, epi si pa gen sa nonplis, ak 1.

## Poukisa chif la chanje lè mwen pa chanje anyen

Paske li rekalkile chak fwa. Lè ou ajoute yon nouvo to chanj, sa chanje to fèmti a pou chak rapò ki gen yon dat ki nan dat to a oswa apre l. Se konsa sa dwe ye: se konsa balans yo rete nan valè aktyèl yo.

Rapò pou yon peryòd ki pase pa chanje, sof si ou ajoute oswa ou modifye yon to ki gen yon dat anndan peryòd sa a oswa anvan l, oswa ou modifye tranzaksyon ladan l. Sèvi ak [dat bloke](/accountants/lock-date/) a pou anpeche sa.

## Verifye yon balans

1. Nan `Summary`, klike sou kont kontwòl la, pa egzanp `Accounts receivable`.
2. Klike sou balans kliyan etranje a.
3. Lis tranzaksyon yo montre chak montan nan deviz kliyan an ak nan deviz prensipal la, ak reyevalyasyon an sou pwòp liy pa l.

Yon balans an deviz etranje ki zewo ak yon balans nan deviz prensipal la ki pa zewo, sa nòmal: montan sa a nan deviz prensipal la se pwofi oswa pèt reyalize sou tranzaksyon ki regle yo.

## Pwoblèm ki rive souvan

| Sentòm | Kòz ki pi pwobab |
|---|---|
| Yon pwofi oswa yon pèt ki gwo anpil | Pa gen to chanj pou deviz la (kidonk se 1 ki te itilize), yon to ki antre nan move sans, oswa yon dokiman ki anrejistre ak yon move to |
| Yon fakti ki peye nèt toujou montre yon ti balans | Resi a pa t gen montan nan deviz la, kidonk se to tablo a ki te itilize. Modifye resi a epi antre montan an deviz etranje a |
| Balans yon kont labank an deviz etranje nan Manager diferan ak sa labank la bay | Konpare nan deviz **etranje** a. Valè nan deviz prensipal la p ap janm koresponn ak anyen labank la montre |
| Pwofi parèt sou yon kont ou kwè ki nan deviz prensipal la | Chan `Currency` li a ranpli. Verifye fich la |

## Èske mwen dwe janm anrejistre yon antre jounal pou reyevalyasyon?

Non. Epi pa anrejistre youn «pou plis sekirite»: Manager ta toujou aplike pwòp reyevalyasyon pa l epi pwofi a ta konte de fwa.
