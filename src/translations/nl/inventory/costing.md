---
title: "Kostprijs van de voorraad"
description: "Hoe Manager bepaalt wat de goederen die je hebt verkocht je hebben gekost. Gemiddelde kostprijs, eenheidskosten en de Correctie van de voorraadkosten die je moet uitvoeren."
sourceHash: "88594c6d35e8"
---
Als je een artikel verkoopt, moet Manager weten wat dat artikel je heeft gekost om de winst te kunnen tonen. Als je hetzelfde artikel in de loop van de tijd tegen verschillende prijzen hebt ingekocht, welke prijs geldt dan?

## Gemiddelde kostprijs

Manager gebruikt een **voortschrijdend gewogen gemiddelde**. Alle stuks van een artikel worden als één geheel behandeld. Elke inkoop voegt zijn aantal en zijn kosten aan dat geheel toe. De kostprijs van één stuk is het totaal van de kosten gedeeld door het aantal. Elke verkoop haalt er stuks uit tegen dat gemiddelde.

::: example
Je koopt 10 stuks à 5.00 en daarna 10 stuks à 7.00. Je hebt 20 stuks die 120.00 hebben gekost, dus het gemiddelde is 6.00. Je verkoopt er 8: hun kostprijs is 48.00. Je hebt nog 12 stuks à 6.00, samen 72.00 waard.
:::

Probeer het uit. Koop in tegen verschillende prijzen, verkoop, en kijk wat het gemiddelde doet.

<div data-widget="average-cost"></div>

Let op het volgende:

- Een inkoop tegen een nieuwe prijs verschuift het gemiddelde van alles wat op voorraad ligt.
- Een verkoop verandert het gemiddelde niet.
- De verkoopprijs heeft niets met de kostprijs te maken.

## Waar Manager de kostprijs bewaart: eenheidskosten

Manager bewaart de kostprijs per stuk van elk artikel als een lijst met datums, onder `Settings` → `Inventory Unit Costs`. Elke regel heeft een `Date`, een `Inventory Item` en `Unit cost` in je basisvaluta.

Als je een artikel verkoopt, afschrijft of in productie gebruikt, zoekt Manager de eenheidskosten van het artikel op **op of vóór de datum van de transactie** en gebruikt de meest recente. Een regel blijft gelden tot een regel met een latere datum hem vervangt.

| Als | Dan |
|---|---|
| Het artikel eenheidskosten heeft op of vóór de verkoopdatum | Kostprijs van de verkoop = aantal × die eenheidskosten |
| Het artikel helemaal geen eenheidskosten heeft | Kostprijs van de verkoop = nul. De aantallen veranderen wel. Je winst is te hoog tot je dit herstelt |

## Correctie van de voorraadkosten

Eenheidskosten worden **niet** automatisch bijgewerkt bij elke inkoop. Je werkt ze bij door `Inventory Cost Correction` uit te voeren.

De functie loopt voor elk artikel alle inkopen, verkopen, afschrijvingen en productieorders in datumvolgorde door, berekent op elk moment het voortschrijdend gemiddelde en vergelijkt de uitkomst met de eenheidskosten die je hebt. Daarna laat ze zien wat ze voorstelt te wijzigen.

### Uitvoeren

1. Ga naar `Settings` → `Inventory Unit Costs` en klik op `Inventory Cost Correction`. Of klik op het tabblad `Inventory Items` op `Recalculate` boven de kolom `Total cost`.
2. Manager toont per artikel de eenheidskosten die het zou aanmaken, bijwerken of verwijderen.
3. Laat de regels waarmee je akkoord gaat aangevinkt en klik op `Apply Changes`.

Je rapporten veranderen meteen: de kostprijs van de verkopen, de winst en de waarde van de voorraad gebruiken allemaal de nieuwe eenheidskosten.

### Wanneer je dit uitvoert

- Voordat je naar de winst over een periode kijkt: minstens maandelijks.
- Nadat je inkopen met een datum in het verleden hebt ingevoerd of gecorrigeerd.
- Nadat je productieorders hebt ingevoerd.
- Aan het einde van het boekjaar, voordat je de periode blokkeert.

### Waarom dit niet automatisch gaat

Een wijziging in één inkoop kan de kostprijs veranderen van elke latere verkoop van dat artikel, en van alles wat ervan is gemaakt. Als dat stilzwijgend zou gebeuren, elke keer dat je een document opslaat, zouden cijfers uit het verleden zonder waarschuwing verschuiven. Door de correctie zelf uit te voeren, bepaal jij wanneer de cijfers veranderen.

De correctie houdt rekening met de [blokkeerdatum](/accountants/lock-date/): eenheidskosten in een geblokkeerde periode blijven ongemoeid.

### Je kunt eenheidskosten ook met de hand instellen

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Handig voor een standaardkostprijs, of om een artikel zijn eerste kostprijs te geven op de dag dat je begint.

## Hetzelfde voorbeeld met datums

| Datum | Document | Aantal | Waarde | Aantal in eigendom | Totale kosten | Gemiddelde |
|---|---|--:|--:|--:|--:|--:|
| 1 mrt | Inkoopfactuur, 10 à 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 mrt | Inkoopfactuur, 10 à 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 mrt | Verkoopfactuur, 8 à 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` maakt voor het artikel één regel met eenheidskosten aan: 15 maart, 6.00. De verkoop op 15 maart wordt dan zo geboekt:

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren | 96.00 | |
| Omzet Voorraadartikelen | | 96.00 |
| Kostprijs Verkopen Voorraad Artikelen | 48.00 | |
| Magazijnvoorraad | | 48.00 |

Tot je de correctie uitvoert, heeft het artikel geen eenheidskosten en zijn de laatste twee regels nul.

## Wat er in de kostprijs zit

| Document | Effect op de kostprijs |
|---|---|
| Inkoopfactuur, betaling of onkostendeclaratie met het artikel | Voegt het regelbedrag, omgerekend naar de basisvaluta tegen de wisselkoers van het document, toe aan `Inventory on hand` |
| `Freight-in` op een inkoopfactuur | Voegt verzendkosten, invoerrechten en vergelijkbare kosten toe aan de voorraadartikelen op die factuur, verdeeld naar verhouding van de waarde van elke regel |
| Een inkoopregel met het artikel en een leeg veld `Qty` | Voegt het bedrag toe aan de waarde van het artikel zonder het aantal te veranderen. Zie [Vracht die een ander in rekening brengt](#freight-billed-by-someone-else) |
| Debetnota | Haalt het geretourneerde bedrag eraf |
| Productieorder | De kostprijs van het eindproduct is het verbruikte materiaal plus eventuele andere kosten die je toevoegt. Zie [Pakketten en productieorders](/inventory/kits-and-production/) |
| Beginsaldo | Aantal in eigendom × de gemiddelde kostprijs die je invult |

Belasting die je kunt terugvorderen, maakt geen deel uit van de kostprijs.

### Voorbeeld met vrachtkosten

Een inkoopfactuur heeft twee regels: artikel A voor 600 en artikel B voor 400. De verzendkosten zijn 100. Vink `Freight-in` aan en voeg een regel van 100 toe.

- De kostprijs van artikel A wordt 600 + 60 = 660.
- De kostprijs van artikel B wordt 400 + 40 = 440.

### Vracht die een ander in rekening brengt

`Freight-in` werkt alleen als de verzendkosten op dezelfde inkoopfactuur staan als de goederen. Vaak is dat niet zo: een vervoerder, een douane-expediteur of de douane stuurt je een aparte rekening, of je betaalt ze ter plekke.

Voeg die kosten dan zelf aan de artikelen toe. Op de inkoopfactuur of betaling voor de vracht:

1. Voeg een regel toe en kies het voorraadartikel waar de kosten bij horen.
2. Maak het veld `Qty` leeg.
3. Vul de kosten in als bedrag en zet in de omschrijving waar het om gaat.

Het bedrag wordt opgeteld bij de waarde van het artikel in `Inventory on hand`. Het aantal verandert niet, dus de gemiddelde kostprijs van het artikel stijgt. Voeg één regel toe voor elk artikel dat in de kosten deelt.

::: example
Je koopt 100 stuks à 4.00 bij een leverancier. Een koerier brengt je 20.00 in rekening voor de bezorging. Voeg op de factuur van de koerier een regel toe met het artikel, zonder aantal en met 20.00. Het artikel telt nu 100 stuks die 420.00 hebben gekost: gemiddeld 4.20.
:::

Zo'n regel werkt ook op de factuur van de leverancier zelf, in plaats van `Freight-in`, als de kosten niet naar verhouding van de waarde verdeeld moeten worden. Een zwaar, goedkoop artikel mag best een groter deel van de verzendkosten dragen dan een licht, duur artikel. Jij bepaalt de verdeling.

De twee documenten kunnen verschillende datums hebben. De extra kosten tellen mee vanaf de datum van het vrachtdocument. Voer daarna `Inventory Cost Correction` uit.

## Wanneer de kostprijs wordt geboekt

De kostprijs van de verkopen wordt geboekt op de **factuurdatum** (of de datum van de ontvangst, bij een contante verkoop), niet op de leverdatum. Omzet en de bijbehorende kostprijs vallen in dezelfde periode.

## Ook een beginsaldo heeft eenheidskosten nodig

Een beginsaldo legt het aantal en de waarde vast waarmee je begint. Het maakt geen eenheidskosten aan. Nadat je beginsaldi hebt ingevoerd, voer je `Inventory Cost Correction` uit zodra je een paar transacties hebt, of je voegt voor elk artikel eenheidskosten toe met je begindatum als datum, gelijk aan de gemiddelde kostprijs van het beginsaldo.

## Het veld Waarderingsmethode

Elk artikel heeft een `Valuation method` met de keuzes `First in, first out`, `Weighted average cost` en `Manual`. Het veld legt vast welke methode je voor het artikel gebruikt en kan als kolom worden getoond. `Inventory Cost Correction` berekent een voortschrijdend gewogen gemiddelde.

Het rapport `Inventory Costing Calculation Worksheet` kan je eindvoorraad op een datum waarderen volgens first in, first out of volgens het gewogen gemiddelde. Het is een rekenhulp en verandert niets aan je boekhouding.

## Voor accountants

::: accountant
- Het systeem is een permanente voorraadadministratie. Inkopen worden geactiveerd op de controlerekening voor voorraad; de kostprijs van de verkopen wordt op de verkoopdatum geboekt tegen de eenheidskosten die op die datum gelden.
- Eenheidskosten zijn een tijdreeks in de stamgegevens, geen laag op transactieniveau. Als je een regel met eenheidskosten wijzigt of verwijdert, krijgt elke uitgaande beweging binnen het tijdvak van die regel een nieuwe kostprijs.
- De correctie loopt elk artikel chronologisch door, houdt een lopend aantal en een lopende waarde bij, stelt de eenheidskosten op elke dag met uitgaande bewegingen vast op waarde ÷ aantal en voegt opeenvolgende gelijke kostprijzen samen. Ze itereert, zodat ketens van productieorders convergeren.
- Uitgaande bewegingen die het aantal onder nul zouden brengen, krijgen hun kostprijs zodra latere ingaande bewegingen het aantal weer op nul of hoger brengen.
- Bij het opstellen van rapporten wordt van elk artikel met een aantal in eigendom van nul of minder en een restwaarde die waarde overgebracht naar `Negative inventory clearing`. Zie [Voorraadproblemen](/inventory/troubleshooting/).
- `Inventory Value Summary` hoort aan te sluiten op de controlerekeningen voor voorraad op de balans.
:::
