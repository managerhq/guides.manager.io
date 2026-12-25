---
title: "Beleggingen"
description: "Leg aandelen en andere effecten vast die het bedrijf bezit, en toon ze tegen marktwaarde."
sourceHash: "7a347889c95d"
---
Het tabblad `Investments` is voor effecten die het bedrijf bezit: aandelen, participaties in fondsen, obligaties. Manager houdt van elk het aantal bij en toont ze op de balans tegen hun marktwaarde.

Het is niet bedoeld voor termijndeposito's of spaarrekeningen, want dat zijn [bankrekeningen](/banking/bank-accounts/), en ook niet voor de eigen apparatuur van het bedrijf, want dat is een [vast activum](/assets/fixed-assets/).

## Instellen

1. Schakel `Investments` in via `Customize`.
2. Klik op `New Investment`. Vul een `Name` in en eventueel een `Code`, zoals het tickersymbool.

Er verschijnen twee rekeningen: `Investments` (activa) en `Investment gains (losses)` (opbrengsten).

## Kopen

Boek een betaling.

1. Schakel de kolom voor het aantal in: vink `Column` → `Qty` aan.
2. Kies op de regel de rekening `Investments` en daarna de belegging.
3. Vul bij `Qty` het gekochte aantal in, en de prijs.

## Verkopen

Boek op dezelfde manier een ontvangst: de rekening `Investments`, de belegging, bij `Qty` het verkochte aantal, en de prijs. Vul het aantal in als positief getal. Een betaling voegt stukken toe aan je bezit en een ontvangst haalt ze eraf.

## Transactiekosten en andere kosten

Kosten bij een verkoop verlagen het geld dat je ontvangt. Voeg ze als tweede regel toe aan de ontvangst, op een kostenrekening zoals “Transactiekosten”, met een **negatief** bedrag.

::: example
Je verkoopt 10 aandelen tegen 75.00 en de broker houdt 15.00 in. De ontvangst heeft een regel van 10 aandelen tegen 75.00 op `Investments`, en een regel van −15.00 op “Transactiekosten”. Het totaal, 735.00, is wat op je bankrekening binnenkomt.
:::

Kosten bij een aankoop zijn een tweede, positieve regel op de betaling. Of je ze op een kostenrekening boekt of bij de kostprijs van de belegging optelt, door ze op `Investments` → de belegging te boeken, hangt af van je belasting- en verslaggevingsregels. Vraag het je accountant.

## Marktprijzen

Ga naar `Settings` → `Investment Market Prices` en klik op `New Investment Market Price`. Vul de `Date`, de `Investment` en de prijs per stuk in. Is de prijs genoteerd in een vreemde valuta, kies dan de valuta.

Voeg een prijs toe telkens wanneer je de waardering wilt bijwerken: bijvoorbeeld aan het einde van elke maand of elk jaar.

## Hoe beleggingen worden gewaardeerd

De balans toont elke belegging tegen **aantal × de laatste marktprijs** op of vóór de rapportdatum.

Het verschil tussen die waarde en wat je hebt betaald, gaat naar `Investment gains (losses)` op de winst- en verliesrekening. Net als bij vreemde valuta rekent Manager dit uit telkens wanneer een rapport wordt opgemaakt. Je boekt nooit zelf een herwaardering.

Het tabblad `Investments` toont voor elke belegging `Qty`, `Market price` en `Market value`.

::: example
Je koopt 100 aandelen tegen 20.00: kostprijs 2,000. Aan het einde van het jaar is de marktprijs 23.00.

- Balans: `Investments` 2,300.
- Winst- en verliesrekening: `Investment gains (losses)` 300.

Het jaar daarna verkoop je alle 100 tegen 22.00 en ontvang je 2,200. Dat jaar laat een verlies van 100 zien. Over de twee jaren samen is de winst 200, en dat is wat je werkelijk hebt verdiend.
:::

`Reports` → `Realized investment gains (losses)` toont het deel van de winsten dat uit werkelijke verkopen voortkomt.

Zolang er voor een belegging geen marktprijs bestaat met een datum op of vóór de rapportdatum, staat ze op de balans voor wat je ervoor hebt betaald.

## Dividend en rente

Boek een ontvangst op een opbrengstenrekening zoals “Dividendopbrengsten”. Dat verandert niets aan het aantal of de waarde van de belegging.
