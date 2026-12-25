---
title: "Utvidelser"
description: "Tillegg som setter opp avgiftene i landet ditt, bygger en kontoplan, leverer dokumenttemaer og mer."
sourceHash: "388f8d754fd8"
---
Utvidelser tilfører Manager ting som ikke er innebygd for alle: avgiftsoppsett og avgiftsoppgaver for bestemte land, ferdige kontoplaner, dokumentdesign og verktøy for bestemte oppgaver.

## Finn og åpne en utvidelse

Klikk på `Extensions` i topplinjen. Katalogen viser hva som er tilgjengelig, gruppert etter region og tilpasset språket ditt.

Her finner du blant annet:

| Type | Eksempler |
|---|---|
| Oppsettverktøy | Et verktøy som bygger en kontoplan; et verktøy som kopierer oppsettet fra én bedrift til en annen |
| Utseende | Dokumenttemaer |
| Landpakker | Skattekoder, avgiftsoppgaver og lønnshjelpemidler for bestemte land, blant dem Australia, Storbritannia, Irland, New Zealand, Nederland, Sør-Afrika, De forente arabiske emirater, Saudi-Arabia, Bahrain, Oman og Ghana |
| Fellesskapet | Utvidelser skrevet av andre brukere |

Klikk på en utvidelse for å åpne den. Den åpnes i et panel ved siden av arbeidet ditt.

::: tip Start her når du setter opp
Hvis det finnes en pakke for landet ditt, kjør den før du oppretter skattekoder for hånd. Det sparer tid, og rapporteringskategoriene blir riktige.
:::

## Hva en utvidelse kan gjøre

En utvidelse er en liten nettside som arbeider med dataene i bedriften din gjennom programmeringsgrensesnittet til Manager. Den opptrer som **deg**: Den kan bare se og endre det din egen bruker har lov til. Den kan ikke gi seg selv mer tilgang.

Det betyr også at en utvidelse kan endre dataene dine. Ta en [sikkerhetskopi](/admin/backup/) før du kjører en som gjør endringer.

## Egendefinerte knapper

En egendefinert knapp legger en utvidelse på et bestemt skjermbilde, slik at den bare er ett klikk unna der du trenger den.

Gå til `Settings` → `Custom Buttons` og klikk på `New Custom Button`.

| Felt | Hva du skriver inn |
|---|---|
| `Name` | Teksten på knappen |
| Kilde | Enten en ekstern nettadresse som begynner med https, eller HTML-koden til selve siden |
| `Placement` | Skjermbildet knappen vises på, for eksempel visningen av en salgsfaktura |

## Skriv din egen

Kan du skrive en nettside, kan du skrive en utvidelse. Den snakker med Manager gjennom det samme grensesnittet som er beskrevet i [API-et](/admin/api/). Dokumentasjon for utviklere finner du på [www.manager.io](https://www.manager.io/extend/).

## Eldre skriptutvidelser

Bedrifter som brukte den tidligere typen utvidelser, finner dem under `Settings` → `Obsolete Features`. De er beholdt for at gamle filer skal fortsette å virke, og bør ikke brukes til noe nytt.
