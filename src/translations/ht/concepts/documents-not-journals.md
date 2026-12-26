---
title: "Kijan Manager kenbe liv kontab yo pou ou"
navTitle: "Kijan Manager kenbe liv yo"
description: "Ou anrejistre sa ki pase a kòm yon resi, yon peman oswa yon fakti. Manager transfòme l an pati doub. Men kijan de bagay sa yo konekte."
sourceHash: "1e9c951303ec"
---
Ansyen sistèm kontablite yo, ak pifò liv lekòl, kòmanse ak jounal la: ou ekri yon ekriti, apre sa ou pase l nan gran liv la. Manager travay nan sans kontrè. Ou anrejistre **sa ki pase a**, ak kalite dokiman yon biznis genyen deja, epi Manager tire ekriti a ladan l.

## Ou anrejistre dokiman

| Sa ki pase | Sa ou antre nan Manager | Tab |
|---|---|---|
| Lajan rive nan yon kont labank oswa kont lajan kach | Yon resi | `Receipts` |
| Lajan soti nan yon kont labank oswa kont lajan kach | Yon peman | `Payments` |
| Ou deplase lajan ant pwòp kont ou yo | Yon transfè ant kont | `Inter Account Transfers` |
| Ou faktire yon kliyan ki pral peye pita | Yon fakti vant | `Sales Invoices` |
| Yon founisè faktire ou epi ou pral peye pita | Yon fakti acha | `Purchase Invoices` |
| Ou ranbouse yon kliyan oswa ou redui sa li dwe | Yon nòt kredi | `Credit Notes` |
| Yon founisè redui sa ou dwe | Yon nòt debi | `Debit Notes` |
| Yon moun peye yon depans biznis la ak lajan pòch li | Yon reklamasyon depans | `Expense Claims` |
| Ou kalkile salè yon anplwaye | Yon souch pewòl | `Payslips` |
| Nenpòt bagay ki pa antre okenn lòt kote | Yon antre jounal | `Journal Entries` |

Chak tab aktive sèlman lè ou bezwen l. Yon biznis ki vann kach epi ki pa gen estòk ka sèvi ak `Bank and Cash Accounts`, `Receipts` ak `Payments`, san anyen ankò. Gade [Chwazi tab ou yo](/start/tabs/).

## Manager fè ekriti yo

Chak dokiman gen yon modèl fiks. Men kèk egzanp, chak pou yon montan 100 san taks:

**Yon peman pou lwaye apati kont labank lan**

| Kont | Debi | Kredi |
|---|--:|--:|
| Lwaye | 100.00 | |
| Lajan ak ekivalan lajan | | 100.00 |

**Yon fakti vant pou konsiltasyon**

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa | 100.00 | |
| Revni konsiltasyon | | 100.00 |

**Yon resi nan men kliyan sa a, ki peye fakti a**

| Kont | Debi | Kredi |
|---|--:|--:|
| Lajan ak ekivalan lajan | 100.00 | |
| Kont a resevwa | | 100.00 |

Sou dokiman yo, ou te chwazi sèlman «ki kont labank», «ki kliyan» ak «ki kont revni oswa kont depans». Lòt bò a te soti nan kalite dokiman an menm.

Lis konplè a nan [Sa chak tranzaksyon pase nan kont yo](/reference/postings/).

## Gran liv la toujou ajou

Manager pa estoke ekriti gran liv. Li kalkile yo apati dokiman ou yo chak fwa li montre yon chif. Sa bay twa bagay ki itil:

- **Pa gen etap pou «pase» ekriti.** Yon dokiman afekte rapò yo lamenm ou anrejistre l.
- **Modifye korije tout bagay.** Si ou chanje montan, dat oswa kont sou yon ansyen fakti, tout rapò yo reflete chanjman an. Pa gen anyen pou anile epi antre ankò.
- **Efase retire l tout bon.** Yon dokiman ou efase pa kite okenn tras nan kont yo.

Se poutèt libète sa a Manager gen tou yon [dat bloke](/accountants/lock-date/): depi yon peryòd definitif, ou bloke l pou pèsonn pa chanje l san l pa fè espre.

## Gade ekriti ki dèyè nenpòt chif

Nan tab `Summary`, chak balans se yon lyen. Klike sou chif ki bò kote `Accounts receivable` epi Manager montre kiyès ki dwe lajan an. Klike sou balans yon kliyan epi li montre lis fakti ak resi ki fòme l. Klike sou chif ki bò kote yon kont depans epi ou wè tout tranzaksyon ki ladan l, ak kolòn `Debit` ak `Credit`.

Lè yon chif sanble pa bon, men kijan pou ou jwenn poukisa: klike sou li, epi kontinye klike jouk ou rive nan dokiman an.

## Kont ou pa janm bezwen kreye

Gen kont ki parèt poukont yo lè ou kòmanse sèvi ak yon fonksyon:

| Lè ou ajoute | Manager ajoute kont |
|---|---|
| Yon kont labank oswa kont lajan kach | `Cash & cash equivalents` |
| Yon kliyan | `Accounts receivable` |
| Yon founisè | `Accounts payable` |
| Yon itèm envantè | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Yon anplwaye | `Employee clearing account` |
| Yon imobilizasyon | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Yon kòd taks | `Tax payable` |

Chak ladan yo se yon sèl liy sou bilan an ki fè total anpil ti balans. `Accounts receivable` se total tout kliyan yo dwe; montan pou chak kliyan nan tab `Customers`. Kontab yo rele kont sa yo **kont kontwòl**. Ou ka chanje non yo, epi ou ka divize yo, men ou pa ka efase yo toutotan fonksyon an ap sèvi. Plis detay nan [Kont kontwòl](/accountants/control-accounts/).

Kont revni ak kont depans yo, se ou ki pou òganize yo jan ou vle. Gade [Plan kontab](/accountants/chart-of-accounts/).

## Lè Manager pa konnen ki kote pou l mete yon bagay

Si ou anrejistre yon liy san ou pa chwazi yon kont, montan an ale nan yon kont ki rele `Suspense`. Li parèt nan tab `Summary` sèlman lè li gen yon bagay ladan l. Konsidere l kòm yon lis bagay pou fè: klike sou balans lan, louvri chak tranzaksyon epi chwazi bon kont lan. Liv kontab ki fini pa gen okenn balans nan `Suspense`. Gade [Kont An atant lan](/accountants/suspense/).
