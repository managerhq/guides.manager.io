---
title: "Uitbreidingen"
description: "Aanvullingen die de belastingen van je land instellen, een rekeningschema opbouwen, documentsjablonen leveren en meer."
sourceHash: "388f8d754fd8"
---
Uitbreidingen voegen aan Manager dingen toe die niet voor iedereen zijn ingebouwd: landspecifieke belastinginstellingen en aangiftes, kant-en-klare rekeningschema's, documentontwerpen en hulpmiddelen voor bepaalde taken.

## Een uitbreiding zoeken en openen

Klik op `Extensions` in de bovenste balk. Het overzicht toont wat er beschikbaar is, gegroepeerd per regio en afgestemd op je taal.

Je vindt er onder meer:

| Soort | Voorbeelden |
|---|---|
| Hulpmiddelen voor de inrichting | Een hulpmiddel om een rekeningschema op te bouwen; een hulpmiddel dat de inrichting van het ene bedrijf naar het andere kopieert |
| Uiterlijk | Documentsjablonen |
| Landenpakketten | Btw-tarieven, belastingaangiftes en hulpmiddelen voor de salarisadministratie voor bepaalde landen, waaronder Australië, het Verenigd Koninkrijk, Ierland, Nieuw-Zeeland, Nederland, Zuid-Afrika, de Verenigde Arabische Emiraten, Saoedi-Arabië, Bahrein, Oman en Ghana |
| Community | Uitbreidingen die door andere gebruikers zijn geschreven |

Klik op een uitbreiding om die te openen. De uitbreiding opent in een paneel naast je werk.

::: tip Begin hier als je Manager inricht
Is er een pakket voor jouw land, voer dat dan uit voordat je met de hand btw-tarieven aanmaakt. Het bespaart tijd en zorgt dat de rapportagecategorieën kloppen.
:::

## Wat een uitbreiding kan doen

Een uitbreiding is een kleine webpagina die via de programmeerinterface van Manager met de gegevens van je bedrijf werkt. De uitbreiding handelt als **jij** en kan alleen zien en wijzigen wat je eigen gebruiker mag. Meer toegang kan een uitbreiding zichzelf niet geven.

Dat betekent ook dat een uitbreiding je gegevens kan wijzigen. Maak een [back-up](/admin/backup/) voordat je een uitbreiding uitvoert die wijzigingen aanbrengt.

## Eigen knoppen

Een eigen knop zet een uitbreiding op een bepaald scherm, zodat je die met één klik bij de hand hebt op de plek waar je die nodig hebt.

Ga naar `Settings` → `Custom Buttons` en klik op `New Custom Button`.

| Veld | Wat je invult |
|---|---|
| `Name` | De tekst op de knop |
| Bron | Een extern webadres dat met https begint, of de HTML van de pagina zelf |
| `Placement` | Het scherm waarop de knop verschijnt, bijvoorbeeld het weergavescherm van een verkoopfactuur |

## Zelf een uitbreiding schrijven

Als je een webpagina kunt schrijven, kun je een uitbreiding schrijven. Een uitbreiding communiceert met Manager via dezelfde interface die in [De API](/admin/api/) wordt beschreven. De documentatie voor ontwikkelaars staat op [www.manager.io](https://www.manager.io/extend/).

## Oudere scriptuitbreidingen

Bedrijven die de vroegere soort uitbreiding gebruikten, vinden die onder `Settings` → `Obsolete Features`. Ze blijven bewaard zodat oude bestanden blijven werken. Gebruik ze niet voor iets nieuws.
