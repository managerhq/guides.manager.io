---
title: "Gentagne transaktioner"
description: "Opsæt fakturaer, regninger, lønsedler og posteringer, der gentager sig, og opret dem hver periode med nogle få klik."
sourceHash: "1a0ba54e5fab"
---
Nogle transaktioner er de samme hver måned: husleje, en faktura for et fast honorar, en løn, et afdrag på et lån. En gentaget transaktion er en skabelon med en tidsplan. Når en af dem er klar til oprettelse, minder Manager dig om det og opretter dokumentet for dig.

## Hvad der kan gentages

Salgstilbud, salgsordrer, salgsfakturaer, indkøbsordrer, købsfakturaer, indbetalinger (i Manager: »Kvitteringer«), betalinger, interne kontooverførsler, lønsedler og posteringer. Hver type er tilgængelig, når dens fane er slået til.

## Opret en

**Ud fra et eksisterende dokument** (det nemmeste): åbn dokumentet med `View`, klik på `Copy to`, og vælg `New Recurring Sales Invoice` eller det tilsvarende. Manager kopierer indholdet; du tilføjer tidsplanen.

**Fra bunden:** gå til `Settings` → `Recurring Transactions`, vælg typen, og klik på knappen `New Recurring …`.

### Tidsplanen

| Felt | Betydning |
|---|---|
| Næste opgave dato | Den dato, det næste dokument skal have |
| `Every` | Hvor ofte: et antal måneder, uger eller dage. Brug 12 måneder for årligt |
| Dag i måneden | For månedlige tidsplaner: den samme dag hver måned eller den sidste dag |
| Slutter | `Until further notice` eller på en dato |

Resten af formularen er den samme som i det almindelige dokument: kunde eller leverandør, linjer, beløb, momskoder. Gentagne salgsfakturaer har desuden betalingsbetingelserne i dage.

## Sådan oprettes de

Gentagne transaktioner bliver **ikke oprettet i det stille**. Manager venter på, at du bekræfter, så intet bliver bogført i dit regnskab eller sendt til en kunde uden din viden.

1. Når en skabelons næste dato er nået, vises et tal ved siden af den relevante fane, og fanen viser en besked om, at gentagne transaktioner afventer oprettelse.
2. Klik på beskeden for at se listen over de afventende transaktioner.
3. Sæt flueben ved dem, der skal oprettes, og klik på `Batch Create`.

Hvert dokument:

- dateres på sin planlagte dato,
- får det næste automatiske referencenummer og
- er fra da af et almindeligt dokument. Skabelonen ændres ikke, når du redigerer det.

Skabelonens næste dato rykker derefter ét interval frem.

::: tip Når du er kommet bagud
Hvis du ikke har åbnet Manager i tre måneder, er en månedlig skabelon tre perioder bagud. Hver `Batch Create` opretter én periode, så gentag den, indtil intet afventer.
:::

## Ændre eller stoppe

Gå til `Settings` → `Recurring Transactions`, åbn skabelonen, og redigér den. Ændringerne gælder for dokumenter, der oprettes fra da af. Hvis du vil stoppe den, skal du angive en slutdato eller slette skabelonen. Dokumenter, der allerede er oprettet, påvirkes ikke.

Hvis du vil springe en periode over, for eksempel når en kunde sætter et abonnement på pause i en måned, skal du redigere skabelonen og flytte datoen for det næste dokument (feltet »Næste opgave dato«) frem til den næste dato, hvor du faktisk vil have et dokument.

Hvis du kun vil ændre et enkelt dokument, skal du først oprette det og derefter redigere dokumentet.

## Ting, der varierer en smule

Hvis beløbet ændrer sig hver gang, som på en elregning, sparer en gentaget transaktion stadig arbejde: opret den fra listen over afventende transaktioner, og ret derefter beløbet på dokumentet.

## Idéer

| Gentaget | Til |
|---|---|
| Salgsfaktura | Husleje opkrævet hos lejere, faste honorarer, abonnementer, vedligeholdelseskontrakter |
| Købsfaktura | Husleje, leasing, forsikringsrater, softwareabonnementer |
| Betaling | Afdrag på lån, faste overførsler |
| Lønseddel | Fastlønnede medarbejdere |
| Postering | Månedlig udgiftsførsel af en forudbetaling, en månedlig periodisering |
| Intern kontooverførsel | En fast overførsel til en opsparingskonto eller en konto til skattehensættelser |
