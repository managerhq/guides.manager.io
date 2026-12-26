---
title: "Kòd taks"
description: "Konfigire taks sou lavant, TVA oswa GST. To, taks konpoze, otolikidasyon, ak kont kote taks la rasanble."
sourceHash: "c373a0837853"
---
Si ou faktire taks sou lavant, TVA oswa GST, oswa si ou ka reklame taks ki sou sa ou achte, se ak kòd taks ou fè Manager konn sa. Yon kòd taks se yon to ki gen yon non, ou mete l sou yon liy nan yon tranzaksyon. Apre sa, Manager kalkile taks la epi li kenbe yon total ajou sou sa ou dwe otorite fiskal la.

Si ou pa anrejistre pou okenn taks konsa, sote seksyon sa a. Lè pa gen kòd taks, chan taks yo pa parèt.

::: tip Gade anvan si gen yon konfigirasyon tou pare
Louvri `Extensions` nan ba anwo a. Anpil peyi gen yon pakè ki kreye bon kòd taks yo pou ou, epi pafwa rapò pou deklarasyon taks tou. Gade [Ekstansyon](/customize/extensions/).
:::

## Kijan taks mache nan liv ou yo

Taks ou faktire kliyan yo se pa revni ou. Ou kolekte l pou gouvènman an. Taks ou peye founisè yo, si ou ka reklame l, se pa depans ou. Toude ale nan yon sèl kont bilan, `Tax payable`:

- Taks sou lavant ogmante sa ou dwe.
- Taks sou acha diminye l.
- Balans lan se sa ou dwe peye otorite fiskal la, oswa sa li dwe ranbouse ou.

## Kreye yon kòd taks

Ale nan `Settings` → `Tax Codes` epi klike sou `New Tax Code`.

| Chan | Sa pou ou antre |
|---|---|
| `Name` | Sa ou ap wè lè w ap chwazi l, pa egzanp «GST 10%» oswa «TVA 20% estanda» |
| `Label` | Opsyonèl. Sa ki enprime sou dokiman yo nan plas non an |
| To taks | `Zero (0%)`, `Pass-through (100%)` oswa `Custom %` |
| `Rate` | Pou `Custom %`: pousantaj la |
| `Account` | Kote taks la ale. Kite l sou `Tax payable` sof si ou bezwen kont separe |
| `Reverse charged` | Gade pi ba a |
| `Custom sales invoice title`, `Custom credit note title` | Si fakti ki sèvi ak kòd sa a dwe pote tit «Fakti fiskal», pa egzanp |
| `Inactive` | Li kache yon kòd ou pa sèvi ak li ankò |

### Ki kòd mwen bezwen?

Kreye youn pou chak tretman deklarasyon taks ou a mande ou rapòte apa. Yon seri kouran:

| Kòd | To | Pou |
|---|---|---|
| To estanda | To peyi ou a | Pifò lavant ak acha |
| To redui | Yon to ki pi ba | Machandiz ak sèvis ki takse nan yon to redui |
| To zewo | `Zero (0%)` | Taksab a 0%, tankou ekspòtasyon. Li rapòte kanmenm |
| Egzante | `Zero (0%)` | Operasyon ki egzante, si deklarasyon ou a mande total yo |

Yon kòd to zewo pa kalkile okenn taks, men tranzaksyon an parèt nan rapò taks yo. Yon liy ki pa gen okenn kòd taks ditou rete deyò rapò taks yo. Se sa ki diferans ant «taksab a 0%» ak «pa gen anyen pou wè ak taks».

## Plizyè to nan yon sèl kòd

Gen kote ki mete de taks sou menm vant lan, tankou yon taks federal ak yon taks eta. Chwazi `Custom %`, apre sa `Multiple rates`, epi ajoute yon liy pou chak eleman ak `Name` li, `Rate` li ak `Account` li. To yo adisyone, epi rapò yo montre chak eleman.

Chak eleman kalkile sou montan liy lan pou kont li. Si yon taks kalkile sou tèt yon lòt, antre to efektif la pou eleman sa a.

Si eleman yo peye bay otorite diferan, oswa nan dat diferan, bay chak eleman pwòp kont pasif pa li. Lè sa a `Summary` montre sa ou dwe chak otorite, epi ou peye chak youn ak yon peman nan pwòp kont li.

::: example Taks eta, konte ak transpò piblik
Yon vant takse 4% pa eta a, 1.5% pa konte a ak 0.75% pa yon distri transpò piblik. Yon sèl kòd, «Taks sou lavant 6.25%», gen twa eleman, ki pase nan «Taks sou lavant eta peyab», «Taks sou lavant konte peyab» ak «Taks transpò peyab».

Vant ki livre andeyò konte a pa pote taks konte a. Pou yo, kreye yon dezyèm kòd, «Taks sou lavant 4.75%», ak eleman eta a ak transpò a sèlman, ki pase nan menm de kont yo.
:::

Kreye yon kòd pou chak konbinezon eleman ki ka aplike. Lè to yon eleman chanje, kreye nouvo kòd ak nouvo to a epi kenbe menm kont yo.

## Pase atravè (100%)

Ak `Pass-through (100%)` tout montan liy lan se taks. Sèvi ak li lè ou peye taks pou kont li san montan nèt, tankou TVA sou enpòtasyon ou peye ladwann oswa yon ajan transpò.

## Otolikidasyon

Nan yon otolikidasyon (reverse charge), ou achte yon bagay san yo pa faktire ou taks epi se ou menm ki dwe rann kont taks la, tankou si ou te ni vandè ni achtè. Sa kouran pou sèvis ou achte aletranje.

Koche `Reverse charged` sou yon kòd `Custom %`. Lè sa a Manager kalkile taks la epi li anrejistre l de fwa, yon fwa kòm taks ou dwe epi yon fwa kòm taks ou ka reklame. Toude anile youn lòt nan `Tax payable`, montan ou peye founisè a pa chanje, epi toude chif yo parèt nan rapò taks ou yo.

::: example Lojisyèl ou achte aletranje pou 1,000, ak yon otolikidasyon 5%
| Kont | Debi | Kredi |
|---|--:|--:|
| Depans enfòmatik | 1,000.00 | |
| Taks peyab | 50.00 | |
| Taks peyab | | 50.00 |
| Kont a peye | | 1,000.00 |

Ou peye founisè a 1,000. 50 an rapòte ni kòm taks sou lavant ni kòm taks sou acha pou kòd sa a.
:::

Yon kòd to zewo t ap kite menm balans lan, men deklarasyon taks yo dabitid mande toude chif yo. Se pou sa yon kòd otolikidasyon la.

## Rejim to fòfetè

Nan yon rejim to fòfetè, ou faktire kliyan yo to estanda a men ou peye otorite fiskal la yon pousantaj ki pi ba, epi ou pa reklame taks sou acha yo. Diferans lan rete pou ou kòm revni.

Konfigire sa kòm yon kòd `Multiple rates` ak de eleman:

| Eleman | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Taks kliyan an wè a | Pa egzanp «GST» | 10 | Kont taks ou a |
| Pati ou kenbe a | Kite l vid | -3 | Menm kont taks la |

Kliyan an faktire 10%. Se sèlman 7% ki rete nan kont taks la. Lòt 3% la ajoute nan kont revni ki sou liy lan.

::: example Yon vant 100 ak kòd sa a
| Kont | Debi | Kredi |
|---|--:|--:|
| Kont a resevwa | 110.00 | |
| Vant | | 103.00 |
| Taks peyab | | 7.00 |
:::

Toude eleman yo kalkile sou montan anvan taks la. Si rejim ou a bay pousantaj li kòm yon pati nan total ki gen taks ladan an, konvèti l anvan. Nan yon rejim konsa, pa sèvi ak kòd taks sou acha yo: antre yo ak taks la ladan nan pri koutan an.

## Kont taks separe

Pa defo chak kòd pase nan `Tax payable`. Si ou bezwen balans separe, pa egzanp pou de taks diferan ou peye bay de otorite, kreye kont pasif nan [plan kontab](/accountants/chart-of-accounts/) ou a epi chwazi yo nan `Account` sou kòd taks la.

## Fè kòd taks yo ranpli pou kont yo

Li ra pou ou vle chwazi yon kòd taks alamen sou chak liy.

| Mete valè pa defo a sou | Ki kote | Efè |
|---|---|---|
| Yon kont | `Settings` → `Chart of Accounts` → kont lan → `Autofill` → `Tax Code` | Lè ou chwazi kont lan sou yon liy, kòd la ranpli |
| Yon itèm envantè oswa yon itèm non-envantè | Itèm nan → `Autofill` → `Tax Code` | Lè ou chwazi itèm nan, kòd la ranpli |

## Chanje yon to

Lè gouvènman an chanje yon to, **kreye yon nouvo kòd taks** pou nouvo to a epi make ansyen an `Inactive`. Pa modifye to a sou kòd ki egziste a: sa t ap rekalkile taks la sou chak ansyen tranzaksyon ki te sèvi ak li.

Yon kòd inaktif pa parèt ankò lè w ap chwazi yon kòd taks sou yon liy. Ansyen tranzaksyon yo kenbe l, epi ou ka dekoche `Inactive` si kòd la tounen sèvi ankò. Yon kòd ki sèvi deja pa ka efase. Lè ou chanje non ansyen kòd la, pa egzanp pou «GST 10% (jiska 2025)», ansyen rapò yo vin pi fasil pou li.

## Apre sa

- [Taks sou tranzaksyon](/tax/tax-on-transactions/): montan ak taks ladan ak montan san taks.
- [Rapò taks](/tax/tax-reports/): chif pou deklarasyon ou a, ak peman taks la.
