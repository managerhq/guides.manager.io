---
title: "Wins is nie kontant nie"
description: "Waarom 'n winsgewende besigheid se geld kan opraak, wat die toevallings- en die kontantgrondslag beteken, en hoe Manager jou albei laat sien."
sourceHash: "eaab2c916b02"
---
Nuwe besigheidseienaars kyk dikwels na die banksaldo om te oordeel hoe dit met die besigheid gaan. Dit is die verkeerde getal daarvoor. 'n Besigheid kan winsgewend wees en 'n tekort aan kontant hê, of geld verloor met 'n gesonde banksaldo.

## Waarom die twee verskil

Vier dinge laat kontant beweeg sonder om wins te raak, of wins sonder om kontant te raak:

| Gebeurtenis | Kontant | Wins |
|---|---|---|
| Jy faktureer 'n kliënt wat volgende maand betaal | Nog geen verandering nie | Styg nou |
| 'n Verskaffer faktureer jou en jy betaal volgende maand | Nog geen verandering nie | Daal nou |
| Jy koop toerusting of voorraad | Daal nou | Nog geen verandering nie (dit word later 'n uitgawe, as waardevermindering of wanneer die voorraad verkoop word) |
| Jy neem 'n lening op, betaal 'n lening terug, of die eienaar sit geld in of neem geld uit | Verander | Verander nooit |

## Twee maniere om te tel

Die **toevallingsgrondslag** tel inkomste wanneer jy dit verdien (die faktuurdatum) en uitgawes wanneer jy dit aangaan (die datum van die verskaffer se faktuur). Dit is hoe rekenmeesters prestasie meet, en dit is hoe Manager jou boeke hou.

Die **kontantgrondslag** tel inkomste wanneer die geld aankom en uitgawes wanneer die geld uitgaan. Sommige belastingowerhede laat klein besighede toe om so verslag te doen.

Die voorbeeld hieronder is dieselfde besigheid wat op albei maniere getel word. Dit begin met een faktuur: verander die maand waarin dit uitgereik word en die maand waarin dit betaal word. Gebruik dan die knoppie “+ Voeg by” bo-aan om gedeeltelike betalings by te voeg, en daarna 'n verskaffersfaktuur en huur.

<div data-widget="cash-accrual"></div>

## Dieselfde voorbeeld in 'n tabel

'n Kliënt word in Januarie vir 4,000 gefaktureer, betaal die helfte in Februarie en die res in Maart. 'n Verskaffersfaktuur van 1,500 is in Januarie gedateer en word in Februarie betaal. Huur is 500 per maand.

| Maand | Toevalling: inkomste | Toevalling: uitgawes | Toevalling: wins | Kontant: inkomste | Kontant: uitgawes | Kontant: wins |
|---|--:|--:|--:|--:|--:|--:|
| Januarie | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Februarie | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Maart | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| April | 0 | 500 | (500) | 0 | 500 | (500) |
| **Totaal** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Die totale stem ooreen. Net die tydsberekening verskil.

## In Manager kies jy per verslag

Jy sê nooit vir Manager “hierdie besigheid werk op die kontantgrondslag” nie. Jy voer fakture altyd in op die datum waarop hulle uitgereik is, en kwitansies op die datum waarop die geld aangekom het. Dan kies jy in elke verslag 'n `Accounting method`: `Accrual basis` (die toevallingsgrondslag) of `Cash basis` (die kontantgrondslag).

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` en die belastingverslae het almal hierdie opsie.
- Die oortjie `Summary` het 'n merkblokkie, `Show balances on cash basis`, in sy `Edit`-vorm.

Op die kontantgrondslag tel Manager elke faktuur in verhouding tot hoeveel daarvan betaal is. 'n Faktuur wat half betaal is, wys die helfte van sy inkomste en die helfte van sy belasting. Onbetaalde fakture val uit `Accounts receivable` en `Accounts payable` weg.

::: tip Watter een moet ek gebruik?
Gebruik die toevallingsgrondslag om die besigheid te bestuur: dit sê vir jou of jy werklik geld maak. Gebruik die kontantgrondslag net waar jou belastingreëls dit vereis. As jy onseker is watter een op jou van toepassing is, vra jou rekenmeester of die belastingowerheid.
:::

## Hou kontant dop

Om te sien waarheen kontant gegaan het, gebruik die volgende:

- Die oortjie `Bank and Cash Accounts` wys die saldo van elke rekening.
- Die verslag `Cash Flow Statement` verduidelik die verandering in kontant oor 'n tydperk, verdeel in bedryfs-, beleggings- en finansieringsaktiwiteite.
- Die verslag `Aged Receivables` wys wie jou geld skuld en hoe lank al. Onbetaalde fakture is wins wat jy nog nie kan bestee nie.

Meer in [Finansiële state](/reports/financial-statements/).
