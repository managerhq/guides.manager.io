---
title: "Avgift på transaksjoner"
description: "Slik setter du en skattekode på en linje, beløp inklusive og eksklusive avgift, og hvor avkrysningsboksen er forskjellig fra dokument til dokument."
sourceHash: "faf4d62d41a2"
---
Når du har minst én [skattekode](/tax/tax-codes/), vises kolonnen `Tax Code` på linjene i transaksjonene dine. Velg en kode på en linje, så beregner Manager avgiften for den linjen. På skjermen bruker Manager ordet «skatt» om avgiften.

## Inklusive eller eksklusive

En pris kan oppgis **før** avgift («100 pluss avgift») eller **inklusive** avgift («110 inklusive avgift»). Du forteller Manager hvilken type tall du skriver inn.

<div data-widget="tax"></div>

Beregningen, for et beløp på 110 med 10 %:

| Du skriver | Betydning | Avgift | Netto | Totalt |
|---|---|--:|--:|--:|
| 110, eksklusive avgift | 110 før avgift | 110 × 10 % = 11.00 | 110.00 | 121.00 |
| 110, inklusive avgift | 110 inklusive avgift | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Avgiften beregnes og avrundes på hver linje.

## Avkrysningsboksen er forskjellig på forskjellige dokumenter

Dette er det mange som går i fella på.

| Dokument | Beløpene behandles som | For å endre det krysser du av for |
|---|---|---|
| Pristilbud, salgsordrer og salgsfakturaer; kreditnotaer | **Eksklusive** avgift | `Amounts are tax inclusive` |
| Innkjøpstilbud, innkjøpsordrer og kjøpsfakturaer; debetnotaer | **Eksklusive** avgift | `Amounts are tax inclusive` |
| Utlegg | **Eksklusive** avgift | `Amounts are tax inclusive` |
| Innbetalinger (i Manager kalt «Kvitteringer») og betalinger | **Inklusive** avgift | `Amounts are tax exclusive` |
| Posteringer | **Inklusive** avgift, alltid | – |

Begrunnelsen: En faktura bygges vanligvis opp av priser før avgift. En innbetaling eller betaling tar utgangspunkt i beløpet som faktisk gikk inn eller ut av banken, og det inkluderer avgift.

Hvis du alltid arbeider på én måte, angir du avkrysningsboksen i `Form Defaults` for den fanen.

::: warning Varepriser regnes ikke om
En salgspris eller innkjøpspris som er lagret på en lagervare eller ikke-lagerført vare, fylles inn slik den er. Den regnes ikke om når du setter eller fjerner krysset i avkrysningsboksen. Bestem deg for om vareprisene dine inkluderer avgift, og still inn avkrysningsboksen deretter.
:::

## Hva som bokføres

Nettobeløpet går til kontoen på linjen. Avgiften går til skattekodens konto, vanligvis `Tax payable`.

Et salg på 100 pluss 10 % avgift:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer | 110.00 | |
| Salg | | 100.00 |
| Betalbar skatt | | 10.00 |

Et kjøp på 100 pluss 10 % avgift:

| Konto | Debet | Kredit |
|---|--:|--:|
| Reparasjoner | 100.00 | |
| Betalbar skatt | 10.00 | |
| Leverandørgjeld | | 110.00 |

Etter begge står `Tax payable` i null: Du krevde inn 10 og betalte 10.

## Linjer der du ikke skal bruke skattekode

- **Betaling av en faktura.** En linje i en innbetaling eller betaling mot `Accounts receivable` eller `Accounts payable` har ingen skattekode. Avgiften ble håndtert på fakturaen.
- **Penger som ikke er salg eller kjøp:** overføringer, lån, eierens penger, lønn.
- **Betaling til skattemyndighetene.** Det er en betaling til `Tax payable` uten skattekode.
- **Kjøp der du ikke kan kreve tilbake avgiften.** Før hele beløpet uten skattekode, slik at avgiften blir en del av kostnaden.

## Delvis private utgifter

Når en del av et kjøp er til eierens private bruk, kan avgiften på den delen vanligvis ikke kreves tilbake. Del kjøpet i to linjer: bedriftens andel med skattekoden, og den private andelen, medregnet avgiften på den, uten skattekode og ført på eieren.

::: example Drivstoff for 110 inklusive 10 % avgift, halvparten privat
Ført på en betaling, der beløpene inkluderer avgift:

| Linje | Konto | Beløp | Skattekode |
|---|---|--:|---|
| Bedriftens andel | Utgifter til motoriserte kjøretøy | 55.00 | GST 10% |
| Privat andel | Eierens kapitalkonto, som privatuttak | 55.00 | Ingen |

| Konto | Debet | Kredit |
|---|--:|--:|
| Utgifter til motoriserte kjøretøy | 50.00 | |
| Betalbar skatt | 5.00 | |
| Kapitalregnskap (eier) | 55.00 | |
| Kontanter og kontantekvivalenter | | 110.00 |

Bare 5 av de 10 i avgift kreves tilbake, og avgiftsrapportene viser et kjøp på 50.
:::

Den samme delingen virker på en kjøpsfaktura eller et utlegg. Spør regnskapsføreren din hvor stor andel som er tillatt.

## Avgift på posteringer

Hvis en linje i en postering skal komme med i avgiftsrapportene, gir du den en skattekode. Beløpet behandles som inklusive avgift, og Manager skiller ut avgiften. Bruk `For tax purposes, this is` til å angi om den regnes som et salg eller et kjøp.

## Blandede satser på ett dokument

Hver linje har sin egen skattekode, så én faktura kan blande linjer med alminnelig sats, redusert sats og nullsats.

## Avgiftskolonnen på utskrevne dokumenter

Kryss av for `Show tax amount column` på et dokument for å skrive ut avgiften for hver linje. Summer for hver skattekode skrives ut nederst.

## Avgift etter kontantprinsippet

Hvis du rapporterer avgift når du får betalt, ikke når du fakturerer, fører du likevel alt på samme måte. Velg `Cash basis` som `Accounting method` i avgiftsrapportene. Se [Avgiftsrapporter](/tax/tax-reports/).
