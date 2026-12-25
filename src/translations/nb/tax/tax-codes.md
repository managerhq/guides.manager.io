---
title: "Skattekoder"
description: "Sett opp omsetningsavgift, merverdiavgift eller GST. Satser, sammensatte avgifter, omvendt avgiftsplikt og kontoen avgiften samles på."
sourceHash: "c373a0837853"
---
Hvis du krever inn omsetningsavgift, merverdiavgift eller GST, eller kan kreve tilbake avgiften på det du kjøper, forteller du Manager om det med skattekoder. En skattekode er en sats med et navn, som du setter på en linje i en transaksjon. Manager regner da ut avgiften og holder løpende oversikt over hva du skylder skattemyndighetene. På skjermen bruker Manager ordet «skatt» om slike avgifter.

Hvis du ikke er registrert for noen slik avgift, kan du hoppe over denne delen. Uten skattekoder vises ikke avgiftsfeltene.

::: tip Se først etter et ferdig oppsett
Åpne `Extensions` i topplinjen. Mange land har en pakke som oppretter de riktige skattekodene for deg, og noen ganger også rapporter til avgiftsoppgaven. Se [Utvidelser](/customize/extensions/).
:::

## Hvordan avgift virker i regnskapet ditt

Avgift du krever inn fra kunder, er ikke din inntekt. Du krever den inn for staten. Avgift du betaler til leverandører, er ikke din kostnad hvis du kan kreve den tilbake. Begge deler går til én balansekonto, `Tax payable`:

- Avgift på salg øker det du skylder.
- Avgift på kjøp reduserer det.
- Saldoen er det du må betale til skattemyndighetene, eller det de må betale tilbake til deg.

## Opprett en skattekode

Gå til `Settings` → `Tax Codes` og klikk på `New Tax Code`.

| Felt | Hva du skriver inn |
|---|---|
| `Name` | Det du ser når du velger koden, for eksempel «GST 10%» eller «MVA 20% alminnelig» |
| `Label` | Valgfritt. Det som skrives ut på dokumenter i stedet for navnet |
| Avgiftssats | `Zero (0%)`, `Pass-through (100%)` eller `Custom %` |
| `Rate` | For `Custom %`: prosentsatsen |
| `Account` | Hvor avgiften føres. La den stå som `Tax payable` med mindre du trenger egne kontoer |
| `Reverse charged` | Se nedenfor |
| `Custom sales invoice title`, `Custom credit note title` | Hvis fakturaer som bruker denne koden, for eksempel må ha overskriften «Avgiftsfaktura» |
| `Inactive` | Skjuler en kode du ikke lenger bruker |

### Hvilke koder trenger jeg?

Opprett én for hver behandling som avgiftsoppgaven ber deg rapportere for seg. Et typisk sett:

| Kode | Sats | Til |
|---|---|---|
| Alminnelig sats | Satsen i landet ditt | De fleste salg og kjøp |
| Redusert sats | En lavere sats | Varer og tjenester som avgiftsbelegges med redusert sats |
| Nullsats | `Zero (0%)` | Avgiftspliktig med 0 %, for eksempel eksport. Rapporteres likevel |
| Unntatt | `Zero (0%)` | Unntatt omsetning, hvis oppgaven din ber om summen |

En kode med nullsats beregner ingen avgift, men transaksjonen kommer med i avgiftsrapportene. En linje helt uten skattekode holdes utenfor avgiftsrapportene. Det er forskjellen på «avgiftspliktig med 0%» og «har ingenting med avgift å gjøre».

## Flere satser i én kode

Noen steder legges det to avgifter på det samme salget, for eksempel en føderal avgift og en delstatsavgift. Velg `Custom %`, deretter `Multiple rates`, og legg til en linje for hver komponent med `Name`, `Rate` og `Account`. Satsene legges sammen, og rapportene viser hver komponent.

Hver komponent beregnes av linjebeløpet alene. Hvis én avgift beregnes oppå en annen, skriver du inn den effektive satsen for den komponenten.

Hvis komponentene betales til forskjellige myndigheter, eller på forskjellige datoer, gir du hver komponent sin egen gjeldskonto. `Summary` viser da hva du skylder hver myndighet, og du betaler hver av dem med en betaling til dens egen konto.

::: example Delstats-, fylkes- og kollektivavgift
Et salg avgiftsbelegges med 4 % av delstaten, 1.5 % av fylket og 0.75 % av et kollektivtrafikkdistrikt. Én kode, «Omsetningsavgift 6.25%», har tre komponenter som føres på «Skyldig delstatsavgift», «Skyldig fylkesavgift» og «Skyldig kollektivavgift».

Salg som leveres utenfor fylket, har ikke fylkesavgift. For dem oppretter du en annen kode, «Omsetningsavgift 4.75%», med bare delstats- og kollektivkomponenten, som føres på de samme to kontoene.
:::

Opprett én kode for hver kombinasjon av komponenter som kan forekomme. Når satsen for én komponent endres, oppretter du nye koder med den nye satsen og beholder de samme kontoene.

## Gjennomgang (100%)

Med `Pass-through (100%)` er hele linjebeløpet avgift. Bruk den når du betaler avgift alene, uten noe nettobeløp, for eksempel innførselsavgift som betales til tollvesenet eller til en speditør.

## Omvendt avgiftsplikt

Ved omvendt avgiftsplikt kjøper du noe uten å bli belastet avgift og må selv beregne og føre avgiften, som om du var både selger og kjøper. Det er vanlig for tjenester som kjøpes fra utlandet.

Kryss av for `Reverse charged` på en kode med `Custom %`. Manager beregner da avgiften og fører den to ganger, én gang som skyldig avgift og én gang som avgift du kan kreve tilbake. De to utligner hverandre på `Tax payable`, beløpet du betaler leverandøren, er uendret, og begge tallene kommer med i avgiftsrapportene dine.

::: example Programvare kjøpt fra utlandet for 1,000, med 5 % omvendt avgiftsplikt
| Konto | Debet | Kredit |
|---|--:|--:|
| Datakostnader | 1,000.00 | |
| Betalbar skatt | 50.00 | |
| Betalbar skatt | | 50.00 |
| Leverandørgjeld | | 1,000.00 |

Du betaler leverandøren 1,000. De 50 rapporteres både som avgift på salg og som avgift på kjøp for denne koden.
:::

En kode med nullsats ville gitt den samme saldoen, men avgiftsoppgaver ber som regel om begge tallene. Det er det en kode for omvendt avgiftsplikt er til for.

## Ordninger med fast sats

Under en ordning med fast sats krever du den alminnelige satsen av kundene, men betaler en lavere prosent til skattemyndighetene, og du krever ikke tilbake avgift på kjøp. Differansen beholder du som inntekt.

Sett dette opp som en kode med `Multiple rates` og to komponenter:

| Komponent | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Avgiften kunden ser | For eksempel «GST» | 10 | Avgiftskontoen din |
| Den delen du beholder | La stå tomt | -3 | Den samme avgiftskontoen |

Kunden belastes 10 %. Bare 7 % blir stående på avgiftskontoen. De andre 3 % legges til inntektskontoen på linjen.

::: example Et salg på 100 med denne koden
| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer | 110.00 | |
| Salg | | 103.00 |
| Betalbar skatt | | 7.00 |
:::

Begge komponentene beregnes av beløpet før avgift. Hvis ordningen din oppgir prosenten som en andel av totalbeløpet inklusive avgift, må du regne den om først. Under en slik ordning skal du ikke bruke skattekode på kjøp: Før dem med avgiften inkludert i kostnaden.

## Egne avgiftskontoer

Som standard føres alle koder på `Tax payable`. Trenger du atskilte saldoer, for eksempel for to forskjellige avgifter som betales til to myndigheter, oppretter du gjeldskontoer i [kontoplanen](/accountants/chart-of-accounts/) og velger dem i `Account` på skattekoden.

## La skattekodene fylle seg ut selv

Du vil sjelden velge skattekode for hånd på hver linje.

| Angi standarden på | Hvor | Virkning |
|---|---|---|
| En konto | `Settings` → `Chart of Accounts` → kontoen → `Autofill` → `Tax Code` | Når du velger kontoen på en linje, fylles koden ut |
| En lagervare eller ikke-lagerført vare | Varen → `Autofill` → `Tax Code` | Når du velger varen, fylles koden ut |

## Endre en sats

Når myndighetene endrer en sats, **oppretter du en ny skattekode** for den nye satsen og merker den gamle som `Inactive`. Ikke rediger satsen på den eksisterende koden: Da ville avgiften bli beregnet på nytt på alle tidligere transaksjoner som brukte den.

En inaktiv kode tilbys ikke lenger når du velger skattekode på en linje. Tidligere transaksjoner beholder den, og du kan fjerne krysset for `Inactive` hvis koden tas i bruk igjen. En kode som har vært brukt, kan ikke slettes. Gir du den gamle koden nytt navn, for eksempel «GST 10% (til 2025)», blir gamle rapporter lettere å lese.

## Videre

- [Avgift på transaksjoner](/tax/tax-on-transactions/): beløp inklusive og eksklusive avgift.
- [Avgiftsrapporter](/tax/tax-reports/): tallene til avgiftsoppgaven, og betaling av avgiften.
