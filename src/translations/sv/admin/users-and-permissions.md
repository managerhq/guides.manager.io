---
title: "Användare och behörigheter"
description: "Ge varje person en egen inloggning i server- och molnversionerna och bestäm vad var och en får se och göra."
sourceHash: "51271923cc98"
---
Skrivbordsversionen har en enda användare, som kan göra allt, och ingen inloggning. Fliken `Users` talar där bara om att fleranvändaråtkomst kräver server- eller molnversionen.

I **server- och molnversionerna** har varje person ett eget användarnamn och lösenord, och du bestämmer vad var och en får se.

## Två roller

| Roll | Kan |
|---|---|
| `Administrator` | Se alla företag. Lägga till och ta bort företag. Lägga till, ändra och ta bort användare |
| `Restricted user` | Bara se de företag som du tilldelar, och i varje företag bara det du tillåter |

Håll antalet administratörer litet.

Användaren med användarnamnet ”administrator” är inbyggd. Den finns alltid och är alltid administratör. Andra administratörer, som du själv lägger till, har samma befogenheter.

::: warning Administratörer ser alla företag
Om du sköter bokföringen åt flera kunder som inte har med varandra att göra på en och samma server eller ett och samma molnkonto ska du inte göra en kunds personal till administratörer: de skulle se dina andra kunder. Ge den som ansvarar för ett företag rollen `Restricted user`, tilldela bara det företaget och ge `Full access` till det.
:::

## Lägg till en användare

1. Klicka på `Users` i det övre fältet.
2. Klicka på `New User`.

| Fält | Vad du anger |
|---|---|
| `Name` | Personens namn |
| `Email address` | Behövs för återställning av lösenord via e-post |
| `Username` | Det personen skriver för att logga in. Det lagras med små bokstäver |
| `Password` | Personens första lösenord. Det kan personen själv ändra |
| `Role` | `Administrator` eller `Restricted user` |
| `Businesses` | För en begränsad användare: vilka företag användaren kan öppna |
| `Enforce multi-factor authentication` | Kräver en kod från en autentiseringsapp vid inloggning |

3. Klicka på `Create`.

En begränsad användare som har tilldelats ett företag kan öppna det, men ser ingenting i det förrän du har angett behörigheterna.

En användare behöver inte vara en enda person. Ett team som delar på arbetsuppgifter kan dela på en inloggning, men då kan `History` inte visa vem av dem som gjorde en ändring.

## Ange behörigheter

Klicka på ett företag under användarens namn på skärmen `Users`. Eller gå till `Settings` → `User Permissions` inne i företaget.

Välj `Access type`:

| Åtkomsttyp | Ger |
|---|---|
| `Full access` | Allt i det företaget, inklusive `Backup`, `History`, `Rename` och `Customize` |
| `Custom access` | Bara det du kryssar i |

Med `Custom access` kryssar du i enskilda **flikar**, enskilda **rapporter** och enskilda **inställningar**. För varje flik väljer du en nivå:

| Nivå | Användaren kan |
|---|---|
| `View` | Titta |
| `View, Create` | Titta och lägga till |
| `View, Create, Update` | Titta, lägga till och ändra |
| `View, Create, Update, Delete` | Allt på den fliken |

Om du ger åtkomst till `Bank and Cash Accounts` kan du också begränsa användaren till vissa konton.

### Vem som kan ange behörigheter

Administratörer, och alla begränsade användare som har `Full access` till företaget. En sådan användare sköter företaget helt och hållet, även behörigheterna för dess övriga användare, under `Settings` → `User Permissions`: klicka på `New User Permissions` och skriv personens `Username` exakt. Det användaren inte kan göra är att skapa användare eller tilldela dem företag. Det kan bara en administratör.

Behörigheterna lagras i företaget, knutna till användarnamnet. Du kan förbereda dem innan användaren har fått företaget. De börjar gälla när en administratör tilldelar det.

En användare med `Custom access` kan inte öppna `User Permissions`. Om en användare med full åtkomst ändrar sin egen åtkomst till `Custom access` kan användaren inte ändra tillbaka. Det måste en administratör göra.

### Exempel

| Person | Behörigheter |
|---|---|
| En säljassistent som skriver fakturor | `Customers`: Visa, Skapa, Uppdatera. `Sales Invoices` och `Sales Quotes`: Visa, Skapa, Uppdatera. Inget annat |
| En lagerarbetare | `Inventory Items`: Visa. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Visa, Skapa |
| En produktionschef | `Inventory Items`: Visa. `Production Orders`: Visa, Skapa |
| En kreditkontrollant som driver in betalningar | `Customers` och `Sales Invoices`: Visa. `Receipts`: Visa, Skapa. `Credit Notes` och `Late Payment Fees`: Visa, Skapa, Uppdatera. Rapporten över åldersfördelade kundfordringar. Ingen `Summary` |
| Någon som sköter personaluppgifter | Bara `Employees` |
| En bokförare | De flesta flikar med Visa, Skapa, Uppdatera, Radera. Rapporter. Inte `Settings` → `Lock Date` |
| Din redovisningskonsult | `Full access` |
| En ägare som bara vill titta | `Summary` och rapporter: Visa |

`View, Create` utan `Update` passar för poster som inte ska ändras när de väl är registrerade, till exempel inbetalningar: personen kan lägga till en inbetalning (Manager kallar den ”Kvitto”) men måste be någon annan att rätta den. Känsliga flikar, som `Capital Accounts` och `Payslips`, kan förbehållas ägarna.

Den som inte har åtkomst till en flik ser inte fliken. Den som saknar åtkomst till `Summary` och rapporterna kan inte se din vinst.

## Kontrollera vad en användare ser

På skärmen `Users` loggar `Impersonate` in dig som den användaren, så att du ser exakt det användaren ser. Logga ut för att återgå till ditt eget konto.

## Logga in

Användarna går till adressen för din server eller ditt molnkonto, anger sitt användarnamn, klickar på `Next`, anger sedan sitt lösenord och klickar på `Login`.

### Flerfaktorautentisering

När `Enforce multi-factor authentication` är ikryssat får användaren se en QR-kod vid nästa inloggning. Användaren skannar den med en autentiseringsapp i telefonen. Därefter krävs också den sexsiffriga koden från appen för att logga in.

Slå på det åtminstone för administratörer.

### Lösenord

- Användarna byter sitt eget lösenord genom att klicka på sitt namn i det övre fältet.
- En administratör kan ange ett nytt lösenord för vem som helst på skärmen `Users`.
- I serverversionen visas länken `Forgot password?` på inloggningsskärmen om servern har ställts in för att skicka e-post. Se [Serverversionen](/admin/server-edition/).

## När någon slutar

Radera personens användare på skärmen `Users`, eller byt lösenordet. Det personen har registrerat finns kvar, och `History` visar fortfarande personens namn vid det.

## Vem gjorde vad

`History`, uppe till höger i varje företag, registrerar varje post som skapas, ändras och raderas, med användarens namn och tidpunkten. Se [Historik, uppdateringar och underhåll](/admin/history-and-updates/).

## Din logotyp på inloggningsskärmen

På skärmen `Users` kan du med bildknappen bredvid `New User` ladda upp en logotyp som visas på inloggningssidan. Filen måste vara en PNG-fil som är mindre än 1 MB.

Det finns en enda inloggningslogotyp för hela installationen. Alla användare i alla företag ser den, så en redovisningsbyrå som har sina kunder på sin server kan visa sin egen logotyp där. Den har ingenting att göra med logotypen som skrivs ut på ett företags dokument, som anges under `Settings` → `Business Details`.

## Kunder som tittar på sina egna fakturor

Det är en annan funktion: en kundportal. Se [Kunder](/sales/customers/).
