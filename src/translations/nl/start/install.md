---
title: "Manager installeren en een bedrijf aanmaken"
navTitle: "Installeren en een bedrijf aanmaken"
description: "Download de desktopeditie, installeer die, maak je eerste bedrijf aan en vul de gegevens ervan in."
sourceHash: "33e4dbfb909d"
---
Deze handleiding gaat uit van de gratis desktopeditie. Gebruik je de cloud- of servereditie, ga dan meteen naar [Een bedrijf aanmaken](#create-a-business): vanaf daar is alles hetzelfde.

## Downloaden en installeren

1. Ga naar [www.manager.io/download](https://www.manager.io/download/).
2. Download het bestand voor jouw computer en open het.

| Systeem | Vereist | Bestand |
|---|---|---|
| Windows | Windows 10 (64-bits) of nieuwer | `Manager-x64.appx` |
| macOS | macOS 12 of nieuwer | `Manager-arm64.dmg` voor Apple Silicon, `Manager-x64.dmg` voor Intel |
| Linux | Ubuntu 20.04, Fedora 38 of nieuwer (64-bits) | `Manager-x86_64.AppImage` |

Je hebt geen account, licentiecode of internetverbinding nodig om het te gebruiken.

## Een bedrijf aanmaken

Als Manager opent, zie je het scherm `Businesses`. Daar staat elk bedrijf dat je in Manager bijhoudt. De eerste keer is het leeg.

1. Klik op `Add Business` en daarna op `Create New Business`.
2. Typ de naam in het veld `Business Name`.
3. Klik op `Create New Business`.

Manager opent het nieuwe bedrijf. Aan de linkerkant staan vier tabbladen onder elkaar: `Summary`, `Journal Entries`, `Reports` en `Settings`.

::: tip Eén bedrijf of meerdere?
Een “bedrijf” in Manager is één boekhouding. Heb je twee afzonderlijke rechtspersonen, maak dan twee bedrijven aan. Heb je één rechtspersoon met meerdere vestigingen of activiteiten, maak dan één bedrijf aan en gebruik [divisies](/accountants/divisions-and-projects/).
:::

## Je bedrijfsgegevens invullen

1. Ga naar het tabblad `Settings`.
2. Klik op `Business Details`.
3. Vul de naam en het adres in. Die worden bovenaan je facturen en andere documenten afgedrukt.
4. Wil je een logo toevoegen, gebruik dan het veld `Image`.
5. Klik op `Update`.

`Address` is één tekstvak, dat wordt afgedrukt zoals je het invult. Zet er alles in wat klanten van je moeten weten: postadres, telefoonnummer, e-mailadres. Een belastingnummer of het inschrijvingsnummer van je bedrijf kan er ook bij, of in een [eigen veld](/customize/custom-fields/) dat je op `Business Details` plaatst.

::: note Twee namen
Een bedrijf heeft twee namen. De naam die je bij het aanmaken hebt getypt, is de naam van het bestand en de naam die het scherm `Businesses` toont. `Business Name` onder `Business Details` is wat op facturen en rapporten wordt afgedrukt. Ze mogen verschillen: een korte naam in de lijst, de volledige handelsnaam op documenten. Laat je `Business Name` leeg, dan staat op documenten de eerste naam.
:::

## Je valuta en notaties instellen

Nog steeds onder `Settings`:

- `Currencies` → `Base Currency`: vul de code (bijvoorbeeld USD), de naam en het symbool in. De basisvaluta is de valuta waarin je rapporten luiden. Stel die in voordat je transacties invoert.
- `Date & Number Format`: kies hoe datums, tijden en getallen worden weergegeven, en op welke dag de week begint in de kalender waarin je datums kiest. Deze notaties horen bij dit bedrijf. Een ander bedrijf kan andere gebruiken.

Werk je met meer dan één valuta, lees dan later [Hoe meerdere valuta werken](/currencies/how-it-works/). Dat heb je nu nog niet nodig.

## Je gegevens worden opgeslagen terwijl je werkt

Er is geen knop Opslaan voor het bedrijf als geheel. Elke keer dat je in een formulier op `Create` of `Update` klikt, wordt de wijziging naar de schijf geschreven.

Elk bedrijf is één bestand, dat de naam van het bedrijf draagt en de extensie `.manager` heeft. In de desktopeditie staan deze bestanden in een map met de naam `Manager.io` in je map Documenten. Maak back-ups om ze veilig te stellen: zie [Back-up maken en terugzetten](/admin/backup/).

## Volgende stappen

- [De weg vinden in Manager](/start/tour/)
- [Kies je tabbladen](/start/tabs/)
- [Je eerste transacties](/start/first-transactions/)
- [Oefenen in een testbedrijf](/start/practice-business/)
