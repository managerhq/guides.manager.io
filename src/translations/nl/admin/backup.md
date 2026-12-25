---
title: "Back-up maken en terugzetten"
description: "Maak een kopie van een bedrijf die je kunt terugzetten na een fout, een kapotte computer of een diefstal. Hoe vaak, waar je hem bewaart en hoe je hem terugzet."
sourceHash: "2274e2bbb696"
---
Een back-up is een kopie van één bedrijf in één bestand. Daarmee krijg je je boekhouding terug na een kapotte schijf, een gestolen laptop of een fout die je niet ongedaan kunt maken. Zonder back-up kun je alles kwijtraken.

In de desktop- en de servereditie ben je **zelf verantwoordelijk voor je back-ups**. Niets maakt ze voor je.

## Een back-up maken

1. Open het bedrijf.
2. Klik rechtsboven op `Backup`.
3. Kies de opties:

| Optie | Wat ze doet |
|---|---|
| `Timestamp` | Zet de datum van vandaag in de bestandsnaam, bijvoorbeeld `Northwind (2026-03-31).manager`. Vink deze optie aan, zodat back-ups elkaar niet overschrijven |
| `Attachments` | Neemt de bestanden mee die je aan records hebt gekoppeld. De back-up is dan een `.tar`-bestand met het bedrijf en de bijlagen erin |

4. Sla het bestand op.

Een back-up bevat één bedrijf. Heb je meerdere bedrijven, maak dan van elk een back-up.

::: warning Bijlagen staan er los van
Het `.manager`-bestand bevat al je boekhoudgegevens: transacties, instellingen, de historie en het logboek van verzonden e-mail. Het bevat **geen** bijgevoegde bestanden, zoals gescande rekeningen. Gebruik je bijlagen, vink dan `Attachments` aan, anders zitten ze niet in je back-up.
:::

## Waar je back-ups bewaart

Een back-up op dezelfde schijf als het origineel beschermt je tegen fouten, maar niet tegen het verlies van de computer. Bewaar kopieën ergens anders:

- op een externe schijf die je daarna loskoppelt,
- bij een cloudopslagdienst,
- op een andere computer.

Bewaar er meer dan één. Als er drie weken geleden iets is misgegaan en je het vandaag pas merkt, zit hetzelfde probleem ook in de back-up van gisteren.

## Hoe vaak

De toets is eenvoudig: maak zo vaak een back-up dat je bereid en in staat bent om alles wat sinds de laatste back-up is vastgelegd opnieuw in te voeren.

| Activiteit | Back-up maken |
|---|---|
| Dagelijks gebruik | Elke dag waarop je gegevens invoert, of ten minste wekelijks |
| Vóór een bulkbewerking of een bankimport | Elke keer |
| Vóór een update van Manager | Elke keer |
| Na het afronden van een maand of een jaar | Bewaar die back-up voorgoed |

Een eenvoudige routine: vink `Timestamp` aan en maak aan het eind van elke werkdag een back-up in een map die je cloudopslagdienst synchroniseert.

## Een back-up terugzetten

Terugzetten betekent dat je de back-up als bedrijf importeert.

1. Ga naar het scherm `Businesses`.
2. Klik op `Add Business` → `Import Business`.
3. Kies het back-upbestand: een `.manager`-bestand, of een `.tar`-bestand als er bijlagen in zitten.
4. Klik op `Import Business`.

De import **overschrijft nooit** een bestaand bedrijf. Bestaat er al een bedrijf met dezelfde naam, dan wordt het geïmporteerde bedrijf toegevoegd met een nummer achter de naam, zoals “Northwind(1)”. Controleer of dit het bedrijf is dat je wilt hebben, verwijder daarna het oude en geef het nieuwe een andere naam.

Het geïmporteerde bedrijf krijgt de naam van het bestand. Een back-up die met `Timestamp` is gemaakt, komt dus binnen met de datum in de naam, zoals “Northwind (2026-03-31)”. Zo zie je welke kopie je voor je hebt. Wil je de datum weg hebben, hernoem dan het bestand voordat je het importeert, of gebruik achteraf `Rename`. De naam die op je documenten wordt afgedrukt, verandert hierdoor niet: dat is `Business Name` onder `Settings` → `Business Details`.

Open het geïmporteerde bedrijf en bekijk `Summary` voordat je erop vertrouwt. Zorg er daarna voor dat er maar één kopie in gebruik is. Bij twee bedrijven met bijna dezelfde naam boek je al snel iets in het verkeerde.

Oefen het terugzetten één keer, voordat je het nodig hebt.

Een back-up die met een nieuwere versie van Manager is gemaakt, kan niet met een oudere versie worden geopend. Werk Manager eerst bij.

## Ongedaan maken zonder back-up

Voor één enkele fout heb je misschien helemaal geen back-up nodig:

- **Bewerk of verwijder** de verkeerde transactie. De rapporten corrigeren zichzelf.
- **Historie**, rechtsboven in het bedrijf, toont elke wijziging met wie haar heeft aangebracht en wanneer, en laat zien hoe een record er daarvoor uitzag. Zie [Historie, updates en onderhoud](/admin/history-and-updates/).
- **Een verwijderd bedrijf** is niet gewist. Het gaat naar een prullenbak, waaruit je het kunt terugzetten.

## Een bedrijf verwijderen

Klik op het scherm `Businesses` op `Remove Business`, kies het bedrijf en bevestig. Het gaat naar de prullenbak.

Klik op het prullenbakpictogram om de verwijderde bedrijven te zien. Daar kun je kiezen voor `Restore Business`. Definitief wissen kan pas als een bedrijf meer dan 30 dagen in de prullenbak heeft gestaan.

## De cloudeditie

In de cloudeditie bewaart de dienst back-ups voor je. Je kunt met `Backup` nog steeds je eigen back-up downloaden, en het is verstandig dat aan het eind van elk boekjaar te doen.

## Desktop: automatisch een kopie buiten de deur

De desktopeditie bewaart alle bedrijven in één gegevensmap. Als je die map verplaatst naar een map die door een cloudopslagdienst wordt gesynchroniseerd, wordt elke wijziging automatisch buiten je computer gekopieerd: zie [Een bedrijf verplaatsen](/admin/moving-data/). Dat is een nuttige aanvulling, geen vervanging van gedateerde back-ups, want ook een fout wordt gesynchroniseerd.
