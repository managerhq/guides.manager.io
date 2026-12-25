---
title: "Installér Manager, og opret en virksomhed"
navTitle: "Installér og opret en virksomhed"
description: "Hent desktopudgaven, installér den, opret din første virksomhed, og indtast dens oplysninger."
sourceHash: "33e4dbfb909d"
---
Denne vejledning bruger den gratis desktopudgave. Bruger du cloud- eller serverudgaven, kan du springe til [Opret en virksomhed](#create-a-business): alt derfra er ens.

## Hent og installér

1. Gå til [www.manager.io/download](https://www.manager.io/download/).
2. Hent filen til din computer, og åbn den.

| System | Kræver | Fil |
|---|---|---|
| Windows | Windows 10 (64-bit) eller nyere | `Manager-x64.appx` |
| macOS | macOS 12 eller nyere | `Manager-arm64.dmg` til Apple Silicon, `Manager-x64.dmg` til Intel |
| Linux | Ubuntu 20.04, Fedora 38 eller nyere (64-bit) | `Manager-x86_64.AppImage` |

Du behøver hverken konto, licensnøgle eller internetforbindelse for at bruge programmet.

## Opret en virksomhed

Når Manager åbner, ser du skærmbilledet `Businesses`. Det viser alle de virksomheder, du har i Manager. Første gang er det tomt.

1. Klik på `Add Business` og derefter på `Create New Business`.
2. Skriv navnet i `Business Name`.
3. Klik på `Create New Business`.

Manager åbner den nye virksomhed. Den har fire faner ned langs venstre side: `Summary`, `Journal Entries`, `Reports` og `Settings`.

::: tip Én virksomhed eller flere?
En »virksomhed« i Manager er ét regnskab. Driver du to særskilte juridiske enheder, skal du oprette to virksomheder. Driver du én enhed med flere filialer eller aktiviteter, skal du oprette én virksomhed og bruge [afdelinger](/accountants/divisions-and-projects/).
:::

## Indtast virksomhedens oplysninger

1. Gå til fanen `Settings`.
2. Klik på `Business Details`.
3. Indtast navn og adresse. De bliver trykt øverst på dine fakturaer og andre dokumenter.
4. Vil du tilføje et logo, skal du bruge feltet `Image`.
5. Klik på `Update`.

`Address` er ét felt, og indholdet bliver trykt, præcis som du skriver det. Skriv alt det i feltet, som kunderne har brug for at vide om dig: postadresse, telefonnummer, e-mailadresse. Et momsnummer eller et virksomhedsregistreringsnummer kan også stå der, eller i et [brugerdefineret felt](/customize/custom-fields/), der er placeret på `Business Details`.

::: note To navne
En virksomhed har to navne. Det navn, du skrev, da du oprettede den, er navnet på dens fil og det, som skærmbilledet `Businesses` viser. `Business Name` under `Business Details` er det, der bliver trykt på fakturaer og rapporter. De kan være forskellige: et kort navn i listen, det fulde firmanavn på dokumenterne. Lader du `Business Name` stå tomt, viser dokumenterne det første navn.
:::

## Vælg valuta og formater

Stadig under `Settings`:

- `Currencies` → `Base Currency`: indtast koden (for eksempel USD), navnet og symbolet. Basisvalutaen er den valuta, dine rapporter er i. Vælg den, før du indtaster transaktioner.
- `Date & Number Format`: vælg, hvordan datoer, klokkeslæt og tal skal vises, og hvilken dag ugen begynder med i den kalender, du vælger datoer i. Formaterne hører til denne virksomhed. En anden virksomhed kan bruge nogle andre.

Handler du i mere end én valuta, kan du senere læse [Sådan fungerer flere valutaer](/currencies/how-it-works/). Du har ikke brug for det endnu.

## Dine data gemmes, mens du arbejder

Der er ingen Gem-knap til virksomheden som helhed. Hver gang du klikker på `Create` eller `Update` i en formular, bliver ændringen skrevet til disken.

Hver virksomhed er én fil, der har navn efter virksomheden og filendelsen `.manager`. I desktopudgaven ligger filerne i en mappe, der hedder `Manager.io`, i din mappe Dokumenter. Pas på dem ved at tage backup: se [Backup og gendannelse](/admin/backup/).

## Næste skridt

- [Find rundt i programmet](/start/tour/)
- [Vælg dine faner](/start/tabs/)
- [Dine første transaktioner](/start/first-transactions/)
- [Øv dig i en testvirksomhed](/start/practice-business/)
