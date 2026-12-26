---
title: "Konfigire deviz yo"
description: "Fikse deviz prensipal la, ajoute deviz etranje epi antre to chanj."
sourceHash: "679d68fe80f9"
---
Reglaj deviz yo nan `Settings` → `Currencies`. Gen twa pati: `Base Currency`, `Foreign Currencies` ak `Exchange Rates`.

## Deviz prensipal

Se deviz liv ou ak rapò ou yo ye. Dabitid se deviz peyi kote w ap travay epi kote ou peye taks la.

Louvri `Base Currency` epi ranpli:

| Chan | Egzanp |
|---|---|
| `Code` | USD |
| `Name` | Dola ameriken |
| Senbòl anvan montan an | $ |
| Senbòl apre montan an | (vid) |
| Kantite chif apre vigil | 2 |

::: warning Fikse l yon sèl fwa
Chwazi deviz prensipal la anvan ou antre tranzaksyon epi pa chanje l apre sa. Si ou chanje kòd la oswa kantite chif apre vigil yo pi ta, sa pa konvèti okenn montan.
:::

## Deviz etranje

Louvri `Foreign Currencies` epi klike sou `New Foreign Currency` pou chak deviz ou travay avè l. Chan yo menm ak chan deviz prensipal la.

Make yon deviz `Inactive` lè ou sispann sèvi avè l.

Lè ou ajoute premye deviz etranje a, sa kreye kont `Foreign exchange gains (losses)` la epi sa fè chan deviz parèt sou kont labank, kliyan, founisè, anplwaye ak kont espesyal.

## To chanj

Louvri `Exchange Rates` epi klike sou `New Exchange Rate`.

| Chan | Sa pou ou antre |
|---|---|
| `Date` | Dat to a kòmanse aplike |
| `Currency` | Deviz etranje a |
| `Exchange rate` | Konbyen inite deviz prensipal yon inite deviz etranje a vo |

Fòm nan di, pa egzanp, `1 EUR = [ ] USD`. Si ou gen to a nan lòt sans lan, sèvi ak bouton ki bò kote chan an pou vire l, pou l di `1 USD = [ ] EUR`.

### Kijan to yo itilize

- Yon to aplike **apati dat li jiska pwochen to** ou antre pou deviz sa a. Ou pa bezwen yon to pou chak jou.
- Lè yon dokiman bezwen yon to, Manager pran sa ki pi resan an nan dat dokiman an oswa anvan l.
- Lè yon rapò evalye yon balans an deviz etranje, li pran sa ki pi resan an nan dat rapò a oswa anvan l.

### Chak konbyen tan pou antre to yo

| Sitiyasyon ou | Antre to yo |
|---|---|
| Kèk grenn tranzaksyon an deviz etranje pa ane | Nan dat chak tranzaksyon, ak nan fen ane a |
| Komès regilye ak letranje | Omwen chak mwa, nan fen mwa a |
| Balans labank an deviz etranje ki konte pou rezilta ou | Chak fwa ou prepare rapò |

Toujou antre yon to pou **dat fen ane** ou, pou bilan an evalye balans an deviz etranje yo ak to fèmti a.

::: warning Yon to ki manke vle di 1
Si Manager pa jwenn okenn to ditou pou yon deviz, li sèvi ak 1: yon ewo konte kòm yon dola. Anyen pa avèti ou. Si yon balans an deviz etranje sanble li pa bon ditou, verifye si deviz la gen to chanj.
:::

### Chèche to yo otomatikman

Ale nan `Settings` → `Web Services` epi aktive sèvis to chanj la. Apre sa, yon bouton aktyalizasyon parèt bò kote chan to chanj yo; li chèche to pou dat sa a.

### Verifye to ki sou dokiman yo

Chak dokiman kenbe to li te anrejistre avè l la. Lis `Exchange Rates` la gen yon kolòn `Transactions` ki montre konbyen tranzaksyon ki tonbe nan peryòd chak to. Klike sou li pou konpare pwòp to chak tranzaksyon ak to ki nan tablo a, epi pou mete yo ajou an gwo si ou te antre to yo an reta.

## Make kilès ak kisa ki nan yon deviz etranje

Sou chak nan sa yo, chwazi deviz la nan chan `Currency` a:

- [Kont labank ak kont lajan kach](/banking/bank-accounts/)
- [Kliyan](/sales/customers/)
- [Founisè](/purchases/suppliers/)
- [Anplwaye](/payroll/employees/)
- [Kont espesyal](/assets/special-accounts/)

Kite l vid pou deviz prensipal la.

::: warning Chwazi deviz la anvan premye tranzaksyon an
Fikse deviz yon kliyan, yon founisè oswa yon kont labank lè ou kreye l. Si ou chanje l pi ta, chak montan ki deja egziste pou fich sa a entèprete ankò kòm si li te nan nouvo deviz la.
:::

Yon kliyan ou fè fakti nan de deviz bezwen de fich kliyan, youn pou chak deviz.

## Balans douvèti

Si ou kòmanse ak balans an deviz etranje, antre to pou chak deviz anba `Settings` → `Starting Balances` → `Exchange Rates`. Li konvèti balans douvèti an deviz etranje yo, epi se to sa a ki itilize jiskaske ou antre youn ki gen dat. Gade [Balans douvèti](/accountants/starting-balances/).
