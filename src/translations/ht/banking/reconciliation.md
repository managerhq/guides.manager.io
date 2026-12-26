---
title: "Rekonsilyasyon bankè"
description: "Pwouve liv ou dakò ak etadkont labank la, epi jwenn diferans lan lè yo pa dakò."
sourceHash: "27eb22e19144"
---
Rekonsilye vle di verifye balans ki nan Manager dakò ak balans ki sou etadkont labank ou nan menm dat la. Sa pèmèt ou dekouvri tranzaksyon ki manke, doublon, move montan ak tranzaksyon ki nan move kont. Fè l pou chak kont, chak fwa yon etadkont rive.

## Lide a

Liv ou ak dosye labank la dekri menm kont lan, ak yon sèl diferans: **moman an**. Ou anrejistre yon peman jou ou fè l la. Labank anrejistre l jou li trete l la.

Manager jere sa ak dat chak tranzaksyon pase labank (gade [Kont labank ak kont lajan kach](/banking/bank-accounts/)):

- **Balans ki pase labank nan yon dat** = tout sa labank te fin trete rive nan dat sa a. Se chif sa a ki dwe egal ak etadkont lan.
- Tranzaksyon **an atant** yo nan liv ou men yo poko sou yon etadkont.

Pratike sou egzanp ki anba a. Li kòmanse ak yon sèl erè nan liv yo. Lè ou fin korije l, sèvi ak bouton «+ Ajoute» ki anlè a pou eseye yon montan ki mal tape, epi apre sa yon chèk labank poko trete.

<div data-widget="reconciliation"></div>

## Rekonsilye yon kont

Aktive tab `Bank Reconciliations` la ak `Customize`.

1. Louvri `Bank Reconciliations` epi klike sou `New Bank Reconciliation`.
2. Antre:
   - `Date`: dat fèmti etadkont labank la.
   - `Bank account`: kont lan.
   - `Statement balance`: balans fèmti ki enprime sou etadkont lan.
3. Klike sou `Create`.

Manager konpare balans etadkont lan ak total tout tranzaksyon nan kont lan ki te pase labank nan dat sa a oswa anvan l.

| `Status` | Sa li vle di |
|---|---|
| `Reconciled` | Toude dakò. Ou fini |
| `Not reconciled` | Yo diferan. Kolòn `Discrepancy` la montre konbyen diferans lan ye |

Ou pa bezwen koche liy yo youn pa youn. Si total yo dakò nan dat etadkont lan, kont lan rekonsilye.

Klike sou `View` sou yon rekonsilyasyon pou wè kalkil la, ou ka enprime l pou achiv ou:

| Liy | Sa li vle di |
|---|---|
| `Closing balance as per bank statement` | Chif ou te antre a |
| `Pending deposit`, `Pending withdrawal` | Yon liy pou chak tranzaksyon ki te nan liv ou nan dat sa a men labank potko trete |
| `Adjusted closing balance as per bank statement` | Balans etadkont lan apre eleman an atant sa yo |
| `Closing balance as per balance sheet` | Balans kont lan nan liv ou nan dat sa a |
| `Discrepancy` | Diferans ant de dènye yo. Li zewo lè kont lan rekonsilye |

## Jwenn yon diferans

Klike sou montan `Discrepancy` a. Manager gide ou nan verifikasyon an:

1. Li montre balans fèmti ou te antre a, ak sa ki nan rekonsilyasyon ki te vin anvan l lan si genyen youn. Asire ou ou te tape yo kòrèkteman.
2. Li bay lis tranzaksyon ki an atant toujou. Verifye si youn ladan yo te rive labank toutbon anvan dat etadkont lan. Si se sa, klike sou `Edit` epi antre dat li pase labank la.
3. Li bay lis tranzaksyon ki pase labank depi rekonsilyasyon anvan an, ak bouton `New Receipt` ak `New Payment` pou liy ki manke. Mouvman nèt tranzaksyon sa yo dwe egal ak diferans ant de balans fèmti yo.

Konpare lis la ak etadkont lan.

| Sa ou jwenn | Solisyon |
|---|---|
| Yon liy sou etadkont lan ki pa nan Manager | Antre resi oswa peman ki manke a. Frè labank ak enterè se sa ki konn manke pi souvan |
| Yon tranzaksyon nan Manager ki pa sou etadkont lan | Si li poko rive labank, modifye l epi mete `Cleared` sou `On a later date` san dat, pou l an atant. Si li pa ta dwe egziste, efase l |
| Menm tranzaksyon an de fwa | Efase youn |
| Yon montan diferan | Korije montan an nan Manager |
| Bon montan, move kont | Modifye tranzaksyon an epi chwazi bon kont labank la |
| Yon dat li pase labank ki apre dat etadkont lan, oswa anvan l, alòske etadkont lan di lekontrè | Korije dat li pase labank la |

Kèk ti teknik ki itil:

- **Diferans lan egal ak montan yon sèl tranzaksyon:** tranzaksyon sa a manke oswa li la de fwa.
- **Diferans lan se de fwa montan yon tranzaksyon:** yon resi te antre kòm yon peman, oswa lekontrè.
- **Diferans lan ka divize pa 9:** de chif te chanje plas, pa egzanp 540 ki tape 450.
- **Lis la long:** Manager ofri ou antre yon balans fèmti pou yon dat ki nan mitan peryòd la. Li balans jou sa a sou etadkont ou epi antre l. Mwatye ki dakò a rekonsilye kounye a, epi ou verifye lòt mwatye a sèlman. Refè sa, epi talè konsa se kèk jou w ap gade olye yon mwa.
- **Diferans lan la depi yon etadkont ki pi ansyen:** rekonsilye dat ki pi ansyen an anvan. Avanse apati dènye dat ki te rekonsilye a.

Depi ou fin korije kòz la, eta a chanje pou l vin `Reconciled` poukont li. Ou pa bezwen modifye rekonsilyasyon an.

## Chèk ak depo ki an wout

Yon chèk ou ekri 28 jen epi labank trete 3 jiyè kòrèk nan toude kote yo:

- Nan liv ou, lajan an soti 28 jen. Deklarasyon pèt ak pwofi mwa jen an ak bilan 30 jen an gen li ladan yo.
- Sou etadkont 30 jen an, li pa parèt. Dat li pase labank se 3 jiyè, kidonk rekonsilyasyon 30 jen an kite l deyò.

Se pou sa kont lan bezwen pou `Can have pending transactions` koche: sa bay chak tranzaksyon yon dat li pase labank ki apa de pwòp dat li.

## Chak konbyen tan

Omwen chak mwa, pou chak kont labank ak chak kat kredi. Si ou enpòte etadkont chak semèn, konpare `Cleared balance` ak balans labank la pran kèk segonn chak fwa.

## Apre rekonsilyasyon an

Tab `Bank and Cash Accounts` la montre dat la nan `Last Bank Reconciliation`. Lè tout yon peryòd fin rekonsilye epi verifye, reflechi sou mete [dat bloke](/accountants/lock-date/) a.
