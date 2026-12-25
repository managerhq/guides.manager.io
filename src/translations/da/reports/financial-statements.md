---
title: "Regnskabsopgørelser"
description: "Opret resultatopgørelse, balance, pengestrømsopgørelse og opgørelse over ændringer i egenkapital, med sammenligningskolonner."
sourceHash: "3a6493047119"
---
Regnskabsopgørelserne er de rapporter, du giver til ejere, banker og skattemyndigheder. De ligger på fanen `Reports` under `Financial Statements`.

## Sådan fungerer rapporter i Manager

Rapporter gemmes ligesom dokumenter.

1. Klik på et rapportnavn. Du ser de rapporter af den slags, du tidligere har oprettet.
2. Klik på `New Report`.
3. Udfyld formularen, og klik på `Create`.

Rapporten beregnes på ny, hver gang du åbner den, så den altid afspejler dine aktuelle data. Vil du lave dette års udgave, så åbn sidste års, klik på `Clone`, og ret datoerne.

Det, Manager gemmer, er rapportens definition: dens datoer, titel, kolonner og valgmuligheder. Tallene gemmes ikke. Det har to følger:

- Du mister intet ved at slette en gemt rapport. Du kan oprette den igen og få de samme tal, fordi transaktionerne er urørte.
- Du kan sætte en rapport op for hele året på årets første dag. Hver gang du åbner den, viser den året indtil nu.

Du kan klikke på ethvert tal i en rapport for at se transaktionerne bag det. Fra en rapport kan du vælge `Print`, lave en `PDF`, sende den med `Email` eller bruge `Copy to clipboard` og sætte den ind i et regneark.

## Valgmuligheder, de fleste rapporter har til fælles

| Valgmulighed | Hvad den gør |
|---|---|
| `Title`, `Description` | Overskriften på rapporten |
| Kolonner | En eller flere perioder. Se nedenfor |
| `Accounting method` | `Accrual basis` eller `Cash basis`. Se [Overskud er ikke penge](/concepts/profit-vs-cash/) |
| `Rounding` | Afrunder tallene, for eksempel til hele enheder eller tusinder |
| `Groups to collapse` | Viser en gruppe af konti som en enkelt linje |
| `Show account codes` | Viser kontonumre ved siden af kontonavnene |
| `Exclude zero balances` | Udelader tomme konti |
| `Footer` | Tekst nederst |

## Sammenligningskolonner

En rapport kan have flere kolonner. Hver kolonne har sine egne datoer og, i nogle rapporter, sin egen afdeling.

Klik på `Add comparative column` for at tilføje en. Anvendelser:

| Du vil se | Kolonner |
|---|---|
| I år over for sidste år | To kolonner med hvert års datoer |
| Måned for måned | Tolv kolonner, én pr. måned |
| Filial for filial | Én kolonne pr. [afdeling](/accountants/divisions-and-projects/), samme datoer |
| Periodens tal og år til dato | Én kolonne for måneden, én for året til dato |

## Resultatopgørelse

Indtægter minus udgifter for en periode. Hver kolonne har datoerne `From` og `To`, et valgfrit navn og en valgfri afdeling.

Opstillingen, herunder mellemtotaler som bruttofortjeneste, kommer fra resultatopgørelsesdelen af din [kontoplan](/accountants/chart-of-accounts/).

Sådan læser du den:

| Linje | Spørgsmål, den besvarer |
|---|---|
| Salg minus vareforbrug = bruttofortjeneste | Sælger du til mere, end varerne har kostet dig? |
| Bruttofortjeneste minus driftsudgifter | Dækker den avance, hvad det koster at drive virksomheden? |
| `Net profit (loss)` | Det, der er tilbage |

`Profit and Loss Statement by Group` viser detaljerne i én gruppe. Det er nyttigt, når gruppen er foldet sammen i hovedrapporten.

## Balance

Aktiver, forpligtelser og egenkapital på en dato. Hver kolonne har en enkelt `Date`.

`Layout` styrer opstillingen:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` indeholder alt overskud frem til rapportdatoen. Der er ingen særskilt linje for »årets resultat«: den opdeling finder du i opgørelsen over ændringer i egenkapital.

`Balance Sheet by Group` viser detaljerne i én gruppe.

## Pengestrømsopgørelse

Forklarer, hvorfor banksaldoen har ændret sig i løbet af en periode, i tre afsnit:

| Afsnit | Typisk indhold |
|---|---|
| Driftsaktiviteter | Penge fra kunder, penge til leverandører og personale, skat |
| Investeringsaktiviteter | Køb og salg af udstyr og investeringer |
| Finansieringsaktiviteter | Optagne og tilbagebetalte lån, ejernes indskud og hævninger |

Den findes i to udgaver: `Direct method`, der viser modtagne og betalte beløb, og `Indirect method`, der begynder med resultatet og regulerer for poster, der ikke er likvide.

Hvilket afsnit en kontos bevægelser hører til, angives på kontoen i feltet `Cash Flow Statement`. Grupper til opgørelsen oprettes under `Settings` → `Cash Flow Statement Groups`.

## Opgørelse over ændringer i egenkapital

For hver egenkapitalkonto over en periode: saldo ved begyndelsen, bevægelser, saldo ved slutningen. For `Retained earnings` vises periodens overskud eller underskud som en linje for sig. Det er her, du ser årets resultat adskilt fra tidligere års.

## Test balance og hovedbogen

Under `General Ledger`:

| Rapport | Viser |
|---|---|
| `Trial Balance` | Alle konti med deres debet- eller kreditsaldo. Summen af debet er lig med summen af kredit |
| `General Ledger Summary` | For hver konto: primosaldo, debet, kredit, ultimosaldo |
| `General Ledger Transactions` | Alle bogføringer, for alle konti eller for én |

Det er dem, en bogholder eller revisor vil bede om.

## Opgørelser ud fra tal, du allerede har

Nogle gange har du brug for en opgørelse for en periode, der aldrig er indtastet i Manager: en bank beder om sidste års resultatopgørelse, eller du vil have tidligere år med som sammenligningskolonner. Kender du totalerne, for eksempel fra et regneark, behøver du ikke at indtaste hver eneste transaktion.

1. Opret én postering dateret den sidste dag i perioden.
2. Kreditér hver indtægtskonto med dens total for perioden, og debitér hver udgiftskonto med dens total.
3. Afstem posteringen mod `Retained earnings`: i debet, hvis perioden gav overskud.
4. Opret `Profit and Loss Statement` for den periode. Gentag for hver tidligere periode, og tilføj dem som sammenligningskolonner.

Balancen påvirkes ikke, for overskuddet er under alle omstændigheder en del af `Retained earnings`. Se [Posteringer](/accountants/journal-entries/).

## Budgetter og prognoser

Under `Forecasts` på fanen `Reports` er der to rapporter. De fungerer forskelligt.

### Budget

Et budget er en plan for én periode, som du sammenligner med det, der faktisk skete. Det indtastes i selve rapporten.

1. Klik på `Profit and Loss Statement (Actual vs Budget)` og derefter på `New Report`.
2. Udfyld `From` og `To`, vælg `Accounting method`, og vælg en `Division`, hvis budgettet gælder én afdeling.
3. Tilføj en linje for hver indtægts- og udgiftskonto, du budgetterer, med dens `Amount` for perioden. Indtast indtægter som positive tal og udgifter som negative tal.
4. Sæt eventuelt flueben i `Exclude zero balances` og `Round decimals`. Klik på `Create`.

Rapporten viser faktiske og budgetterede tal side om side for den periode. Én rapport rummer ét budget. Vil du have et budget pr. måned, så opret det første, brug derefter `Clone` for hver af de følgende måneder, og ret datoer og beløb.

Byg din [kontoplan](/accountants/chart-of-accounts/) først: du kan kun budgettere på konti, der findes.

### Prognose

En prognose fremskriver indtægter og udgifter ud fra et startbeløb og en vækstrate.

1. Gå til `Settings` → `Forecasts`, og klik på `New Forecast`.
2. Indtast datoen for det første prognosebeløb i `Date`, og vælg i `Repeat`, hvor ofte det gentages, fra `Every day` til `Every year`, eller `Never` for et enkelt beløb.
3. Hvis det gentages, så udfyld `Growth`: den procentdel, hvert beløb er større end det foregående med. Brug et negativt tal for en nedgang.
4. Tilføj en linje for hver konto med dens startbeløb i `Amount`. Indtægter er positive, udgifter negative.
5. Gå til `Reports` → `Forecast Profit & Loss Statement` → `New Report`, og tilføj en kolonne for hver periode, du vil se. Denne rapport vises, når du har en prognose.

::: example
En prognose dateret 1. april, `Every month`, `Growth` 5 %, med et salg på 10,000, giver 10,000 i april, 10,500 i maj og 11,025 i juni.
:::

Værd at vide:

- **Alle prognoser tæller med i alle prognoserapporter.** Du kan ikke vælge, hvilke en rapport skal bruge. Sæt flueben i `Inactive` på en prognose for at holde den ude.
- Det kan du udnytte. Lav én prognose for indtægter, der vokser med 5 %, og en anden for udgifter, der vokser med 2 %, så lægger rapporten dem sammen.
- Afpas `Repeat` efter de kolonner, du vil rapportere i. Til månedskolonner indtaster du månedsbeløb, der gentages `Every month`.

Når du er tilfreds med en prognose, kan du taste dens tal ind i en budgetrapport og følge de faktiske resultater op mod den.

## Del opgørelserne

Giv rapporterne tydelige titler, og tag perioden med. Sender du den samme pakke hver måned, så behold én gemt rapport af hver slags, og kopiér den hver måned.
