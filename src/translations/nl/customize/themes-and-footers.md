---
title: "Sjablonen en voetteksten"
description: "Bepaal hoe facturen en andere documenten eruitzien, en zet tekst zoals bankgegevens en voorwaarden onderaan."
sourceHash: "6bffc3093548"
---
Drie dingen bepalen hoe een afgedrukt document eruitziet:

| Wat | Bepaalt | Moeite |
|---|---|---|
| Bedrijfsgegevens | Je naam, adres en logo bovenaan | Een minuut |
| Voetteksten | Tekst onderaan: betaalgegevens, voorwaarden, opmerkingen | Een paar minuten |
| Sjablonen | De hele opmaak | Meer. Vraagt HTML, of hulp |

De meeste bedrijven hebben alleen de eerste twee nodig.

## Bedrijfsgegevens

`Settings` → `Business Details`. Vul je naam en adres in en voeg je logo toe bij `Image`. Ze verschijnen op elk document.

## Voetteksten

Een voettekst is een blok tekst dat onderaan een document wordt afgedrukt. Typische voetteksten:

- Bankgegevens voor de betaling
- Betalingsvoorwaarden en de regeling bij te late betaling
- Een bedankje
- Wettelijke tekst die je land op facturen verplicht stelt

### Een voettekst aanmaken

1. Ga naar `Settings` → `Footers`.
2. Kies de soort document: verkoopfacturen, verkoopoffertes, inkooporders, loonstroken enzovoort. Elke soort heeft zijn eigen lijst.
3. Klik op `New Footer`.
4. Vul een `Name` in voor je eigen overzicht, en de `Content`.

`Content` kan gewone tekst of HTML zijn. Het formulier toont samenvoegvelden die je kunt invoegen: plaatsaanduidingen die bij het afdrukken worden vervangen door waarden uit het document.

Gewone tekst behoudt zijn regeleinden. Met HTML bepaal je zelf hoe het eruitziet:

| Je wilt | Inhoud |
|---|---|
| Voorwaarden in kleine grijze letters | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Een leeg vak voor een handtekening | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Gebruik een voettekst voor tekst die op elk document hetzelfde is, zoals bankgegevens en voorwaarden. Gebruik een [eigen veld](/customize/custom-fields/) voor iets dat per document verschilt. Zet opgemaakte tekst in een voettekst, niet in een beschrijving of een eigen tekstveld: die worden afgedrukt zoals ze zijn getypt, dus HTML verschijnt daar als code.

### Een voettekst gebruiken

Kies de voettekst op een document in het veld `Footers`. Je kunt er meer dan één kiezen: ze worden onder elkaar afgedrukt.


Wil je een voettekst op elk nieuw document van die soort, stel die dan in bij `Form Defaults` op het tabblad: open `Sales Invoices`, klik op `Form Defaults`, kies de voettekst en klik op `Update`.

### Afbeeldingen in voetteksten

Om een afbeelding op te nemen, zoals een handtekening of een QR-code voor betaling, moet die als Base64-tag `<img>` in de HTML van de voettekst zijn ingesloten.

## Titels

Elk documenttype heeft een selectievakje `Custom title`. Vink het aan om de standaardkop te vervangen: “Belastingfactuur” in plaats van “Factuur”, “Pro forma” voor een offerte.

## Sjablonen

Een sjabloon vervangt de standaardopmaak van documenten door je eigen ontwerp.

### Een kant-en-klaar sjabloon ophalen

Open `Extensions` in de bovenste balk en zoek de uitbreiding met sjablonen. Die biedt ontwerpen die je kunt installeren zonder iets te schrijven. Zie [Uitbreidingen](/customize/extensions/).

### Je eigen sjabloon maken

1. Ga naar `Settings` → `Themes` en klik op `New Theme`.
2. Geef het een `Name`.
3. `Template` bevat het ontwerp. Een nieuw sjabloon begint met een werkend basisontwerp.

Een sjabloon is een complete HTML-pagina met eigen stijlen en een eigen script. Wanneer een document wordt getoond, laadt de pagina de gegevens van het document en maakt ze op. Het commentaar in het basisontwerp beschrijft de gegevens en raadt aan het basisontwerp aan een AI-assistent te geven, samen met een beschrijving van het ontwerp dat je wilt. Dat is een praktische manier om aan een sjabloon te komen zonder HTML te leren.

Sjablonen uit oudere versies, geschreven in de sjabloontaal Liquid (te herkennen aan tags zoals `{{ business.name }}`), werken nog steeds, maar gebruik voor nieuwe sjablonen de huidige indeling.

### Een sjabloon toepassen

- Op één document: vink `Custom theme` aan en kies het sjabloon.
- Op elk nieuw document van een soort: stel het in bij `Form Defaults` op dat tabblad.

Een sjabloon heeft geen eigen voorbeeldweergave. Houd een document dat het sjabloon gebruikt open in een tweede browsertabblad en vernieuw het na elke wijziging.

## Wat er op het document verschijnt

Veel dingen op een afgedrukt document regel je met selectievakjes op het document zelf, niet met het sjabloon:

| Selectievakje | Effect |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Toont die kolommen |
| `Show tax amount column` | Toont de btw per regel |
| `Show item images` | Toont op elke regel de afbeelding van het artikel |
| `Hide` → `Due date`, `Balance due` | Laat die weg |
| `Total amount in base currency` | Voegt op facturen in vreemde valuta een totaal in je eigen valuta toe |
| `Hide item name on printed documents` (bij het artikel) | Drukt alleen de artikelcode af |

Stel de vakjes die je altijd wilt in bij `Form Defaults`.

De notatie van datums en getallen komt uit `Settings` → `Date & Number Format`.
