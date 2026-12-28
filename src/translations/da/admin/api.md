---
title: "API'et og adgangstokens"
navTitle: "API'et"
description: "Lad andre programmer læse og skrive dine data i Manager. Hvad API'et kan, hvordan et program logger ind, og hvor du finder referencen."
sourceHash: "71ce3c43e84a"
---
Manager har en programmeringsgrænseflade, et API, som lader andre programmer arbejde med dine data: en webshop, der opretter fakturaer, et script, der importerer transaktioner, et rapporteringsværktøj, der læser saldi.

Du har kun brug for API'et, hvis du selv, eller en udvikler, der arbejder for dig, skal koble Manager sammen med noget andet. Det er mest nyttigt i server- og cloududgaven, som andre programmer kan nå over netværket.

## Hvad det kan

Næsten alt det, formularerne kan:

- **Læse** lister og enkelte poster: kunder, fakturaer, indbetalinger (i Manager: »Kvitteringer«), lagervarer, indstillinger.
- **Oprette, opdatere og slette** dem.
- **Læse rapporter** og visninger.
- **Uploade vedhæftede filer.**

Et program, der er logget ind som en bruger, kan gøre det, brugeren har lov til: En bruger, der ikke kan slette indbetalinger på skærmen, kan heller ikke slette dem gennem API'et.

Med låsedatoen er det anderledes. Den kontrolleres af formularerne på skærmen, ikke af API'et, så et program kan stadig skrive i en låst periode. Byg den kontrol ind i dit program, hvis det betyder noget for dig.

## Sådan ser forespørgsler ud

Forespørgslerne er almindelige HTTPS-forespørgsler, der sender og modtager JSON. Poster identificeres med en nøgle, og felter, der henviser til andre poster, for eksempel kunden på en faktura, indeholder den pågældende posts nøgle.

I grove træk:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Login.** I server- og cloududgaven sender du brugernavn og adgangskode for en Manager-bruger med hver forespørgsel ved hjælp af HTTP Basic-godkendelse. Opret en bruger til programmet, og giv den kun den adgang, programmet har brug for. Desktopudgaven har ingen brugere og kræver intet login.
- **Valg af virksomhed.** Angiv virksomhedens navn i forespørgselsparameteren ``business`` eller i headeren ``Manager-Business``. ``GET /api4/businesses`` viser en liste over virksomhederne og kræver ikke, at du angiver en.

Hvis du sender forespørgsler hurtigere, end serveren vil tage imod dem, svarer den med status 429 og beder dig prøve igen efter et sekund.

## Referencen

Hver operation har sin egen specifikation, som viser felterne i hver post, i OpenAPI-formatet, som de fleste udviklerværktøjer kan læse. Specifikationerne er offentliggjort på [www.manager.io](https://www.manager.io/extend/).

Din egen installation leverer de samme specifikationer for den version, du kører, på ``/openapi/<operation>.json``. Brug dem til at finde de præcise stier og feltnavne: de genereres ud fra selve programmet og er altid aktuelle.

## Adgangstokens

En adgangstoken er en ældre måde for et program at logge ind på: en hemmelig nøgle, der hører til én virksomhed og træder i stedet for brugernavn og adgangskode. Det nuværende API på ``/api4`` accepterer ikke adgangstokens. Brug brugernavn og adgangskode til nyt arbejde.

Hvis du har et program, der allerede bruger en token:

1. Åbn virksomheden, og gå til `Settings` → `Access Tokens`.
2. Klik på `New Access Token`, og giv den et navn, der fortæller, hvad den skal bruges til, for eksempel »Webshop«.
3. Åbn tokenen. Skærmen viser den adresse, forespørgslerne skal sendes til, og den hemmelige nøgle. Nøglen vises kun én gang: kopiér den med det samme, og gem den et sikkert sted.

Giv hvert program sin egen token, så du kan trække én tilbage uden at påvirke de andre. Du trækker adgangen tilbage ved at slette tokenen.

::: warning Behandl en token som en adgangskode
Enhver, der har den hemmelige nøgle, kan læse og ændre dit regnskab. Send den ikke i en e-mail, læg den ikke på en webside, og tjek den ikke ind i et kodelager. Det samme gælder adgangskoden til en bruger, du har oprettet til et program.
:::

## Tips til udviklere

- **Udvikl mod en kopi.** Importér en backup som en ekstra virksomhed, og lad dit program arbejde mod den, mens du udvikler.
- **Se først på en rigtig post.** Opret en på skærmen, læs den gennem API'et, og brug resultatet som skabelon for det, du sender.
- **Navne og koder.** Giv kunder, varer og konti en `Code`, hvis du har brug for din egen stabile identifikation at slå dem op med.
- **Bogfør ikke posteringer direkte i hovedbogen.** Opret dokumenter: en salgsfaktura, en indbetaling. Manager udleder bogføringen af dem, præcis som for dokumenter, der er indtastet i hånden. Se [Hvad hver transaktion bogfører](/reference/postings/).
- **Masseimport uden kode.** Hvis opgaven er en engangsimport, er `Batch Create` fra et regneark måske alt, hvad du behøver: se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

## Udvidelser bruger det samme API

En [udvidelse](/customize/extensions/) er en webside, der vises inde i Manager og kalder API'et ``/api4`` som den bruger, der er logget ind. Hvis det, du vil have, er et værktøj til dem, der bruger Manager, og ikke en forbindelse til et andet system, så skriv en udvidelse.

## Vejledningerne er tilgængelige for AI-agenter

Alle vejledninger på dette websted er også udgivet som ren Markdown, med en oversigt på [/llms.txt](/llms.txt) og det hele samlet i én fil på [/llms-full.txt](/llms-full.txt). En AI-assistent, der hjælper dig med Manager eller skriver en integration, kan læse dem.
