---
title: "Installer Manager og opprett en bedrift"
navTitle: "Installer og opprett en bedrift"
description: "Last ned skrivebordsutgaven, installer den, opprett din første bedrift og legg inn opplysningene om den."
sourceHash: "33e4dbfb909d"
---
Denne veiledningen bruker den gratis skrivebordsutgaven. Bruker du sky- eller serverutgaven, kan du hoppe til [Opprett en bedrift](#create-a-business): alt derfra og utover er likt.

## Last ned og installer

1. Gå til [www.manager.io/download](https://www.manager.io/download/).
2. Last ned filen for datamaskinen din og åpne den.

| System | Krever | Fil |
|---|---|---|
| Windows | Windows 10 (64-biters) eller nyere | `Manager-x64.appx` |
| macOS | macOS 12 eller nyere | `Manager-arm64.dmg` for Apple Silicon, `Manager-x64.dmg` for Intel |
| Linux | Ubuntu 20.04, Fedora 38 eller nyere (64-biters) | `Manager-x86_64.AppImage` |

Du trenger verken konto, lisensnøkkel eller internettforbindelse for å bruke programmet.

## Opprett en bedrift

Når Manager åpnes, ser du skjermbildet `Businesses`. Det viser alle bedriftene du har i Manager. Første gang er det tomt.

1. Klikk på `Add Business` og deretter på `Create New Business`.
2. Skriv navnet i feltet `Business Name`.
3. Klikk på `Create New Business`.

Manager åpner den nye bedriften. Den har fire faner nedover venstre side: `Summary`, `Journal Entries`, `Reports` og `Settings`.

::: tip Én bedrift eller flere?
En «bedrift» i Manager er ett regnskap. Driver du to separate juridiske enheter, oppretter du to bedrifter. Driver du én enhet med flere filialer eller virksomhetsområder, oppretter du én bedrift og bruker [avdelinger](/accountants/divisions-and-projects/).
:::

## Legg inn opplysninger om bedriften

1. Gå til fanen `Settings`.
2. Klikk på `Business Details`.
3. Skriv inn navn og adresse. De skrives ut øverst på fakturaene og de andre dokumentene dine.
4. Vil du legge til en logo, bruker du feltet `Image`.
5. Klikk på `Update`.

`Address` er ett enkelt felt, og innholdet skrives ut slik du skriver det. Legg inn alt kundene trenger fra deg: postadresse, telefonnummer, e-postadresse. Et skatte- eller organisasjonsnummer kan også stå der, eller i et [egendefinert felt](/customize/custom-fields/) som plasseres under `Business Details`.

::: note To navn
En bedrift har to navn. Navnet du skrev da du opprettet den, er navnet på filen og det som vises på skjermbildet `Businesses`. `Business Name` under `Business Details` er det som skrives ut på fakturaer og rapporter. De kan være forskjellige: et kort navn i listen, bedriftens fulle navn på dokumentene. Lar du `Business Name` stå tomt, viser dokumentene det første navnet.
:::

## Angi valuta og formater

Fortsatt under `Settings`:

- `Currencies` → `Base Currency`: skriv inn koden (for eksempel USD), navnet og symbolet. Basisvalutaen er den valutaen rapportene dine vises i. Angi den før du registrerer transaksjoner.
- `Date & Number Format`: velg hvordan datoer, klokkeslett og tall skal vises, og hvilken dag uken starter på i kalenderen du velger datoer fra. Disse formatene gjelder for denne bedriften. En annen bedrift kan bruke andre.

Handler du i mer enn én valuta, kan du lese [Slik fungerer flere valutaer](/currencies/how-it-works/) senere. Du trenger det ikke ennå.

## Dataene lagres mens du arbeider

Det finnes ingen Lagre-knapp for bedriften som helhet. Hver gang du klikker på `Create` eller `Update` i et skjema, skrives endringen til disken.

Hver bedrift er én fil, med bedriftens navn og filendelsen `.manager`. I skrivebordsutgaven ligger disse filene i en mappe som heter `Manager.io`, i Dokumenter-mappen din. For å holde dem trygge bør du ta sikkerhetskopier: se [Sikkerhetskopiering og gjenoppretting](/admin/backup/).

## Neste steg

- [Finn frem i programmet](/start/tour/)
- [Velg fanene dine](/start/tabs/)
- [Dine første transaksjoner](/start/first-transactions/)
- [Øv i en testbedrift](/start/practice-business/)
