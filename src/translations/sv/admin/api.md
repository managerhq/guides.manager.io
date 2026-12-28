---
title: "API:et och åtkomsttoken"
navTitle: "API:et"
description: "Låt andra program läsa och skriva dina data i Manager. Vad API:et kan göra, hur ett program loggar in och var referensen finns."
sourceHash: "71ce3c43e84a"
---
Manager har ett programmeringsgränssnitt, ett API, som låter andra program arbeta med dina data: en webbutik som skapar fakturor, ett skript som importerar transaktioner, ett rapportverktyg som läser saldon.

Du behöver API:et bara om du, eller en utvecklare som arbetar åt dig, ska koppla Manager till något annat. Det är till störst nytta i server- och molnversionerna, som andra program kan nå över nätverket.

## Vad det kan göra

Nästan allt som formulären kan:

- **Läsa** listor och enskilda poster: kunder, fakturor, inbetalningar, lagerartiklar, inställningar.
- **Skapa, uppdatera och radera** dem.
- **Läsa rapporter** och vyer.
- **Ladda upp bifogade filer.**

Ett program som är inloggat som en användare kan göra det som användaren får göra: en användare som inte kan ta bort inbetalningar på skärmen kan inte heller ta bort dem via API:et.

Med låsdatumet är det annorlunda. Det kontrolleras av formulären på skärmen, inte av API:et, så ett program kan ändå skriva i en låst period. Bygg in den kontrollen i ditt program om det är viktigt för dig.

## Hur anropen ser ut

Anropen är vanliga HTTPS-anrop som skickar och tar emot JSON. Poster identifieras med en nyckel, och fält som hänvisar till andra poster, till exempel kunden på en faktura, innehåller den postens nyckel.

I korthet:

```
GET https://your-server/api4/<path from the reference>?business=<business name>
Authorization: Basic <username:password, Base64-encoded>
```

- **Inloggning.** I server- och molnversionerna skickar du användarnamnet och lösenordet för en Manager-användare med varje anrop, med HTTP Basic-autentisering. Skapa en användare för programmet och ge den bara den åtkomst som behövs. Skrivbordsversionen har inga användare och kräver ingen inloggning.
- **Val av företag.** Ange företagets namn i frågeparametern ``business`` eller i huvudet ``Manager-Business``. ``GET /api4/businesses`` listar företagen och kräver inte att du anger något.

Om du skickar anrop snabbare än servern tar emot dem svarar den med status 429 och ber dig försöka igen efter en sekund.

## Referensen

Varje operation har sin egen specifikation, som listar fälten som varje post har, i OpenAPI-formatet som de flesta utvecklarverktyg kan läsa. Specifikationerna finns publicerade på [www.manager.io](https://www.manager.io/extend/).

Din egen installation tillhandahåller samma specifikationer för den version du kör, på ``/openapi/<operation>.json``. Använd dem för de exakta sökvägarna och fältnamnen: de genereras från själva programmet och är alltid aktuella.

## Åtkomsttoken

En åtkomsttoken är ett äldre sätt för ett program att logga in: en hemlighet som hör till ett enda företag och ersätter användarnamn och lösenord. Det nuvarande API:et, på ``/api4``, godtar inte åtkomsttoken. Använd användarnamn och lösenord för nytt arbete.

Om du har ett program som redan använder en token:

1. Öppna företaget och gå till `Settings` → `Access Tokens`.
2. Klicka på `New Access Token` och ge den ett namn som säger vad den är till för, till exempel ”Webbutik”.
3. Öppna den nya token. Skärmen visar adressen som anropen ska skickas till och hemligheten. Hemligheten visas bara en gång: kopiera den nu och förvara den säkert.

Ge varje program en egen token, så att du kan dra in en utan att de andra påverkas. Du drar in åtkomsten genom att radera token.

::: warning Behandla en token som ett lösenord
Den som har hemligheten kan läsa och ändra din bokföring. Skicka den inte med e-post, lägg den inte på en webbsida och checka inte in den i ett kodarkiv. Detsamma gäller lösenordet för en användare som du har skapat för ett program.
:::

## Tips för utvecklare

- **Bygg mot en kopia.** Importera en säkerhetskopia som ett andra företag och låt ditt program arbeta mot det medan du utvecklar.
- **Titta på en riktig post först.** Skapa en på skärmen, läs den via API:et och använd resultatet som mall för det du skickar.
- **Namn och koder.** Ge kunder, artiklar och konton ett värde i `Code` om du behöver en egen stabil identifierare att slå upp dem med.
- **Bokför inte huvudbokstransaktioner.** Skapa dokument: en faktura, en inbetalning. Manager härleder bokföringen från dem, precis som för dokument som registreras för hand. Se [Vad varje transaktion bokför](/reference/postings/).
- **Massimport utan kod.** Om det gäller en engångsimport kan `Batch Create` från ett kalkylblad vara allt du behöver: se [Listor och massverktyg](/customize/lists-and-bulk-tools/).

## Tillägg använder samma API

Ett [tillägg](/customize/extensions/) är en webbsida som visas inuti Manager och som anropar API:et ``/api4`` som den inloggade användaren. Om det du vill ha är ett verktyg för dem som använder Manager, och inte en koppling till ett annat system, ska du skriva ett tillägg.

## Guiderna är tillgängliga för AI-agenter

Varje guide på den här webbplatsen publiceras också som ren Markdown, med ett index på [/llms.txt](/llms.txt) och allt i en enda fil på [/llms-full.txt](/llms-full.txt). En AI-assistent som hjälper dig med Manager, eller som skriver en integration, kan läsa dem.
