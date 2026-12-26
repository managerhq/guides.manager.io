---
title: "Kont labank ak kont lajan kach"
description: "Ajoute kont labank ou yo, kès ou yo ak kat kredi ou yo, epi konprann balans Manager montre pou chak."
sourceHash: "cf1b30d7cb99"
---
Nan Manager, yon kont labank oswa yon kont lajan kach se nenpòt kote biznis la kenbe lajan: yon kont kouran, yon kont epay, yon kès, yon ti kès, yon sèvis peman tankou PayPal, oswa yon kat kredi. Manager trete yo tout menm jan.

Si ou poko fè sa, aktive tab `Bank and Cash Accounts` la ak `Customize`.

## Ajoute yon kont

1. Louvri `Bank and Cash Accounts` epi klike sou `New Bank or Cash Account`.
2. Ranpli fòm nan epi klike sou `Create`.

| Chan | Sa pou ou antre |
|---|---|
| `Name` | Non ou bay kont lan, pa egzanp «Kont biznis ANZ» oswa «Kès boutik la» |
| `Code` | Yon kòd kout, si ou vle |
| `Currency` | Li parèt sèlman si ou gen deviz etranje. Kite l vid pou deviz prensipal ou |
| `Division` | Li parèt sèlman si ou sèvi ak divizyon |
| `Control account` | Li parèt sèlman si ou te kreye kont kontwòl pèsonalize pou kont labank. Sèvi ak li pou montre yon kat kredi kòm yon pasif: gade [Kont kontwòl](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | Koche l pou anrejistre IBAN nan |
| `Can have pending transactions` | Koche l pou kont kote yon peman ka anrejistre anvan labank trete l. Gen eksplikasyon pi ba a |
| `Credit limit` | Koche l pou anrejistre limit yon dekouvè oswa limit yon kat |
| `Inactive` | Li kache yon kont ki fèmen pou l pa parèt nan lis yo |

Yon nouvo kont gen yon balans zewo. Pou antre lajan ki te deja ladan l, ale nan `Settings` → `Starting Balances` → `Bank and Cash Accounts`. Gade [Balans douvèti](/accountants/starting-balances/).

::: note Ajoute sèlman kont ki pou biznis la
Pa ajoute yon kont labank pèsonèl oswa yon kat pèsonèl ou sèvi pou biznis la sèlman detanzantan. Pito ou anrejistre sa ou te achte avè l la kòm yon [reklamasyon depans](/purchases/expense-claims/).
:::

Lè ou ajoute premye kont ou, sa kreye de kont nan plan kontab ou: `Cash & cash equivalents`, ki fè total tout kont labank ak kont lajan kach ou yo nan bilan an, ak `Inter Account Transfers`, ki eksplike nan [Transfè ant kont](/banking/transfers/).

## Lajan ki antre, lajan ki soti

Gen twa tab ki anrejistre mouvman nan yon kont labank oswa yon kont lajan kach:

| Tab | Sa li anrejistre |
|---|---|
| `Receipts` | Lajan ou resevwa |
| `Payments` | Lajan ou peye |
| `Inter Account Transfers` | Lajan ki soti nan youn nan kont ou yo pou ale nan yon lòt |

Gade [Resi ak peman](/banking/receipts-and-payments/).

## Kolòn yo

| Kolòn | Sa li vle di |
|---|---|
| `Uncategorized Receipts`, `Uncategorized Payments` | Tranzaksyon ou enpòte ki poko gen yon kont. Klike sou chif la pou okipe yo |
| `Cleared balance` | Total tranzaksyon labank fin trete. Li dwe menm ak etadkont labank ou |
| `Pending deposits` | Lajan ou anrejistre kòm resevwa men labank poko trete |
| `Pending withdrawals` | Peman ou anrejistre men labank poko trete |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`. Se sa kont lan ap genyen lè tout bagay fin pase. Se balans sa a ki nan liv ou |
| `Last Bank Reconciliation` | Dat dènye rekonsilyasyon ki fèt pou kont lan |

Sèvi ak `Edit columns` pou chwazi kilès ki parèt.

## An atant ak pase labank

Gen tranzaksyon ki pran tan. Ou ekri yon chèk le 28 epi founisè a depoze l le 4. Ou resevwa peman pa kat vandredi epi lajan an rive nan kont ou lendi.

Si `Can have pending transactions` koche sou kont lan, chak resi, chak peman ak chak transfè pou kont sa a gen yon chan `Cleared`, ki di ki lè tranzaksyon an pase labank:

| Chwa | Sa li vle di |
|---|---|
| `On the same date` | Labank trete l nan dat tranzaksyon an menm |
| `On a later date` | Antre dat li parèt sou etadkont labank la. Kite dat la vid toutotan w ap tann toujou: lè sa a tranzaksyon an `Pending` |

Nan liv ou, tranzaksyon an konte apati pwòp dat li. Pou konpare ak etadkont labank la, li konte apati dat li pase labank. Se diferans sa a ki fè [rekonsilyasyon bankè](/banking/reconciliation/) mache.

Pou yon kès, kite `Can have pending transactions` san koche. Lajan kach pa janm an atant. Ou ka kite l san koche tou pou yon kont labank ou ranpli sèlman lè ou enpòte etadkont: tranzaksyon ou enpòte toujou pase labank nan pwòp dat yo.

### Lè yon tranzaksyon an atant pase labank

Nan tab `Bank and Cash Accounts` la, klike sou chif ki anba `Pending deposits` oswa `Pending withdrawals` pou kont lan. Manager bay lis tranzaksyon k ap tann toujou yo. Klike sou `Edit` sou sa ki rive labank la epi antre dat ki sou etadkont lan.

## Kont lajan kach

Kreye yon kont lajan kach pou chak kote ou kenbe lajan kach nan men: «Kès boutik la», «Ti kès». Anrejistre lavant kach yo kòm resi nan kès la, epi lè ou depoze lajan kès la labank, anrejistre sa kòm yon transfè ant kont, soti nan kès la pou ale nan kont labank la.

Konte lajan kach la regilyèman epi konpare l ak balans ki nan Manager. Si yo diferan, anrejistre yon peman (lajan kach manke) oswa yon resi (lajan kach anplis) sou yon kont tankou «Diferans kès».

## Kat kredi

Yon kat kredi ki pou biznis la se yon kont labank ki gen yon balans negatif. Acha yo se peman ki soti nan kat la, kidonk balans lan desann. Ranbousman ak peman bòdwo kat la fè l remonte.

1. Ajoute kat la kòm yon kont labank. Koche `Credit limit` pou anrejistre limit kat la.
2. Anrejistre chak acha kòm yon peman ki soti nan kat la.
3. Anrejistre peman bòdwo kat la kòm yon transfè ant kont, soti nan kont labank ou pou ale nan kat la.

Si ou te deja dwe lajan sou kat la lè ou te kòmanse sèvi ak Manager, antre balans douvèti li kòm yon montan negatif.

Ou ka montre kat la nan bilan an de fason. Toude kòrèk.

| Kote kat la parèt | Kijan | Li bon pou |
|---|---|---|
| Anndan `Cash & cash equivalents`, kote li diminye l | Pa fè anyen. Se konsa sa ye pa defo | Wè yon sèl kou konbyen lajan ki rete ou apre ou fin peye kat la |
| Kòm yon pasif | Kreye yon kont kontwòl pèsonalize pou kont labank anba pasif yo, ki rele pa egzanp «Kat kredi», epi chwazi l nan `Control account` sou kat la. Gade [Kont kontwòl](/accountants/control-accounts/) | Wè sa ou genyen ak sa ou dwe apa. Li pi bon si ou pa peye tout balans kat la chak mwa |

Nan tab `Bank and Cash Accounts` la, balans kat la negatif nan toude ka yo. Anba pasif yo nan tab `Summary` a, menm balans lan parèt kòm yon montan pozitif ou dwe.

## Enpòte etadkont olye ou tape yo

Si labank ou kite ou telechaje etadkont, ou ka enpòte yo epi kategorize liy yo, olye ou antre chak resi ak chak peman alamen. Gade [Enpòte etadkont labank](/banking/import-bank-statements/).
