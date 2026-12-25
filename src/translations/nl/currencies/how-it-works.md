---
title: "Hoe meerdere valuta werken"
description: "De ideeën achter vreemde valuta in Manager, met een factuur in euro's waarmee je kunt experimenteren."
sourceHash: "e65e509fb28f"
---
Als je altijd maar met één valuta werkt, kun je dit onderdeel overslaan. Heb je een bankrekening in een andere valuta, of klanten of leveranciers die in een andere valuta factureren en betalen, lees dan verder.

## Drie ideeën

### 1. Eén basisvaluta

Je boekhouding wordt in één valuta gevoerd, je **basisvaluta**. Elk rapport is in die valuta. Elk bedrag in een andere valuta wordt voor de boekhouding omgerekend naar de basisvaluta.

### 2. Saldi die in een vreemde valuta luiden

Sommige dingen hebben een saldo dat werkelijk in een andere valuta luidt: op een bankrekening in euro's staan euro's, en een klant die je in euro's factureert, is je euro's verschuldigd. Manager houdt het **bedrag in vreemde valuta** en de **waarde in basisvaluta** naast elkaar bij.

Deze kunnen in een vreemde valuta zijn:

- bank- en kasrekeningen
- klanten
- leveranciers
- werknemers
- bijzondere rekeningen

Al het andere is altijd in de basisvaluta: je opbrengsten- en kostenrekeningen, voorraad, vaste activa, kapitaalrekeningen en andere balansrekeningen.

### 3. Wisselkoersen veranderen, dus waarden veranderen

Een euro die je nog moet ontvangen, is elke dag een ander aantal dollars waard. Dus:

- Als een transactie plaatsvindt, wordt ze omgerekend tegen de **koers van die dag** en ligt haar waarde in basisvaluta vast.
- Als je een rapport bekijkt, wordt elk saldo in vreemde valuta dat nog openstaat, getoond tegen de **laatste koers op of vóór de rapportdatum**.
- Het verschil is een **valutawinst of -verlies**.

Manager voert die herwaardering zelf uit, elke keer dat een rapport wordt geopend. Je boekt haar nooit zelf.

## Probeer het uit

Je boekhouding is in Amerikaanse dollars. Je factureert een klant 1,000 euro. Het voorbeeld begint met twee wisselkoersen: die van de dag waarop je factureert en die van de dag waarop je wordt betaald. Verschuif ze.

Gebruik daarna de knop “+ … toevoegen” boven aan het voorbeeld om er een rapport per maandeinde tussen te zetten, en daarna een factuur die onbetaald blijft.

<div data-widget="currency"></div>

Dingen om te proberen:

- Maak de koersen gelijk. Geen winst of verlies.
- Verhoog de koers bij betaling. De euro's leveren meer dollars op dan je als omzet hebt vastgelegd: een winst.
- Verhoog, met het rapport per maandeinde toegevoegd, de koers van eind januari. De vordering is meer dollars waard: er ontstaat een winst in januari, hoewel er nog niets is betaald. Dat is een **ongerealiseerde** winst.
- Wijzig de koers bij betaling opnieuw. Zodra de klant betaalt, ligt de winst vast door wat er werkelijk is binnengekomen. Dat is een **gerealiseerde** winst.
- Haal, met de onbetaalde factuur toegevoegd, het vinkje weg bij `The customer pays in February`. De vordering blijft openstaan en wordt steeds opnieuw geherwaardeerd.

## Hetzelfde voorbeeld in cijfers

| Datum | Gebeurtenis | Koers (1 EUR =) | In de boekhouding |
|---|---|--:|---|
| 10 jan | Factuur van 1,000 EUR | 1.10 USD | Vordering en omzet van 1,100 USD |
| 31 jan | Maandeinde | 1.12 USD | Vordering getoond tegen 1,120 USD. Winst in januari: 20 |
| 15 feb | De klant betaalt; je bank rekent om naar 1,150 USD | 1.15 USD | Bank 1,150 USD hoger. Vordering afgewikkeld. Winst in februari: 30 |

Totale winst: 50, namelijk 1,150 ontvangen min 1,100 vastgelegd als omzet.

## Wie de valuta van een document bepaalt

Op de meeste documenten kies je geen valuta. Die volgt uit voor wie of wat het document is.

| Document | De valuta is die van |
|---|---|
| Verkoopofferte, verkooporder, verkoopfactuur; creditnota | De klant |
| Inkoopofferte, inkooporder, inkoopfactuur; debetnota | De leverancier |
| Ontvangst, betaling | De bank- of kasrekening |
| Loonstrook | De werknemer |
| Memoriaalboeking, onkostendeclaratie | Je kiest haar op het formulier |

Wil je iemand in euro's factureren, maak er dan een klant in euro's van.

## Waar winsten en verliezen terechtkomen

Op één rekening in de winst- en verliesrekening: `Foreign exchange gains (losses)`. Manager voegt die toe wanneer je je eerste vreemde valuta aanmaakt.

## Wat je moet doen

1. Stel je basisvaluta in en voeg de vreemde valuta toe. Zie [Valuta instellen](/currencies/setup/).
2. Voer regelmatig wisselkoersen in: minstens aan het eind van elke maand en aan het eind van het jaar.
3. Geef bij bankrekeningen, klanten en leveranciers aan welke valuta ze hebben.
4. Voer transacties in zoals gewoonlijk. Zie [Transacties in vreemde valuta](/currencies/transactions/).

Hoe je de cijfers voor winst en verlies leest, staat in [Valutawinsten en -verliezen](/currencies/gains-and-losses/).
