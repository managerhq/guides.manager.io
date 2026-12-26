---
title: "Enpòte etadkont labank"
description: "Telechaje yon fichye etadkont nan labank ou, enpòte l, epi fè liy yo tounen resi ak peman ki kategorize."
sourceHash: "620e975c6a2b"
---
Olye ou tape chak resi ak chak peman, ou ka telechaje yon fichye nan labank ou epi kite Manager kreye yo. Apre sa, ou di Manager pou kisa chak te ye.

## 1. Telechaje yon fichye nan labank ou

Nan sèvis bankè sou entènèt ou, chèche «ekspòte» oswa «telechaje tranzaksyon». Chwazi youn nan fòma sa yo si labank la ofri l:

| Fòma | Ekstansyon fichye | Nòt |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fyab |
| QIF | `.qif` | Fyab |
| MT940 | `.sta`, `.swi`, `.940` | Fyab |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fyab |
| IIF | `.iif` | Fyab |
| CSV | `.csv` | Li mache si fichye a gen yon ranje tit. Gade pi ba a |

Ou pa ka enpòte etadkont an PDF.

### Si ou sèvi ak CSV

Yon fichye CSV se yon senp tablo, epi chak bank ranje pa l yon fason diferan. Men sa Manager bezwen:

- Yon premye ranje ki gen tit kolòn yo.
- Yon kolòn dat, ki rele pa egzanp ``Date`` oswa ``Transaction Date``.
- Yon kolòn montan, ki rele pa egzanp ``Amount``. Oswa de kolòn, ``Debit`` ak ``Credit``.
- Si ou vle, ``Description``, ``Payee`` ak ``Reference``.

Si fichye labank ou a gen lòt tit, louvri l nan yon pwogram fèy kalkil, chanje non tit yo, epi anrejistre l an CSV ankò.

Yon fichye CSV pa di si 03/04 se 3 avril oswa 4 mas. Manager dedwi sa apati tout dat ki nan fichye a. Yon fichye ki kouvri sèlman douz premye jou yon mwa pa ba li anyen pou l apiye sou li, kidonk verifye dat yo apre ou fin enpòte youn konsa. Sèvi ak CSV sèlman si labank ou pa ofri okenn nan lòt fòma yo.

## 2. Enpòte

1. Louvri `Bank and Cash Accounts`.
2. Klike sou `Import bank statement`.
3. Chwazi kont labank la ak fichye a. Klike sou `Next`.
4. Manager montre yon rezime: balans anvan ak balans apre, konbyen tranzaksyon ki pral enpòte, ak konbyen li rekonèt kòm deja enpòte.
5. Klike sou `Import`.

Ou ka kòmanse tou anndan yon kont: klike sou `Cleared balance` li, apre sa sou `Import bank statement`. Lè sa a kont lan deja chwazi.

Lajan ki antre tounen yon resi. Lajan ki soti tounen yon peman. Chak kreye san okenn kont, kidonk li **pa kategorize**.

Chak pote dat, deskripsyon ak referans ki sou etadkont lan, epi li make kòm pase labank nan pwòp dat li. Moun ki peye a, oswa moun yo peye a, rete vid, paske yon etadkont pa di si yon non se yon kliyan, yon founisè oswa okenn nan de yo. Mete `Paid by` oswa `Payee` ak yon règ labank, oswa lè ou modifye tranzaksyon an.

### Etadkont ki chevoche pa poze pwoblèm

Si yon liy nan fichye a gen menm dat ak menm montan ak yon tranzaksyon ki deja pase labank nan kont labank sa a, Manager konsidere l kòm deja enpòte epi li sote l. Kidonk ou ka telechaje «30 dènye jou yo» chak semèn san ou pa kreye doublon.

Menm tès sa a ka, raman, sote yon liy ki pa yon doublon. Si de tranzaksyon diferan ki gen menm montan te pase labank menm jou a epi ou te deja antre youn ladan yo alamen, Manager pa ka konnen kilès nan de yo liy fichye a ye. Verifye kantite tranzaksyon li rekonèt kòm deja enpòte anvan ou klike sou `Import`, epi konpare `Cleared balance` ak etadkont lan apre sa.

### Dat bloke

Liy ki gen yon dat ki nan [dat bloke](/accountants/lock-date/) a oswa anvan l, Manager sote yo.

## 3. Kategorize

Apre yon enpòtasyon, tab `Bank and Cash Accounts` la montre kantite yo anba `Uncategorized Receipts` ak `Uncategorized Payments`. Toutotan ou poko okipe yo, montan yo rete nan kont `Suspense` la.

Klike sou yon kantite. Manager bay lis tranzaksyon ki pa kategorize pou kont sa a.

Pou chak liy, gen twa posiblite:

| Sitiyasyon | Sa pou ou fè |
|---|---|
| Yon règ labank koresponn | Manager montre kont règ la pwopoze a. Koche ranje a |
| Okenn règ pa koresponn epi kalite tranzaksyon sa a pral tounen ankò | Kreye yon règ apati ranje a. Li deja ranpli pou ou ak deskripsyon liy lan. Gade [Règ labank](/banking/bank-rules/) |
| Yon tranzaksyon ki rive yon sèl fwa | Louvri tranzaksyon an ak `Edit` epi chwazi kont lan |

Lè ou fin koche ranje kote pwopozisyon yo bon, klike sou `Batch Update`. Manager aplike kont li pwopoze yo sou yo tout yon sèl kou.

Fè menm bagay la pou peman yo.

## 4. Okipe liy espesyal yo

Gen liy ki pa senpman revni oswa depans.

| Liy sou etadkont lan | Kijan pou kategorize l |
|---|---|
| Yon kliyan ki peye yon fakti | `Accounts receivable` → kliyan an. Kite fakti a sou otomatik, oswa chwazi l |
| Ou menm k ap peye fakti yon founisè | `Accounts payable` → founisè a |
| Yon transfè ki ale nan yon lòt kont ou oswa ki soti ladan l | `Inter Account Transfers`. Gade [Transfè ant kont](/banking/transfers/) |
| Salè ou peye | `Employee clearing account` → anplwaye a |
| Prelèvman oswa apò pwopriyetè a | `Capital Accounts` → pwopriyetè a |
| Yon sèl depo ki kouvri plizyè fakti | Modifye resi a epi ajoute yon liy pou chak fakti |

::: warning Pa anrejistre l de fwa
Si ou te deja antre yon resi alamen pou peman yon kliyan, epi menm peman sa a rive apre nan yon enpòtasyon ak yon lòt dat, w ap genyen l de fwa. Pou yon kont, swa ou antre peman yo alamen, swa ou konte sou enpòtasyon yo. Si ou fè toude, asire ou dat li pase labank la ak montan sa ou te antre alamen an menm ak etadkont lan, pou Manager rekonèt liy lan kòm deja enpòte.
:::

::: tip Enpòte evite ou tape, li pa evite ou verifye
Li tout sa ki enpòte ak fason li kategorize. Yon règ ka koresponn ak yon tranzaksyon ou pa t gen nan tèt ou lè ou t ap ekri l.
:::

## 5. Verifye balans lan

Apre ou fin kategorize, konpare `Cleared balance` kont lan ak balans fèmti ki sou etadkont labank ou. Yo dwe egal. Apre sa, anrejistre sa ofisyèlman ak yon [rekonsilyasyon bankè](/banking/reconciliation/).

## Defèt yon enpòtasyon

Si ou enpòte move fichye a oswa ou enpòte l nan move kont lan, louvri `History` anlè adwat nan biznis la epi defèt enpòtasyon an apati la. Oswa sèvi ak `Batch Delete` nan tab `Receipts` ak `Payments` yo pou retire tranzaksyon li te kreye yo.
