---
title: "Winst is geen geld"
description: "Waarom een winstgevend bedrijf zonder geld kan komen te zitten, wat transactiebasis en kasbasis betekenen en hoe Manager je beide laat zien."
sourceHash: "eaab2c916b02"
---
Beginnende ondernemers kijken vaak naar het banksaldo om te beoordelen hoe het bedrijf ervoor staat. Daarvoor is het het verkeerde getal. Een bedrijf kan winst maken en krap bij kas zitten, of verlies lijden met een gezond banksaldo.

## Waarom de twee verschillen

Vier dingen veranderen het geld zonder de winst te raken, of de winst zonder het geld te raken:

| Gebeurtenis | Geld | Winst |
|---|---|---|
| Je factureert een klant die volgende maand betaalt | Verandert nog niet | Stijgt nu |
| Een leverancier factureert je en je betaalt volgende maand | Verandert nog niet | Daalt nu |
| Je koopt apparatuur of voorraad | Daalt nu | Verandert nog niet (het wordt later kosten, als afschrijving of wanneer de voorraad wordt verkocht) |
| Je sluit een lening af, lost een lening af, of de eigenaar stort geld of neemt geld op | Verandert | Verandert nooit |

## Twee manieren van tellen

Op **transactiebasis** tel je opbrengsten wanneer je ze verdient (de factuurdatum) en kosten wanneer je ze maakt (de datum van de inkoopfactuur). Zo meten accountants de prestaties, en zo houdt Manager je boekhouding bij.

Op **kasbasis** tel je opbrengsten wanneer het geld binnenkomt en kosten wanneer het geld eruit gaat. Sommige belastingdiensten staan kleine bedrijven toe om zo te rapporteren.

Het voorbeeld hieronder is hetzelfde bedrijf, op beide manieren geteld. Het begint met één factuur: wijzig de maand waarin die wordt uitgereikt en de maand waarin die wordt betaald. Gebruik daarna de knop “+ … toevoegen” bovenaan om deelbetalingen toe te voegen, en daarna een inkoopfactuur en huur.

<div data-widget="cash-accrual"></div>

## Hetzelfde voorbeeld in een tabel

Een klant krijgt in januari een factuur van 4,000, betaalt de helft in februari en de rest in maart. Een inkoopfactuur van 1,500 is gedateerd in januari en wordt in februari betaald. De huur is 500 per maand.

| Maand | Transactiebasis: opbrengsten | Transactiebasis: kosten | Transactiebasis: winst | Kasbasis: opbrengsten | Kasbasis: kosten | Kasbasis: winst |
|---|--:|--:|--:|--:|--:|--:|
| Januari | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februari | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Maart | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Totaal** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

De totalen zijn gelijk. Alleen het tijdstip verschilt.

## In Manager kies je per rapport

Je vertelt Manager nooit “dit bedrijf werkt op kasbasis”. Je voert facturen altijd in op de datum waarop ze zijn uitgereikt en ontvangsten op de datum waarop het geld is binnengekomen. Daarna kies je per rapport een `Accounting method`: `Accrual basis` of `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` en de btw-rapporten hebben allemaal deze optie.
- Het tabblad `Summary` heeft in het formulier `Edit` een selectievakje, `Show balances on cash basis`.

Op kasbasis telt Manager elke factuur mee naar verhouding van het deel dat ervan is betaald. Een factuur die voor de helft is betaald, toont de helft van de opbrengsten en de helft van de belasting. Onbetaalde facturen verdwijnen uit `Accounts receivable` en `Accounts payable`.

::: tip Welke moet ik gebruiken?
Gebruik de transactiebasis om het bedrijf te leiden: die laat zien of je echt geld verdient. Gebruik de kasbasis alleen waar je belastingregels erom vragen. Weet je niet zeker welke voor jou geldt, vraag het dan aan je accountant of de belastingdienst.
:::

## Het geld in de gaten houden

Gebruik het volgende om te zien waar het geld is gebleven:

- Het tabblad `Bank and Cash Accounts` toont het saldo van elke rekening.
- Het rapport `Cash Flow Statement` verklaart de verandering in het geld over een periode, uitgesplitst naar operationele activiteiten, investeringsactiviteiten en financieringsactiviteiten.
- Het rapport `Aged Receivables` toont wie je geld schuldig is en hoe lang al. Onbetaalde facturen zijn winst die je nog niet kunt uitgeven.

Meer hierover in [Financiële overzichten](/reports/financial-statements/).
