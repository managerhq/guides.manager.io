---
title: "Imobilizasyon ak depresyasyon"
description: "Anrejistre ekipman, machin ak bilding, reparti pri koutan yo sou ane w ap sèvi ak yo, epi jere vant yo oswa lè ou jete yo."
sourceHash: "60f9b8881bfa"
---
Yon imobilizasyon se yon bagay biznis la achte pou li sèvi pandan plizyè ane: yon machin pou woule, yon machin pou travay, yon òdinatè, mèb, yon bilding. Pri koutan li pa yon depans pou ane ou achte li a. Li reparti sou dire itilizasyon li. Pati ki pase an depans chak ane a rele **depresyasyon**.

::: owner
Ou achte yon kamyonèt pou 20,000 epi ou konte sèvi ak li pandan senk an. Si tout 20,000 lan te tonbe sou pwofi ane sa a, ane sa a ta parèt trè mal epi kat ane apre yo ta parèt twò bon, alòske kamyonèt la travay menm jan nan chak ane. Depresyasyon an mete yon pati sou chak ane.
:::

## Twa kont yo

| Kont | Kalite | Sa li kenbe |
|---|---|---|
| `Fixed assets, at cost` | Aktif | Sa ou te peye pou imobilizasyon yo |
| `Fixed assets, accumulated depreciation` | Aktif (negatif) | Tout depresyasyon ki anrejistre jiska kounye a |
| `Fixed assets - depreciation` | Depans | Depresyasyon ki anrejistre nan peryòd la |

**Valè kontab** = pri koutan − depresyasyon akimile. Se nan valè sa a imobilizasyon an parèt nan bilan an.

## 1. Kreye imobilizasyon an

Aktive `Fixed Assets` ak `Customize`. Klike sou `New Fixed Asset`.

| Chan | Sa pou ou antre |
|---|---|
| `Item code` | Opsyonèl: yon nimewo imobilizasyon |
| `Item name` | Pa egzanp «Kamyonèt livrezon, ABC-123» |
| `Description` | Opsyonèl: nimewo seri, anplasman |
| `Depreciation rate` | Pousan pa ane. Fèy kalkil depresyasyon an sèvi ak li |
| `Division` | Si ou sèvi ak divizyon |
| Kont kontwòl | Si ou te kreye kont pèsonalize, pou pri koutan ak pou depresyasyon akimile |
| `Custom depreciation expense account` | Pou mete depresyasyon imobilizasyon sa a sou yon lòt kont depans |

Pa gen chan pou pri koutan an. Pri koutan an soti nan tranzaksyon ou te achte li a.

## 2. Anrejistre acha a

Sou peman an oswa fakti acha imobilizasyon an:

1. Sou liy lan, chwazi kont `Fixed assets, at cost`.
2. Chwazi imobilizasyon an nan chan `Fixed asset` ki parèt la.
3. Antre montan an.

| Kont | Debi | Kredi |
|---|--:|--:|
| Aktif fiks, nan pri achat (Kamyonèt livrezon) | 20,000.00 | |
| Lajan ak ekivalan lajan | | 20,000.00 |

Kounye a `Acquisition cost` imobilizasyon an parèt nan tab `Fixed Assets` la.

Kreye imobilizasyon an pa anrejistre anyen nan kont ou yo. Toutotan ou pa antre acha a, li rete nan tab `Fixed Assets` la san pri koutan. Dokiman pou ou sèvi a depann de fason ou te peye:

| Kijan ou te achte li | Sa pou ou anrejistre |
|---|---|
| Ou peye menm kote a apati yon kont labank oswa yon kont lajan kach | Peman |
| Sou kredi nan men yon founisè | [Fakti acha](/purchases/purchase-invoices/) |
| Yon moun peye ak lajan nan pwòp pòch li | [Reklamasyon depans](/purchases/expense-claims/) |
| Ak yon prè ki peye vandè a dirèkteman | [Antre jounal](/accountants/journal-entries/): debite `Fixed assets, at cost` → imobilizasyon an, kredite kont prè a |

::: note Ranbousman prè pa fè pati imobilizasyon an
Lè se yon prè ki peye yon imobilizasyon, kreye yon kont pasif pou prè a anvan. Ranbousman yo ale sou kont prè sa a, epi enterè a sou yon kont depans. Yo pa chanje ni pri koutan imobilizasyon an, ni depresyasyon li, ni valè kontab li.
:::

Depans ki vin pita epi ki amelyore imobilizasyon an, tankou yon motè nèf, ajoute menm jan an. Reparasyon ak antretyen se depans òdinè.

Si ou te deja genyen imobilizasyon an anvan ou kòmanse ak Manager, antre pri koutan li ak depresyasyon li jiska dat sa a nan `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Anrejistre depresyasyon

Manager pa kalkile depresyasyon otomatikman. Se ou ki antre depresyasyon an, anjeneral yon fwa pa ane oswa yon fwa pa mwa.

Aktive `Depreciation Entries`. Klike sou `New Depreciation Entry`.

| Chan | Sa pou ou antre |
|---|---|
| `Date` | Dènye jou peryòd la |
| `Reference`, `Description` | Opsyonèl |
| Liy yo | `Fixed asset` ak `Amount` pou chak imobilizasyon |

| Kont | Debi | Kredi |
|---|--:|--:|
| Aktif Imobilye - depresiyasyon | 4,000.00 | |
| Imobilizasyon, depresiyasyon akimile (Kamyonèt livrezon) | | 4,000.00 |

Manager adisyone sa ou antre. Nan tab `Fixed Assets` la, klike sou chif `Depreciation` yon imobilizasyon pou wè tout antre ki fèt pou li.

::: example Lineyè, chak mwa
Yon machin anbalaj koute 10,500 epi li ta dwe dire 10 an, sa ki fè 120 mwa. Chak mwa ou antre 10,500 ÷ 120 = 87.50.
:::

### Kite Manager kalkile li

`Reports` → `Depreciation Calculation Worksheet` kalkile montan yo pou ou.

1. Klike sou `New Report` epi antre peryòd la.
2. Pou chak imobilizasyon, li montre depresyasyon li kalkile a, depresyasyon ou te deja antre pou peryòd la, ak diferans lan.
3. Klike sou `New Depreciation Entry` nan rapò a. Manager ranpli yon antre depresyasyon ak diferans yo, ak dat dènye jou peryòd la. Verifye chif yo, chanje sa ou bezwen chanje, epi klike sou `Create`.

Fèy kalkil la sèvi ak metòd **degresif** la: nan chak peryòd, li aplike `Depreciation rate` imobilizasyon an sou valè kontab ki nan kòmansman an, an pwopòsyon ak kantite jou yo. Imobilizasyon ou achte pandan peryòd la depresye apati jou ou te achte yo a.

De bagay pou ou konnen:

- **Travay nan lòd dat yo.** Fèy kalkil la pati de valè kontab chak imobilizasyon nan premye jou peryòd la. Si depresyasyon yon peryòd anvan poko antre, valè kontab sa a twò wo, epi rezilta a twò wo tou. Antre peryòd anvan yo an premye.
- **To a se pou 365 jou.** Depresyasyon yon jou se to anyèl la ÷ 365, kidonk yon ane bisektil bay yon ti kras plis pase yon ane nòmal.

### Konparezon de metòd yo

| Metòd | Depresyasyon chak ane | Tandans |
|---|---|---|
| Lineyè | Pri koutan × to | Menm bagay chak ane, jiska zewo |
| Degresif | Valè kontab × to | Pi gwo okòmansman, pi piti apre, li pa janm rive zewo nèt |

<div data-widget="depreciation"></div>

Si ou sèvi ak metòd lineyè a, oswa nenpòt metòd règ taks ou yo enpoze, kalkile montan yo ou menm epi tape yo nan antre depresyasyon an. Fèy kalkil la se yon fasilite, pa yon obligasyon.

## Li tab Imobilizasyon an

| Kolòn | Siyifikasyon |
|---|---|
| `Acquisition cost` | Total sa ou te peye |
| `Depreciation` | Depresyasyon akimile |
| `Book value` | Pri koutan mwens depresyasyon |
| `Status` | `Active` oswa `Disposed` |

`Reports` → `Fixed Asset Summary` montre pri koutan, depresyasyon ak valè kontab pou yon peryòd: yon rejis imobilizasyon.

## 4. Vann oswa jete yon imobilizasyon

Lè yon imobilizasyon vann, jete, pèdi oswa bay kado, retire li nan bilan an. Sinon pri koutan ak depresyasyon akimile ap kontinye gonfle ak imobilizasyon ou pa genyen ankò.

Fè li nan lòd sa a:

1. **Anrejistre depresyasyon** jiska dat retrè a, si se sa politik ou mande.
2. **Si ou te vann li, anrejistre vant lan anvan.** Antre yon resi (oswa yon fakti vant, si achtè a ap peye pita) ak yon dat ki nan dat retrè a oswa anvan li. Sou liy lan, chwazi kont `Fixed assets, at cost` epi apre sa imobilizasyon an, epi antre pri vant lan. Sa diminye valè imobilizasyon an genyen nan liv ou yo.
3. **Make li kòm retire.** Modifye imobilizasyon an, koche `Disposed fixed asset`, antre `Date of disposal` la epi klike sou `Update`.

Nan dat retrè a, Manager retire tout sa ki rete pou imobilizasyon an nan `Fixed assets, at cost` ak nan `Fixed assets, accumulated depreciation`, epi li mete diferans lan nan kont depans `Fixed assets - loss on disposal`. Pou sèvi ak yon lòt kont, chwazi li nan chan `Account` ki parèt bò kote dat la.

Kòm pri vant lan te deja retire sou imobilizasyon an, montan ki rive nan `Fixed assets - loss on disposal` se valè kontab la mwens pri vant lan: pèt ou fè sou vant lan. Si ou te vann pi chè pase valè kontab la, se yon depans negatif, sa vle di yon pwofi. Si ou te jete imobilizasyon an epi ou pa jwenn anyen, se tout valè kontab la.

::: example
Kamyonèt la te koute 20,000 epi li gen 12,000 depresyasyon akimile, kidonk valè kontab li se 8,000. Ou vann li pou 9,500.

Resi a:

| Kont | Debi | Kredi |
|---|--:|--:|
| Lajan ak ekivalan lajan | 9,500.00 | |
| Aktif fiks, nan pri achat (Kamyonèt livrezon) | | 9,500.00 |

Retrè a, Manager fè li:

| Kont | Debi | Kredi |
|---|--:|--:|
| Imobilizasyon, depresiyasyon akimile (Kamyonèt livrezon) | 12,000.00 | |
| Aktif fiks, nan pri achat (Kamyonèt livrezon) | | 10,500.00 |
| Aktif Imobilye - pèt sou likidasyon | | 1,500.00 |

Yon kredi 1,500 nan yon kont depans: yon pwofi 1,500 sou vant lan.
:::

::: warning Anrejistre vant lan anvan ou koche kaz la
Yon imobilizasyon ki retire pa ka chwazi ankò sou nouvo tranzaksyon, epi se sèlman montan ki gen dat ki nan dat retrè a oswa anvan li ki antre nan retrè a. Si ou te deja retire imobilizasyon an, swa ou dekoche kaz la, ou antre vant lan epi ou koche li ankò, swa ou anrejistre resi a dirèkteman sou `Fixed assets - loss on disposal`. Chif pwofi a se menm nan toude ka yo.
:::

`Reports` → `Fixed Asset Summary` montre tout istwa a pou yon peryòd. Pou chak imobilizasyon, acha yo parèt anba `Acquisition cost`, yon vant ki anrejistre jan sa eksplike pi wo a anba `Consideration received`, epi montan ki retire nan retrè a anba `Profit (loss)`. Yon vant ki anrejistre dirèkteman sou `Fixed assets - loss on disposal` pa parèt nan rapò sa a, paske li pa t pase sou imobilizasyon an.

Yon imobilizasyon ki retire rete nan tab `Fixed Assets` la ak eta `Disposed`, epi istwa li konsève.

## Pase tout pri koutan an an depans nan premye ane a

Gen règ taks ki pèmèt ou dedwi tout pri koutan yon imobilizasyon nan ane ou achte li a. Kreye imobilizasyon an kanmenm epi anrejistre acha a jan sa eksplike pi wo a. Apre sa, antre yon antre depresyasyon pou tout pri koutan an. Imobilizasyon an rete nan rejis ou ak yon valè kontab zewo, e se sa ou vle: li toujou pou ou, epi si ou vann li pita, pri vant lan se yon pwofi.

Si règ sa yo egzije pou imobilizasyon an rete an sèvis pandan yon kantite ane, swiv sa ak [chan pèsonalize](/customize/custom-fields/) sou imobilizasyon yo, pa egzanp dat li te mete an sèvis, metòd ki itilize a ak dat peryòd la fini. Lè yo parèt kòm kolòn, yo fè tab `Fixed Assets` la tounen yon rejis ou ka konsilte anvan ou retire nenpòt bagay.

## Atik ki pa gen gwo valè

Pifò biznis fikse yon limit: anba li, yon acha se senpleman yon depans, menm si li dire plizyè ane: yon agrafèz, yon chèz. Règ taks ou yo ka fikse limit sa a pou ou.
