---
title: "Tartozik és követel"
description: "Mit jelent a két szó, egy szabály, amely minden esetet lefed, és egy kvíz, hogy meg is maradjon."
sourceHash: "a68ec4320b0d"
---
A tartozik (a Manager képernyőin: Tartozás) és a követel minden könyvelési tétel két oldala. Sokakat összezavarnak, mert a hétköznapi nyelv másként használja ezeket a szavakat (a „jóváírtuk a számláján” jó hírnek hangzik). A könyvelésben nincs sem jó, sem rossz jelentésük. Csak annyit jelentenek: **bal** és **jobb**.

## A szabály

Egy könyvelési tétel számlákat sorol fel, és mindegyiknél egy összeget tesz a tartozik vagy a követel oldalra. A tartozik oldali összegek végösszegének meg kell egyeznie a követel oldaliak végösszegével.

Hogy melyik oldal növeli a számlát, az a számla fajtájától függ:

| A számla fajtája | Ettől nő | Ettől csökken |
|---|---|---|
| Eszköz | Tartozik | Követel |
| Költség | Tartozik | Követel |
| Kötelezettség | Követel | Tartozik |
| Saját tőke | Követel | Tartozik |
| Bevétel | Követel | Tartozik |

Így lehet fejben tartani: **az eszközök és a költségek azt mutatják, hová ment a pénz, ezért a tartozik oldalon állnak. A kötelezettségek, a saját tőke és a bevételek azt mutatják, honnan jött a pénz, ezért a követel oldalon állnak.**

<div data-widget="dc-rule"></div>

## Honnan ered a szabály

A táblázat nem önkényes. Induljon ki a számviteli alapegyenletből:

Eszközök = Kötelezettségek + Saját tőke

A nyereség a tulajdonosoké, ezért amíg be nem számítják a saját tőkébe, a bevételek növelik a jobb oldalt, a költségek pedig csökkentik:

Eszközök = Kötelezettségek + Saját tőke + Bevételek − Költségek

Vigye át a költségeket a másik oldalra:

**Eszközök + Költségek = Kötelezettségek + Saját tőke + Bevételek**

A bal oldalon álló számlafajták a tartozik oldalon nőnek, ami annyit jelent: „bal”. A jobb oldalon állók a követel oldalon nőnek, ami annyit jelent: „jobb”. Mivel minden tételben a tartozik és a követel összege egyenlő, a két oldal minden tranzakció után egyenlő marad.

## Egy könyvelési tétel olvasása

Íme egy 1,200 értékű, halasztott fizetésű értékesítés könyvelési tételként:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek | 1,200.00 | |
| Értékesítés | | 1,200.00 |

Így olvassa: „Az ügyfél 1,200-zal többel tartozik nekünk (egy eszköz nőtt, tehát tartozik). 1,200-at kerestünk (a bevétel nőtt, tehát követel).”

És amikor az ügyfél fizet:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Készpénz és készpénz-helyettesítők | 1,200.00 | |
| Követelések/kinnlevőségek | | 1,200.00 |

„A bankszámla egyenlege nőtt (egy eszköz a tartozik oldalra kerül). Az ügyfél már nem tartozik nekünk (egy eszköz a követel oldalra kerül, hogy csökkenjen).”

## Miért tűnik fordítottnak a bankszámlakivonata

A bankszámlakivonata a befizetett pénzt jóváírásként, vagyis a követel oldalon mutatja. Az Ön könyvelése a tartozik oldalon. Mindkettő helyes. A kivonat a bank szemszögéből készül: az Ön befizetése olyan pénz, amellyel a bank Önnek tartozik, vagyis a bank kötelezettsége, a kötelezettségek pedig a követel oldalon nőnek. Az Ön könyveiben ugyanez a pénz eszköz.

## Gyakorlás

Tíz hétköznapi esemény. Mindegyiknél válassza ki, melyik számla kerül a tartozik és melyik a követel oldalra.

<div data-widget="dc-quiz"></div>

## Szükségem van erre a Manager használatához?

A mindennapi munkához nem. Amikor bérleti díj kifizetését rögzíti, a Manager tudja, hogy a bankszámla csökken, a költség pedig nő. Ön kiválasztja a számlát, a program pedig megállapítja az oldalakat.

Három helyen azonban szüksége van rá:

- **Naplóbejegyzések**, ahol a tartozik és a követel összegeket Ön írja be. Lásd: [Naplóbejegyzések](/accountants/journal-entries/).
- **Nyitóegyenlegek** egyes számláknál, ahol a Manager megkérdezi, hogy az egyenleg tartozik vagy követel. Az eszközök tartozik egyenlegűek. A kötelezettségek és a saját tőke követel egyenlegűek.
- **A főkönyv olvasása.** Kattintson bármelyik számra az `Summary` lapon, és a Manager felsorolja a mögötte álló tranzakciókat, `Debit` és `Credit` oszloppal.

::: tip Gyors ellenőrzés
Ha nem biztos benne, melyik oldalra tartozik egy összeg, kérdezze meg, mi történt a bankszámlával, mert az könnyű: a beérkező pénz tartozik, a kimenő pénz követel. A másik számla az ellenkező oldalra kerül.
:::
