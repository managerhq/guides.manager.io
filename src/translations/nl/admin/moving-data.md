---
title: "Een bedrijf verplaatsen, en waar je gegevens staan"
navTitle: "Een bedrijf verplaatsen"
description: "Waar Manager je gegevens opslaat, hoe je een bedrijf naar een andere computer of een andere editie verplaatst en hoe je het met je accountant deelt."
sourceHash: "5a6219c20207"
---
## Waar je gegevens staan

Elk bedrijf is één bestand met de extensie `.manager`, dat de naam van het bedrijf draagt. Alle edities gebruiken hetzelfde formaat.

In de desktop- en de servereditie staan de bestanden in een **gegevensmap**. Standaard is dat een map met de naam `Manager.io` in je map Documenten.

| In de gegevensmap | Bevat |
|---|---|
| ``Businesses`` | Eén `.manager`-bestand per bedrijf |
| ``Blobs``, ``Packs`` | De inhoud van bijlagen |
| ``Trash`` | Bedrijven die je hebt verwijderd |
| ``Users`` | Gebruikersaccounts (servereditie) |

Het scherm `Businesses` toont de `.manager`-bestanden die het in de map ``Businesses`` vindt, telkens wanneer het wordt geopend. In het programma zelf wordt niets van je boekhouding opgeslagen.

Installaties van eerdere versies kunnen hun gegevens in plaats daarvan in de map voor toepassingsgegevens van je systeem bewaren. Manager blijft die map gebruiken als het je bedrijven daar vindt.

### De gegevensmap wijzigen (desktop)

Gebruik het menu: `File` → `Change Data Folder...`. Kies de map en start Manager opnieuw. Met `File` → `Reset Data Folder` ga je terug naar de standaardmap.

Als je de map wijzigt, worden je bestanden niet verplaatst. Kopieer de inhoud van de oude map zelf naar de nieuwe, terwijl Manager is afgesloten.

Redenen om de map te wijzigen: je gegevens op een andere schijf zetten, of in een map die door een cloudopslagdienst wordt gesynchroniseerd.

::: warning Eén computer tegelijk
Door de gegevensmap te synchroniseren heb je elders een kopie. Het maakt van Manager geen programma voor meerdere gebruikers. Open hetzelfde bedrijf nooit op twee computers tegelijk: je krijgt dan conflicterende kopieën. Moeten meerdere mensen tegelijk werken, gebruik dan de server- of de cloudeditie.
:::

## Een bedrijf naar een andere computer verplaatsen

1. Op de oude computer: open het bedrijf, klik op `Backup`, vink `Attachments` aan als je bijlagen gebruikt, en sla het bestand op.
2. Breng het bestand naar de nieuwe computer.
3. Op de nieuwe computer: installeer Manager, kies daarna `Add Business` → `Import Business` en selecteer het bestand.

Dit werkt tussen Windows, macOS en Linux.

Manager op de nieuwe computer moet dezelfde versie of een nieuwere zijn. Installeer daar bij twijfel eerst de nieuwste versie.

## Verplaatsen tussen edities

Met dezelfde twee stappen verplaats je een bedrijf tussen de desktop-, de server- en de cloudeditie, in elke richting:

1. `Backup` op de plek waar het bedrijf nu staat.
2. `Add Business` → `Import Business` op de plek waar het naartoe moet.

| Van → naar | Opmerkingen |
|---|---|
| Desktop → Cloud of Server | Voeg daarna gebruikers toe voor je team. Gebruik de desktopkopie niet meer, of verwijder haar, zodat niemand gegevens op de verkeerde plek invoert |
| Cloud of Server → Desktop | Gebruikersaccounts maken geen deel uit van een bedrijfsbestand, en de desktopeditie kent geen logins |
| Server → Cloud, of de ene server → de andere | Gebruikersaccounts gaan niet mee: maak ze opnieuw aan. De rechten die per gebruikersnaam zijn ingesteld, worden in het bedrijf opgeslagen. Ze gelden dus weer zodra een gebruiker met dezelfde gebruikersnaam het bedrijf krijgt toegewezen |

## Samenwerken met je accountant

| Situatie | Hoe |
|---|---|
| Jullie gebruiken allebei de desktopeditie | Stuur een back-up. Je accountant importeert die, doet zijn of haar werk en stuurt een back-up terug, die jij importeert. **In die tijd mag maar één van jullie gegevens invoeren**, want de twee kopieën kunnen niet worden samengevoegd |
| Je gebruikt cloud of server | Voeg je accountant toe als gebruiker. Jullie werken allebei in hetzelfde bedrijf, desgewenst tegelijkertijd |
| Je accountant hoeft alleen mee te kijken | Stuur een back-up. Je accountant importeert die om hem te beoordelen en stuurt je een lijst met wijzigingen die je moet aanbrengen |

Zoek je een accountant die Manager kent, kijk dan in het overzicht op [www.manager.io](https://www.manager.io/accountants/).

## Een bedrijf kopiëren

Om iets riskants uit te proberen, of om een nieuw bedrijf te beginnen met dezelfde inrichting als een bestaand bedrijf:

1. Maak een back-up.
2. Importeer die. Hij komt binnen als een tweede bedrijf met een nummer achter de naam.
3. Geef het een andere naam: open het en klik bovenaan naast de naam op `Rename`.

Onder `Extensions` staat ook een hulpmiddel waarmee je de inrichting, zonder transacties, van het ene bedrijf naar het andere kopieert.

## Een bedrijf hernoemen

Open het en klik naast de naam op `Rename`. Het bestand op de schijf krijgt ook de nieuwe naam.

Hiermee verander je alleen de naam in de lijst `Businesses`. De naam die op facturen en rapporten wordt afgedrukt, is `Business Name` onder `Settings` → `Business Details`, en die wijzig je daar. Geen van beide wijzigingen raakt je boekhoudgegevens of de back-ups die je eerder hebt gemaakt.

## Een bestand dat niet wil openen

| Melding | Betekenis | Wat je doet |
|---|---|---|
| Er is een nieuwere versie vereist | Het bestand is voor het laatst opgeslagen met een nieuwere Manager dan de versie die je gebruikt | Werk Manager bij |
| De database is corrupt | Het bestand is beschadigd, meestal door een schijfprobleem of een onderbroken synchronisatie | Zet je laatste back-up terug. De melding beschrijft ook een herstelprocedure voor technische gebruikers |
