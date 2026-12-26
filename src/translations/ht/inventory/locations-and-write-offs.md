---
title: "Lye, transfè ak anlèvman"
description: "Swiv estòk nan plis pase yon kote, deplase l ant kote sa yo, epi anrejistre estòk ki pèdi, ki domaje oswa ki sèvi."
sourceHash: "83c1ffe0bb75"
---
## Lye envantè

Si ou kenbe estòk nan plis pase yon kote, tankou yon depo ak yon boutik, oswa de depo, oswa yon kamyonèt, Manager ka swiv kantite ki la toutbon nan chak kote.

### Konfigire lye yo

Ale nan `Settings` → `Inventory Locations`. Toujou gen yon lye ki la deja, lye pa defo a, ou ka chanje non l. Klike sou `New Inventory Location` pou ajoute lòt. Chak lye gen yon `Name` ak yon `Code` ki pa obligatwa.

Lè ou ajoute premye lye ou yo, tout sa ou genyen deja nan lye pa defo a. Konte sa ki nan chak kote, epi deplase l ak [transfè envantè](#inventory-transfers).

Lè ou sispann sèvi ak yon lye, modifye l epi koche `Inactive`. Li disparèt nan lis yo epi istorik li rete.

### Sèvi ak yo

Depi ou gen plis pase yon lye, dokiman ki deplase machandiz toutbon mande w ki kote:

| Dokiman | Chan |
|---|---|
| Resi machandiz | `To` |
| Nòt livrezon | `From` |
| Fakti vant ak `Also acts as delivery note` | `Inventory Location` |
| Fakti acha ak `Also acts as goods receipt` | `Inventory Location` |
| Resi, peman oswa reklamasyon depans ki gen yon itèm envantè | `Inventory Location` |
| Anlèvman envantè, kòmann pwodiksyon | `Inventory Location` |

Si ou kite l vid, se lye pa defo a ki sèvi.

### Wè kantite yo pa lye

- Klike sou `Qty on hand` yon itèm nan tab `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lye yo konsène `Qty on hand` sèlman. Pwopriyete ak kou swiv pou itèm nan an antye: kou mwayen an se menm bagay la kèlkeswa kote itèm nan ye.

## Transfè envantè

Yon transfè deplase estòk soti nan yon lye pou ale nan yon lòt. Li pa chanje konbyen ki pou ou ni konbyen li vo, epi li pa manyen kont ou yo.

Aktive `Inventory Transfers` ak `Customize`. Klike sou `New Inventory Transfer`.

| Chan | Sa pou antre |
|---|---|
| `Date` | Ki lè machandiz yo deplase |
| `Reference` | Pa obligatwa |
| `From` | Lye yo kite a |
| `To` | Lye yo ale a |
| Liy yo | `Item`, `Qty` |

`Qty on hand` desann nan yon lye epi li monte nan lòt la. Total la pa chanje.

Yon transfè deplase sa ki la toutbon, kit li toujou pou ou, kit ou deja faktire l bay yon kliyan.

## Anlèvman envantè

Yon anlèvman retire estòk ki pa la ankò pou yon rezon ki pa yon vant:

- machandiz ki domaje, ki ekspire oswa ki vòlè,
- yon mank ou jwenn lè ou konte estòk la,
- machandiz biznis la sèvi li menm, oswa li bay kòm echantiyon.

Aktive `Inventory Write-offs`. Klike sou `New Write-off`.

| Chan | Sa pou antre |
|---|---|
| `Date` | Ki lè pèt la rive oswa ki lè ou jwenn li |
| `Reference` | Pa obligatwa |
| `Inventory Location` | Ki kote estòk la te ye |
| `Description` | Poukisa |
| Liy yo | `Inventory Item`, `Qty` |
| `Account` | Kont depans ki pran kou a. Kite l sou kont pa defo a pou pèt òdinè |
| `Tax Code` | Si règ taks ou yo mande taks sou machandiz ou pran pou pwòp izaj ou |
| `Project`, `Division` | Si ou sèvi ak yo |

### Sa li fè

`Qty on hand` ak `Qty owned` desann. Kou itèm yo, nan kou inite yo nan dat sa a, soti nan `Inventory on hand`.

Anlèvman 3 inite ki gen yon kou inite 6.00:

| Kont | Debi | Kredi |
|---|--:|--:|
| Anlèvman Envantè | 18.00 | |
| Envantè fizik | | 18.00 |

### Chwazi yon lòt kont

| Sitiyasyon | Kont |
|---|---|
| Echantiyon ou bay | Yon kont depans maketing |
| Machandiz ki sèvi nan biwo a | Kont depans ki koresponn lan |
| Estòk ki tounen ekipman pou biznis la | `Fixed assets, at cost`, epi apre sa aktif la |
| Machandiz pwopriyetè a pran | `Capital Accounts` → pwopriyetè a, kòm prelèvman |

## Estòk ou jwenn anplis: ajoute l nan envantè

Pafwa ou gen plis pase sa dosye ou yo di: ou konte epi ou jwenn inite anplis, yon founisè livre plis pase sa li faktire, oswa machandiz ou te retire nan envantè a reparèt. Pa gen tab pou ajoute estòk konsa. Sèvi ak yon antre jounal.

1. `Journal Entries` → `New Journal Entry`.
2. Koche `Column` → `Item` ak `Column` → `Qty`.
3. Sou premye liy lan, chwazi itèm envantè a. Kont lan vin `Inventory on hand`. Antre `Qty` ou jwenn nan epi, kòm `Debit`, valè inite sa yo.
4. Sou dezyèm liy lan, kredite menm montan an nan kont ou sèvi pou ajisteman estòk yo. Dabitid se kont kote anlèvman ou yo ale a, konsa sa kontaj yo fè w jwenn anplis ak sa yo fè w pèdi konpanse youn lòt nan yon sèl kote.

Manager pa kalkile valè a pou ou. Se ou ki chwazi l:

| Sitiyasyon | Valè pou sèvi |
|---|---|
| Inite anplis ou jwenn nan yon kontaj | Kantite × `Average cost` itèm nan kounye a. Mwayèn nan rete menm jan |
| Machandiz ou te retire anvan ki reparèt | Montan anlèvman orijinal la, pou l anile nèt |
| Yon itèm ou pa achte depi lontan | Kantite × pri yon founisè kounye a, si règ kontab ou yo pèmèt sa |

Ajoute 2 lanp nan envantè a ak yon kou mwayen 196.06:

| Kont | Debi | Kredi |
|---|--:|--:|
| Envantè fizik (Lanp tab, Kte 2) | 392.12 | |
| Anlèvman Envantè | | 392.12 |

Yon sèl antre jounal ka ajoute plizyè itèm: mete yon liy debi pou chak, ak yon sèl liy kredi pou total la.

## Konte estòk

Konte estòk ou regilyèman: omwen nan fen ane a.

1. Ajoute kolòn `Qty on hand` nan lis `Inventory Items` lan, epi klike sou `Copy to clipboard` pou kole l nan yon fèy kalkil ki sèvi kòm fèy kontaj.
2. Konte.
3. Pou chak itèm kote kontaj la **pi ba** pase chif Manager a, antre yon anlèvman pou diferans lan.
4. Pou chak itèm kote kontaj la **pi wo**, chèche konnen poukisa anvan. Dabitid se yon acha oswa yon resi machandiz ki pa t antre, oswa yon vant ki antre de fwa. Korije sa. Si ou pa jwenn okenn kòz, ajoute sa ki anplis la nan envantè a. Gade [Estòk ou jwenn anplis: ajoute l nan envantè](#stock-you-find-writing-on).
5. Lanse `Inventory Cost Correction`.

Pou antre anpil liy anlèvman yon sèl kou, sèvi ak `Batch Create`. Gade [Lis ak zouti an gwo](/customize/lists-and-bulk-tools/).
