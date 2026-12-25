---
title: "Tillägg"
description: "Tillägg som ställer in ditt lands skatter, bygger en kontoplan, tillhandahåller dokumentteman och mycket mer."
sourceHash: "388f8d754fd8"
---
Tillägg ger Manager sådant som inte är inbyggt för alla: landsspecifika momsinställningar och deklarationer, färdiga kontoplaner, dokumentdesigner och verktyg för särskilda uppgifter.

## Hitta och öppna ett tillägg

Klicka på `Extensions` i det övre fältet. Katalogen visar vad som finns, grupperat efter region och anpassat till ditt språk.

Där hittar du bland annat:

| Typ | Exempel |
|---|---|
| Inställningsverktyg | Ett verktyg som bygger en kontoplan; ett verktyg som kopierar inställningar från ett företag till ett annat |
| Utseende | Dokumentteman |
| Landspaket | Momskoder, deklarationer och hjälpmedel för löner för enskilda länder, bland dem Australien, Storbritannien, Irland, Nya Zeeland, Nederländerna, Sydafrika, Förenade Arabemiraten, Saudiarabien, Bahrain, Oman och Ghana |
| Användarbidrag | Tillägg skrivna av andra användare |

Klicka på ett tillägg för att öppna det. Det öppnas i en panel bredvid ditt arbete.

::: tip Börja här när du ställer in företaget
Om det finns ett paket för ditt land kör du det innan du skapar momskoder för hand. Det sparar tid och ger rätt rapporteringskategorier.
:::

## Vad ett tillägg kan göra

Ett tillägg är en liten webbsida som arbetar med ditt företags data via Managers programmeringsgränssnitt. Det agerar som **du**: det kan bara se och ändra det som din egen användare har rätt till. Det kan inte ge sig självt mer behörighet.

Det betyder också att ett tillägg kan ändra dina data. Gör en [säkerhetskopia](/admin/backup/) innan du kör ett tillägg som gör ändringar.

## Anpassade knappar

En anpassad knapp lägger ett tillägg på en viss skärm, så att det finns ett klick bort där du behöver det.

Gå till `Settings` → `Custom Buttons` och klicka på `New Custom Button`.

| Fält | Vad du anger |
|---|---|
| `Name` | Texten på knappen |
| Källa | Antingen en extern webbadress som börjar med https eller själva sidans HTML |
| `Placement` | Den skärm som knappen visas på, till exempel visningen av en försäljningsfaktura |

## Skriva ett eget

Om du kan skriva en webbsida kan du skriva ett tillägg. Det kommunicerar med Manager via samma gränssnitt som beskrivs i [API:et](/admin/api/). Dokumentation för utvecklare finns på [www.manager.io](https://www.manager.io/extend/).

## Äldre skripttillägg

Företag som använde den tidigare typen av tillägg hittar dem under `Settings` → `Obsolete Features`. De finns kvar för att gamla filer ska fortsätta fungera och bör inte användas till något nytt.
