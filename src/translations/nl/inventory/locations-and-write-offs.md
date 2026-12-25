---
title: "Locaties, verplaatsingen en afschrijvingen"
description: "Houd voorraad bij op meer dan één plek, verplaats die ertussen en leg voorraad vast die verloren, beschadigd of verbruikt is."
sourceHash: "83c1ffe0bb75"
---
## Voorraadlocaties

Als je voorraad op meer dan één plek bewaart, zoals een magazijn en een winkel, of twee magazijnen, of een bestelbus, kan Manager de aanwezige hoeveelheid per plek bijhouden.

### Locaties instellen

Ga naar `Settings` → `Inventory Locations`. Er is altijd één ingebouwde locatie, de standaardlocatie, die je een andere naam kunt geven. Klik op `New Inventory Location` om er meer toe te voegen. Elke locatie heeft een `Name` en een optionele `Code`.

Als je je eerste locaties toevoegt, ligt alles wat je al hebt op de standaardlocatie. Tel wat waar ligt en verplaats het dan met [voorraadverplaatsingen](#inventory-transfers).

Als je een locatie niet meer gebruikt, bewerk je die en vink je `Inactive` aan. De locatie verdwijnt uit de lijsten en de geschiedenis blijft bewaard.

### Locaties gebruiken

Zodra je meer dan één locatie hebt, vragen documenten die goederen fysiek verplaatsen naar de plek:

| Document | Veld |
|---|---|
| Goederenontvangst | `To` |
| Pakbon | `From` |
| Verkoopfactuur met `Also acts as delivery note` | `Inventory Location` |
| Inkoopfactuur met `Also acts as goods receipt` | `Inventory Location` |
| Ontvangst, betaling of onkostendeclaratie met een voorraadartikel | `Inventory Location` |
| Voorraadafschrijving, productieorder | `Inventory Location` |

Als je het veld leeg laat, wordt de standaardlocatie gebruikt.

### Hoeveelheden per locatie bekijken

- Klik op het tabblad `Inventory Items` op de `Qty on hand` van een artikel.
- `Reports` → `Inventory Quantity by Location`.

Locaties gelden alleen voor `Qty on hand`. Eigendom en kostprijs worden bijgehouden voor het artikel als geheel: de gemiddelde kostprijs is dezelfde, waar het artikel ook ligt.

## Voorraadverplaatsingen

Een verplaatsing brengt voorraad van de ene locatie naar de andere. Ze verandert niet hoeveel er van jou is of wat het waard is, en ze raakt je rekeningen niet.

Schakel `Inventory Transfers` in via `Customize`. Klik op `New Inventory Transfer`.

| Veld | Wat je invult |
|---|---|
| `Date` | Wanneer de goederen zijn verplaatst |
| `Reference` | Optioneel |
| `From` | De locatie waar ze vandaan komen |
| `To` | De locatie waar ze naartoe zijn gegaan |
| Regels | `Item`, `Qty` |

`Qty on hand` daalt op de ene locatie en stijgt op de andere. Het totaal blijft gelijk.

Een verplaatsing verplaatst wat er fysiek ligt, of het nu nog van jou is of al aan een klant is gefactureerd.

## Voorraadafschrijvingen

Met een afschrijving boek je voorraad af die om een andere reden dan een verkoop weg is:

- beschadigde, verlopen of gestolen goederen,
- een tekort dat bij een voorraadtelling is gevonden,
- goederen die het bedrijf zelf heeft gebruikt of als monster heeft weggegeven.

Schakel `Inventory Write-offs` in. Klik op `New Write-off`.

| Veld | Wat je invult |
|---|---|
| `Date` | Wanneer het verlies is ontstaan of ontdekt |
| `Reference` | Optioneel |
| `Inventory Location` | Waar de voorraad lag |
| `Description` | Waarom |
| Regels | `Inventory Item`, `Qty` |
| `Account` | De kostenrekening waarop de kostprijs terechtkomt. Laat de standaardrekening staan voor gewone verliezen |
| `Tax Code` | Als je belastingregels belasting voorschrijven over goederen die je voor eigen gebruik hebt genomen |
| `Project`, `Division` | Als je die gebruikt |

### Wat het doet

`Qty on hand` en `Qty owned` dalen. De kostprijs van de artikelen, tegen hun eenheidskosten op die datum, gaat uit `Inventory on hand`.

Afschrijving van 3 stuks met eenheidskosten van 6.00:

| Rekening | Debet | Credit |
|---|--:|--:|
| Afschrijvingen Voorraad | 18.00 | |
| Magazijnvoorraad | | 18.00 |

### Een andere rekening kiezen

| Situatie | Rekening |
|---|---|
| Weggegeven monsters | Een kostenrekening voor marketing |
| Goederen die op kantoor zijn gebruikt | De kostenrekening die erbij hoort |
| Voorraad die bedrijfsmiddel is geworden | `Fixed assets, at cost`, daarna het activum |
| Goederen die de eigenaar heeft meegenomen | `Capital Accounts` → de eigenaar, als opname |

## Voorraad die je vindt: bijboeken

Soms heb je meer dan je administratie aangeeft: bij een telling vind je extra stuks, een leverancier heeft meer geleverd dan gefactureerd, of goederen die je had afgeschreven, duiken weer op. Er is geen tabblad voor bijboekingen. Gebruik een memoriaalboeking.

1. `Journal Entries` → `New Journal Entry`.
2. Vink `Column` → `Item` en `Column` → `Qty` aan.
3. Kies op de eerste regel het voorraadartikel. De rekening wordt `Inventory on hand`. Vul bij `Qty` het gevonden aantal in en bij `Debit` de waarde van die stuks.
4. Crediteer op de tweede regel hetzelfde bedrag op de rekening die je voor voorraadcorrecties gebruikt. Meestal kies je de rekening waarop ook je afschrijvingen komen, zodat winsten en verliezen uit tellingen op één plek tegen elkaar wegvallen.

Manager berekent de waarde niet voor je. Die kies je zelf:

| Situatie | Waarde die je gebruikt |
|---|---|
| Extra stuks gevonden bij een telling | Aantal × de huidige `Average cost` van het artikel. Het gemiddelde blijft gelijk |
| Eerder afgeschreven goederen die weer zijn opgedoken | Het bedrag van de oorspronkelijke afschrijving, zodat die precies wordt teruggedraaid |
| Een artikel dat lang niet is ingekocht | Aantal × een actuele prijs van de leverancier, als je verslaggevingsregels dat toestaan |

Bijboeking van 2 lampen tegen een gemiddelde kostprijs van 196.06:

| Rekening | Debet | Credit |
|---|--:|--:|
| Magazijnvoorraad (Tafellamp, Aantal 2) | 392.12 | |
| Afschrijvingen Voorraad | | 392.12 |

Met één memoriaalboeking kun je meerdere artikelen bijboeken: voeg voor elk artikel een debetregel toe en één creditregel voor het totaal.

## Voorraadtellingen

Tel je voorraad regelmatig: in elk geval aan het einde van het boekjaar.

1. Voeg de kolom `Qty on hand` toe aan de lijst `Inventory Items` en klik op `Copy to clipboard` om de lijst als tellijst in een spreadsheet te plakken.
2. Tel.
3. Voer voor elk artikel waarvan de telling **lager** uitkomt dan het cijfer in Manager een afschrijving in voor het verschil.
4. Zoek voor elk artikel waarvan de telling **hoger** uitkomt eerst uit hoe dat komt. Meestal is een inkoop of goederenontvangst niet ingevoerd, of is een verkoop dubbel ingevoerd. Herstel dat. Vind je geen oorzaak, boek het overschot dan bij. Zie [Voorraad die je vindt: bijboeken](#stock-you-find-writing-on).
5. Voer `Inventory Cost Correction` uit.

Gebruik `Batch Create` om veel afschrijvingsregels tegelijk in te voeren. Zie [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).
