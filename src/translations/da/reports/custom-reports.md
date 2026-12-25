---
title: "Tilpassede rapporter og avancerede forespørgsler"
navTitle: "Tilpassede rapporter"
description: "Byg din egen rapport ud fra hovedbogen eller din egen visning af en hvilken som helst liste ved at vælge kolonner, filtre, sortering og gruppering."
sourceHash: "1ab2f21e90d6"
---
Når ingen indbygget rapport besvarer dit spørgsmål, har Manager to værktøjer, der lader dig udforme din egen. De bruger de samme fire byggeklodser:

| Byggeklods | Bestemmer |
|---|---|
| `Select` | Hvilke kolonner der vises |
| `Where` | Hvilke rækker der kommer med |
| `Order by` | Hvordan der sorteres |
| `Group by` | Hvad der summeres efter |

`Select` er der altid. De tre andre er afkrydsningsfelter: sæt flueben i et af dem for at tilføje dets linjer.

| | Tilpassede rapporter | Avancerede forespørgsler |
|---|---|---|
| Arbejder på | Hovedbogens transaktioner: alle bogføringer i virksomheden | Rækkerne på én fane, for eksempel salgsfakturaer eller kunder |
| Findes under | `Reports` → `Custom Reports` | Rullelisten ved siden af `Search` på enhver liste |
| God til | »Udgifter pr. leverandør«, »salg pr. projekt og måned« | »Ubetalte fakturaer over 1,000«, »kunder i én by« |

## Avancerede forespørgsler

En avanceret forespørgsel er en gemt visning af en liste.

### Opret en

1. Åbn fanen, for eksempel `Sales Invoices`.
2. Åbn rullelisten ved siden af feltet `Search`, og klik på `New Advanced Query`.
3. Giv den et navn i `Name`.
4. Vælg kolonnerne i `Select`.
5. Tilføj eventuelt betingelser, sortering og gruppering.
6. Klik på `Create`.

Forespørgslen gemmes for den fane. Vælg den i samme rulleliste, når du har brug for den.

### Betingelser

Hver betingelse sammenligner en kolonne med en værdi: lig med, indeholder, større end, er tom og så videre. Alle betingelser skal være opfyldt, for at en række vises.

### Gruppering

Gruppér efter en kolonne for at få én række pr. værdi. Talkolonner summeres.

### Eksempler

| Fane | Forespørgsel | Opsætning |
|---|---|---|
| `Sales Invoices` | Forfaldne pr. kunde | Betingelse: `Status` er `Overdue`. Gruppér efter `Customer`. Vælg `Customer`, `Balance due` |
| `Sales Invoices` | Denne måneds fakturaer | Betingelse: `Issue date` ligger inden for måneden. Sortér efter `Issue date` |
| `Payments` | Betalinger til én modtager | Betingelse: `Payee` indeholder navnet |
| `Inventory Items` | Varer, der skal genbestilles | Betingelse: `Qty to order` er større end 0. Vælg `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Kunder over deres kreditgrænse | Betingelse: `Available credit` er mindre end 0 |

Brugerdefinerede felter kan bruges som kolonner, betingelser og grupper. Det er den vigtigste grund til at tilføje dem: se [Brugerdefinerede felter](/customize/custom-fields/).

Brug `Copy to clipboard` til at tage resultatet med over i et regneark.

## Tilpassede rapporter

En tilpasset rapport spørger i hovedbogen: alle de debet- og kreditposter, Manager udleder af dine dokumenter.

### Opret en

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Indtast et navn i `Name` og perioden i `From` og `To`.
3. Vælg `Accounting method`.
4. Byg forespørgslen med `Select` og eventuelt betingelser, sortering og gruppering.
5. Klik på `Create`.

Hver linje under `Select` bliver til en kolonne. Skriv en kortere overskrift til den i `Alias`, hvis feltnavnet er langt. Når der er sat flueben i `Group by`, kan du også sætte flueben i `Groups to collapse`, som viser hver gruppe som en enkelt totallinje.

### Hvad du kan spørge om

Hver bogføring i hovedbogen kender sin dato, konto, sit beløb, det dokument, den stammer fra, og, hvor det er relevant, kunden, leverandøren, lagervaren, projektet, afdelingen og momskoden. Så du kan spørge om ting som:

| Spørgsmål | Gruppér efter | Betingelse |
|---|---|---|
| Udgifter pr. leverandør | Leverandør | Kontoen ligger i dine udgiftsgrupper |
| Salg pr. projekt | Projekt | Kontoen er din salgskonto |
| Forbrug pr. afdeling og konto | Afdeling, konto | – |

Begynd med et lille udvalg og en kort periode, se på resultatet, og forfin så.

To ting snyder mange:

- **Rækkerne er bogføringer, ikke dokumenter.** Én salgsfaktura for en lagervare bogføres på tilgodehavender, salg, moms, lager og vareforbrug, så uden en betingelse optræder den flere gange. Tilføj en betingelse under `Where` på kontoen for at beholde de bogføringer, du vil have.
- **Betingelser forbindes med »og«.** En bogføring skal opfylde dem alle. Der findes ikke noget »eller«: for at få »dette eller hint« må du i stedet udelukke alt andet.

Vil du lave en variant af en rapport, så åbn den med `View`, klik på `Clone`, og ret i kopien.

## Hvornår bruger du hvad

| Du vil have | Brug |
|---|---|
| Et andet sæt kolonner på en liste | `Edit columns`: se [Lister og masseværktøjer](/customize/lists-and-bulk-tools/) |
| En filtreret eller summeret liste over dokumenter | En avanceret forespørgsel |
| Totaler af kontobevægelser efter en eller anden dimension | En tilpasset rapport |
| Standardopgørelser | De [indbyggede rapporter](/reports/all-reports/) |
