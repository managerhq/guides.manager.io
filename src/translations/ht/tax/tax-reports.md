---
title: "Rapò taks ak peman taks"
description: "Jwenn chif pou deklarasyon taks ou a, verifye yo, epi anrejistre peman an bay otorite fiskal la."
navTitle: "Rapò taks"
sourceHash: "b35b156167b0"
---
Nan fen chak peryòd taks ou bezwen de bagay: chif pou mete nan deklarasyon an, ak yon tras peman an oswa ranbousman an.

## Rapò yo

Yo nan tab `Reports` la anba tit `Tax Codes`, depi ou gen yon kòd taks.

| Rapò | Sa li montre | Sèvi ak li pou |
|---|---|---|
| `Tax Summary` | Pou chak kòd taks: taks ki kolekte sou lavant, taks ki peye sou acha, ak montan nèt la | Chif prensipal pou deklarasyon an |
| `Tax Audit` | Pou chak kòd taks: lavant ak acha nèt ansanm ak taks la, ak aksè nan detay chak tranzaksyon | Verifye chif yo epi reponn kesyon sou yo |
| `Tax Totals` | Pou chak kòd taks ak chak eleman: total anvan taks, taks, total ak taks ladan | Deklarasyon ki mande chif dafè taksab la |
| `Tax Transactions` | Chak liy ki takse nan peryòd la | Yon lis konplè, pou revizyon oswa ekspòtasyon |
| `Tax Reconciliation` | Kont taks yo: balans douvèti, taks ki soti nan kòd taks yo, peman ak ranbousman, balans fèmeti | Pwouve bilan an dakò ak deklarasyon ou yo |
| `Taxable Sales per Customer` | Lavant taksab gwoupe pa kliyan | Deklarasyon ki bay lis kliyan yo |
| `Taxable Purchases per Supplier` | Acha taksab gwoupe pa founisè | Deklarasyon ki bay lis founisè yo |

## Kreye yon rapò

1. Klike sou non rapò a, apre sa sou `New Report`.
2. Antre peryòd la nan `From` ak `To`.
3. Chwazi `Accounting method` la:
   - `Accrual basis`: taks la konte nan dat fakti a.
   - `Cash basis`: taks la konte lè fakti a peye, an pwopòsyon ak sa ki peye.
4. Klike sou `Create`.

Rapò yo anrejistre. Pwochen peryòd la, louvri rapò dènye peryòd la, klike sou `Clone` epi chanje dat yo.

## Verifye anvan ou depoze deklarasyon an

1. **Vide kont `Suspense` la** epi klase tout tranzaksyon bankè ki enpòte yo. Tout sa ki pa klase pa gen kòd taks.
2. **Louvri `Tax Audit`** epi pase je sou tranzaksyon chak kòd. Chèche acha ki gen yon kòd pou lavant, ak montan ki gwo oswa ki pa abitye.
3. **Chèche kòd ki manke.** Klike sou balans yon kont revni nan `Summary` epi verifye chak liy ki dwe pote taks pote l vre.
4. **Rekonsilye.** Nan `Tax Reconciliation`, balans fèmeti `Tax payable` la dwe montan ou pral peye a, plis nenpòt sa ki poko peye pou peryòd anvan yo.

## Anrejistre peman an

Lè ou peye otorite fiskal la:

1. `Payments` → `New Payment`.
2. `Paid from`: kont labank ou. `Payee`: `Other`, otorite fiskal la.
3. Liy: `Account` `Tax payable`. Montan: sa ou te peye a. **Pa gen kòd taks.**

| Kont | Debi | Kredi |
|---|--:|--:|
| Taks peyab | 1,850.00 | |
| Lajan ak ekivalan lajan | | 1,850.00 |

Yon ranbousman otorite fiskal la bay se yon resi nan `Tax payable` menm jan an.

Apre peman an, `Tax payable` dwe montre sèlman taks ki fèt depi fen peryòd ou te peye a.

## Awondisman ak ajisteman

Deklarasyon yo souvan awondi an inite antye. Si ou peye 1,850 epi liv yo di 1,850.37, 0.37 la rete nan `Tax payable`. Elimine l ak yon ti antre jounal nan yon kont depans oswa yon kont revni.

Penalite ak enterè otorite fiskal la faktire se pa taks: anrejistre yo nan yon kont depans, pa nan `Tax payable`.

## Bloke peryòd la

Apre ou fin depoze deklarasyon an, mete [dat bloke](/accountants/lock-date/) a sou dènye jou peryòd la, pou chif ou te deklare yo pa ka chanje.

## Deklarasyon ki espesifik pou yon peyi

Deklarasyon kèk peyi gen kaz ki pa koresponn youn pou youn ak kòd taks yo. Gade nan `Extensions` nan ba anwo a pou peyi ou: plizyè ladan yo bay yon fèy travay oswa yon deklarasyon nan fòma ofisyèl la. Gade [Ekstansyon](/customize/extensions/).
