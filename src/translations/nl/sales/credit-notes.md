---
title: "Creditnota's en terugbetalingen"
description: "Verlaag wat een klant je schuldig is bij retouren, fouten of kortingen, en betaal geld terug."
sourceHash: "d6652e82c708"
---
Een creditnota is het tegenovergestelde van een factuur. Een creditnota verlaagt wat de klant je schuldig is en verlaagt je opbrengsten met hetzelfde bedrag. Gebruik een creditnota als:

- de klant goederen terugstuurt,
- je te veel in rekening hebt gebracht,
- je na het factureren een korting afspreekt, of
- een factuur niet uitgereikt had mogen worden en de klant die al heeft.

Schakel `Credit Notes` in met `Customize`.

## Een creditnota aanmaken

De snelste manier is vanuit de factuur: open de factuur en kies `Copy to` → `New Credit Note`. Manager neemt de klant en de regels over en koppelt de creditnota aan de factuur. Verwijder de regels die niet worden gecrediteerd en pas aantallen of prijzen aan.

Of klik op `New Credit Note` op het tabblad `Credit Notes`.

| Veld | Wat je invult |
|---|---|
| `Issue date` | De datum van de creditering |
| `Reference` | Het nummer van de creditnota |
| `Customer` | Wie er wordt gecrediteerd |
| `Sales Invoice` | De factuur waarop de creditnota betrekking heeft. Laat hier `Automatic` staan als Manager het tegoed met de oudste facturen van de klant moet verrekenen |
| Regels | Wat er wordt gecrediteerd: hetzelfde artikel of dezelfde rekening, hetzelfde aantal en dezelfde prijs als op de factuur |
| `Amounts are tax inclusive` | Zoals op de factuur |
| `Also acts as delivery note` | Voor teruggestuurde voorraadartikelen: met deze creditnota gaan de goederen terug in de voorraad |

Voer aantallen en bedragen in als positieve getallen. Een creditnota betekent al “min”.

::: tip Een prijsverlaging waarbij niets terugkomt
Geef je korting op een voorraadartikel en houdt de klant de goederen, laat `Qty` op die regel dan leeg en vul het bedrag van de verlaging in als `Unit price`. Zonder aantal verlaagt de creditnota de opbrengsten en blijft de voorraad ongemoeid.
:::

Gebruik je pakbonnen en vink je `Also acts as delivery note` niet aan, leg de terugkomende goederen dan vast met een [pakbon](/sales/delivery-notes/) met een negatief aantal bij `Qty`.

## Wat de creditnota doet

Een creditnota van 200 plus 10% btw:

| Rekening | Debet | Credit |
|---|--:|--:|
| Verkopen | 200.00 | |
| Af te dragen BTW | 20.00 | |
| Debiteuren (de klant) | | 220.00 |

- Is de factuur nog niet betaald, dan daalt het openstaande bedrag met 220.
- Was de factuur al betaald, dan heeft de klant nu een tegoed van 220 op de rekening. De status van de klant wordt `Overpaid`.

Bij voorraadartikelen komen de teruggestuurde goederen terug in `Inventory on hand` en wordt de kostprijs van de verkopen teruggeboekt.

## Het geld terugbetalen

Heeft de klant een tegoed en wil de klant het geld terug in plaats van het te laten staan voor een volgende keer, leg dan een betaling vast:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, en kies de klant.
3. Regel: bij `Account` kies je `Accounts receivable` en daarna de klant. Bedrag: de terugbetaling.
4. `Create`.

Het saldo van de klant is weer nul. Voer het bedrag in als positief getal. Hoort de terugbetaling bij één factuur, kies die dan bij `Invoice`; laat het veld anders op `Automatic` staan.

::: warning De betaling verplaatst alleen geld
Een terugbetaling op `Accounts receivable` verlaagt je opbrengsten en je btw niet en legt geen goederen terug in de voorraad. Dat doet de creditnota. Heeft de klant recht op geld terug vanwege een retour of een te hoog gefactureerd bedrag, maak dan eerst de creditnota en betaal daarna het tegoed uit dat daardoor ontstaat.
:::

## Een contante verkoop terugbetalen

Een verkoop die met een ontvangst en zonder factuur is vastgelegd, is nooit via `Accounts receivable` gelopen. Een creditnota heeft dan niets om te verlagen. Draai de verkoop terug op de manier waarop die is vastgelegd: met een ontvangst, met negatieve getallen.

1. Open de oorspronkelijke ontvangst en klik op `Clone`, of begin met `New Receipt`.
2. Houd één regel over voor elk onderdeel dat je terugbetaalt, met hetzelfde bij `Item` of `Account` en hetzelfde bij `Tax Code` als bij de verkoop.
3. Maak het aantal bij `Qty` negatief voor goederen die terugkomen. Is er geen kolom `Qty`, vink dan `Column` → `Qty` aan. Geef je korting zonder dat er iets terugkomt, laat `Qty` dan leeg en voer het bedrag in als negatief getal.
4. `Create`. De ontvangst heeft een negatief totaal: er gaat geld van de bankrekening af, en opbrengsten en btw dalen.

::: warning Betaal verkopen van artikelen niet terug met een betaling
Op een betaling betekent een voorraadartikel dat je het inkoopt. Een terugbetaling die je zo invoert, wordt als inkoop behandeld: de verkoop en de kostprijs ervan worden niet teruggedraaid, en de gemiddelde kostprijs van het artikel verandert. Een ontvangst met een negatief aantal wordt behandeld als een omgekeerde verkoop. De goederen komen terug in `Inventory on hand` en de kostprijs van de verkopen wordt teruggenomen.
:::

Is de contant betalende koper ook als klant aangemaakt en heeft die liever een tegoed op de rekening dan geld terug, dan kun je in plaats daarvan een creditnota uitreiken.

## Welke gebruik je

| Situatie | Doe dit |
|---|---|
| Er staat een fout in de factuur en die is nog niet verstuurd | Bewerk de factuur |
| De factuur is verstuurd en een deel moet worden teruggedraaid | Creditnota voor dat deel |
| De factuur is verstuurd en is helemaal fout | Creditnota voor het hele bedrag, daarna een nieuwe, juiste factuur |
| Een contante verkoop zonder factuur wordt terugbetaald | Een negatieve ontvangst. Zie [Een contante verkoop terugbetalen](#refunding-a-cash-sale) |
| De klant heeft per ongeluk te veel betaald | Geen creditnota. Het te veel betaalde bedrag is al een tegoed. Betaal het terug met een betaling of laat het staan voor de volgende factuur |
| Een klant gaat nooit betalen | Creditnota als je de btw volgens je belastingregels mag terugvragen; anders een [memoriaalboeking](/accountants/journal-entries/) voor oninbare vorderingen |
