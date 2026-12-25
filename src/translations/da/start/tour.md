---
title: "Find rundt i programmet"
description: "Skærmens dele og de knapper, der virker på samme måde på alle faner."
sourceHash: "026399421cb0"
---
Manager ser ens ud på alle skærmbilleder. Når du ved, hvordan én fane virker, kender du dem alle.

## Skærmbilledet Virksomhed

Det er det første skærmbillede. Det viser dine virksomheder. Klik på et navn for at åbne en af dem.

Hen over toppen:

| Element | Hvad det bruges til |
|---|---|
| `Businesses` | Tilbage til listen over virksomheder |
| `Users` | Personer, der kan logge ind (server- og cloududgaven) |
| `Extensions` | Tilføjelser, herunder landespecifikke momsopsætninger |
| `Support` | Her kan du få hjælp |

I den øverste bjælke kan du også skifte sprog og slå mørk tilstand til og fra. I server- og cloududgaven viser den dit navn og `Logout`.

## Inde i en virksomhed

| Del af skærmen | Hvad der er der |
|---|---|
| Øverst til venstre | Virksomhedens navn med `Rename` |
| Øverst til højre | `Backup`, `History`, `Emails` og, når du har nogen, `Attachments` |
| Venstre side | Fanerne. Et tal ved siden af en fane viser, hvor mange poster den indeholder |
| Under fanerne | `Customize`, som slår faner til og fra |
| Højre side | Den fane, du arbejder i |
| Nederst på alle skærmbilleder | Den version af Manager, du kører, med grå skrift |

På linjen over den fane, du arbejder i, sidder to små ikoner:

| Ikon | Hvad det gør |
|---|---|
| Tre streger | Skrumper fanerne til venstre ind til ikoner, så der bliver mere plads på en lille skærm. Peg på et ikon for at se fanens navn. Klik på stregerne igen for at få navnene tilbage |
| Maske | Slører tallene på `Summary` og i lister, til de situationer hvor nogen kan se din skærm: en kunde ved disken, en gæst ved dit skrivebord. Et banner viser teksten `Obscure mode is on. Financial figures are concealed.` Peg på et tal for at læse netop det. Formularer, visninger og rapporter sløres ikke |

Begge valg huskes af din browser og gemmes ikke i virksomheden.

## En fane er en liste

Klik på en fane som `Customers`, og du får en liste. Alle lister virker på samme måde.

| Betjening | Hvor | Hvad den gør |
|---|---|---|
| `New Customer`, `New Receipt`, … | Øverst til højre, blå | Åbner en tom formular, så du kan tilføje en post |
| `Search` | Øverst til højre | Skjuler de rækker, der ikke indeholder det, du skriver |
| `Edit` | I begyndelsen af hver række | Åbner formularen, så du kan ændre posten |
| `View` | I begyndelsen af hver række | Viser det færdige dokument, klar til at blive udskrevet eller sendt med e-mail |
| Kolonneoverskrifter | Øverst i listen | Klik for at sortere |
| Blå tal | Inde i listen | Klik for at se, hvad de består af |
| `Edit columns` | Nederst til højre | Vælg, hvilke kolonner listen viser, og i hvilken rækkefølge |
| `Form Defaults` | Nederst til højre | Angiv de værdier, som nye poster skal begynde med |
| `Batch Operations` | Nederst til højre | Opret, ret eller slet mange poster på én gang |
| `Copy to clipboard` | Nederst til højre | Kopiér listen, så du kan sætte den ind i et regneark |

De sidste fire er beskrevet i [Lister og masseværktøjer](/customize/lists-and-bulk-tools/).

## En formular opretter eller ændrer en post

Formularer har felter fra top til bund og knapper nederst.

| Knap | Hvad den gør |
|---|---|
| `Create` | Gemmer en ny post |
| `Create & add another` | Gemmer den og åbner en tom formular til den næste |
| `Update` | Gemmer ændringer i en eksisterende post |
| `Delete` | Fjerner posten. Manager spørger først `Are you sure?` |

Værd at vide om formularer:

- **Afkrydsningsfelter viser flere felter.** Mange valgfrie funktioner er et afkrydsningsfelt. Sæt flueben, så dukker felterne til funktionen op. Kan du ikke finde et felt, der er beskrevet i en vejledning, så kig efter et afkrydsningsfelt med det navn.
- **Felter vises kun, når de kan bruges.** `Tax Code` vises først, når du har oprettet en momskode. `Currency` vises først, når du har tilføjet en fremmedvaluta. `Division` vises først, når du har oprettet en afdeling.
- **Linjer.** Dokumenter som fakturaer har linjer. Klik på `Add line` for at få en til.
- **Du kan ikke slette noget, der er i brug.** Prøver du at slette en kunde, der har fakturaer, afviser Manager det og viser fakturaerne.

## En visning viser det færdige dokument

Klik på `View` i en række for at se dokumentet, som din kunde vil se det. Knapperne hen over toppen:

| Knap | Hvad den gør |
|---|---|
| `Edit` | Tilbage til formularen |
| `Clone` | Begynder et nyt dokument af samme slags med samme indhold |
| `Copy to` | Begynder et dokument af en anden slags ud fra dette. Et salgstilbud bliver for eksempel til en salgsordre og derefter til en salgsfaktura |
| `Print` | Udskriver det |
| `PDF` | Henter det som en PDF-fil |
| `Email` | Sender det som PDF med e-mail. Vises, når du har sat [e-mail](/customize/email/) op |

Manager holder dokumentet lige så enkelt som det, du har indtastet. En kolonne, som ingen linje bruger, udelades: en faktura, hvis linjer ikke har noget i `Qty`, udskrives uden kolonner til antal og enhedspris.

Du kan vedhæfte filer, for eksempel en scanning af en leverandørs regning, til enhver post fra dens visning. Den lille knap `History` nederst i en visning viser alle ændringer, der er foretaget i posten. Se [Historik](/admin/history-and-updates/).

## Blå tal er links

Næsten alle totaler i Manager kan klikkes på. På fanen `Summary` kan du klikke på en saldo for at se transaktionerne i den. På fanen `Customers` kan du klikke på en kundes tal under `Accounts receivable` for at se kundens fakturaer og betalinger. Det kaldes at bore sig ned i tallene, og det er den hurtigste måde at besvare spørgsmålet »hvor kommer det tal fra?« på.

## Indstillinger

Fanen `Settings` er et sæt fliser i alfabetisk rækkefølge. Dem, du allerede bruger, står øverst. Dem, du endnu ikke har brugt, er nedtonede og står under en streg. Nogle fliser dukker først op, når du slår den fane til, de hører til: `Inventory Kits` kræver for eksempel fanen `Inventory Items`. Hele listen står i [Alle indstillinger](/reference/settings/).

## Få hjælp

- Søg i disse vejledninger med feltet øverst på denne side.
- Spørg i [forummet](https://forum.manager.io).
