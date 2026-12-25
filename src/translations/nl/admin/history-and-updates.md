---
title: "Historie, updates en onderhoud"
navTitle: "Historie en updates"
description: "Zie wie wat heeft gewijzigd en wanneer, houd Manager up-to-date en begrijp de versienummers."
sourceHash: "0a3f02673854"
---
## Historie

Manager legt elke wijziging in een bedrijf vast: elk record dat is aangemaakt, gewijzigd of verwijderd.

Open het bedrijf en klik rechtsboven op `History`. Je hebt volledige toegang tot het bedrijf nodig.

| Kolom | Toont |
|---|---|
| `Timestamp` | Wanneer |
| `User` | Wie. In de desktopeditie is er één gebruiker |
| `Description` | Welk record |
| `Action` | Aangemaakt, bijgewerkt of verwijderd |

Filter op gebruiker, op soort record of op actie. Klik in een rij op `View` om de waarden van het record voor en na de wijziging te zien, met de oude waarden doorgehaald.

Wil je alleen de historie van één record zien, open het record dan met `View` en klik op de kleine knop `History` onder aan het scherm. Die beantwoordt de vraag “wanneer is deze factuur aangemaakt en wie heeft haar sindsdien gewijzigd?” zonder dat je hoeft te zoeken.

Het versturen van een e-mail is geen wijziging in je boekhouding en staat dus niet in `History`. Verzonden e-mail heeft een eigen lijst: zie hieronder.

Toepassingen:

- **Er is iets veranderd en je weet niet waarom.** Zoek het record op in `History` en zie wie het heeft gewijzigd en hoe het daarvoor was.
- **Er is iets verwijderd.** `History` toont wat erin stond, zodat je het opnieuw kunt invoeren.
- **Een wijziging moet worden teruggedraaid.** De knop `Undo` onder aan een historiepagina zet de wijzigingen die daar staan terug naar hun vorige waarden. Als één actie meerdere records heeft gewijzigd, worden ze samen teruggezet. Ongedaan maken kan zelf niet ongedaan worden gemaakt, dus lees eerst wat er op de pagina staat.
- **Controle.** Een eigenaar of accountant kan doorlopen wat er is ingevoerd sinds de laatste keer dat hij of zij keek.

::: warning Voordat je iets ongedaan maakt
- `Undo` is niet beperkt tot de laatste wijziging. Je kunt elke regel in de lijst ongedaan maken, in elke volgorde.
- Het werkt alleen als het record nog zo is als die wijziging het heeft achtergelaten. Is het record daarna opnieuw gewijzigd, dan gebeurt er niets: maak eerst de latere wijziging ongedaan, of bewerk het record met de hand.
- Een regel die je ongedaan maakt, verdwijnt uit `History`.
- Records verwijzen naar elkaar. Het ongedaan maken van de aanmaak van een vast activum raakt bijvoorbeeld de inkoopfactuur waarmee het is gekocht. Als andere records afhangen van het record dat je terugzet, maak dan eerst een [back-up](/admin/backup/).
:::

De historie is onderdeel van het bedrijfsbestand en gaat dus mee met back-ups.

## E-mails en bijlagen

Naast `History`:

- `Emails` toont elke e-mail die vanuit het bedrijf is verstuurd, met de status.
- `Attachments` toont elk bestand dat aan een record is gekoppeld, zodra er ten minste één is.

## Manager bijwerken

Manager wordt voortdurend verbeterd en er komen vaak nieuwe versies uit. Je hebt ze niet allemaal nodig. Werk bij wanneer een release iets bevat dat je wilt hebben, of om de maand of twee maanden om bij te blijven.

### Versienummers

Een versienummer bestaat uit een datum en een buildnummer: `26.5.15.3605` is de versie die op 15 mei 2026 is uitgebracht. De lijst met releases, met wat er in elke release is veranderd, staat op [www.manager.io/releases](https://www.manager.io/releases/).

De versie die je gebruikt, staat in het grijs onder aan elk scherm. In de desktopeditie staat ze ook onder `Help` → `About`. Vermeld haar als je om hulp vraagt.

### Desktopeditie

1. Maak een [back-up](/admin/backup/) van elk bedrijf.
2. Download de actuele versie van [www.manager.io/download](https://www.manager.io/download/).
3. Installeer haar over de oude heen. Verwijder eerst niets. Sleep op macOS de nieuwe Manager naar Apps en laat hem de oude kopie vervangen.

De installatie komt niet aan je gegevens. Elk bedrijf wordt automatisch bijgewerkt wanneer je het voor het eerst opent.

### Servereditie

Zie [Servereditie](/admin/server-edition/).

### Cloudeditie

Draait altijd op de nieuwste versie. Je hoeft niets te doen.

::: warning Je kunt niet terug
Zodra een nieuwere versie een bedrijf heeft geopend, opent een oudere versie het niet meer. Dat is van belang als er twee computers in het spel zijn: als je accountant bijwerkt en je bedrijf terugstuurt, moet jij ook bijwerken voordat je het kunt importeren. De cloudeditie draait altijd op de nieuwste versie, dus werk je desktopeditie bij voordat je een back-up uit de cloud importeert.

Moet je ooit terug naar een oudere versie, dan kan dat alleen door een back-up terug te zetten die vóór de update is gemaakt.
:::

## Taal en weergave

- De taalschakelaar in de bovenste balk wijzigt voor jou de taal van de schermen van Manager. Hij verandert niets aan je gegevens of aan wat in je eigen woorden wordt afgedrukt. Manager is er in ongeveer zeventig talen.
- De schakelaar voor de donkere modus staat ernaast.

### Wat bij een taalwissel wel en niet wordt vertaald

Manager vertaalt zijn eigen woorden: namen van tabbladen, veldlabels, knoppen, rapporttitels en de namen van ingebouwde rekeningen. Wat je zelf hebt getypt, vertaalt het niet: de rekeningen en groepen die je hebt aangemaakt, artikelnamen, omschrijvingen, namen van eigen velden, voetteksten.

De ingebouwde labels op afgedrukte documenten volgen de taal waarin je op dat moment werkt. Wil je voor één klant een factuur in het Frans maken, schakel dan over naar Frans, open de factuur, druk haar af of e-mail haar, en schakel daarna terug.

Als je in twee talen werkt:

- Geef je eigen rekeningen een naam in beide talen, bijvoorbeeld “Donaciones | Donations”. Ingebouwde rekeningen worden voor je vertaald.
- Schrijf omschrijvingen, betalingsvoorwaarden en voetteksten in de taal van degene die het document gaat lezen.
- Schakel heen en weer en bekijk je documenten in elke taal voordat je er een verstuurt.

Bij Arabisch, Dhivehi, Hebreeuws, Koerdisch, Pasjtoe, Perzisch en Urdu lopen het hele scherm en je documenten van rechts naar links.

## Schijfruimte vrijmaken

Op het scherm `Businesses` staat bij elk bedrijf de grootte van het bestand. Klik op de grootte om bij `Vacuum` te komen. Die functie bouwt het bestand opnieuw op en maakt de ruimte vrij die verwijderde records hebben achtergelaten. Dat is zelden nodig.

## Blokkeerdatum

Wil je voorkomen dat afgesloten perioden nog worden gewijzigd, zie dan [Blokkeerdatum](/accountants/lock-date/).
