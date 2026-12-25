---
title: "Brugere og rettigheder"
description: "I server- og cloududgaven kan du give hver person sit eget login og bestemme, hvad vedkommende må se og gøre."
sourceHash: "51271923cc98"
---
Desktopudgaven har én bruger, som kan alt, og intet login. Fanen `Users` fortæller dér kun, at adgang for flere brugere kræver server- eller cloududgaven.

I **server- og cloududgaven** har hver person sit eget brugernavn og sin egen adgangskode, og du bestemmer, hvad hver enkelt må se.

## To roller

| Rolle | Kan |
|---|---|
| `Administrator` | Se alle virksomheder. Tilføje og fjerne virksomheder. Tilføje, ændre og fjerne brugere |
| `Restricted user` | Kun se de virksomheder, du tildeler, og i hver af dem kun det, du tillader |

Hold antallet af administratorer nede.

Brugeren med brugernavnet »administrator« er indbygget. Den findes altid og er altid administrator. Andre administratorer, som du selv tilføjer, har de samme beføjelser.

::: warning Administratorer ser alle virksomheder
Hvis du fører regnskab for flere kunder, der ikke har noget med hinanden at gøre, på én server eller cloudkonto, må du ikke gøre en kundes medarbejdere til administratorer: de ville kunne se dine andre kunder. Gør den, der har ansvaret for en virksomhed, til `Restricted user`, tildel kun den virksomhed, og giv `Full access` til den.
:::

## Tilføj en bruger

1. Klik på `Users` på den øverste bjælke.
2. Klik på `New User`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Name` | Personens navn |
| `Email address` | Nødvendig for at kunne nulstille adgangskoden via e-mail |
| `Username` | Det, brugeren skriver for at logge ind. Det gemmes med små bogstaver |
| `Password` | Brugerens første adgangskode. Brugeren kan selv ændre den |
| `Role` | `Administrator` eller `Restricted user` |
| `Businesses` | For en begrænset bruger: hvilke virksomheder brugeren kan åbne |
| `Enforce multi-factor authentication` | Kræver en kode fra en autentifikationsapp ved login |

3. Klik på `Create`.

En begrænset bruger, der har fået tildelt en virksomhed, kan åbne den, men ser intet i den, før du har angivet brugerens rettigheder.

En bruger behøver ikke at være én person. Et team, der deler opgaver, kan dele et login, men så kan `History` ikke fortælle dig, hvem af dem der foretog en ændring.

## Angiv rettigheder

Klik på en virksomhed under brugerens navn på skærmen `Users`. Eller gå inde i virksomheden til `Settings` → `User Permissions`.

Vælg `Access type`:

| Adgangstype | Giver |
|---|---|
| `Full access` | Alt i den virksomhed, også `Backup`, `History`, `Rename` og `Customize` |
| `Custom access` | Kun det, du sætter flueben ved |

Med `Custom access` sætter du flueben ved enkelte **faner**, enkelte **rapporter** og enkelte **indstillinger**. For hver fane vælger du et niveau:

| Niveau | Brugeren kan |
|---|---|
| `View` | Se |
| `View, Create` | Se og tilføje |
| `View, Create, Update` | Se, tilføje og ændre |
| `View, Create, Update, Delete` | Alt på den fane |

Hvis du giver adgang til `Bank and Cash Accounts`, kan du også begrænse brugeren til bestemte konti.

### Hvem kan angive rettigheder

Administratorer og enhver begrænset bruger med `Full access` til virksomheden. Sådan en bruger administrerer virksomheden fuldt ud, også de andre brugeres rettigheder, under `Settings` → `User Permissions`: klik på `New User Permissions`, og skriv personens `Username` helt præcist. Det, brugeren ikke kan, er at oprette brugere eller tildele dem virksomheder. Det kan kun en administrator.

Rettighederne gemmes inde i virksomheden, knyttet til brugernavnet. Du kan forberede dem, før brugeren har fået virksomheden tildelt. De træder i kraft, når en administrator tildeler den.

En bruger med `Custom access` kan ikke åbne `User Permissions`. Hvis en bruger med fuld adgang ændrer sin egen adgang til `Custom access`, kan vedkommende ikke ændre den tilbage. Det skal en administrator gøre.

### Eksempler

| Person | Rettigheder |
|---|---|
| En salgsassistent, der udsteder fakturaer | `Customers`: Vis, Opret, Opdatere. `Sales Invoices` og `Sales Quotes`: Vis, Opret, Opdatere. Intet andet |
| En lagermedarbejder | `Inventory Items`: Vis. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Vis, Opret |
| En produktionsleder | `Inventory Items`: Vis. `Production Orders`: Vis, Opret |
| En debitorbogholder, der rykker for betalinger | `Customers` og `Sales Invoices`: Vis. `Receipts`: Vis, Opret. `Credit Notes` og `Late Payment Fees`: Vis, Opret, Opdatere. Rapporten Forfaldne tilgodehavender. Ingen `Summary` |
| En, der tager sig af personaleoplysninger | Kun `Employees` |
| En bogholder | De fleste faner med Vis, Opret, Opdatere, Slet. Rapporter. Ingen `Settings` → `Lock Date` |
| Din revisor | `Full access` |
| En ejer, der kun vil kigge | `Summary` og rapporter: Vis |

`View, Create` uden `Update` passer til poster, der ikke bør ændres, når først de er indtastet, for eksempel indbetalinger (i Manager: »Kvitteringer«): personen kan tilføje en, men må bede en anden om at rette den. Følsomme faner som `Capital Accounts` og `Payslips` kan overlades til ejerne.

En person, der ikke har adgang til en fane, ser ikke fanen. En person uden adgang til `Summary` og rapporterne kan ikke se dit overskud.

## Kontrollér, hvad en bruger ser

På skærmen `Users` logger `Impersonate` dig ind som den pågældende bruger, så du kan se præcis det, brugeren ser. Log ud for at vende tilbage til din egen konto.

## Log ind

Brugerne går til adressen på din server eller cloudkonto, indtaster deres brugernavn, klikker på `Next`, indtaster derefter deres adgangskode og klikker på `Login`.

### Multifaktorautentifikation

Når der er sat flueben ved `Enforce multi-factor authentication`, får brugeren vist en QR-kode ved næste login. Brugeren scanner den med en autentifikationsapp på sin telefon. Fra da af kræver login også den sekscifrede kode fra appen.

Slå det som minimum til for administratorer.

### Adgangskoder

- Brugerne ændrer selv deres adgangskode ved at klikke på deres navn på den øverste bjælke.
- En administrator kan angive en ny adgangskode for hvem som helst på skærmen `Users`.
- I serverudgaven vises linket `Forgot password?` på loginskærmen, hvis serveren er sat op til at sende e-mail. Se [Serverudgaven](/admin/server-edition/).

## Når nogen stopper

Slet brugeren på skærmen `Users`, eller skift adgangskoden. Det, brugeren har indtastet, bliver stående, og `History` viser stadig brugerens navn ved det.

## Hvem gjorde hvad

`History`, øverst til højre i hver virksomhed, registrerer hver oprettelse, ændring og sletning med brugerens navn og tidspunktet. Se [Historik, opdateringer og vedligeholdelse](/admin/history-and-updates/).

## Dit logo på loginskærmen

På skærmen `Users` kan du med billedknappen ved siden af `New User` uploade et logo, der vises på loginsiden. Filen skal være en PNG-fil på under 1 MB.

Der er ét loginlogo for hele installationen. Alle brugere af alle virksomheder ser det, så et revisions- eller bogføringsfirma, der hoster sine kunder, kan vise sit eget logo dér. Det har intet at gøre med det logo, der trykkes på en virksomheds dokumenter, og som angives under `Settings` → `Business Details`.

## Kunder, der ser deres egne fakturaer

Det er en anden funktion: en kundeportal. Se [Kunder](/sales/customers/).
