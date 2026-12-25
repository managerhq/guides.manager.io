---
title: "Tilpassede rapporter og avanserte spørringer"
navTitle: "Tilpassede rapporter"
description: "Bygg din egen rapport fra hovedboken, eller din egen visning av en hvilken som helst liste, ved å velge kolonner, filtre, sortering og gruppering."
sourceHash: "1ab2f21e90d6"
---
Når ingen innebygd rapport svarer på spørsmålet ditt, har Manager to verktøy som lar deg utforme din egen. De har de samme fire byggeklossene:

| Byggekloss | Bestemmer |
|---|---|
| `Select` | Hvilke kolonner som skal vises |
| `Where` | Hvilke rader som skal være med |
| `Order by` | Hvordan det skal sorteres |
| `Group by` | Hva det skal summeres etter |

`Select` er der alltid. De tre andre er avkrysningsbokser: kryss av for en av dem for å legge til linjene dens.

| | Tilpassede rapporter | Avanserte spørringer |
|---|---|---|
| Arbeider med | Hovedbokstransaksjoner: hver føring i bedriften | Radene på én fane, for eksempel salgsfakturaer eller kunder |
| Finnes under | `Reports` → `Custom Reports` | Nedtrekkslisten ved siden av `Search` i en hvilken som helst liste |
| Egner seg til | «Kostnader per leverandør», «salg per prosjekt og måned» | «Ubetalte fakturaer over 1,000», «kunder i én by» |

## Avanserte spørringer

En avansert spørring er en lagret visning av en liste.

### Opprette en

1. Åpne fanen, for eksempel `Sales Invoices`.
2. Åpne nedtrekkslisten ved siden av feltet `Search`, og klikk på `New Advanced Query`.
3. Gi den et navn i `Name`.
4. Velg kolonnene i `Select`.
5. Legg eventuelt til betingelser, sortering og gruppering.
6. Klikk på `Create`.

Spørringen lagres for den fanen. Velg den fra den samme nedtrekkslisten når du trenger den.

### Betingelser

Hver betingelse sammenligner en kolonne med en verdi: er lik, inneholder, større enn, er tom og så videre. Alle betingelsene må være oppfylt for at en rad skal vises.

### Gruppering

Grupper etter en kolonne for å få én rad per verdi. Tallkolonner summeres.

### Eksempler

| Fane | Spørring | Oppsett |
|---|---|---|
| `Sales Invoices` | Forfalt per kunde | Hvor: `Status` er `Overdue`. Grupper etter: `Customer`. Velg: `Customer`, `Balance due` |
| `Sales Invoices` | Denne månedens fakturaer | Hvor: `Issue date` er innenfor måneden. Sorter etter: `Issue date` |
| `Payments` | Betalinger til én mottaker | Hvor: `Payee` inneholder navnet |
| `Inventory Items` | Varer som må bestilles | Hvor: `Qty to order` er større enn 0. Velg: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kunder over kredittgrensen | Hvor: `Available credit` er mindre enn 0 |

Egendefinerte felt kan brukes som kolonner, betingelser og grupper. Det er hovedgrunnen til å legge dem til: se [Egendefinerte felt](/customize/custom-fields/).

Bruk `Copy to clipboard` for å ta resultatet med inn i et regneark.

## Tilpassede rapporter

En tilpasset rapport spør mot hovedboken: hver debet- og kreditføring Manager utleder av dokumentene dine.

### Opprette en

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Skriv inn et navn i `Name` og perioden i `From` og `To`.
3. Velg `Accounting method`.
4. Bygg spørringen med `Select`, og eventuelt betingelser, sortering og gruppering.
5. Klikk på `Create`.

Hver linje under `Select` blir en kolonne. Skriv en kortere overskrift for den i `Alias` hvis feltnavnet er langt. Når det er krysset av for `Group by`, kan du også krysse av for `Groups to collapse`, som viser hver gruppe som én enkelt sumlinje.

### Hva du kan spørre om

Hver føring i hovedboken kjenner datoen sin, kontoen, beløpet, dokumentet den kom fra, og der det er aktuelt, kunden, leverandøren, lagervaren, prosjektet, avdelingen og skattekoden. Dermed kan du spørre om ting som:

| Spørsmål | Grupper etter | Hvor |
|---|---|---|
| Kostnader per leverandør | Leverandør | Kontoen er i kostnadsgruppene dine |
| Salg per prosjekt | Prosjekt | Kontoen er salgskontoen din |
| Forbruk per avdeling og konto | Avdeling, konto | – |

Begynn med et lite utvalg og en kort periode, se på resultatet, og finjuster deretter.

To ting pleier å overraske:

- **Radene er føringer, ikke dokumenter.** Én salgsfaktura for en lagervare føres på kundefordringer, salg, avgift, lager og varekostnad, så uten en betingelse vises den flere ganger. Legg til en betingelse på kontoen under `Where` for å beholde de føringene du vil ha.
- **Betingelsene kobles sammen med «og».** En føring må oppfylle alle. Det finnes ikke noe «eller»: For å få «dette eller det» må du i stedet utelukke alt annet.

For å lage en variant av en rapport åpner du den med `View`, klikker på `Clone` og endrer kopien.

## Når bruker du hva?

| Du vil ha | Bruk |
|---|---|
| Et annet sett med kolonner i en liste | `Edit columns`: se [Lister og masseverktøy](/customize/lists-and-bulk-tools/) |
| En filtrert eller summert liste over dokumenter | En avansert spørring |
| Summer av kontobevegelser etter en eller annen dimensjon | En tilpasset rapport |
| Standardoppstillinger | De [innebygde rapportene](/reports/all-reports/) |
