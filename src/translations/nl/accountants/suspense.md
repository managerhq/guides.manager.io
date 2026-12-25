---
title: "De Tussenrekening"
description: "Wat de Tussenrekening is, waardoor er bedragen op terechtkomen en hoe je haar leegmaakt."
sourceHash: "a7119c5a9774"
---
`Suspense` is de plek waar Manager een bedrag neerzet als het niet weet waar het bedrag thuishoort. Zo kun je onaf werk opslaan zonder dat de boekhouding uit evenwicht raakt.

De rekening staat op het tabblad `Summary`, onder `Equity`, en alleen als ze een saldo heeft. **Een afgeronde boekhouding heeft geen regel Tussenrekening.**

Je kunt `Suspense` niet aanmaken, hernoemen, verplaatsen of verwijderen, en de rekening staat niet in het rekeningschema. Overal waar een formulier in een leeg rekeningveld in grijs `Suspense` toont, gaat het bedrag daarheen totdat je iets kiest.

## Waardoor er bedragen op de Tussenrekening komen

| Oorzaak | Hoe je het oplost |
|---|---|
| Een regel op een ontvangst, betaling of factuur heeft geen `Account` en geen `Item` | Open het document en kies de rekening |
| Geïmporteerde banktransacties die nog niet zijn gecategoriseerd | Categoriseer ze: zie [Bankafschriften importeren](/banking/import-bank-statements/) |
| Een regel gebruikt een controlerekening maar de subrekening ontbreekt, bijvoorbeeld `Accounts receivable` zonder klant of `Fixed assets, at cost` zonder activum | Kies de klant, de leverancier, het activum, de werknemer of een andere subrekening |
| Een memoriaalboeking waarvan debet en credit niet gelijk zijn | Corrigeer de boeking |
| Een ontvangst of betaling waarbij `Fixed total` is aangevinkt en de regels niet optellen tot het totaal | Verbeter de regels of het totaal |
| Een ontvangst of betaling waarbij geen bankrekening is gekozen | Kies de rekening |
| Een niet-voorraadartikel waarvoor geen rekening is ingesteld | Stel de rekening in op het artikel onder `Settings` → `Non-inventory Items` |
| Een loonstrookitem waarvoor geen rekening is ingesteld | Stel de rekening in onder `Settings` → `Payslip Items` |
| Een onkostendeclaratie waarbij niets is gekozen in `Paid by` | Open de declaratie en kies wie heeft betaald |

## De rekening leegmaken

1. Klik op het tabblad `Summary` op het saldo van `Suspense`.
2. Manager toont elke transactie die eraan bijdraagt.
3. Open ze een voor een met `Edit` en maak ze af.

Wanneer de laatste is opgelost, verdwijnt de regel.

::: warning Maak de Tussenrekening niet leeg met een memoriaalboeking
Een memoriaalboeking die het saldo ergens anders heen verplaatst, laat de regel verdwijnen maar laat elke foutieve transactie zoals ze was. De balans en de winst- en verliesrekening kloppen dan allebei niet, en de problemen zijn veel moeilijker te vinden. Verbeter de transacties zelf.
:::

::: tip Veel tegelijk
Als tientallen transacties om dezelfde reden op de Tussenrekening staan, bijvoorbeeld honderden geïmporteerde bankregels, verbeter ze dan niet een voor een. Gebruik [bankregels](/banking/bank-rules/) voor geïmporteerde regels, of `Batch Update` voor al het andere. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).
:::

## Moet ik ooit met opzet op de Tussenrekening boeken?

Soms, voor even. Als er geld binnenkomt en je nog niet weet waar het voor is, is vastleggen zonder rekening beter dan gokken: het bedrag staat dan op `Suspense`, waar je het niet kunt vergeten. Ga terug en verbeter het zodra je het weet.

Gebruik de rekening nergens als vaste plek voor, en maak haar leeg voordat je rapporten opstelt voor een belastingaangifte of voor je accountant.
