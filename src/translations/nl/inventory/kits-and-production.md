---
title: "Pakketten en productieorders"
description: "Verkoop meerdere artikelen als één pakket en maak van materialen eindproducten."
sourceHash: "874ed90b192b"
---
Er zijn twee functies voor artikelen die uit andere artikelen bestaan. Ze verschillen op één punt: een **pakket** ligt zelf nooit op voorraad, en een **productieorder** maakt een nieuw artikel dat wel op voorraad ligt.

| | Voorraadpakket | Productieorder |
|---|---|---|
| Wat het is | Een pakket dat als één regel wordt verkocht | Een vastlegging van iets wat je hebt gemaakt |
| Heeft een eigen voorraadaantal | Nee | Ja: het eindproduct |
| Wanneer de onderdelen uit de voorraad gaan | Op het moment van verkoop | Op het moment van productie |
| Geschikt voor | Cadeausets, startpakketten, pakketten die je pas bij verkoop samenstelt | Fabricage, op voorraad assembleren, ompakken |

## Voorraadpakketten

### Een pakket aanmaken

Ga naar `Settings` → `Inventory Kits` en klik op `New Inventory Kit`.

| Veld | Wat je invult |
|---|---|
| `Item code`, `Item name` | Hoe het pakket op documenten staat |
| `Unit Name` | Optioneel |
| `Bill of materials` | De voorraadartikelen in één pakket en het aantal van elk |
| Velden onder `Autofill` | Standaardomschrijving, verkoopprijs en btw-tarief |
| `Custom income account` | Als de verkopen van pakketten op een andere rekening moeten komen dan `Inventory - sales` |

### Een pakket verkopen

Kies het pakket bij `Item` op een verkoopfactuur, verkooporder of offerte. De klant ziet één regel met één prijs.

Achter de schermen daalt het aantal van elk onderdeel met het aantal per pakket maal het aantal verkochte pakketten, en gaat de kostprijs van elk onderdeel naar de kostprijs van de verkopen.

::: example
Een “Koffie-startpakket” bevat 1 koffiemolen en 2 zakken bonen en kost 90. Je verkoopt 3 pakketten.

- Omzet: 270.
- Voorraad: 3 koffiemolens minder, 6 zakken bonen minder.
- Kostprijs van de verkopen: 3 × de eenheidskosten van de koffiemolen + 6 × de eenheidskosten van de bonen.
:::

Er is geen assemblagestap en van het pakket zelf valt niets te tellen.

## Productieorders

Een productieorder zegt: “op deze datum hebben we deze materialen gebruikt en zoveel stuks van dat artikel gemaakt”.

### Voorbereiding

1. Maak voorraadartikelen aan voor de materialen en voor het eindproduct.
2. Schakel `Production Orders` in via `Customize`.

### Productie vastleggen

Klik op `New Production Order`.

| Veld | Wat je invult |
|---|---|
| `Date` | Wanneer de productie is afgerond |
| `Reference` | Optioneel |
| `Inventory Location` | Waar het gebeurde. De materialen worden uit deze locatie gehaald en de eindproducten worden er neergelegd |
| `Description` | Optioneel |
| `Finished item`, `Qty` | Wat je hebt gemaakt en hoeveel |
| `Bill of materials` | Elk materiaal en de **totale** hoeveelheid die voor de hele partij is gebruikt, niet per stuk |
| `Add non-inventory cost into production` | Vink aan om kosten toe te voegen die geen materiaal zijn. Elke regel heeft een `Account` en een `Amount` |

### Wat het doet

- Het aantal van elk materiaal daalt.
- Het aantal van het eindproduct stijgt.
- De kostprijs van de materialen, tegen hun eenheidskosten op die datum, plus de kosten die je hebt toegevoegd, wordt de kostprijs van de eindproducten.

::: example
Je maakt 100 potten jam van 40 kg fruit (eenheidskosten 2.00), 30 kg suiker (eenheidskosten 1.00) en 100 potten (eenheidskosten 0.50). Je voegt 60 aan arbeid toe.

| | Aantal | Eenheidskosten | Kosten |
|---|--:|--:|--:|
| Fruit | 40 | 2.00 | 80.00 |
| Suiker | 30 | 1.00 | 30.00 |
| Potten | 100 | 0.50 | 50.00 |
| Arbeid (toegevoegde kosten) | | | 60.00 |
| **100 potten jam** | | | **220.00** |

Elke pot jam kost 2.20.
:::

### Arbeid en indirecte kosten toevoegen

`Add non-inventory cost into production` haalt een bedrag van een andere rekening af en voegt het toe aan de kostprijs van de eindproducten. In het voorbeeld wordt 60 gecrediteerd op de rekening die je kiest, meestal je kostenrekening voor lonen, en wordt dat bedrag onderdeel van `Inventory on hand`. Die loonkosten komen dan in de winst- en verliesrekening als kostprijs van de verkopen wanneer de jam wordt verkocht, en niet als lonen op het moment dat ze werden betaald.

### Voer daarna Correctie van de voorraadkosten uit

De kostprijs van een eindproduct hangt af van de eenheidskosten van de materialen, en de eenheidskosten van het eindproduct zelf worden vastgesteld door `Inventory Cost Correction`. Voer die uit nadat je productieorders hebt ingevoerd. De correctie kan ketens aan, waarbij het product van de ene productieorder het materiaal van de andere is. Zie [Kostprijs van de voorraad](/inventory/costing/).

### Reparaties en verbeteringen aan een artikel op voorraad

Een productieorder kan ook kosten toevoegen aan een artikel dat je al hebt, zonder dat je er meer van maakt. Vul het artikel in bij `Finished item` met 0 bij `Qty`. Zet de gebruikte onderdelen onder `Bill of materials` en voeg arbeid toe met `Add non-inventory cost into production`.

De onderdelen gaan uit de voorraad. Hun kostprijs en de arbeid worden opgeteld bij de waarde van het eindproduct. Het aantal blijft gelijk, dus de gemiddelde kostprijs stijgt.

::: example
Een autohandelaar houdt elke auto die te koop staat bij als voorraadartikel, en reserveonderdelen ook. Voordat een gebruikte auto wordt verkocht, monteert de werkplaats twee nieuwe banden uit de voorraad en besteedt 80 aan arbeid. De productieorder heeft de auto als eindproduct met een aantal van 0, twee banden op de materiaalbon en 80 aan toegevoegde kosten. De banden gaan uit de voorraad, en de kostprijs van de auto stijgt met de kostprijs van de banden plus 80. Als de auto wordt verkocht, wordt die volledige kostprijs de kostprijs van de verkoop.
:::

### Goed om te weten

- Productie wordt in één stap vastgelegd. Er is geen aparte fase “onderhanden werk”: voer de productieorder in wanneer de goederen klaar zijn.
- Als de werkelijk gebruikte materialen afwijken van het recept, vul dan in wat er werkelijk is gebruikt.
- Gebruik voor ompakken, bijvoorbeeld een zak van 25 kg verdelen over zakjes van 1 kg, een productieorder: het materiaal is 1 zak en het eindproduct is 25 zakjes.

## Welke moet ik gebruiken?

- Je hebt eindproducten op het schap liggen en wilt weten hoeveel: productieorder.
- Je stelt het pakket pas samen als het wordt besteld: pakket.
