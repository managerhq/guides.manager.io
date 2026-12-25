---
title: "Basisprincipes van voorraad"
description: "Wat een voorraadartikel is, hoe je er een aanmaakt en wat er gebeurt als je het inkoopt en verkoopt."
sourceHash: "8b1343ea0c40"
---
Een voorraadartikel is iets tastbaars dat je inkoopt of maakt, bewaart en verkoopt. Manager houdt er twee dingen van bij: **hoeveel** je ervan hebt en **wat ze je hebben gekost**.

Gebruik voorraadartikelen als je aantallen wilt weten of de winst per product. Als je alleen diensten verkoopt, of goederen inkoopt en meteen verbruikt, heb je ze niet nodig. Voor diensten en vergoedingen die je steeds opnieuw factureert, gebruik je niet-voorraadartikelen: zie [Verkoopfacturen](/sales/sales-invoices/).

## Het idee in één alinea

Voorraad inkopen is geen kostenpost. Je ruilt geld voor goederen, en die goederen staan op je balans onder `Inventory on hand`. Als je een artikel verkoopt, gebeuren er twee dingen: de verkoopprijs is omzet (`Inventory - sales`), en de kostprijs van dat artikel gaat van `Inventory on hand` naar een kostenrekening (`Inventory - cost`). Het verschil is je brutowinst op de verkoop.

## Een artikel aanmaken

Schakel het tabblad `Inventory Items` in via `Customize`. Open het en klik op `New Inventory Item`.

| Veld | Wat het doet |
|---|---|
| `Item code` | Optioneel. Een artikelnummer of SKU. Wordt getoond als “code - naam”. Gebruik geen serienummers: dan zou elk exemplaar een apart artikel worden |
| `Item name` | Hoe het artikel op documenten heet |
| `Unit Name` | Optioneel: stuk, doos, kg, meter. Wordt achter aantallen afgedrukt. Een artikel heeft één eenheid, dus koop, verkoop en tel het in die eenheid |
| `Valuation method` | Een label dat vastlegt welke methode je gebruikt. Zie [Kostprijs van de voorraad](/inventory/costing/) voor hoe Manager de kostprijs berekent |
| `Division` | Als je divisies gebruikt |
| `Control account` | Als je eigen controlerekeningen voor voorraad hebt aangemaakt |
| `Reorder point` | Vink aan om `Qty desired` in te stellen: het niveau dat je wilt aanhouden. Manager vertelt je dan hoeveel je moet bestellen |
| `Custom income account` | Vink aan om de verkopen van dit artikel op een andere rekening te boeken dan `Inventory - sales` |
| `Custom expense account` | Vink aan om de kostprijs van de verkopen op een andere rekening te boeken dan `Inventory - cost` |
| `Autofill` → `Line description` | Tekst die op een regel wordt gezet zodra het artikel wordt gekozen |
| `Autofill` → `Purchases` → `Unit price` | Je gebruikelijke inkoopprijs |
| `Autofill` → `Sales` → `Unit price` | Je gebruikelijke verkoopprijs |
| `Autofill` → `Tax Code` | Het btw-tarief dat op de regel wordt gezet |
| `Hide item name on printed documents` | Drukt alleen de code af |
| `Inactive` | Verbergt een artikel dat je niet meer verkoopt |

Als je de automatisch ingevulde prijzen of tekst van een artikel later wijzigt, geldt dat alleen voor nieuwe documenten. Documenten die je al hebt ingevoerd, houden hun cijfers.

Een nieuw artikel heeft geen hoeveelheid. Voor voorraad die je al hebt, voer je een beginsaldo in: zie [Beginsaldi](/accountants/starting-balances/).

Zodra je je eerste artikel toevoegt, verschijnen er vier rekeningen in je rekeningschema:

| Rekening | Soort | Bevat |
|---|---|---|
| `Inventory on hand` | Activa | De kostprijs van de voorraad die van jou is |
| `Inventory - sales` | Inkomsten | Verkopen van voorraadartikelen |
| `Inventory - cost` | Uitgaven | De kostprijs van de artikelen die je hebt verkocht |
| `Negative inventory clearing` | Activa | Meestal leeg. Zie [Voorraadproblemen](/inventory/troubleshooting/) |

## Voorraad inkopen

Kies het artikel op de regel van een inkoopfactuur (of van een betaling, als je direct betaalt). Vul het aantal in en de prijs die je hebt betaald.

Een inkoop van 10 stuks à 5.00:

| Rekening | Debet | Credit |
|---|--:|--:|
| Magazijnvoorraad | 50.00 | |
| Crediteuren | | 50.00 |

Nog geen kosten.

## Voorraad verkopen

Kies het artikel op de regel van een verkoopfactuur (of van een ontvangst, bij een contante verkoop). Vul het aantal en de verkoopprijs in.

Een verkoop van 4 stuks à 12.00, die 5.00 per stuk hebben gekost:

| Rekening | Debet | Credit |
|---|--:|--:|
| Debiteuren | 48.00 | |
| Omzet Voorraadartikelen | | 48.00 |
| Kostprijs Verkopen Voorraad Artikelen | 20.00 | |
| Magazijnvoorraad | | 20.00 |

Brutowinst: 28.00. Het tweede paar regels voer je nooit zelf in. Manager voegt ze toe en gebruikt daarbij de eenheidskosten van het artikel op de datum van de verkoop.

::: warning Twee dingen die je moet doen om dit te laten werken
**1. Vertel Manager wanneer goederen daadwerkelijk binnenkomen en vertrekken.** Een factuur verandert wie de eigenaar van de goederen is. Ze komen daardoor niet op je schap te liggen en gaan er ook niet af, tenzij je `Also acts as goods receipt` (inkoopfacturen) of `Also acts as delivery note` (verkoopfacturen) aanvinkt, of aparte goederenontvangsten en pakbonnen invoert. Zie [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

**2. Houd de eenheidskosten actueel.** De kostprijs van een verkoop komt uit de eenheidskosten van het artikel, en die worden bijgewerkt wanneer je `Inventory Cost Correction` uitvoert. Heeft een artikel geen eenheidskosten, dan worden de verkopen ervan geboekt met een kostprijs van nul. Zie [Kostprijs van de voorraad](/inventory/costing/).
:::

## Retouren en omruilen

Goederen die terugkomen van een klant aan wie je hebt gefactureerd, leg je vast met een [creditnota](/sales/credit-notes/). Goederen die je terugstuurt naar een leverancier die jou heeft gefactureerd, leg je vast met een [debetnota](/purchases/debit-notes/).

Als er geen factuur aan te pas komt, omdat de goederen direct zijn betaald, kun je een ruil in één document vastleggen. Geef elk artikel een eigen regel en vul een **negatief** aantal in voor het artikel dat wordt geretourneerd.

| Wie | Document | Positief aantal | Negatief aantal |
|---|---|---|---|
| Een klant ruilt een artikel om | Ontvangst | Het artikel dat de klant meeneemt | Het artikel dat de klant terugbrengt |
| Jij ruilt een artikel om bij een leverancier | Betaling | Het artikel dat je krijgt | Het artikel dat je terugstuurt |

Gebruik voor het geretourneerde artikel dezelfde prijs en hetzelfde btw-tarief als bij de oorspronkelijke verkoop of inkoop. Het totaal is het prijsverschil. Een negatief totaal betekent dat het geld de andere kant op gaat: bij een ontvangst betaal je de klant terug.

::: example
Een klant die 195 contant heeft betaald voor een lamp, brengt die terug en neemt in plaats daarvan een lampenset van 87 mee. Voer een ontvangst in met twee regels: lampenset, aantal 1, prijs 87, en lamp, aantal −1, prijs 195. Het totaal is −108, het bedrag dat je teruggeeft. Het aantal lampen gaat met één omhoog en het aantal lampensets met één omlaag.
:::

Gebruik een ontvangst voor een klant en een betaling voor een leverancier, niet andersom. Een ontvangst behandelt de regels als verkopen, dus het geretourneerde artikel draait omzet en kostprijs van de verkopen terug. Een betaling behandelt de regels als inkopen, dus het geretourneerde artikel gaat uit `Inventory on hand` tegen de prijs die je invult.

## Het tabblad Voorraad Artikelen lezen

De lijst begint met deze kolommen:

| Kolom | Betekenis |
|---|---|
| `Item name` | |
| `Qty owned` | Hoeveel er van jou zijn |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Wat de voorraad die van jou is je heeft gekost. Het totaal van deze kolom is je `Inventory on hand` |

Er zijn nog veel meer kolommen met hoeveelheden. Voeg ze toe met `Edit columns`. Ze worden allemaal uitgelegd in [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

Klik op een cijfer om de transacties erachter te zien.

## Een eenvoudige opzet die werkt

Voor een kleine winkel of handelaar die geen pakbonnen of goederenontvangsten nodig heeft:

1. Schakel `Inventory Items`, `Suppliers` en `Purchase Invoices` in, en ook `Customers` en `Sales Invoices` als je op rekening verkoopt.
2. Vink in `Form Defaults` voor inkoopfacturen `Also acts as goods receipt` aan. Vink in `Form Defaults` voor verkoopfacturen `Also acts as delivery note` aan.
3. Maak je artikelen aan met verkoopprijzen.
4. Voer inkopen en verkopen in op het moment dat ze plaatsvinden.
5. Voer één keer per maand, of voordat je naar de winst kijkt, `Inventory Cost Correction` uit.
6. Tel af en toe je voorraad en boek het verschil af. Zie [Locaties, verplaatsingen en afschrijvingen](/inventory/locations-and-write-offs/).

## Rapporten

| Rapport | Toont |
|---|---|
| `Inventory Value Summary` | Per artikel over een periode: beginwaarde, inkopen, productie, correcties, kostprijs van de verkopen, eindwaarde |
| `Inventory Quantity Summary` | Hetzelfde in aantallen |
| `Inventory Profit Margin` | Omzet, kostprijs van de verkopen, winst en marge per artikel |
| `Inventory Price List` | Je verkoopprijzen |
| `Inventory Quantity by Location` | De aanwezige hoeveelheid per locatie |
