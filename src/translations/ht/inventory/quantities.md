---
title: "Kantite Manager swiv yo"
navTitle: "Kalite kantite"
description: "Kte nan men, Kte posede, Kte a delivre, Kte a resevwa, Kantite rezève ak rès yo. Sa chak vle di, sa ki chanje l, ak yon similatè pou eseye l."
sourceHash: "7a78d14c9cc2"
---
Pifò sistèm estòk kenbe yon sèl chif pou chak itèm: konbyen ki genyen. Manager kenbe plizyè, paske kesyon «konbyen nou genyen?» gen plis pase yon repons ki onèt.

Ann di ou te faktire yon kliyan pou 10 chèz yè, epi chèz yo toujou nan depo ou ap tann sèvis livrezon an. Konbyen chèz ou genyen? Gen dis ki kanpe la. Okenn ladan yo pa pou ou. Manager montre toude reyalite yo.

## De kesyon

**Kiyès ki mèt li?** Pwopriyete chanje ak **fakti**. Yon fakti acha fè machandiz yo vin pou ou. Yon fakti vant fè yo vin pou kliyan an. Se pwopriyete ki enterese kont ou yo: valè estòk ki nan bilan ou se valè sa ki pou ou.

**Ki kote li ye?** Kote machandiz yo ye chanje ak **resi machandiz ak nòt livrezon**. Yon resi machandiz mete machandiz sou etajè ou. Yon nòt livrezon retire yo. Dokiman sa yo pa pote okenn lajan, epi yo pa janm manyen kont ou yo.

Eka ki genyen ant de kesyon yo bay de lòt chif: machandiz ki pou ou men ki poko rive, ak machandiz ki sou etajè ou men ki pa pou ou ankò.

## Kolòn kantite yo

Nan tab `Inventory Items`, klike sou `Edit columns` pou montre yo.

| Kolòn | Sa li vle di | Kijan li kalkile |
|---|---|---|
| `Qty on hand` | Sa ki nan men ou toutbon | Machandiz ki resevwa mwens machandiz ki livre |
| `Qty to receive` | Yo faktire w, men machandiz yo poko rive | Fakti acha mwens resi machandiz |
| `Qty to deliver` | Ou faktire, men ou poko remèt machandiz yo | Fakti vant mwens nòt livrezon |
| `Qty owned` | Sa ki pou ou | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Sa ki pwomèt sou kòmann vant ki poko faktire ni livre | Soti nan kòmann vant yo |
| `Qty available` | Sa ou ta ka pwomèt yon nouvo kliyan toujou | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Sa ki sou bon kòmann ki poko faktire ni resevwa | Soti nan bon kòmann yo |
| `Qty to be available` | Sa ou pral ka vann lè tout sa ki sou wout fin rive | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Nivo estòk ou vle kenbe a | Pwen rekòmann ki fikse sou itèm nan |
| `Qty to order` | Konbyen pou achte pou tounen nan nivo ou vle a | `Qty desired` − `Qty to be available`, lè sa pi plis pase zewo |

Sa pou sonje a:

**Kte posede = Kte nan men + Kte a resevwa − Kte a delivre**

## Eseye l

Anrejistre dokiman pou yon itèm epi gade chif yo.

Egzanp lan kòmanse ak kat dokiman ak kat kantite ki pi enpòtan yo. Klike sou yon fakti acha, yon resi machandiz, yon fakti vant ak yon nòt livrezon, epi apre sa eseye yo nan yon lòt lòd: livre anvan ou faktire, oswa faktire anvan machandiz yo rive.

Lè sa fin klè, sèvi ak bouton «+ Ajoute» ki anlè egzanp lan pou mete fakti ki deplase estòk nan yon sèl etap, apre sa kòmann yo, epi rekòmann.

<div data-widget="inventory-qty"></div>

## Sa chak dokiman chanje

`q` se kantite ki sou liy lan. Yon tirè vle di pa gen chanjman.

| Dokiman | Posede | Nan men | A resevwa | A delivre | Rezève | Sou lòd |
|---|---|---|---|---|---|---|
| Bon kòmann | – | – | – | – | – | +q |
| Fakti acha | +q | – | +q | – | – | −q si li lye ak bon kòmann nan |
| Fakti acha ak `Also acts as goods receipt` | +q | +q | – | – | – | −q si li lye |
| Resi machandiz | – | +q | −q | – | – | −q si li lye epi li poko faktire |
| Nòt debi (retou bay founisè) | −q | – | −q | – | – | – |
| Nòt debi ak `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Kòmann vant | – | – | – | – | +q | – |
| Fakti vant | −q | – | – | +q | −q si li lye ak kòmann vant lan | – |
| Fakti vant ak `Also acts as delivery note` | −q | −q | – | – | −q si li lye | – |
| Nòt livrezon | – | −q | – | −q | −q si li lye epi li poko faktire | – |
| Nòt kredi (retou kliyan) | +q | – | – | −q | – | – |
| Nòt kredi ak `Also acts as delivery note` | +q | +q | – | – | – | – |
| Resi ki gen itèm nan sou yon liy (vant kach) | −q | −q | – | – | – | – |
| Peman oswa reklamasyon depans ki gen itèm nan (acha kach) | +q | +q | – | – | – | – |
| Anlèvman envantè | −q | −q | – | – | – | – |
| Transfè envantè | – | −q nan yon lye, +q nan yon lòt | – | – | – | – |
| Kòmann pwodiksyon | Itèm fini +, materyo − | Menm bagay la | – | – | – | – |

Vant kach ak acha kach deplase machandiz yo touswit: pa gen etap «a delivre» lè kliyan an soti ak machandiz yo nan men l.

### Kijan kòmann yo libere

Yon liy kòmann sispann konte kòm rezève, oswa kòm sou lòd, depi li **swa** faktire **swa** livre, sa ki rive anvan an. Apati moman sa a, kantite a swiv nan `Qty to deliver` oswa `Qty to receive`, oswa li senpleman pa la ankò.

Pou sa mache, fakti a oswa nòt livrezon an dwe lye ak kòmann nan. Li lye lè ou kreye l ak `Copy to` apati kòmann nan, oswa lè ou chwazi kòmann nan sou fòm li.

## Kaz ki deside tout bagay la

Sou yon fakti vant: `Also acts as delivery note`.
Sou yon fakti acha: `Also acts as goods receipt`.

| | Kaz la koche | Kaz la pa koche |
|---|---|---|
| Fakti vant | Machandiz yo soti nan `Qty on hand` kounye a | Machandiz yo rete nan men ou epi yo parèt nan `Qty to deliver` jiskaske ou antre yon nòt livrezon |
| Fakti acha | Machandiz yo ajoute nan `Qty on hand` kounye a | Machandiz yo parèt nan `Qty to receive` jiskaske ou antre yon resi machandiz |

Se yon chwa ou fè sou chak dokiman, se pa yon reglaj pou biznis la ni pou itèm nan. Manager pa gade si tab `Delivery Notes` oswa `Goods Receipts` aktive.

::: warning Erè envantè ki pi kouran an
Si ou pa janm koche kaz la epi ou pa janm antre nòt livrezon ni resi machandiz, `Qty on hand` rete kote l te kòmanse a, alòske `Qty to deliver` ak `Qty to receive` ap grandi san limit. `Qty owned` toujou kòrèk.

Deside ki jan ou travay, epi fikse sa nan `Form Defaults`:

- **Machandiz yo deplase ak fakti a:** koche toude kaz yo nan `Form Defaults` pou fakti vant ak fakti acha.
- **Machandiz yo deplase apa:** kite kaz yo san koche epi sèvi ak tab `Delivery Notes` ak `Goods Receipts`.
:::

## Egzanp detaye

Ou vann chèz. Pa gen anyen an estòk.

| Etap | Dokiman | Nan men | A resevwa | A delivre | Posede | Rezève | Sou lòd |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Bon kòmann pou 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Fakti acha pou 20, lye ak bon kòmann nan | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Resi machandiz pou 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Kòmann vant pou 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Fakti vant pou 8, lye ak kòmann vant lan | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Nòt livrezon pou 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Apre etap 4, `Qty available` se 12: ven sou etajè a, uit ki pwomèt. Apre etap 5, li toujou 12: ven sou etajè a, uit ki pou yon kliyan.

## Antre nan detay yo

Chak kantite se yon lyen.

| Klike sou | Pou wè |
|---|---|
| `Qty on hand` | Kantite nan chak lye envantè, epi tranzaksyon yo |
| `Qty owned` | Chak tranzaksyon itèm nan, ak yon total kimile |
| `Qty to deliver` | Ki kliyan k ap tann |
| `Qty to receive` | Ki founisè ki poko livre |
| `Qty reserved` | Kòmann vant yo |
| `Qty on order` | Bon kòmann yo |

## Rekòmann

Koche `Reorder point` sou yon itèm epi antre `Qty desired`. Ajoute kolòn `Qty to order` nan lis la. Triye sou li, epi ou gen yon lis acha ki deja konte estòk ki sou wout ak estòk ki deja pwomèt.

## Yon Kte nan men negatif

Manager kite `Qty on hand` desann anba zewo epi li montre l an wouj. Sa vle di plis soti pase sa ki antre, selon sa ou anrejistre. Kòz ki pi kouran yo: yon resi machandiz ki pa t antre, yon acha ki antre apre vant lan, oswa yon fakti acha san `Also acts as goods receipt`. Gade [Pwoblèm envantè](/inventory/troubleshooting/).
