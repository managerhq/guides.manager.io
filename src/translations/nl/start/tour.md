---
title: "De weg vinden in Manager"
description: "De onderdelen van het scherm en de knoppen die op elk tabblad hetzelfde werken."
sourceHash: "026399421cb0"
---
Manager ziet er op elk scherm hetzelfde uit. Als je weet hoe één tabblad werkt, ken je ze allemaal.

## Het scherm Bedrijven

Dit is het eerste scherm. Hier staan je bedrijven. Klik op een naam om er een te openen.

Bovenaan staan:

| Onderdeel | Waar het voor dient |
|---|---|
| `Businesses` | Terug naar de lijst met bedrijven |
| `Users` | De mensen die kunnen inloggen (server- en cloudeditie) |
| `Extensions` | Uitbreidingen, waaronder belastinginstellingen per land |
| `Support` | Waar je hulp kunt krijgen |

In de bovenste balk staan ook een taalkeuze en een schakelaar voor de donkere modus. In de server- en cloudeditie staan daar ook je naam en `Logout`.

## Binnen een bedrijf

| Deel van het scherm | Wat er staat |
|---|---|
| Linksboven | De naam van het bedrijf, met `Rename` |
| Rechtsboven | `Backup`, `History`, `Emails` en, zodra je die hebt, `Attachments` |
| Linkerkant | De tabbladen. Een getal naast een tabblad geeft aan hoeveel records het bevat |
| Onder de tabbladen | `Customize`, waarmee je tabbladen aan- en uitzet |
| Rechterkant | Het tabblad waarin je werkt |
| Onderaan elk scherm | De versie van Manager die je gebruikt, in grijs |

Op de regel boven het tabblad waarin je werkt, staan twee kleine pictogrammen:

| Pictogram | Wat het doet |
|---|---|
| Drie streepjes | Verkleint de tabbladen aan de linkerkant tot pictogrammen, zodat je op een klein scherm meer ruimte overhoudt. Wijs een pictogram aan om de naam van het tabblad te zien. Klik nog eens op de streepjes om de namen terug te halen |
| Masker | Maakt de bedragen op `Summary` en in lijsten onleesbaar, voor als iemand op je scherm kan meekijken: een klant aan de balie, een bezoeker aan je bureau. Een balk meldt `Obscure mode is on. Financial figures are concealed.` Wijs een bedrag aan om alleen dat ene bedrag te lezen. Formulieren, weergaven en rapporten worden niet onleesbaar gemaakt |

Beide keuzes worden door je browser onthouden en niet in het bedrijf opgeslagen.

## Een tabblad is een lijst

Klik op een tabblad zoals `Customers` en je krijgt een lijst. Elke lijst werkt op dezelfde manier.

| Bediening | Waar | Wat het doet |
|---|---|---|
| `New Customer`, `New Receipt`, … | Rechtsboven, blauw | Opent een leeg formulier om een record toe te voegen |
| `Search` | Rechtsboven | Verbergt de rijen waarin niet voorkomt wat je typt |
| `Edit` | Aan het begin van elke rij | Opent het formulier om het record te wijzigen |
| `View` | Aan het begin van elke rij | Toont het voltooide document, klaar om af te drukken of te e-mailen |
| Kolomkoppen | Bovenaan de lijst | Klik erop om te sorteren |
| Bedragen in blauw | In de lijst | Klik erop om te zien waaruit ze zijn opgebouwd |
| `Edit columns` | Rechtsonder | Kies welke kolommen de lijst toont en in welke volgorde |
| `Form Defaults` | Rechtsonder | Stel de waarden in waarmee nieuwe records moeten beginnen |
| `Batch Operations` | Rechtsonder | Maak, wijzig of verwijder veel records tegelijk |
| `Copy to clipboard` | Rechtsonder | Kopieer de lijst, zodat je die in een spreadsheet kunt plakken |

De laatste vier komen aan bod in [Lijsten en bulkfuncties](/customize/lists-and-bulk-tools/).

## Met een formulier maak of wijzig je een record

Een formulier heeft velden van boven naar beneden en knoppen onderaan.

| Knop | Wat hij doet |
|---|---|
| `Create` | Slaat een nieuw record op |
| `Create & add another` | Slaat het op en opent een leeg formulier voor het volgende |
| `Update` | Slaat de wijzigingen in een bestaand record op |
| `Delete` | Verwijdert het record. Manager vraagt eerst `Are you sure?` |

Wat je over formulieren moet weten:

- **Selectievakjes maken meer velden zichtbaar.** Veel optionele functies zijn een selectievakje. Vink het aan en de velden voor die functie verschijnen. Kun je een veld dat in een handleiding wordt beschreven niet vinden, zoek dan naar een selectievakje met die naam.
- **Velden verschijnen alleen als ze gebruikt kunnen worden.** `Tax Code` verschijnt pas nadat je een btw-tarief hebt aangemaakt. `Currency` verschijnt pas nadat je een vreemde valuta hebt toegevoegd. `Division` verschijnt pas nadat je een divisie hebt aangemaakt.
- **Regels.** Documenten zoals facturen hebben regels. Klik op `Add line` voor nog een regel.
- **Je kunt niets verwijderen wat in gebruik is.** Als je een klant probeert te verwijderen die facturen heeft, weigert Manager dat en somt het de facturen op.

## Een weergave toont het voltooide document

Klik in een rij op `View` om het document te zien zoals je klant het ziet. De knoppen bovenaan:

| Knop | Wat hij doet |
|---|---|
| `Edit` | Terug naar het formulier |
| `Clone` | Begint een nieuw document van dezelfde soort met dezelfde inhoud |
| `Copy to` | Begint vanuit dit document een document van een andere soort. Zo wordt een verkoopofferte een verkooporder en daarna een verkoopfactuur |
| `Print` | Drukt het af |
| `PDF` | Downloadt het als pdf-bestand |
| `Email` | E-mailt het als pdf. Zichtbaar nadat je [e-mail](/customize/email/) hebt ingesteld |

Manager houdt het document zo eenvoudig als wat je hebt ingevoerd. Een kolom die door geen enkele regel wordt gebruikt, wordt weggelaten: een factuur waarvan de regels geen `Qty` hebben, wordt afgedrukt zonder kolommen voor aantal en eenheidsprijs.

Vanuit het weergavescherm van een record kun je er bestanden aan toevoegen, zoals een scan van de factuur van een leverancier. De kleine knop `History` onderaan een weergave toont elke wijziging die in dat record is aangebracht. Zie [Historie](/admin/history-and-updates/).

## Blauwe getallen zijn links

Je kunt in Manager op bijna elk totaal klikken. Klik op het tabblad `Summary` op een saldo om de transacties te zien waaruit het bestaat. Klik op het tabblad `Customers` bij een klant op het bedrag onder `Accounts receivable` om de facturen en betalingen van die klant te zien. Dit heet doorklikken naar de details (drill-down), en het is de snelste manier om de vraag “waar komt dit getal vandaan?” te beantwoorden.

## Instellingen

Het tabblad `Settings` bestaat uit tegels in alfabetische volgorde. De tegels die je al gebruikt, staan bovenaan. De tegels die je nog niet hebt gebruikt, staan gedimd onder een lijn. Sommige tegels verschijnen pas nadat je het tabblad hebt aangezet waar ze bij horen: voor `Inventory Kits` bijvoorbeeld is het tabblad `Inventory Items` nodig. De volledige lijst staat in [Alle instellingen](/reference/settings/).

## Hulp krijgen

- Doorzoek deze handleidingen met het zoekvak bovenaan deze pagina.
- Stel je vraag op het [forum](https://forum.manager.io).
