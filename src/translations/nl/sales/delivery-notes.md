---
title: "Pakbonnen"
description: "Leg goederen die je bedrijf verlaten apart van het factureren vast."
sourceHash: "e7ca13e9f2eb"
---
Op een pakbon staan de goederen die aan een klant zijn overhandigd. Er staan aantallen op en geen prijzen. De pakbon gaat met de goederen mee en de klant tekent ervoor.

In Manager verandert een pakbon alleen voorraadaantallen. Je boekhouding blijft altijd ongemoeid.

## Heb ik pakbonnen nodig?

| Jouw situatie | Pakbonnen gebruiken? |
|---|---|
| Je verkoopt diensten | Nee |
| Goederen gaan de deur uit op het moment dat je factureert, of vrijwel dan | Nee. Vink in plaats daarvan `Also acts as delivery note` aan op je facturen |
| Je verzendt vóór of na het factureren en moet weten wat er nog geleverd moet worden | Ja |
| Je hebt meerdere magazijnen en moet vastleggen uit welk magazijn de goederen zijn vertrokken | Ja |

::: warning Verkoop je voorraadartikelen, kies dan een van de twee
Een factuur voor voorraadartikelen haalt in Manager niet uit zichzelf goederen van je plank. De factuur legt vast dat je de klant goederen schuldig bent (`Qty to deliver`). De goederen gaan pas af van `Qty on hand` als je een pakbon invoert, of als op de factuur `Also acts as delivery note` is aangevinkt.

Doe je geen van beide, dan daalt `Qty on hand` nooit. Wil je geen pakbonnen, vink dan `Also acts as delivery note` aan in `Form Defaults` voor verkoopfacturen, zodat het bij elke nieuwe factuur aanstaat.
:::

## Een pakbon aanmaken

Schakel `Delivery Notes` in. De gebruikelijke manier is vanuit de factuur of de verkooporder: open die en kies `Copy to` → `New Delivery Note`.

| Veld | Wat je invult |
|---|---|
| `Delivery date` | Wanneer de goederen zijn vertrokken |
| `Reference` | Het nummer van de pakbon |
| `From` | De voorraadlocatie waaruit de goederen zijn vertrokken |
| `To` | De klant |
| `Order number`, `Invoice number` | Koppelingen met de verkooporder en de verkoopfactuur |
| `Delivery address` | Uit de klantgegevens |
| Regels | `Item`, `Description`, `Qty` |

Goed om te weten over het formulier:

- `Delivery address` wordt alleen ingevuld als bij de klant een `Delivery address` is vastgelegd. Manager valt niet terug op het factuuradres, dus typ het adres in als het veld leeg is.
- Een pakbon haalt goederen uit één voorraadlocatie. Voor goederen die uit twee locaties vertrekken, heb je twee pakbonnen nodig.
- Dankzij de koppeling met de verkooporder kan Manager het `Qty reserved` van de order vrijgeven en de `Status` ervan bepalen. `Copy to` vult de koppelingen voor je in. Typ je een pakbon helemaal zelf in, kies dan zelf de order en de factuur.
- `Custom title` geeft het document een andere naam, bijvoorbeeld “Paklijst”.
- Goederen die terugkomen van de klant: voer een pakbon in met een negatief aantal bij `Qty`, die bij de [creditnota](/sales/credit-notes/) hoort, tenzij op de creditnota `Also acts as delivery note` is aangevinkt.

## Wat de pakbon doet

Voor elk voorraadartikel op de pakbon:

- `Qty on hand` daalt.
- `Qty to deliver` daalt, als de klant de goederen al gefactureerd heeft gekregen.
- `Qty to invoice` stijgt, als dat niet zo is. De waarde daalt weer wanneer je de klant factureert.

`Qty owned` verandert niet: het eigendom gaat met de factuur op de klant over, niet met de levering. Dat wordt uitgelegd met een voorbeeld waarmee je zelf kunt oefenen in [De hoeveelheden die Manager bijhoudt](/inventory/quantities/).

## Zien wat er nog geleverd moet worden

- Tabblad `Customers`, kolom `Qty to deliver`: klik op een getal om de artikelen te zien.
- Tabblad `Inventory Items`, kolom `Qty to deliver`: klik op een getal om de klanten te zien.
- Tabblad `Sales Orders`, kolom `Qty reserved`: goederen op orders die nog niet zijn gefactureerd en ook nog niet zijn geleverd.

## Zien wat er nog gefactureerd moet worden

Goederen die je hebt geleverd voordat je factureerde, vergeet je gemakkelijk. Manager houdt ze in beeld:

- Tabblad `Customers`, kolom `Qty to invoice`: klik op een getal om de artikelen te zien.
- Tabblad `Inventory Items`, kolom `Qty to invoice`: klik op een getal om de klanten te zien.
