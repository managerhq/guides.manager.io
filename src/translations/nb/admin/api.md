---
title: "API-et og tilgangstokener"
navTitle: "API-et"
description: "La andre programmer lese og skrive Manager-dataene dine. Hva API-et kan gjøre, hvordan et program logger inn, og hvor du finner referansen."
sourceHash: "71ce3c43e84a"
---
Manager har et programmeringsgrensesnitt, et API, som lar andre programmer arbeide med dataene dine: en nettbutikk som oppretter fakturaer, et skript som importerer transaksjoner, et rapportverktøy som leser saldoer.

Du trenger API-et bare hvis du, eller en utvikler som arbeider for deg, skal koble Manager til noe annet. Det er mest nyttig i server- og skyutgaven, som andre programmer kan nå over nettverket.

## Hva det kan gjøre

Nesten alt skjemaene kan:

- **Lese** lister og enkeltposter: kunder, fakturaer, innbetalinger (i Manager kalt «Kvitteringer»), lagervarer, innstillinger.
- **Opprette, endre og slette** dem.
- **Lese rapporter** og visninger.
- **Laste opp vedlegg.**

Et program som er logget inn som en bruker, kan gjøre det brukeren har lov til: En bruker som ikke kan slette innbetalinger på skjermen, kan heller ikke slette dem gjennom API-et.

Med låsedatoen er det annerledes. Den kontrolleres av skjemaene på skjermen, ikke av API-et, så et program kan likevel skrive i en låst periode. Bygg denne kontrollen inn i programmet ditt hvis det er viktig for deg.

## Hvordan forespørslene ser ut

Forespørslene er vanlige HTTPS-forespørsler som sender og mottar JSON. Poster identifiseres med en nøkkel, og felt som viser til andre poster, for eksempel kunden på en faktura, inneholder nøkkelen til den posten.

I grove trekk:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Innlogging.** I server- og skyutgaven sender du brukernavnet og passordet til en Manager-bruker med hver forespørsel, med HTTP Basic-autentisering. Opprett en bruker for programmet, og gi den bare tilgangen programmet trenger. Skrivebordsutgaven har ingen brukere og krever ingen innlogging.
- **Valg av bedrift.** Oppgi navnet på bedriften i spørreparameteren ``business`` eller i headeren ``Manager-Business``. ``GET /api4/businesses`` lister opp bedriftene og krever ikke at du oppgir en.

Hvis du sender forespørsler raskere enn serveren godtar, svarer den med status 429 og ber deg prøve igjen etter ett sekund.

## Referansen

Hver operasjon har sin egen spesifikasjon, som lister opp feltene hver post har, i OpenAPI-formatet som de fleste utviklerverktøy kan lese. Spesifikasjonene er publisert på [www.manager.io](https://www.manager.io/extend/).

Din egen installasjon tilbyr de samme spesifikasjonene for versjonen du kjører, på ``/openapi/<operation>.json``. Bruk dem for å finne de nøyaktige stiene og feltnavnene: de genereres fra selve programvaren og er alltid oppdatert.

## Tilgangstokener

En tilgangstoken er en eldre måte for et program å logge inn på: en hemmelighet som tilhører én bedrift og brukes i stedet for brukernavn og passord. Det nåværende API-et, på ``/api4``, godtar ikke tilgangstokener. Bruk brukernavn og passord til nytt arbeid.

Hvis du har et program som allerede bruker en token:

1. Åpne bedriften og gå til `Settings` → `Access Tokens`.
2. Klikk på `New Access Token` og gi den et navn som sier hva den skal brukes til, for eksempel «Nettbutikk».
3. Åpne tokenen. Skjermbildet viser adressen forespørslene skal sendes til, og hemmeligheten. Hemmeligheten vises bare én gang: kopier den nå og oppbevar den trygt.

Gi hvert program sin egen token, slik at du kan trekke tilbake én uten at det påvirker de andre. For å trekke tilbake tilgangen sletter du tokenen.

::: warning Behandle en token som et passord
Alle som har hemmeligheten, kan lese og endre regnskapet ditt. Ikke send den på e-post, ikke legg den inn på en nettside, og ikke sjekk den inn i et kodelager. Det samme gjelder passordet til en bruker du har opprettet for et program.
:::

## Tips for utviklere

- **Utvikle mot en kopi.** Importer en sikkerhetskopi som en ekstra bedrift, og la programmet ditt peke på den mens du utvikler.
- **Se på en ekte post først.** Opprett en på skjermen, les den gjennom API-et, og bruk resultatet som mal for det du sender.
- **Navn og koder.** Gi kunder, varer og kontoer en `Code` hvis du trenger en stabil identifikator som er din egen, til å slå dem opp med.
- **Ikke bokfør posteringer direkte.** Opprett dokumenter: en faktura, en innbetaling. Manager utleder bokføringen fra dem, akkurat som for dokumenter som er registrert for hånd. Se [Hva hver transaksjon bokfører](/reference/postings/).
- **Masseimport uten kode.** Hvis jobben er en engangsimport, kan `Batch Create` fra et regneark være alt du trenger: se [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

## Utvidelser bruker det samme API-et

En [utvidelse](/customize/extensions/) er en nettside som vises inne i Manager, og som kaller API-et ``/api4`` som den innloggede brukeren. Hvis det du ønsker, er et verktøy for dem som bruker Manager, og ikke en kobling til et annet system, skriver du en utvidelse.

## Disse veiledningene er tilgjengelige for AI-agenter

Hver veiledning på dette nettstedet er også publisert som ren Markdown, med en oversikt på [/llms.txt](/llms.txt) og alt samlet i én fil på [/llms-full.txt](/llms-full.txt). En AI-assistent som hjelper deg med Manager, eller som skriver en integrasjon, kan lese dem.
