---
title: "Finn frem i programmet"
description: "Delene av skjermen og knappene som virker på samme måte i alle faner."
sourceHash: "026399421cb0"
---
Manager ser likt ut på alle skjermbilder. Når du vet hvordan én fane virker, kan du alle.

## Skjermbildet Bedrifter

Dette er det første skjermbildet. Det viser bedriftene dine. Klikk på et navn for å åpne en bedrift.

Øverst på tvers:

| Element | Hva det brukes til |
|---|---|
| `Businesses` | Tilbake til listen over bedrifter |
| `Users` | Personer som kan logge inn (server- og skyutgaven) |
| `Extensions` | Tillegg, blant annet landsspesifikke avgiftsoppsett |
| `Support` | Her får du hjelp |

Topplinjen har også en språkvelger og en bryter for mørk modus. I server- og skyutgaven viser den navnet ditt og `Logout`.

## Inne i en bedrift

| Del av skjermen | Hva den inneholder |
|---|---|
| Øverst til venstre | Bedriftens navn, med `Rename` |
| Øverst til høyre | `Backup`, `History`, `Emails` og, når du har noen, `Attachments` |
| Venstre side | Fanene. Et tall ved siden av en fane viser hvor mange poster den inneholder |
| Under fanene | `Customize`, som slår faner av og på |
| Høyre side | Fanen du arbeider i |
| Nederst på alle skjermbilder | Hvilken versjon av Manager du kjører, i grått |

To små ikoner står på linjen over fanen du arbeider i:

| Ikon | Hva det gjør |
|---|---|
| Tre streker | Krymper fanene til venstre til ikoner, slik at det blir mer plass på en liten skjerm. Pek på et ikon for å se navnet på fanen. Klikk på strekene igjen for å få navnene tilbake |
| Maske | Gjør tallene på `Summary` og i lister uskarpe, til bruk når noen kan se skjermen din: en kunde ved disken, en besøkende ved skrivebordet ditt. Et banner viser teksten `Obscure mode is on. Financial figures are concealed.` Pek på et tall for å lese akkurat det. Skjemaer, visninger og rapporter blir ikke uskarpe |

Begge valgene huskes av nettleseren din. De lagres ikke i bedriften.

## En fane er en liste

Klikk på en fane, for eksempel `Customers`, så får du en liste. Alle lister virker på samme måte.

| Kontroll | Hvor | Hva den gjør |
|---|---|---|
| `New Customer`, `New Receipt`, … | Øverst til høyre, blå | Åpner et tomt skjema for å legge til en post |
| `Search` | Øverst til høyre | Skjuler rader som ikke inneholder det du skriver |
| `Edit` | Først i hver rad | Åpner skjemaet for å endre posten |
| `View` | Først i hver rad | Viser det ferdige dokumentet, klart til å skrives ut eller sendes på e-post |
| Kolonneoverskrifter | Øverst i listen | Klikk for å sortere |
| Tall i blått | Inne i listen | Klikk for å se hva de består av |
| `Edit columns` | Nederst til høyre | Velg hvilke kolonner listen skal vise, og i hvilken rekkefølge |
| `Form Defaults` | Nederst til høyre | Angi verdier som nye poster skal starte med |
| `Batch Operations` | Nederst til høyre | Opprett, endre eller slett mange poster på én gang |
| `Copy to clipboard` | Nederst til høyre | Kopier listen, slik at du kan lime den inn i et regneark |

De fire siste er beskrevet i [Lister og masseverktøy](/customize/lists-and-bulk-tools/).

## Et skjema oppretter eller endrer en post

Skjemaer har felt fra topp til bunn og knapper nederst.

| Knapp | Hva den gjør |
|---|---|
| `Create` | Lagrer en ny post |
| `Create & add another` | Lagrer den og åpner et tomt skjema for den neste |
| `Update` | Lagrer endringer i en eksisterende post |
| `Delete` | Fjerner posten. Manager spør først `Are you sure?` |

Dette er verdt å vite om skjemaer:

- **Avkrysningsbokser viser flere felt.** Mange valgfrie funksjoner er en avkrysningsboks. Kryss av, så kommer feltene for den funksjonen frem. Finner du ikke et felt som er beskrevet i en veiledning, kan du se etter en avkrysningsboks med det navnet.
- **Felt vises bare når de kan brukes.** `Tax Code` vises først når du har opprettet en skattekode. `Currency` vises først når du har lagt til en utenlandsk valuta. `Division` vises først når du har opprettet en avdeling.
- **Linjer.** Dokumenter som fakturaer har linjer. Klikk på `Add line` for å få en til.
- **Du kan ikke slette noe som er i bruk.** Prøver du å slette en kunde som har fakturaer, nekter Manager og lister opp fakturaene.

## En visning viser det ferdige dokumentet

Klikk på `View` i en rad for å se dokumentet slik kunden din ser det. Knappene øverst på tvers:

| Knapp | Hva den gjør |
|---|---|
| `Edit` | Tilbake til skjemaet |
| `Clone` | Starter et nytt dokument av samme type med samme innhold |
| `Copy to` | Starter et dokument av en annen type ut fra dette. Et pristilbud blir for eksempel til en ordre og deretter til en faktura |
| `Print` | Skriver det ut |
| `PDF` | Laster det ned som en PDF-fil |
| `Email` | Sender det på e-post som PDF. Vises etter at du har satt opp [e-post](/customize/email/) |

Manager holder dokumentet like enkelt som det du har lagt inn. En kolonne som ingen linje bruker, tas ikke med: en faktura der ingen linjer har `Qty`, skrives ut uten kolonner for antall og enhetspris.

Du kan legge ved filer, for eksempel en skannet kjøpsfaktura, til en hvilken som helst post fra visningen av den. Den lille knappen `History` nederst i en visning lister opp alle endringer som er gjort i posten. Se [Historikk](/admin/history-and-updates/).

## Blå tall er lenker

Nesten alle summer i Manager kan klikkes på. På fanen `Summary` klikker du på en saldo for å se transaksjonene i den. På fanen `Customers` klikker du på tallet under `Accounts receivable` for en kunde for å se kundens fakturaer og betalinger. Dette kalles å bore seg ned i tallene, og det er den raskeste måten å svare på «hvor kommer dette tallet fra?».

## Innstillinger

Fanen `Settings` er et sett med fliser i alfabetisk rekkefølge. De du allerede bruker, står øverst. De du ikke har brukt ennå, er nedtonet og står under en strek. Noen fliser vises først når du slår på fanen de hører til: `Inventory Kits` krever for eksempel fanen `Inventory Items`. Hele listen finner du i [Alle innstillinger](/reference/settings/).

## Få hjelp

- Søk i disse veiledningene med feltet øverst på denne siden.
- Spør på [forumet](https://forum.manager.io).
