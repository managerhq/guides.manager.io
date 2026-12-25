---
title: "Transacties in vreemde valuta"
description: "Facturen, ontvangsten, betalingen en overboekingen waarbij een vreemde valuta betrokken is, waaronder het betalen van een buitenlandse factuur vanaf een bankrekening in basisvaluta."
sourceHash: "0b6732fe6993"
---
Een transactie in vreemde valuta voer je net zo in als elke andere, met een of twee extra velden. Welke velden verschijnen, hangt af van de valuta van wat erbij betrokken is.

## Dezelfde valuta aan beide kanten

Een klant in euro's betaalt op je bankrekening in euro's. Een leverancier in euro's wordt van die rekening betaald.

Het document is in euro's. Bovenaan verschijnt een veld `Exchange rate`.

- Laat het leeg, dan vult Manager de meest recente koers uit je tabel `Exchange Rates` in op of vóór de datum van het document.
- Of typ de werkelijke koers in.

De koers wordt bij het document opgeslagen en blijft erbij. Als je de tabel later wijzigt, veranderen opgeslagen documenten niet.

Hetzelfde geldt voor facturen: een verkoopfactuur aan een klant in euro's is in euro's en heeft een `Exchange rate`.

## Verschillende valuta: het veld voor het valutabedrag

Vaak zijn de twee kanten in verschillende valuta. Een klant in euro's betaalt, en het geld komt als dollars op je bankrekening in dollars binnen.

Als de rekening van een regel hoort bij iemand wiens valuta afwijkt van de valuta van het document, verschijnt er op die regel een extra veld, met als label de code van de andere valuta. Noem het het **valutabedrag**.

Je vult dan beide bedragen in, en dat is precies de informatie die op je bankafschrift en op de factuur staat:

| Veld | Wat je invult |
|---|---|
| Het bedrag van de regel | Wat er op de bankrekening is bij- of afgeschreven, in de valuta van de bankrekening |
| Het valutabedrag | Wat daarmee wordt voldaan, in de valuta van de klant of leverancier |

De wisselkoers volgt uit de twee bedragen. Je hoeft hem nooit uit te rekenen.

Het veld verschijnt op regels naar `Accounts receivable`, `Accounts payable`, `Employee clearing account`, bijzondere rekeningen en bankrekeningen.

### Voorbeeld: een factuur in euro's betaald op een rekening in dollars

Je hebt een klant in euro's 1,000 EUR gefactureerd. Je bank schrijft 1,150 USD bij.

Op de ontvangst:

- `Received in`: de bankrekening in USD.
- Regel: `Accounts receivable` → de klant → de factuur.
- Bedrag: 1,150.00.
- Valutabedrag (EUR): 1,000.00.

De factuur is volledig betaald, in euro's. Het saldo van je bankrekening is 1,150 dollar hoger.

### Voorbeeld: een leverancier in euro's betalen vanaf een rekening in dollars

De factuur van de leverancier is 2,000 EUR. Je bank schrijft 2,240 USD af.

Op de betaling:

- `Paid from`: de bankrekening in USD.
- Regel: `Accounts payable` → de leverancier → de factuur.
- Bedrag: 2,240.00.
- Valutabedrag (EUR): 2,000.00.

### Voorbeeld: een klant in basisvaluta betaalt op een rekening in vreemde valuta

Een klant in dollars betaalt 500 USD van zijn factuur op je rekening in euro's, waarop 455 EUR wordt bijgeschreven.

- `Received in`: de bankrekening in EUR. Bedrag: 455.00.
- Valutabedrag (USD): 500.00.

### Als je het valutabedrag leeg laat

Manager rekent om met de tabel `Exchange Rates` op de datum van het document. De uitkomst is zelden precies gelijk aan de factuur, waardoor er een klein saldo op blijft staan. Vul het valutabedrag in wanneer je het weet.

## Overboekingen tussen je eigen rekeningen

Bij een [interne overboeking](/banking/transfers/) tussen rekeningen in verschillende valuta verschijnt er naast `Received in` een tweede `Amount`. Vul in wat van de ene rekening af is gegaan en wat op de andere is binnengekomen.

| Rekeningen | Wat je invult |
|---|---|
| Basisvaluta ↔ vreemde valuta | Beide bedragen. De koers volgt daaruit |
| Vreemde valuta ↔ een andere vreemde valuta | Beide bedragen, plus een `Exchange rate` voor de valuta van de rekening waarvan is betaald, zodat de overboeking in basisvaluta kan worden gewaardeerd |

## Bankkosten en de marge van de bank

De koers van je bank is meestal ongunstiger dan de marktkoers, en de bank kan kosten in rekening brengen. Leg vast wat er werkelijk is gebeurd: het bedrag dat echt op je rekening is binnengekomen of ervan af is gegaan. De marge van de bank komt zonder extra werk terecht in `Foreign exchange gains (losses)`. Aparte kosten die op het afschrift staan, zijn een aparte betaling, of een tweede regel op dezelfde betaling, naar een rekening voor bankkosten.

## Memoriaalboekingen en onkostendeclaraties

Deze twee hebben een eigen veld `Currency`. Kies een vreemde valuta en alle bedragen op het document zijn in die valuta, omgerekend tegen de `Exchange rate` van het document.

## Voorraad en vaste activa gekocht in een vreemde valuta

Voorraad en vaste activa staan altijd in de basisvaluta in de boeken. Een inkoopfactuur in vreemde valuta wordt omgerekend tegen haar eigen wisselkoers, en die waarde in basisvaluta wordt de kostprijs van het artikel of activum. Die wordt later niet geherwaardeerd. Zorg dat de wisselkoers op zo'n factuur klopt, want hij bepaalt je kostprijs.

## Een buitenlandse factuur afdrukken met een totaal in basisvaluta

Vink op een verkoopfactuur aan een buitenlandse klant `Total amount in base currency` aan om het totaal ook in je eigen valuta af te drukken. Sommige belastingdiensten eisen dit.
