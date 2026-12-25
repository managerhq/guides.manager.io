---
title: "Regnskapsoppstillinger"
description: "Opprett resultatregnskap, balanse, kontantstrømoppstilling og oppstilling av endringer i egenkapital, med sammenligningskolonner."
sourceHash: "3a6493047119"
---
Regnskapsoppstillingene er rapportene du gir til eiere, banker og skattemyndigheter. De ligger på fanen `Reports` under `Financial Statements`.

## Slik fungerer rapporter i Manager

Rapporter lagres, på samme måte som dokumenter.

1. Klikk på et rapportnavn. Du ser rapportene av den typen som du har opprettet tidligere.
2. Klikk på `New Report`.
3. Fyll ut skjemaet og klikk på `Create`.

Rapporten beregnes på nytt hver gang du åpner den, så den gjenspeiler alltid de gjeldende dataene dine. For å lage årets versjon åpner du fjorårets, klikker på `Clone` og endrer datoene.

Det Manager lagrer, er rapportens definisjon: datoene, tittelen, kolonnene og valgene. Tallene lagres ikke. Det har to følger:

- Du mister ingenting ved å slette en lagret rapport. Du kan opprette den på nytt og få de samme tallene, fordi transaksjonene er urørt.
- Du kan sette opp en rapport for hele året den første dagen i året. Hver gang du åpner den, viser den året så langt.

Du kan klikke på hvert tall i en rapport for å se transaksjonene bak det. Fra en rapport kan du velge `Print`, lage en `PDF`, sende den med `Email` eller bruke `Copy to clipboard` for å lime den inn i et regneark.

## Valg de fleste rapporter har felles

| Valg | Hva det gjør |
|---|---|
| `Title`, `Description` | Overskriften på rapporten |
| Kolonner | Én eller flere perioder. Se nedenfor |
| `Accounting method` | `Accrual basis` (periodiseringsprinsippet) eller `Cash basis` (kontantprinsippet). Se [Overskudd er ikke penger](/concepts/profit-vs-cash/) |
| `Rounding` | Runder av tallene, for eksempel til hele enheter eller tusener |
| `Groups to collapse` | Viser en gruppe kontoer som én enkelt linje |
| `Show account codes` | Viser koder ved siden av kontonavnene |
| `Exclude zero balances` | Utelater tomme kontoer |
| `Footer` | Tekst nederst |

## Sammenligningskolonner

En rapport kan ha flere kolonner. Hver kolonne har sine egne datoer og, i noen rapporter, sin egen avdeling.

Klikk på `Add comparative column` for å legge til en. Bruksområder:

| Du vil se | Kolonner |
|---|---|
| I år mot i fjor | To kolonner med datoene for hvert år |
| Måned for måned | Tolv kolonner, én per måned |
| Filial for filial | Én kolonne per [avdeling](/accountants/divisions-and-projects/), samme datoer |
| Perioden og akkumulert | Én kolonne for måneden, én for året hittil |

## Resultatregnskap

Inntekter minus kostnader for en periode. Hver kolonne har datoene `From` og `To`, et valgfritt navn og en valgfri avdeling.

Oppsettet, medregnet delsummer som bruttofortjeneste, kommer fra resultatsiden av [kontoplanen](/accountants/chart-of-accounts/) din.

Slik leser du det:

| Linje | Spørsmål den svarer på |
|---|---|
| Salg minus varekostnad = bruttofortjeneste | Selger du for mer enn varene kostet deg? |
| Bruttofortjeneste minus driftskostnader | Dekker den marginen kostnadene ved å drive bedriften? |
| `Net profit (loss)` | Det som er igjen |

`Profit and Loss Statement by Group` viser detaljene i én gruppe, noe som er nyttig når hovedrapporten viser den gruppen sammenslått.

## Balanse

Eiendeler, gjeld og egenkapital på en dato. Hver kolonne har én enkelt dato i `Date`.

`Layout` styrer oppstillingen:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` inneholder alt overskudd frem til rapportdatoen. Det finnes ingen egen linje for «årets resultat»: Bruk Oppstilling av endringer i egenkapital for å få den oppdelingen.

`Balance Sheet by Group` viser detaljene i én gruppe.

## Kontantstrømoppstilling

Forklarer hvorfor banksaldoen endret seg i løpet av en periode, i tre deler:

| Del | Typisk innhold |
|---|---|
| Driftsaktiviteter | Penger fra kunder, penger til leverandører og ansatte, skatter og avgifter |
| Investeringsaktiviteter | Kjøp og salg av utstyr og investeringer |
| Finansieringsaktiviteter | Lån som er tatt opp og nedbetalt, eiernes innskudd og privatuttak |

Den finnes i to former: `Direct method`, som viser mottatte og utbetalte penger, og `Indirect method`, som tar utgangspunkt i resultatet og justerer for poster som ikke er kontanter.

Hvilken del bevegelsene på en konto havner i, angis på kontoen, i feltet `Cash Flow Statement`. Grupper til oppstillingen opprettes under `Settings` → `Cash Flow Statement Groups`.

## Oppstilling av endringer i egenkapital

For hver egenkapitalkonto over en periode: saldo ved begynnelsen, bevegelser, saldo ved slutten. For `Retained earnings` vises periodens overskudd eller underskudd som en egen linje. Det er her du ser årets resultat atskilt fra tidligere års.

## Saldobalanse og hovedbok

Under `General Ledger`:

| Rapport | Viser |
|---|---|
| `Trial Balance` | Hver konto med debet- eller kreditsaldoen sin. Sum debet er lik sum kredit |
| `General Ledger Summary` | For hver konto: inngående saldo, debet, kredit, utgående saldo |
| `General Ledger Transactions` | Hver føring, for alle kontoer eller én |

Det er disse en regnskapsfører eller revisor kommer til å be om.

## Oppstillinger fra tall du allerede har

Noen ganger trenger du en oppstilling for en periode som aldri ble lagt inn i Manager: en bank ber om fjorårets resultatregnskap, eller du vil ha tidligere år som sammenligningskolonner. Hvis du kjenner summene, for eksempel fra et regneark, trenger du ikke å legge inn hver transaksjon.

1. Opprett én postering datert den siste dagen i perioden.
2. Krediter hver inntektskonto med summen for perioden, og debiter hver utgiftskonto med summen for perioden.
3. Balanser posteringen mot `Retained earnings`: en debet hvis perioden ga overskudd.
4. Opprett rapporten `Profit and Loss Statement` for den perioden. Gjenta for hver tidligere periode, og legg dem til som sammenligningskolonner.

Balansen påvirkes ikke, fordi overskuddet uansett er en del av `Retained earnings`. Se [Posteringer](/accountants/journal-entries/).

## Budsjetter og prognoser

Under `Forecasts` på fanen `Reports` finnes det to rapporter. De fungerer forskjellig.

### Budsjett

Et budsjett er en plan for én periode som du sammenligner med det som faktisk skjedde. Det skrives inn i selve rapporten.

1. Klikk på `Profit and Loss Statement (Actual vs Budget)` og deretter på `New Report`.
2. Fyll ut `From` og `To`, velg `Accounting method`, og velg en avdeling i `Division` hvis budsjettet gjelder én avdeling.
3. Legg til en linje for hver inntekts- og utgiftskonto du budsjetterer for, med beløpet for perioden i `Amount`. Legg inn inntekter som positive tall og kostnader som negative tall.
4. Kryss eventuelt av for `Exclude zero balances` og `Round decimals`. Klikk på `Create`.

Rapporten viser faktiske og budsjetterte tall side om side for den perioden. Én rapport inneholder ett budsjett. For å få et budsjett per måned oppretter du det første, bruker deretter `Clone` for hver påfølgende måned og endrer datoene og beløpene.

Bygg opp [kontoplanen](/accountants/chart-of-accounts/) din først: Du kan bare budsjettere for kontoer som finnes.

### Prognose

En prognose fremskriver inntekter og kostnader ut fra et startbeløp og en vekstrate.

1. Gå til `Settings` → `Forecasts` og klikk på `New Forecast`.
2. Fyll ut `Date` med datoen for det første prognosebeløpet, og velg hvor ofte det gjentas i `Repeat`, fra `Every day` til `Every year`, eller `Never` for et enkeltbeløp.
3. Hvis det gjentas, fyller du ut `Growth`: prosenten hvert beløp er større enn det forrige med. Bruk et negativt tall for en nedgang.
4. Legg til en linje for hver konto med startbeløpet i `Amount`. Inntekter er positive, kostnader er negative.
5. Gå til `Reports` → `Forecast Profit & Loss Statement` → `New Report` og legg til en kolonne for hver periode du vil se. Denne rapporten vises når du har en prognose.

::: example
En prognose datert 1. april, `Every month`, `Growth` 5 %, med salg på 10,000, gir 10,000 i april, 10,500 i mai og 11,025 i juni.
:::

Verdt å vite:

- **Alle prognoser teller med i alle prognoserapporter.** Du kan ikke velge hvilke en rapport skal bruke. Kryss av for `Inactive` på en prognose for å holde den utenfor.
- Det kan du bruke til din fordel. Lag én prognose for inntekter som vokser med 5 %, og en annen for kostnader som vokser med 2 %, så slår rapporten dem sammen.
- Tilpass `Repeat` til kolonnene du har tenkt å rapportere. For månedskolonner legger du inn månedsbeløp som gjentas `Every month`.

Når du er fornøyd med en prognose, skriver du tallene fra den inn i en budsjettrapport for å følge de faktiske resultatene mot den.

## Dele oppstillinger

Gi rapportene tydelige titler, og ta med perioden. Hvis du sender den samme pakken hver måned, beholder du én lagret rapport av hvert slag og kloner den hver måned.
