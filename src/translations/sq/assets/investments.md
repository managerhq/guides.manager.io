---
title: "Investimet"
description: "Regjistroni aksionet dhe letrat e tjera me vlerë që zotëron biznesi dhe paraqitini me vlerën e tregut."
sourceHash: "7a347889c95d"
---
Skeda `Investments` është për letrat me vlerë që zotëron biznesi: aksione, kuota në fonde, obligacione. Manager ndjek sasinë e secilës dhe i paraqet në bilanc me vlerën e tyre të tregut.

Nuk është për depozitat me afat ose llogaritë e kursimit, të cilat janë [llogari bankare](/banking/bank-accounts/), as për pajisjet e vetë biznesit, të cilat janë [asete fikse](/assets/fixed-assets/).

## Konfigurimi

1. Aktivizoni `Investments` te `Customize`.
2. Klikoni `New Investment`. Plotësoni `Name` dhe, sipas dëshirës, `Code`, për shembull simbolin e bursës.

Shfaqen dy llogari: `Investments` (aset) dhe `Investment gains (losses)` (të ardhura).

## Blerja

Regjistroni një pagesë.

1. Aktivizoni kolonën e sasisë: shënoni `Column` → `Qty`.
2. Në rresht zgjidhni llogarinë `Investments` dhe pastaj investimin.
3. Shkruani te `Qty` sasinë e blerë, si dhe çmimin.

## Shitja

Regjistroni një arkëtim në të njëjtën mënyrë: llogaria `Investments`, investimi, sasia e shitur te `Qty` dhe çmimi. Sasinë shkruajeni si numër pozitiv. Pagesa i shton njësi zotërimit tuaj, kurse arkëtimi i heq.

## Komisionet e ndërmjetësimit dhe tarifat e tjera

Një tarifë në shitje i pakëson paratë që merrni. Shtojeni në arkëtim si rresht të dytë, në një llogari shpenzimi si „Komisione ndërmjetësimi“, me shumë **negative**.

::: example
Shisni 10 aksione me 75.00 dhe ndërmjetësi mban 15.00. Arkëtimi ka një rresht me 10 aksione me 75.00 te `Investments` dhe një rresht me −15.00 te „Komisione ndërmjetësimi“. Totali, 735.00, është ajo që arrin në llogarinë tuaj bankare.
:::

Një tarifë në blerje është një rresht i dytë, pozitiv, në pagesë. Nëse shkon në një llogari shpenzimi apo i shtohet kostos së investimit, duke e regjistruar te `Investments` → investimi, varet nga rregullat tuaja tatimore dhe kontabël. Pyesni kontabilistin tuaj.

## Çmimet e tregut

Shkoni te `Settings` → `Investment Market Prices` dhe klikoni `New Investment Market Price`. Plotësoni `Date`, `Investment` dhe çmimin për njësi. Nëse çmimi kuotohet në valutë të huaj, zgjidhni valutën.

Shtoni një çmim sa herë që doni ta përditësoni vlerësimin: për shembull në fund të çdo muaji ose viti.

## Si vlerësohen investimet

Bilanci e paraqet secilin investim me **sasinë × çmimin më të fundit të tregut** në datën e raportit ose para saj.

Diferenca mes kësaj vlere dhe asaj që keni paguar shkon te `Investment gains (losses)` në pasqyrën e të ardhurave. Ashtu si me valutat e huaja, Manager e llogarit këtë sa herë që nxirret një raport. Ju nuk regjistroni kurrë një rivlerësim.

Skeda `Investments` tregon `Qty`, `Market price` dhe `Market value` për secilin.

::: example
Blini 100 aksione me 20.00: kostoja 2,000. Në fund të vitit çmimi i tregut është 23.00.

- Bilanci: `Investments` 2,300.
- Pasqyra e të ardhurave: `Investment gains (losses)` 300.

Vitin tjetër i shisni të 100-at me 22.00 dhe arkëtoni 2,200. Ai vit tregon një humbje prej 100. Në të dy vitet së bashku fitimi është 200, pra aq sa keni fituar në të vërtetë.
:::

`Reports` → `Realized investment gains (losses)` tregon pjesën e fitimeve që ka ardhur nga shitjet e kryera vërtet.

Derisa për një investim të ketë një çmim tregu me datë jo më të vonshme se data e raportit, ai paraqitet me atë që keni paguar për të.

## Dividendët dhe interesi

Regjistroni një arkëtim në një llogari të ardhurash si „Të ardhura nga dividendët“. Ai nuk e ndryshon sasinë ose vlerën e investimit.
