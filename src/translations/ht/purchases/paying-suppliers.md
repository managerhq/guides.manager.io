---
title: "Peye founisè"
description: "Anrejistre peman fakti founisè yo, peman an pati, peman davans ak konpansasyon."
sourceHash: "f6985db32757"
---
Lè ou peye fakti yon founisè, ou anrejistre yon peman sou `Accounts payable`. Depans lan te deja konte lè ou te antre fakti acha a, kidonk peman an pa dwe ale sou yon kont depans ankò.

## Fason rapid la

1. Louvri fakti acha a ak `View`.
2. Klike sou `Copy to` → `New Payment`.
3. Manager ranpli founisè a, kont lan, fakti a ak balans ki rete pou peye a. Mete `Date` la epi chwazi kont lan nan `Paid from`.
4. Klike sou `Create`.

## Fason long lan

Sou yon nouvo peman:

1. `Payee`: `Supplier`, epi chwazi founisè a.
2. Sou liy lan, `Account`: `Accounts payable`. Apre sa chwazi `Supplier` la, ak `Invoice` la oswa kite li sou `Automatic`.
3. Antre montan an.

## Sa li fè

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a peye (founisè a) | 550.00 | |
| Lajan ak ekivalan lajan (kont labank lan) | | 550.00 |

## Plizyè fakti nan yon sèl peman

Ajoute yon liy pou chak fakti, oswa sèvi ak yon sèl liy ak `Invoice` sou `Automatic`. Alokasyon otomatik la mache menm jan ak pou kliyan yo: lajan an ale sou fakti founisè a ki poko peye, nan lòd dat echeyans yo. Gade [Resevwa peman](/sales/getting-paid/) pou règ la ak yon egzanp ou ka eseye.

Pou peye tout sa ou dwe yon founisè, ak chak fakti endike: louvri `Reports` → `Supplier Statements (Unpaid Invoices)`, afiche etadkont founisè a epi klike sou `Copy to` → `New Payment`. Peman an gen yon liy pou chak fakti ki poko peye. Retire liy ou p ap peye yo, chwazi kont lan nan `Paid from` epi klike sou `Create`.

## Peman an pati

Antre sa ou te peye a. Fakti a kenbe yon `Balance due` pou rès la.

## Peye davans

Gen founisè ki mande yon depo anvan yo livre.

1. Anrejistre yon peman sou `Accounts payable` → founisè a, san fakti.
2. Eta founisè a vin `Overpaid`: li dwe ou machandiz oswa lajan an.
3. Lè fakti li a rive epi ou antre li, depo a aplike sou li otomatikman.

Sou depo a:

- Pa chwazi yon `Item`, menm si depo a se pou estòk. Anyen poko achte. Se fakti acha a ki anrejistre machandiz yo.
- Kite `Tax Code` vid, sof si règ taks ou yo konsidere depo a menm kòm taksab. Mande kontab ou si ou pa sèten.

Menm tretman sa a bon pou yon depo nan yon otèl, yon peman davans bay yon konpayi sèvis piblik, oswa yon kosyon yon lokatè peye yon pwopriyetè kay, depi founisè a ap faktire ou pita. Se sèlman yon fakti acha ki ka konsome depo a. Yon senp peman sou yon kont depans kite li rete la.

## Rabè pou peman bonè

Yon founisè ofri 5% rabè si ou peye nan 10 jou. Ou pran li. Rabè a se yon rediksyon nan pri a, epi fòk ou fè Manager konnen sa, sinon fakti a rete ak 5% ki pa peye.

Yon fakti pou 300.00 plis 10% taks fè 330.00. Ou peye 313.50. Rabè a se 16.50.

**Ak yon nòt debi.** Antre yon [nòt debi](/purchases/debit-notes/) pou founisè a, ak fakti a chwazi nan `Purchase Invoice`:

- Liy: menm kont depans ak fakti a, oswa yon kont apa tankou «Rabè nou resevwa» si ou vle wè konbyen ou ekonomize. `Unit price` 16.50, menm `Tax Code` la, epi `Amounts are tax inclusive` koche.

Balans fakti a desann a 313.50. Peye sa.

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a peye (founisè a) | 16.50 | |
| Kont depans lan | | 15.00 |
| Taks peyab | | 1.50 |

**San nòt debi.** Mete rabè a sou peman an menm, kòm yon dezyèm liy ak yon montan negatif:

| Liy | Kont | Taks Kòd | Montan |
|---|---|---|--:|
| 1 | `Accounts payable` → founisè a → fakti a | | 330.00 |
| 2 | Kont depans lan | 10% | −16.50 |

Total peman an se 313.50, fakti a peye nèt, epi ekriti yo se menm.

Si fakti a te gen liy ak to taks diferan, sèvi ak yon liy rabè pou chak to.

::: warning Èske rabè a diminye taks la?
Nan pifò kote, yon rabè pou peman bonè bese pri a, kidonk li bese taks ou ka reklame a tou, jan sa parèt pi wo a. Nan kèk kote, li pa bese li. Lè sa a, pa mete kòd taks sou liy rabè a. Verifye règ ki aplike lakay ou.
:::

## Yon founisè ba ou yon kredi

Si founisè a diminye sa ou dwe a, antre yon [nòt debi](/purchases/debit-notes/). Si li voye lajan tounen, anrejistre yon resi ki soti nan founisè a sou `Accounts payable`.

## Konpansasyon ak balans yon kliyan

Lè menm pati a se kliyan ak founisè an menm tan epi nou dakò pou konpanse de balans yo youn ak lòt, sèvi ak yon antre jounal:

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a peye → founisè a | 300.00 | |
| Kont a resevwa → kliyan an | | 300.00 |

## Planifye sa pou ou peye

`Reports` → `Aged Payables` montre fakti ki poko peye yo selon laj yo. Nan tab `Purchase Invoices` la, klase pa `Due date` oswa `Days overdue`.

## Peman ki rive nan yon enpòtasyon labank

Si ou peye apati labank sou entènèt epi ou enpòte etadkont lan, peman an rive san kategori. Klase li sou `Accounts payable` → founisè a. Yon [règ labank](/banking/bank-rules/) ka fè sa pou founisè ou peye regilyèman.
