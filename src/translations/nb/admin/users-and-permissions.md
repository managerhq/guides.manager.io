---
title: "Brukere og tillatelser"
description: "I server- og skyutgaven gir du hver person sin egen innlogging og bestemmer hva de kan se og gjøre."
sourceHash: "51271923cc98"
---
Skrivebordsutgaven har én bruker, som kan gjøre alt, og ingen innlogging. Fanen `Users` forteller deg der bare at flerbrukertilgang krever server- eller skyutgaven.

I **server- og skyutgaven** har hver person sitt eget brukernavn og passord, og du bestemmer hva hver enkelt får se.

## To roller

| Rolle | Kan |
|---|---|
| `Administrator` | Se alle bedrifter. Legge til og fjerne bedrifter. Legge til, endre og fjerne brukere |
| `Restricted user` | Se bare de bedriftene du tildeler, og i hver av dem bare det du tillater |

Hold antallet administratorer lavt.

Brukeren med brukernavnet «administrator» er innebygd. Den finnes alltid og er alltid administrator. Andre administratorer, som du legger til selv, har de samme fullmaktene.

::: warning Administratorer ser alle bedrifter
Hvis du fører regnskapet for flere kunder som ikke har noe med hverandre å gjøre, på én server eller én skykonto, må du ikke gjøre en kundes ansatte til administratorer: de ville se de andre kundene dine. Gi den som har ansvaret for en bedrift, rollen `Restricted user`, tildel bare den bedriften, og gi `Full access` til den.
:::

## Legg til en bruker

1. Klikk på `Users` på topplinjen.
2. Klikk på `New User`.

| Felt | Hva du skriver inn |
|---|---|
| `Name` | Personens navn |
| `Email address` | Trengs for å tilbakestille passordet via e-post |
| `Username` | Det personen skriver for å logge inn. Det lagres med små bokstaver |
| `Password` | Det første passordet. Personen kan endre det |
| `Role` | `Administrator` eller `Restricted user` |
| `Businesses` | For en begrenset bruker: hvilke bedrifter vedkommende kan åpne |
| `Enforce multi-factor authentication` | Krever en kode fra en autentiseringsapp ved innlogging |

3. Klikk på `Create`.

En begrenset bruker som har fått tildelt en bedrift, kan åpne den, men ser ingenting i den før du har satt tillatelsene.

En bruker trenger ikke å være én person. Et team som deler på oppgavene, kan dele en innlogging, men da kan ikke `History` fortelle deg hvem av dem som gjorde en endring.

## Sett tillatelser

I skjermbildet `Users` klikker du på en bedrift under brukerens navn. Eller gå til `Settings` → `User Permissions` inne i bedriften.

Velg `Access type`:

| Tilgangstype | Gir |
|---|---|
| `Full access` | Alt i den bedriften, medregnet `Backup`, `History`, `Rename` og `Customize` |
| `Custom access` | Bare det du krysser av for |

Med `Custom access` krysser du av for enkelte **faner**, enkelte **rapporter** og enkelte **innstillinger**. For hver fane velger du et nivå:

| Nivå | Brukeren kan |
|---|---|
| `View` | Se |
| `View, Create` | Se og legge til |
| `View, Create, Update` | Se, legge til og endre |
| `View, Create, Update, Delete` | Alt i den fanen |

Hvis du gir tilgang til `Bank and Cash Accounts`, kan du også begrense brukeren til bestemte kontoer.

### Hvem som kan sette tillatelser

Administratorer, og enhver begrenset bruker med `Full access` til bedriften. En slik bruker styrer bedriften fullt ut, også tillatelsene til de andre brukerne av den, under `Settings` → `User Permissions`: klikk på `New User Permissions` og skriv inn personens `Username` nøyaktig. Det en slik bruker ikke kan gjøre, er å opprette brukere eller tildele dem bedrifter. Det kan bare en administrator.

Tillatelsene lagres inne i bedriften, knyttet til brukernavnet. Du kan forberede dem før brukeren har fått tildelt bedriften. De trer i kraft når en administrator tildeler den.

En bruker med `Custom access` kan ikke åpne `User Permissions`. Hvis en bruker med full tilgang endrer sin egen tilgang til `Custom access`, kan vedkommende ikke endre den tilbake. Det må en administrator gjøre.

### Eksempler

| Person | Tillatelser |
|---|---|
| En salgsmedarbeider som skriver ut fakturaer | `Customers`: Vis, Opprett, Oppdater. `Sales Invoices` og `Sales Quotes`: Vis, Opprett, Oppdater. Ingenting annet |
| En lagermedarbeider | `Inventory Items`: Vis. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Vis, Opprett |
| En produksjonsleder | `Inventory Items`: Vis. `Production Orders`: Vis, Opprett |
| En kredittansvarlig som purrer på betalinger | `Customers` og `Sales Invoices`: Vis. `Receipts`: Vis, Opprett. `Credit Notes` og `Late Payment Fees`: Vis, Opprett, Oppdater. Rapporten over aldersfordelte kundefordringer (i Manager: «Forfalt transportbetalinger»). Ikke `Summary` |
| En som har ansvaret for personalopplysninger | Bare `Employees` |
| En regnskapsfører | De fleste faner med Vis, Opprett, Oppdater, Slett. Rapporter. Ikke `Settings` → `Lock Date` |
| Regnskapsføreren din | `Full access` |
| En eier som bare vil se | `Summary` og rapporter: Vis |

`View, Create` uten `Update` passer for poster som ikke skal endres etter at de er registrert, for eksempel innbetalinger (i Manager kalt «Kvitteringer»): personen kan legge til en, men må be noen andre om å rette den. Følsomme faner, som `Capital Accounts` og `Payslips`, kan overlates til eierne.

En person som ikke har tilgang til en fane, ser ikke fanen. En person uten tilgang til `Summary` og rapportene kan ikke se overskuddet ditt.

## Kontroller hva en bruker ser

I skjermbildet `Users` logger knappen `Impersonate` deg inn som den brukeren, slik at du ser nøyaktig det brukeren ser. Logg ut for å gå tilbake til din egen konto.

## Innlogging

Brukerne går til adressen til serveren eller skykontoen din, skriver inn brukernavnet, klikker på `Next`, skriver deretter inn passordet og klikker på `Login`.

### Flerfaktorautentisering

Når det er krysset av for `Enforce multi-factor authentication`, får brukeren se en QR-kode ved neste innlogging. Brukeren skanner den med en autentiseringsapp på telefonen. Fra da av kreves også den sekssifrede koden fra appen for å logge inn.

Slå det på i det minste for administratorer.

### Passord

- Brukerne endrer sitt eget passord ved å klikke på navnet sitt på topplinjen.
- En administrator kan sette et nytt passord for hvem som helst i skjermbildet `Users`.
- I serverutgaven vises lenken `Forgot password?` på innloggingsskjermen hvis serveren er satt opp til å sende e-post. Se [Serverutgaven](/admin/server-edition/).

## Når noen slutter

Slett brukeren i skjermbildet `Users`, eller endre passordet. Det personen har registrert, blir stående, og `History` viser fortsatt navnet ved siden av det.

## Hvem gjorde hva

`History`, øverst til høyre i hver bedrift, registrerer hver opprettelse, endring og sletting med brukerens navn og tidspunktet. Se [Historikk, oppdateringer og vedlikehold](/admin/history-and-updates/).

## Logoen din på innloggingsskjermen

I skjermbildet `Users` lar bildeknappen ved siden av `New User` deg laste opp en logo som vises på innloggingssiden. Filen må være en PNG-fil som er mindre enn 1 MB.

Det finnes én innloggingslogo for hele installasjonen. Alle brukere av alle bedrifter ser den, så et regnskapskontor som drifter Manager for kundene sine, kan vise sin egen logo der. Den har ingenting å gjøre med logoen som skrives ut på dokumentene til en bedrift. Den settes under `Settings` → `Business Details`.

## Kunder som ser på sine egne fakturaer

Det er en annen funksjon: en kundeportal. Se [Kunder](/sales/customers/).
