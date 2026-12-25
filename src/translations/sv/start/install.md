---
title: "Installera Manager och skapa ett företag"
navTitle: "Installera och skapa ett företag"
description: "Ladda ner skrivbordsversionen, installera den, skapa ditt första företag och fyll i dess uppgifter."
sourceHash: "33e4dbfb909d"
---
Den här guiden utgår från den kostnadsfria skrivbordsversionen. Om du använder moln- eller serverversionen kan du hoppa till [Skapa ett företag](#create-a-business): allt därifrån är likadant.

## Ladda ner och installera

1. Gå till [www.manager.io/download](https://www.manager.io/download/).
2. Ladda ner filen för din dator och öppna den.

| System | Kräver | Fil |
|---|---|---|
| Windows | Windows 10 (64-bitars) eller senare | `Manager-x64.appx` |
| macOS | macOS 12 eller senare | `Manager-arm64.dmg` för Apple Silicon, `Manager-x64.dmg` för Intel |
| Linux | Ubuntu 20.04, Fedora 38 eller senare (64-bitars) | `Manager-x86_64.AppImage` |

Du behöver varken konto, licensnyckel eller internetanslutning för att använda programmet.

## Skapa ett företag

När Manager öppnas ser du skärmen `Businesses`. Den visar alla företag som du har i Manager. Första gången är den tom.

1. Klicka på `Add Business` och sedan på `Create New Business`.
2. Skriv namnet i `Business Name`.
3. Klicka på `Create New Business`.

Manager öppnar det nya företaget. Det har fyra flikar längs vänsterkanten: `Summary`, `Journal Entries`, `Reports` och `Settings`.

::: tip Ett företag eller flera?
Ett ”företag” i Manager är en bokföring. Om du driver två separata juridiska personer skapar du två företag. Om du driver en juridisk person med flera filialer eller verksamhetsgrenar skapar du ett företag och använder [avdelningar](/accountants/divisions-and-projects/).
:::

## Fyll i företagets uppgifter

1. Gå till fliken `Settings`.
2. Klicka på `Business Details`.
3. Ange namn och adress. De skrivs ut högst upp på dina fakturor och andra dokument.
4. Vill du lägga till en logotyp använder du fältet `Image`.
5. Klicka på `Update`.

`Address` är en enda ruta som skrivs ut precis som du fyller i den. Skriv in allt som kunderna behöver veta om dig: postadress, telefonnummer, e-postadress. Ett momsregistreringsnummer eller organisationsnummer kan också stå där, eller i ett [anpassat fält](/customize/custom-fields/) som placeras på `Business Details`.

::: note Två namn
Ett företag har två namn. Det namn du skrev när du skapade företaget är namnet på dess fil och det som skärmen `Businesses` visar. `Business Name` under `Business Details` är det som skrivs ut på fakturor och rapporter. De kan vara olika: ett kort namn i listan och det fullständiga firmanamnet på dokumenten. Om du lämnar `Business Name` tomt visar dokumenten det första namnet.
:::

## Ställ in valuta och format

Fortfarande i `Settings`:

- `Currencies` → `Base Currency`: ange koden (till exempel USD), namnet och symbolen. Basvalutan är den valuta som dina rapporter visas i. Ställ in den innan du registrerar transaktioner.
- `Date & Number Format`: välj hur datum, klockslag och tal ska visas och vilken dag veckan börjar på i kalendern där du väljer datum. Formaten gäller för det här företaget. Ett annat företag kan ha andra.

Om du handlar i mer än en valuta kan du läsa [Så fungerar flera valutor](/currencies/how-it-works/) senare. Du behöver det inte ännu.

## Dina data sparas medan du arbetar

Det finns ingen spara-knapp för företaget som helhet. Varje gång du klickar på `Create` eller `Update` i ett formulär skrivs ändringen till disken.

Varje företag är en fil som heter som företaget och har filändelsen `.manager`. I skrivbordsversionen ligger filerna i en mapp som heter `Manager.io` i din dokumentmapp. Gör säkerhetskopior för att skydda dem: se [Säkerhetskopiera och återställa](/admin/backup/).

## Nästa steg

- [Hitta runt i programmet](/start/tour/)
- [Välj dina flikar](/start/tabs/)
- [Dina första transaktioner](/start/first-transactions/)
- [Öva i ett testföretag](/start/practice-business/)
