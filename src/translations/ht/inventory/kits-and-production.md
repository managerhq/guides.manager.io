---
title: "Kit ak kòmann pwodiksyon"
description: "Vann plizyè itèm kòm yon sèl pakèt, epi transfòme materyo an pwodui fini."
sourceHash: "874ed90b192b"
---
De fonksyon okipe itèm ki fèt ak lòt itèm. Yo diferan sou yon sèl pwen: yon **kit** pa janm an estòk li menm, alòske yon **kòmann pwodiksyon** fè yon nouvo itèm ki an estòk.

| | Kit envantè | Kòmann pwodiksyon |
|---|---|---|
| Sa li ye | Yon pakèt ki vann sou yon sèl liy | Yon anrejistreman ki di ou fabrike yon bagay |
| Li gen pwòp kantite pa l an estòk | Non | Wi: itèm fini an |
| Ki lè konpozan yo soti nan estòk | Nan moman vant lan | Nan moman pwodiksyon an |
| Li bon pou | Kofrè kado, pakèt pou kòmanse, pakèt ou monte nan moman vant lan | Fabrikasyon, montaj pou mete an estòk, reanbalaj |

## Kit envantè

### Kreye yon kit

Ale nan `Settings` → `Inventory Kits`, klike sou `New Inventory Kit`.

| Chan | Sa pou antre |
|---|---|
| `Item code`, `Item name` | Jan kit la parèt sou dokiman yo |
| `Unit Name` | Pa obligatwa |
| `Bill of materials` | Itèm envantè ki nan yon kit ak kantite chak |
| Chan `Autofill` yo | Deskripsyon, pri vant ak kòd taks pa defo |
| `Custom income account` | Si vant kit yo dwe ale yon lòt kote ki pa `Inventory - sales` |

### Vann yon kit

Chwazi kit la nan `Item` sou yon fakti vant, yon kòmann oswa yon pwofòma. Kliyan an wè yon sèl liy ak yon sèl pri.

Dèyè rido a, kantite chak konpozan desann ak kantite pa l nan yon kit miltipliye pa kantite kit ki vann, epi kou chak konpozan ale nan kou vant.

::: example
Yon «Kit kafe pou kòmanse» gen 1 moulen ak 2 sachè grenn kafe, epi li vann 90. Ou vann 3 kit.

- Revni: 270.
- Estòk: moulen yo desann ak 3, sachè grenn kafe yo desann ak 6.
- Kou vant: 3 × kou inite moulen an + 6 × kou inite grenn kafe yo.
:::

Pa gen etap montaj, e pa gen anyen pou konte pou kit la li menm.

## Kòmann pwodiksyon

Yon kòmann pwodiksyon di: «nan dat sa a nou sèvi ak materyo sa yo epi nou fè tèl kantite nan itèm sa a».

### Konfigirasyon

1. Kreye itèm envantè pou materyo yo ak pou pwodui fini an.
2. Aktive `Production Orders` ak `Customize`.

### Anrejistre pwodiksyon an

Klike sou `New Production Order`.

| Chan | Sa pou antre |
|---|---|
| `Date` | Ki lè pwodiksyon an fini |
| `Reference` | Pa obligatwa |
| `Inventory Location` | Ki kote sa fèt. Materyo yo soti nan lye sa a, epi pwodui fini yo antre ladan l |
| `Description` | Pa obligatwa |
| `Finished item`, `Qty` | Sa ou fè a ak konbyen |
| `Bill of materials` | Chak materyo ak kantite **total** ki sèvi pou tout lo a, pa pou chak inite |
| `Add non-inventory cost into production` | Koche l pou ajoute kou ki pa materyo. Chak liy gen yon `Account` ak yon `Amount` |

### Sa li fè

- Kantite chak materyo desann.
- Kantite itèm fini an monte.
- Kou materyo yo, nan kou inite yo nan dat sa a, plis nenpòt kou ou ajoute, tounen kou pwodui fini yo.

::: example
Ou fè 100 bokal konfiti ak 40 kg fwi (kou inite 2.00), 30 kg sik (kou inite 1.00) ak 100 bokal (kou inite 0.50). Ou ajoute 60 pou mendèv.

| | Kte | Kou inite | Kou |
|---|--:|--:|--:|
| Fwi | 40 | 2.00 | 80.00 |
| Sik | 30 | 1.00 | 30.00 |
| Bokal | 100 | 0.50 | 50.00 |
| Mendèv (kou ajoute) | | | 60.00 |
| **100 bokal konfiti** | | | **220.00** |

Chak bokal konfiti koute 2.20.
:::

### Ajoute mendèv ak frè jeneral

`Add non-inventory cost into production` retire yon montan nan yon lòt kont epi li mete l nan kou pwodui fini yo. Nan egzanp lan, 60 kredite nan kont ou chwazi a, dabitid kont depans salè ou, epi li vin fè pati `Inventory on hand`. Kou salè sa a rive nan deklarasyon pèt ak pwofi a kòm kou vant lè konfiti a vann, pa kòm salè lè li te peye.

### Lanse Koreksyon Pri Envantè apre sa

Kou yon itèm fini depann de kou inite materyo li yo, epi kou inite itèm fini an li menm se `Inventory Cost Correction` ki fikse l. Lanse l apre ou fin antre kòmann pwodiksyon. Li okipe chèn yo, kote sa yon kòmann pwodiksyon pwodui se materyo yon lòt. Gade [Kalkil kou envantè](/inventory/costing/).

### Reparasyon ak amelyorasyon sou yon itèm ki an estòk

Yon kòmann pwodiksyon ka ajoute kou sou yon itèm ou genyen deja tou, san l pa fè plis ladan l. Antre itèm nan kòm `Finished item` ak yon `Qty` 0. Mete pyès ki sèvi yo nan `Bill of materials` epi ajoute mendèv la ak `Add non-inventory cost into production`.

Pyès yo soti nan estòk. Kou yo, ak mendèv la, ajoute sou valè itèm fini an. Kantite li rete menm jan, kidonk kou mwayen li monte.

::: example
Yon machann machin kenbe chak machin ki pou vann kòm yon itèm envantè, ak pyès derechanj yo kòm itèm envantè tou. Anvan li vann yon machin dezyèm men, atelye a monte de kawotchou nèf ki soti nan estòk epi li depanse 80 pou mendèv. Kòmann pwodiksyon an gen machin nan kòm itèm fini ak yon kantite 0, de kawotchou nan lis materyo a (sou ekran an: «Fakti materyo») ak 80 kou ajoute. Kawotchou yo soti nan estòk, epi kou machin nan monte ak kou kawotchou yo plis 80. Lè machin nan vann, tout kou sa a tounen kou vant.
:::

### Sa pou konnen

- Pwodiksyon an anrejistre nan yon sèl etap. Pa gen etap «travay an kou» apa: antre kòmann pwodiksyon an lè machandiz yo fini.
- Si materyo ki sèvi toutbon yo diferan ak resèt la, antre sa ki sèvi toutbon an.
- Pou reanbale, pa egzanp pou separe yon sak 25 kg an sachè 1 kg, sèvi ak yon kòmann pwodiksyon: materyo a se 1 sak epi itèm fini an se 25 sachè.

## Kilès pou m sèvi?

- Ou kenbe pwodui fini sou etajè epi ou vle konnen konbyen ki genyen: kòmann pwodiksyon.
- Ou monte pakèt la sèlman lè yo kòmande l: kit.
