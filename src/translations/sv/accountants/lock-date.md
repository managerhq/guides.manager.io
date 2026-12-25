---
title: "Låsdatum"
description: "Hindra att transaktioner i en avslutad period läggs till, ändras eller raderas."
sourceHash: "39a4e0c0ca23"
---
Eftersom Manager räknar fram sina rapporter ur dina dokument ändras gamla rapporter när ett gammalt dokument ändras. Det är praktiskt medan en period är öppen och farligt när den väl har rapporterats. Låsdatumet skyddar avslutade perioder.

## Ställ in det

1. Gå till `Settings` → `Lock Date`.
2. Kryssa i `Lock accounting periods`.
3. Ange den sista dagen i perioden som du vill skydda i `Until`.
4. Klicka på `Update`.

Ett hänglås visas högst upp i företaget så länge ett låsdatum är inställt. Håll muspekaren över det för att se datumet. Klicka på det för att gå direkt till formuläret `Lock Date`.

## Vad det spärrar

Transaktioner som är daterade **på eller före** låsdatumet kan inte:

- skapas,
- raderas eller
- redigeras på ett sätt som skulle ändra bokföringen.

Du kan fortfarande rätta sådant som inte påverkar siffrorna, till exempel en beskrivning, på en låst transaktion.

Det spärrar också:

- valutakurser och styckkostnader för lager som är daterade i den låsta perioden,
- `Batch Delete` av låsta transaktioner,
- importerade kontoutdragsrader som är daterade på eller före låsdatumet, vilka hoppas över.

`Inventory Cost Correction` räknar bara om datum efter låsdatumet.

## När du ska flytta det

| När | Sätt låsdatumet till |
|---|---|
| Du har lämnat in en deklaration för en period | Den sista dagen i den perioden |
| Din redovisningskonsult har gjort klart årets bokslut | Balansdagen |
| Du har gjort klart och kontrollerat en månad | Den sista dagen i den månaden, om du vill ha kontroll månad för månad |

## Ändra i en låst period

Om du måste rätta något i en låst period:

1. Gå till `Settings` → `Lock Date` och flytta tillbaka datumet, eller avmarkera rutan.
2. Gör ändringen.
3. Ställ in låsdatumet igen.

Medan låset är avstängt visas hänglåset öppet, som en påminnelse om att slå på det igen.

Låsdatumet är ett skydd mot misstag, inte en säkerhetsspärr: alla som kan öppna inställningen `Lock Date` kan ändra det. I server- och molnversionerna bör du ge den behörigheten bara till dem som ska ha den. Se [Användare och behörigheter](/admin/users-and-permissions/).

::: warning Tänk efter innan du låser upp
Om periodens siffror redan har gått till en skattemyndighet, en bank eller aktieägare innebär en ändring att bokföringen inte längre stämmer med det som har rapporterats. Ofta är det bättre att göra rättelsen i den innevarande perioden och anteckna varför.
:::
