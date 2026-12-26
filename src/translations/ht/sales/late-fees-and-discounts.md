---
title: "Frè reta ak rabè pou peman bonè"
description: "Fè kliyan ki peye an reta peye frè, epi rekonpanse sa ki peye bonè."
sourceHash: "6f0ed76f5a3a"
---
## Frè pou peman an reta

Yon frè pou peman an reta se yon chaj anplis sou yon fakti ki an reta. Nan Manager, se yon ti dokiman apa ki ogmante sa kliyan an dwe sou fakti sa a.

### Mete li sou pye

1. Aktive tab `Late Payment Fees` ak `Customize`.
2. Sou chak fakti ki dwe pote frè, koche `Late payment fees` epi antre pousantaj chak mwa a. Pou li sou chak nouvo fakti, fikse li nan `Form Defaults` pou fakti vant yo.

### Faktire frè yo

Manager pa ajoute frè an kachèt. Li kalkile kilès ki rive epi li mande ou.

1. Louvri tab `Late Payment Fees`. Si gen frè ki rive, Manager montre yon avi ak kantite ki an atant.
2. Louvri lis sa ki an atant yo. Chak ranje se yon fakti an reta ak frè Manager kalkile a.
3. Koche sa ou vle faktire yo epi klike sou `New Late Payment Fee`.

Men kijan frè a kalkile:

- Premye frè a rive nan demen dat echeyans fakti a.
- Chak frè ki vin apre rive yon mwa apre sa ki te anvan an.
- Montan an se balans ki rete pou peye sou fakti a nan moman sa a, miltipliye pa pousantaj chak mwa a.

::: example Frè yo kimile
Yon fakti 100.00 pote 1.5% pa mwa. Nan demen dat echeyans li, Manager pwopoze yon frè 1.50 epi balans ki rete pou peye a vin 101.50. Yon mwa apre, li toujou poko peye, kidonk pwochen frè a se 1.5% sou 101.50, sa ki bay 1.52. Chak frè kalkile sou sa ki dwe, ak frè anvan yo ladan l.
:::

Detay ki bon pou konnen:

- **Yon sèl frè pa fakti alafwa.** Si yon fakti gen plizyè mwa reta, lis sa ki an atant yo montre sèlman pwochen frè li a. Kreye li epi lis la montre sa ki vin apre a. Repete jiskaske pa gen anyen an atant ankò. Sa nesesè paske chak frè depann de sa ki te anvan an.
- **Mwa ki kout.** «Yon mwa apre» swiv kalandriye a. Apre yon frè ki date 31 oktòb, pwochen an se 30 novanm, apre sa 30 desanm.
- **Revèy la konte apati dènye frè ki sou fakti a**, menm youn ou te antre alamen. Yon frè alamen ki date jodi a voye pwochen frè otomatik la yon mwa apre jodi a.
- **Yon fakti ki peye pa pote anyen ankò.** Frè yo sispann lè balans ki rete pou peye a rive zewo.
- Yon fakti ki make `Closed invoice` pa bay frè ankò.

::: tip Dakò pou mwens
Si ou dakò sou yon frè ki pi piti pou yon ansyen fakti ka peye, efase frè ki deja faktire yo nan tab `Late Payment Fees`, antre montan nou dakò a alamen kòm yon sèl frè, epi dekoche `Late payment fees` sou fakti a pou pa gen lòt ki pwopoze ankò.
:::

Ou ka antre yon frè alamen tou: `New Late Payment Fee`, apre sa `Date`, `Customer`, `Sales Invoice` ak `Amount`.

### Sa li fè

| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa (kliyan an, sou fakti sa a) | 15.00 | |
| Frè pè an reta (revni) | | 15.00 |

Balans ki rete pou peye sou fakti a monte ak montan frè a. Se Manager ki ajoute kont revni `Late payment fees` la nan plan kontab ou. Ou ka chanje non li oswa deplase li nan yon lòt gwoup anba `Settings` → `Chart of Accounts`.

## Rabè pou peman bonè

Yon rabè pou peman bonè se yon òf: peye nan yon sèten kantite jou epi w ap peye mwens.

### Ofri li

Sou fakti a, koche `Early payment discount`. Antre rabè a kòm yon pousantaj oswa yon montan, epi kantite jou a nan `If paid within`.

Òf la enprime sou fakti a. Anyen poko chanje nan kont ou yo, paske ou pa konnen si kliyan an ap pwofite li.

Jou yo konte apati dat emisyon fakti a. Yon pousantaj kalkile sou total fakti a, ak taks ladan l.

Sa pa menm bagay ak kolòn `Discount` ki sou liy yo. Yon rabè sou liy bese pri a pou tout moun, touswit. Yon rabè pou peman bonè gen kondisyon epi li kouvri tout fakti a.

### Lè kliyan an pwofite li

Kliyan an peye montan redui a alè. Anrejistre resi a pou sa ou resevwa toutbon an.

Kounye a fakti a rete ak yon ti balans: rabè a. Manager remake fakti a te peye nan peryòd rabè a epi li mete li kòm yon rabè an atant nan tab `Credit Notes`. Louvri lis sa ki an atant yo, koche fakti a epi klike sou `New Credit Note`. Nòt kredi a efase balans ki rete a epi li diminye revni ou ak montan rabè a.

Pou kliyan an gen dwa ak rabè a, li dwe te peye tout bagay eksepte rabè a anvan dat limit la. Yon peman pasyèl ki pi piti pa ba li dwa ak li.

::: example
Yon fakti 300.00 plis 10% taks bay yon total 330.00 epi li ofri 5% si li peye nan 10 jou. Rabè a se 16.50.

Kliyan an peye 313.50 nan 8yèm jou a. Ou anrejistre yon resi 313.50 sou fakti a, sa ki kite 16.50 pou peye. Manager mete fakti a kòm yon rabè an atant. `New Credit Note` kreye sa a:

| Kont | Debi | Kredi |
|---|--:|--:|
| Vant | 15.00 | |
| Taks peyab | 1.50 | |
| Kont a resevwa (kliyan an, sou fakti sa a) | | 16.50 |

Kounye a fakti a `Paid in full`.
:::

Nòt kredi a pote dat jou ou kreye li a. Li sèvi ak menm kont ak menm kòd taks ki sou liy fakti a epi li repati rabè a sou yo an pwopòsyon, konsa ni revni ni taks bese.

::: warning Taks sou rabè a
Nan pifò peyi, yon rabè pou peman bonè diminye pri ki taksab la, epi se sa nòt kredi a fè. Nan kèk lòt, taks la rete dwe sou tout pri a. Si se ka pa ou, modifye nòt kredi a epi retire kòd taks la sou liy li yo, konsa tout rabè a soti nan revni. Mande kontab ou ki règ ki aplike.
:::

### Lè kliyan an peye an reta

Li dwe tout montan an. Si li te peye montan redui a kanmenm, fakti a rete an pati poko peye. Reklame diferans lan oswa fè yon nòt kredi alamen pou li.
