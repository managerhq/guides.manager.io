---
title: "Lijsten en bulkfuncties"
description: "Kies kolommen, stel standaardwaarden in voor nieuwe records, exporteer naar een spreadsheet en maak, wijzig of verwijder veel records tegelijk."
sourceHash: "38eaa623057d"
---
Vier kleine knoppen rechtsonder bij elke lijst doen veel werk: `Edit columns`, `Form Defaults`, `Batch Operations` en `Copy to clipboard`.

## Wijzig kolommen

Elke lijst kan veel meer kolommen tonen dan je in het begin ziet.

1. Klik op `Edit columns`.
2. Vink de kolommen aan die je wilt zien. Sleep ze om de volgorde te wijzigen.
3. Klik op `Update`.

Eigen velden worden als kolom aangeboden. Dat geldt ook voor de kolom `Timestamp`, die toont wanneer elk record voor het laatst is gewijzigd.

De keuze wordt voor dat tabblad bewaard.

## Zoeken

Het vak `Search` verbergt de rijen waarin niet voorkomt wat je typt. Het zoekt in de tekst van elke getoonde kolom: namen, referenties, beschrijvingen, bedragen. Een regel onder de lijst vertelt hoeveel rijen verborgen zijn, met een link om de zoekopdracht te wissen.

Zo werkt het zoeken:

- Typ meerdere woorden om het resultaat te verfijnen. Een rij moet ze allemaal bevatten, in willekeurige volgorde: “bob ware” en “ware bob” vinden allebei “Bob's Hardware”.
- Delen van woorden tellen ook, en hoofdletters en kleine letters maken geen verschil.
- Getallen en datums worden als tekst vergeleken. “55” vindt factuur 55, en ook een saldo van 1,550.00.
- Aanhalingstekens hebben geen speciale betekenis. Laat ze weg.
- De hele lijst wordt doorzocht, niet alleen de pagina waarop je bent.
- Alleen kolommen die getoond worden, worden doorzocht. Wil je op iets anders zoeken, voeg dan eerst de kolom toe met `Edit columns`.
- De kolomtotalen onderaan veranderen in het totaal van de gevonden rijen.

::: example
Een klant vraagt naar een aankoop van begin 2015. Zoek op `Sales Invoices` op de naam van de klant en “2015” samen om alleen die facturen te zien.
:::

## Sorteren

Klik op een kolomkop om de lijst op die kolom te sorteren. Klik nog een keer om de volgorde om te keren.

Sorteren en zoeken werken samen: sorteer eerst en zoek daarna, of andersom, en beide blijven van kracht. `Copy to clipboard` en de batchbewerkingen gebruiken de lijst zoals je die hebt verfijnd.

## Door records bladeren

Als je vanuit een lijst een record opent met `View`, brengen pijlen rechtsboven in het weergavescherm je naar het eerste, vorige, volgende en laatste record van die lijst, zonder dat je terug hoeft naar de lijst. Tussen de pijlen zie je waar je bent, bijvoorbeeld 5 / 51.

De pijlen volgen de lijst zoals die was toen je die verliet, inclusief je zoekopdracht en sortering. Zoek op `Sales Invoices` op een klant, open de eerste factuur en blader alleen door de facturen van die klant.

Voor nauwkeurigere filters gebruik je een [geavanceerde zoekopdracht](/reports/custom-reports/).

## Standaardformulieren

Met `Form Defaults` stel je in waarmee een nieuw record op dat tabblad begint. Klik erop, vul het formulier in zoals een nieuw record eruit moet zien en klik op `Update`. Met `Reset` wis je de standaardwaarden.

De nuttigste standaardwaarden:

| Tabblad | Standaardwaarde |
|---|---|
| `Sales Invoices` | `Automatic reference` aangevinkt; je gebruikelijke betalingstermijn bij `Due date`; een voettekst met betaalgegevens; `Also acts as delivery note` als je geen pakbonnen gebruikt |
| `Purchase Invoices` | `Also acts as goods receipt` als je geen goederenontvangsten gebruikt |
| `Sales Quotes` | `Automatic reference`; het aantal dagen bij `Valid for` |
| `Receipts`, `Payments` | Je belangrijkste bankrekening |
| Elk document | Een `Custom theme`; waarden voor eigen velden |

Standaardwaarden gelden alleen voor nieuwe records. Bestaande records wijzig je met `Batch Update`.

Goed om te weten:

- `Form Defaults` staat niet alleen bij documenten, maar ook bij lijsten met records: `Customers`, `Suppliers`, `Inventory Items` enzovoort.
- Een datum kan geen standaardwaarde zijn. Nieuwe records beginnen met de datum van vandaag.
- `Clone` en `Copy to` nemen de inhoud van het oorspronkelijke document over. Die komt dan in de plaats van de standaardwaarden.

### Referentienummers

In het veld `Reference` op een document kun je elke tekst invullen: je eigen nummer, een chequenummer, het factuurnummer van de leverancier. Vink in plaats daarvan `Automatic reference` aan en Manager vult het nummer in wanneer je op `Create` klikt.

Het automatische nummer is één hoger dan het hoogste nummer dat al op die soort document is gebruikt. Om het hoogste nummer te vinden kijkt Manager alleen naar de cijfers in elke bestaande referentie en negeert letters en leestekens.

::: warning Voorvoegsels en automatische nummers gaan niet samen
Als je laatste factuur is ingetypt als “INV2018-45”, leest Manager dat als 201845 en is het volgende automatische nummer 201846. Gebruik alleen cijfers op elke soort document die je automatisch nummert.
:::

Elke soort document heeft zijn eigen reeks. Je kunt verkoopfacturen automatisch nummeren en op inkoopfacturen toch de nummers van je leveranciers intypen.

Om een reeks bij een bepaald nummer te laten beginnen, typ je dat nummer op het eerste document en vink je vanaf het tweede `Automatic reference` aan.

## Kopieer naar het klembord

`Copy to clipboard` kopieert de lijst zoals die wordt getoond, met jouw kolommen, zoekopdracht en sortering, zodat je die in een spreadsheet kunt plakken. Zo exporteer je uit Manager. Het werkt bij elke lijst en elk rapport.

## Batchbewerkingen

De keuzelijst `Batch Operations` biedt:

| Bewerking | Wat het doet |
|---|---|
| `Batch Create` | Maakt veel records aan uit rijen van een spreadsheet |
| `Batch Update` | Wijzigt veel bestaande records vanuit rijen van een spreadsheet |
| `Batch Recode` | Zet bij veel records één veld op dezelfde waarde. Voor het verplaatsen van regels van ontvangsten en betalingen naar een andere rekening: zie `Find & recode` in [Ontvangsten en betalingen](/banking/receipts-and-payments/) |
| `Batch Delete` | Verwijdert de records die je aanvinkt |
| `Batch View` | Toont veel documenten op één pagina, om af te drukken |

::: warning Maak eerst een back-up
Batchbewerkingen wijzigen veel tegelijk en je kunt ze niet in één keer ongedaan maken. Maak een [back-up](/admin/backup/) voordat je een grote batch uitvoert.
:::

### In Bulk Aanmaken

Gebruik dit om klanten, leveranciers, voorraadartikelen, openstaande facturen uit de beginbalans of iets anders dat je in een spreadsheet hebt te importeren.

1. Kies op het tabblad `Batch Operations` → `Batch Create`.
2. Klik op `Copy to clipboard`. Dit kopieert de **kolomkoppen** die Manager verwacht.
3. Plak ze in een spreadsheet. Je krijgt één kolomkop per veld.
4. Vul per record een rij in. Laat kolommen die je niet nodig hebt leeg.
5. Selecteer de kolomkoppen en je rijen, kopieer ze en plak ze in het vak in Manager.
6. Klik op `Next`. Manager toont wat het heeft begrepen.
7. Controleer dat en klik dan op `Batch Create`.

Tips:

- Waar een kolom naar een ander record verwijst, zoals de klant op een factuur, kun je de **naam of de code** van dat record typen.
- Weet je niet wat een kolom verwacht? Maak met de hand één record aan waarin alles is ingevuld, open daarna `Batch Update` en kopieer het eruit. Die rij is je voorbeeld.
- Laat de rij met kolomkoppen precies zoals Manager die gaf.
- Probeer het eerst met drie rijen.
- Datums en getallen moeten de notatie hebben die is ingesteld onder `Settings` → `Date & Number Format`.

### In Bulk Bijwerken

Dezelfde heen-en-terugweg, maar dan vanuit bestaande gegevens.

1. Kies `Batch Update`. Verfijn de lijst eerst met `Search` of een geavanceerde zoekopdracht als je maar een deel van de records wilt.
2. `Copy to clipboard` kopieert de records met al hun velden, inclusief een sleutelkolom die elk record identificeert.
3. Plak ze in een spreadsheet en wijzig wat nodig is. **Wijzig of verwijder de sleutelkolom niet**, en behoud alle andere kolommen, ook de kolommen die je niet wijzigt. De rijen die je niet wilt wijzigen, mag je verwijderen.
4. Kopieer alles terug, `Next`, controleer, `Batch Update`.

Typische toepassingen: nieuwe verkoopprijzen voor alle artikelen; een controlerekening voor veel klanten; `Also acts as delivery note` aanvinken op alle oude facturen.

`Batch Update` kan geen records toevoegen, omdat een nieuwe rij geen sleutel heeft. Gebruik daarvoor `Batch Create`.

### Batch opnieuw coderen

Zet bij elk record dat je selecteert één veld op één waarde. Typische toepassing: transacties van de ene rekening naar de andere verplaatsen wanneer je twee rekeningen samenvoegt.

### In Bulk Verwijderen

Vink de records aan en bevestig. Records die door de [blokkeerdatum](/accountants/lock-date/) zijn beschermd en records waarvan andere records afhankelijk zijn, kunnen niet worden verwijderd.

Typische toepassingen: een bankafschrift verwijderen dat twee keer of in de verkeerde rekening is geïmporteerd, en voorbeeldrecords opruimen. Gebruik eerst `Search`, zodat alleen de rijen in de lijst staan die je wilt verwijderen.

### Bekijk in batch

Toont de geselecteerde documenten onder elkaar op één pagina. Druk de pagina af om ze allemaal af te drukken: de facturen van een maand, de loonstroken van een loonrun, de pakbonnen van de dag. Wil je alles in één pdf, druk dan af en kies de printer “Opslaan als pdf” van je computer.

::: example
Een klant betaalt niet meer. Zoek op `Sales Invoices` op de naam van de klant, kies `Batch View`, vink de vervallen facturen aan en druk één set kopieën af om met je herinnering mee te sturen.
:::

## Dupliceren en Kopieer naar

Op het weergavescherm van een document:

- `Clone` begint een nieuw document van dezelfde soort met dezelfde inhoud.
- `Copy to` begint vanuit het document een document van een andere soort: van offerte naar order, van order naar factuur, van factuur naar creditnota, van factuur naar ontvangst, van elk document naar een terugkerende transactie.

Geen van beide slaat iets op totdat je op `Create` klikt, dus je kunt het nieuwe document eerst aanpassen.

Een duplicaat neemt alles over behalve de referentie. De referentie begint leeg, of als `Automatic reference` als dat je standaardwaarde is. Een duplicaat herhaalt dus nooit het nummer van het origineel. Controleer de datum voordat je opslaat.

`Copy to` toont alleen soorten documenten waarvan het tabblad is ingeschakeld. Als artikelen van een verkoopdocument naar een inkoopdocument worden gekopieerd, of andersom, controleer dan de prijzen en rekeningen op het nieuwe document.

Rapporten hebben ook `Clone`. Daarmee kopieer je de instellingen van het rapport, niet de cijfers: dupliceer het rapport van de vorige periode en wijzig de datums.

## Rekenen in getalvelden

Getalvelden op formulieren, zoals `Qty`, `Unit price` en `Amount`, accepteren een berekening in plaats van een getal. Typ `3*12.5`, `1200/12` of `(40+25)*2` en Manager gebruikt de uitkomst. Gebruik `+`, `-`, `*`, `/` en haakjes, en geen isgelijkteken.

De totalen op het formulier worden bijgewerkt terwijl je typt. Als de berekening niet compleet of niet geldig is, wordt het veld als fout gemarkeerd totdat je het herstelt. Alleen de uitkomst wordt opgeslagen: als je het record later bewerkt, zie je het getal en niet de berekening.

## Bijlagen

Op het weergavescherm van een document, en van records zoals klanten, leveranciers en voorraadartikelen, kun je bestanden bijvoegen: een gescande inkoopfactuur, een getekend contract, een foto van een bon.

- Om er een toe te voegen klik je onderaan het weergavescherm op `New Attachment` en kies je het bestand, of je sleept het bestand naar dat gebied.
- Klik op de naam van een bijlage om die te openen. Als je de bijlage van het record verwijdert, blijft het oorspronkelijke bestand op je computer ongemoeid.
- `Attachments` rechtsboven in het bedrijf toont elk bijgevoegd bestand met het record waar het bij hoort. Gebruik daar `Edit` om een bestand een andere naam te geven.
- Als je een document [e-mailt](/customize/email/), kun je de bijlagen ervan meesturen.

Bijgevoegde bestanden worden apart van de rest van je bedrijfsgegevens opgeslagen. Vink `Attachments` aan wanneer je een [back-up](/admin/backup/) maakt, anders worden ze niet meegenomen.

## Mappen

Sommige bestanden horen niet bij één transactie: de belastingaangifte van het jaar, een huurcontract, een verzekeringspolis. Een map is een plek om ze aan te koppelen.

Schakel het tabblad `Folders` in met `Customize`, klik op `New Folder` en geef de map een `Description`, zoals “Belastingdocumenten 2025”. Open de map daarna met `View` en voeg bestanden bij zoals bij elk ander record.

Een map heeft geen invloed op je boekhouding. Wil je per map meer vastleggen, voeg dan een [eigen veld](/customize/custom-fields/) toe dat op mappen is geplaatst en toon het als kolom.
