---
title: "Sa chak tranzaksyon pase nan kont yo"
description: "Referans: debi ak kredi Manager tire nan chak kalite dokiman, ansanm ak efè taks, envantè ak deviz etranje."
sourceHash: "68c539744401"
---
Manager konsève dokiman epi li tire gran liv la nan yo. Paj sa a bay lis ekriti chak dokiman pase. Sèvi avè l pou prevwa efè yon dokiman, pou eksplike yon chif, oswa lè w ap ekri yon lojisyèl ki kreye dokiman atravè [API](/admin/api/) a.

Konvansyon:

- **Dr** vle di debi, **Cr** vle di kredi.
- Ekriti yo pote dat dokiman an, sof si yo di yon lòt bagay.
- «Kont liy lan» vle di kont ou chwazi sou liy lan, oswa kont itèm ki sou liy lan enplike.
- Kont kontwòl yo toujou resevwa ekriti ansanm ak sou-kont yo: kliyan an, founisè a, anplwaye a, aktif la, elatriye.
- Montan yo konvèti nan deviz prensipal la ak to chanj dokiman an.

## Dokiman ki pa pase okenn ekriti

Dokiman sa yo anrejistre entansyon oswa mouvman fizik. Yo pa janm chanje balans yon kont.

| Dokiman | Efè |
|---|---|
| Pwofòma vant, pwofòma acha | Okenn |
| Kòmann vant | `Qty reserved` |
| Bon kòmann | `Qty on order` |
| Nòt livrezon | `Qty on hand` desann. `Qty to deliver` desann, oswa `Qty to invoice` monte si machandiz yo poko faktire |
| Resi machandiz | `Qty on hand` monte. `Qty to receive` desann, oswa `Qty awaiting invoice` monte si machandiz yo poko faktire |
| Transfè envantè | `Qty on hand` deplase ant lye yo |

Gade [Kantite Manager swiv yo](/inventory/quantities/).

## Labank ak lajan kach

### Resi

| | Kont |
|---|---|
| Dr | Kont labank oswa kont lajan kach la (anndan `Cash & cash equivalents`), pou total la |
| Cr | Kont liy lan, pou montan nèt chak liy |
| Cr | Kont kòd taks la (nòmalman `Tax payable`), pou taks sou chak liy |

Lòt efè:

- Yon liy ki gen yon itèm envantè se yon vant kach: li pase tou pè ekriti kou vant ki parèt anba Fakti vant lan, epi li diminye `Qty on hand` ak `Qty owned`.
- Yon liy ki pa gen kont pase nan `Suspense`.
- Ak `Fixed total`, nenpòt diferans ant total la ak liy yo pase nan `Suspense`.

### Peman

| | Kont |
|---|---|
| Dr | Kont liy lan, pou montan nèt chak liy |
| Dr | Kont kòd taks la, pou taks sou chak liy |
| Cr | Kont labank oswa kont lajan kach la, pou total la |

Yon liy ki gen yon itèm envantè debite `Inventory on hand` epi li ogmante `Qty on hand` ak `Qty owned`.

### Transfè ant kont

| | Kont |
|---|---|
| Dr | Kont labank ki resevwa lajan an |
| Cr | Kont labank lajan an soti ladan l |

De kont labank yo resevwa ekriti yo dirèkteman. Kont `Inter Account Transfers` sèvi sèlman lè yon transfè anrejistre kòm yon peman ak yon resi separe, chak pase sou li: gade [Transfè ant kont](/banking/transfers/).

### Rekonsilyasyon bankè

Li pa pase okenn ekriti. Li konpare balans yon etadkont ak tranzaksyon labank deja trete.

## Vant

### Fakti vant

| | Kont |
|---|---|
| Dr | `Accounts receivable` (kliyan an, fakti sa a), pou total la |
| Cr | Kont liy lan, pou montan nèt chak liy. Pou yon itèm envantè: `Inventory - sales`, oswa kont revni pèsonalize itèm nan |
| Cr | Kont kòd taks la, pou taks la |

Pou chak liy ki gen yon itèm envantè, anplis:

| | Kont | Montan |
|---|---|---|
| Dr | `Inventory - cost`, oswa kont depans pèsonalize itèm nan | Kantite × kou inite itèm nan nan dat fakti a |
| Cr | `Inventory on hand` | Menm montan an |

Opsyon:

| Opsyon | Ekriti |
|---|---|
| `Rounding` | Diferans awondisman an pase nan `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (kliyan an), Cr `Accounts receivable`, pou montan ki retni an |

Kantite: `Qty owned` desann. `Qty to deliver` monte, oswa `Qty on hand` desann si `Also acts as delivery note` koche. Si machandiz yo te livre anvan fakti a, `Qty to invoice` desann epi `Qty to deliver` pa chanje.

### Nòt kredi

Se kontrè yon fakti vant.

| | Kont |
|---|---|
| Dr | Kont liy lan, montan nèt |
| Dr | Kont kòd taks la, taks |
| Cr | `Accounts receivable` (kliyan an; fakti ou chwazi a, oswa youn Manager matche otomatikman) |

Pou itèm envantè: Dr `Inventory on hand`, Cr `Inventory - cost`, ak kou inite nan dat nòt kredi a.

### Frè peman an reta

| | Kont |
|---|---|
| Dr | `Accounts receivable` (kliyan an, fakti a) |
| Cr | `Late payment fees` |

### Tan faktirab

| Ki lè | Dr | Cr |
|---|---|---|
| Lè li antre | `Billable time` (kliyan an) | `Billable time - movement` |
| Lè li faktire, nan dat fakti a | `Billable time - movement` | `Billable time` (kliyan an) |
| | (epi liy fakti a kredite `Billable time - invoiced`) | |
| Lè li radye, nan dat radyasyon an | `Billable time - movement` | `Billable time` (kliyan an) |

### Resi retansyon taks

| | Kont |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (kliyan an) |

## Acha

### Fakti acha

| | Kont |
|---|---|
| Dr | Kont liy lan, montan nèt. Pou yon itèm envantè: `Inventory on hand` |
| Dr | Kont kòd taks la, taks |
| Cr | `Accounts payable` (founisè a, fakti sa a), pou total la |

Opsyon:

| Opsyon | Ekriti |
|---|---|
| `Freight-in` | Montan frè transpò a ajoute sou liy envantè yo, an pwopòsyon ak valè yo |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (founisè a) |

Kantite: `Qty owned` monte. `Qty to receive` monte, oswa `Qty on hand` monte si `Also acts as goods receipt` koche. Si machandiz yo te resevwa anvan fakti a, `Qty awaiting invoice` desann epi `Qty to receive` pa chanje.

### Nòt debi

Se kontrè yon fakti acha: Dr `Accounts payable`; Cr kont liy lan oswa `Inventory on hand`; Cr taks.

### Reklamasyon depans

| | Kont |
|---|---|
| Dr | Kont liy lan, montan nèt |
| Dr | Kont kòd taks la, taks |
| Cr | Sa depann de `Paid by`: yon anplwaye → `Employee clearing account`; yon kont kapital → `Capital Accounts`; yon peyè reklamasyon depans → `Expense claims` |

## Pewòl

### Souch pewòl

| | Kont | Montan |
|---|---|---|
| Dr | Kont depans chak itèm salè | Salè |
| Cr | Kont chak itèm dediksyon | Dediksyon |
| Cr | `Employee clearing account` (anplwaye a) | Salè nèt = salè − dediksyon |
| Dr | Kont depans chak itèm kontribisyon | Kontribisyon |
| Cr | Kont pasif chak itèm kontribisyon | Kontribisyon |

## Aktif

### Antre depresyasyon

| | Kont |
|---|---|
| Dr | `Fixed assets - depreciation`, oswa kont depans pèsonalize aktif la |
| Cr | `Fixed assets, accumulated depreciation` (aktif la) |

### Antre amòtisman

| | Kont |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (aktif la) |

### Likidasyon yon imobilizasyon oswa yon aktif entanjib

Se pa yon dokiman: li fèt lè ou koche kaz likidasyon an sou aktif la. Nan dat likidasyon an:

| | Kont | Montan |
|---|---|---|
| Dr | Depresyasyon akimile (aktif la) | Depresyasyon akimile |
| Dr | `Fixed assets - loss on disposal`, oswa kont ou chwazi a | Valè kontab |
| Cr | `Fixed assets, at cost` (aktif la) | Kou |

Lajan vant ou anrejistre sou kou aktif la, ak yon dat ki nan dat likidasyon an oswa anvan li, diminye montan ki ale nan pèt sou likidasyon. Gade [Imobilizasyon ak depresyasyon](/assets/fixed-assets/).

## Envantè

### Anlèvman envantè

| | Kont | Montan |
|---|---|---|
| Dr | Kont radyasyon ou chwazi a (pa defo: kont depans Anlèvman Envantè) | Kantite × kou inite nan dat sa a |
| Cr | `Inventory on hand` | Menm montan an |

### Kòmann pwodiksyon

| | Kont | Montan |
|---|---|---|
| Cr | `Inventory on hand`, pou chak materyo | Kantite × kou inite |
| Cr | Chak kont kou non-envantè ou ajoute | Montan ou antre a |
| Dr | `Inventory on hand`, pou itèm fini an | Total sa ki anwo yo |

### Kou inite

Chak «kou inite» ki anwo a se antre itèm nan genyen nan `Settings` → `Inventory Unit Costs` ak dat ki pi resan ki nan dat tranzaksyon an oswa anvan li. Si pa gen antre, kou a se zewo. Gade [Kalkil kou envantè](/inventory/costing/).

## Antre jounal

Egzakteman debi ak kredi ou antre yo, plis liy taks kote yon kòd taks sèvi. Si antre a pa ekilibre, diferans lan pase nan `Suspense`.

## Balans douvèti

Chak balans douvèti pase nan pwòp kont li epi li pran kontrepati li nan `Retained earnings`. Balans douvèti yo vini anvan tout tranzaksyon ki gen dat. Gade [Balans douvèti](/accountants/starting-balances/).

## Taks

| Sou liy lan | Ekriti |
|---|---|
| Montan san taks | Montan nèt la nan kont liy lan; taks la ajoute epi li pase nan kont kòd taks la |
| Montan ak taks ladan l | Taks = montan ÷ (100 + to) × to, ki retire nan montan an; rès la nan kont liy lan |
| Kòd `Reverse charged` | Taks la pase de fwa, kòm yon debi ak yon kredi, ki bay zewo ansanm |
| Kòd `Pass-through (100%)` | Tout montan liy lan nan kont kòd taks la |
| Yon kòd ki gen plizyè to | Chak konpozan nan pwòp kont li |

## Ekriti Manager ajoute lè l ap fè rapò

Ekriti sa yo pa konsève epi yo pa mare ak yon dokiman. Manager kalkile yo chak fwa yon rapò lanse.

| Ekriti | Sa li fè | Gade |
|---|---|---|
| Pwofi nan kapital pwòp | Chak ekriti nan yon kont revni oswa depans konte tou nan `Retained earnings` sou bilan an | [Fen ane](/accountants/year-end/) |
| Reevalyasyon deviz etranje | Li rekalkile chak balans an deviz etranje ak dènye to ki nan dat rapò a oswa anvan li; diferans lan ale nan `Foreign exchange gains (losses)` | [Pwofi ak pèt sou chanj](/currencies/gains-and-losses/) |
| Reevalyasyon envestisman | Li rekalkile chak envestisman kòm kantite × dènye pri mache; diferans lan ale nan `Investment gains (losses)` | [Envestisman](/assets/investments/) |
| Envantè negatif | Li deplase valè itèm ki gen kantite posede zewo oswa negatif soti nan `Inventory on hand` pou ale nan `Negative inventory clearing` | [Pwoblèm envantè](/inventory/troubleshooting/) |
| Matche fakti otomatikman | Li aplike resi, peman ak kredi ki pa nonmen okenn fakti sou fakti yo, nan lòd dat echeyans yo | [Resevwa peman](/sales/getting-paid/) |
| Baz trezori | Lè yon rapò sèvi ak `Cash basis`: li retire pati ki poko peye nan revni, depans ak taks chak fakti | [Pwofi se pa lajan kach](/concepts/profit-vs-cash/) |
| Prè ant divizyon | Li ekilibre chak divizyon lè yon tranzaksyon touche plizyè divizyon | [Divizyon ak pwojè](/accountants/divisions-and-projects/) |
