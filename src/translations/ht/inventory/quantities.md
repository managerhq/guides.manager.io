---
title: "Kantite Manager swiv yo"
navTitle: "Kalite kantite"
description: "Kte nan men, Kte posede, Kte a delivre, Kantite pou Facture, Kte a resevwa, Kantite rezève ak rès yo. Sa chak vle di, sa ki chanje l, ak yon similatè pou eseye l."
sourceHash: "41f0388ef16c"
---
Pifò sistèm estòk kenbe yon sèl chif pou chak itèm: konbyen ki genyen. Manager kenbe plizyè, paske kesyon «konbyen nou genyen?» gen plis pase yon repons ki onèt.

Ann di ou te faktire yon kliyan pou 10 chèz yè, epi chèz yo toujou nan depo ou ap tann sèvis livrezon an. Konbyen chèz ou genyen? Gen dis ki kanpe la. Okenn ladan yo pa pou ou. Manager montre toude reyalite yo.

## De kesyon

**Kiyès ki mèt li?** Pwopriyete chanje ak **fakti**. Yon fakti acha fè machandiz yo vin pou ou. Yon fakti vant fè yo vin pou kliyan an. Se pwopriyete ki enterese kont ou yo: valè estòk ki nan bilan ou se valè sa ki pou ou.

**Ki kote li ye?** Kote machandiz yo ye chanje ak **resi machandiz ak nòt livrezon**. Yon resi machandiz mete machandiz sou etajè ou. Yon nòt livrezon retire yo. Dokiman sa yo pa pote okenn lajan, epi yo pa janm manyen kont ou yo.

Eka ki genyen ant de kesyon yo bay de lòt chif: machandiz ki pou ou men ki poko rive, ak machandiz ki sou etajè ou men ki pa pou ou ankò.

Eka a ka mache nan lòt sans lan tou, lè machandiz yo deplase anvan fakti a: machandiz ki sou etajè ou men ki poko pou ou, ak machandiz ki soti men ki toujou pou ou. Sa bay de lòt ankò.

## Kolòn kantite yo

Nan tab `Inventory Items`, klike sou `Edit columns` pou montre yo.

| Kolòn | Sa li vle di | Kijan li kalkile |
|---|---|---|
| `Qty on hand` | Sa ki nan men ou toutbon | Machandiz ki resevwa mwens machandiz ki livre |
| `Qty to receive` | Yo faktire w, men machandiz yo poko rive | Fakti acha mwens resi machandiz |
| `Qty awaiting invoice` | Machandiz yo rive, men founisè a poko faktire w | Resi machandiz mwens fakti acha |
| `Qty to deliver` | Ou faktire, men ou poko remèt machandiz yo | Fakti vant mwens nòt livrezon |
| `Qty to invoice` | Ou remèt machandiz yo, men ou poko faktire | Nòt livrezon mwens fakti vant |
| `Qty owned` | Sa ki pou ou | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Sa ki pwomèt sou kòmann vant ki poko faktire ni livre | Soti nan kòmann vant yo |
| `Qty available` | Sa ou ta ka pwomèt yon nouvo kliyan toujou | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Sa ki sou bon kòmann ki poko faktire ni resevwa | Soti nan bon kòmann yo |
| `Qty to be available` | Sa ou pral ka vann lè tout sa ki sou wout fin rive | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Nivo estòk ou vle kenbe a | Pwen rekòmann ki fikse sou itèm nan |
| `Qty to order` | Konbyen pou achte pou tounen nan nivo ou vle a | `Qty desired` − `Qty to be available`, lè sa pi plis pase zewo |

`Qty to deliver` ak `Qty to invoice` se de bò yon sèl balans, ki kenbe pou chak kliyan: fakti vant mwens nòt livrezon. Lè yon kliyan faktire pou plis pase sa ou livre, diferans lan se `Qty to deliver`. Lè ou livre plis pase sa ou faktire, se `Qty to invoice`. Yon kliyan pa janm gen toude pou menm itèm nan.

`Qty to receive` ak `Qty awaiting invoice` mache menm jan an pou chak founisè.

Kòm balans lan kenbe pou chak kliyan ak chak founisè, youn pa anile lòt. Si ou dwe yon kliyan 10 chèz epi ou livre yon lòt 4 chèz san faktire, itèm nan montre `Qty to deliver` 10 ak `Qty to invoice` 4.

Sa pou sonje a, lè fakti a toujou vini anvan:

**Kte posede = Kte nan men + Kte a resevwa − Kte a delivre**

Vèsyon konplè a, pou lè machandiz yo deplase anvan fakti a tou:

**Kte posede = Kte nan men + Kte a resevwa − Kte an atant fakti − Kte a delivre + Kantite pou Facture**

## Eseye l

Anrejistre dokiman pou yon itèm epi gade chif yo.

Egzanp lan kòmanse ak kat dokiman ak kat kantite ki pi enpòtan yo. Klike sou yon fakti acha, yon resi machandiz, yon fakti vant ak yon nòt livrezon, epi apre sa eseye yo nan yon lòt lòd: livre anvan ou faktire, oswa resevwa machandiz anvan founisè a faktire w. `Qty to invoice` ak `Qty awaiting invoice` parèt nan egzanp lan premye fwa ou bezwen yo.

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

### Lè machandiz yo deplase anvan fakti a

Tablo ki anwo a sipoze fakti a vini anvan. Lè se machandiz yo ki deplase anvan, se lòt kantite nan pè a ki chanje:

| Dokiman | Sa ki chanje |
|---|---|
| Nòt livrezon pou machandiz ki poko faktire | `Qty to invoice` +q, epi `Qty to deliver` pa chanje |
| Fakti vant pou machandiz ki deja livre | `Qty to invoice` −q, epi `Qty to deliver` pa chanje |
| Resi machandiz pou machandiz ki poko faktire | `Qty awaiting invoice` +q, epi `Qty to receive` pa chanje |
| Fakti acha pou machandiz ki deja resevwa | `Qty awaiting invoice` −q, epi `Qty to receive` pa chanje |

Posede ak nan men chanje menm jan ak nan tablo ki anwo a.

Manager fè fakti ak mouvman yo koresponn pa kliyan ak itèm, oswa pa founisè ak itèm, se pa dokiman pa dokiman. Fakti vant lan pa bezwen nonmen nòt livrezon an, epi okenn nan yo pa bezwen lye ak yon kòmann vant.

Yon dokiman ka fè yon pati nan chak. Si yon kliyan faktire pou 6 chèz ki toujou lakay ou epi ou livre 10, `Qty to deliver` desann 6 epi `Qty to invoice` monte 4.

### Kijan kòmann yo libere

Yon liy kòmann sispann konte kòm rezève, oswa kòm sou lòd, depi li **swa** faktire **swa** livre, sa ki rive anvan an. Apati moman sa a, kantite a swiv pou kliyan an oswa founisè a, se pa pou kòmann nan, oswa li senpleman pa la ankò:

| Sa ki rive anvan | Kote kantite a ale |
|---|---|
| Fakti vant | `Qty to deliver`, jiskaske ou livre |
| Nòt livrezon | `Qty to invoice`, jiskaske ou faktire |
| Fakti acha | `Qty to receive`, jiskaske machandiz yo rive |
| Resi machandiz | `Qty awaiting invoice`, jiskaske founisè a faktire w |

Se poutèt sa youn nan de yo ase pou fini ak kòmann nan. Kèlkeswa mwatye ki rete pou vini an, gen yon kantite ki kontinye fè ou sonje l.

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

Menm vant lan, ak machandiz yo ki soti anvan. Etap 1 a 4 yo menm jan ak anwo a.

| Etap | Dokiman | Nan men | A delivre | Pou Facture | Posede | Rezève |
|---|---|--:|--:|--:|--:|--:|
| 4 | Kòmann vant pou 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Nòt livrezon pou 8, lye ak kòmann nan | 12 | 0 | 8 | 20 | 0 |
| 6 | Fakti vant pou 8 | 12 | 0 | 0 | 12 | 0 |

Apre etap 5, chèz yo soti, kòmann nan pa rezève anyen ankò, epi ou toujou posede 20: uit ki nan `Qty to invoice` yo pou ou jiskaske ou faktire yo.

## Antre nan detay yo

Chak kantite se yon lyen.

| Klike sou | Pou wè |
|---|---|
| `Qty on hand` | Kantite nan chak lye envantè, epi tranzaksyon yo |
| `Qty owned` | Chak tranzaksyon itèm nan, ak yon total kimile |
| `Qty to deliver` | Ki kliyan k ap tann |
| `Qty to invoice` | Ki kliyan ki gen machandiz ou poko faktire |
| `Qty to receive` | Ki founisè ki poko livre |
| `Qty awaiting invoice` | Ki founisè ki poko faktire w |
| `Qty reserved` | Kòmann vant yo |
| `Qty on order` | Bon kòmann yo |

## Rekòmann

Koche `Reorder point` sou yon itèm epi antre `Qty desired`. Ajoute kolòn `Qty to order` nan lis la. Triye sou li, epi ou gen yon lis acha ki deja konte estòk ki sou wout ak estòk ki deja pwomèt.

## Poukisa li mache konsa

Gen twa chwa nan fason Manager konte ki merite ou konnen rezon yo.

### Yon kòmann bezwen youn sèlman nan de yo

Li ka sanble yon kòmann ta dwe rete louvri jiskaske li ni faktire ni livre. Manager lage l apre premye nan de yo, pou rezon sa yo:

- **Se pa tout moun ki sèvi ak toude dokiman yo.** Si ou koche `Also acts as delivery note`, oswa ou pa swiv livrezon ditou, yon règ ki ta tann toude ta kite chak kòmann louvri pou tout tan.
- **Se yon sèl dokiman ki dwe lye ak kòmann nan.** Dezyèm mwatye a jwenn pa kliyan ak itèm, kidonk li konte menm si pèsonn pa t chwazi kòmann nan sou li.
- **Anyen pa pèdi.** Mwatye ki rete pou vini an pa bliye, li deplase: nan `Qty to deliver` oswa `Qty to invoice` pou yon vant, nan `Qty to receive` oswa `Qty awaiting invoice` pou yon acha. Chif sa yo rete jiskaske dezyèm dokiman an antre.

Kidonk yon kòmann reponn yon sèl kesyon: èske gen yon bagay sou li pèsonn poko aji sou li? Sa ou dwe yon kliyan toujou, oswa sa yon kliyan dwe ou toujou, se yon kesyon sou kliyan an, epi se la Manager reponn li.

### Fakti ak livrezon koresponn pa itèm, se pa youn pa youn

Dis chèz menm kalite ka ranplase youn lòt. Si ou livre yon kliyan 10 nan twa vwayaj epi ou faktire yo yon sèl fwa nan fen mwa a, li pa enpòtan ki liy fakti ki kouvri ki vwayaj: 10 ki livre ak 10 ki faktire pa kite anyen an sispann.

Se poutèt sa yon fakti vant pa bezwen nonmen nòt livrezon li yo, e se poutèt sa faktire an gwo pou anpil ti livrezon mache san etap anplis.

### Chak kliyan ak chak founisè konte apa

Machandiz ou dwe yon kliyan pa kouvri ak machandiz ou livre yon lòt moun. Si yo te adisyone toude ansanm, 10 chèz ou dwe yon kliyan toujou ak 10 ki livre san fakti bay yon lòt ta parèt kòm anyen pou fè, alòske gen de bagay pou fè. Se menm bagay la pou founisè yo.

## Yon Kte nan men negatif

Manager kite `Qty on hand` desann anba zewo epi li montre l an wouj. Sa vle di plis soti pase sa ki antre, selon sa ou anrejistre. Kòz ki pi kouran yo: yon resi machandiz ki pa t antre, yon acha ki antre apre vant lan, oswa yon fakti acha san `Also acts as goods receipt`. Gade [Pwoblèm envantè](/inventory/troubleshooting/).
