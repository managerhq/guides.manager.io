---
title: "Momskoder"
description: "Opsæt moms, omsætningsafgift eller GST. Satser, sammensatte afgifter, omvendt betalingspligt og den konto, momsen samles på."
sourceHash: "c373a0837853"
---
Hvis du opkræver moms, omsætningsafgift eller GST, eller kan få momsen på dine køb tilbage, fortæller du Manager det ved hjælp af momskoder. En momskode er en navngiven sats, som du sætter på en linje i en transaktion. Manager beregner så momsen og holder løbende regnskab med, hvad du skylder skattemyndighederne.

Hvis du ikke er registreret for nogen afgift af den art, kan du springe dette afsnit over. Uden momskoder vises momsfelterne ikke.

::: tip Se først, om der findes en færdig opsætning
Åbn `Extensions` på den øverste bjælke. Mange lande har en pakke, der opretter de rigtige momskoder for dig, og nogle gange også rapporter til momsangivelsen. Se [Udvidelser](/customize/extensions/).
:::

## Sådan fungerer moms i dit regnskab

Moms, du opkræver hos kunderne, er ikke din indtægt. Du opkræver den på statens vegne. Moms, du betaler til leverandørerne, er ikke din udgift, hvis du kan få den tilbage. Begge dele går til én konto i balancen, `Tax payable`:

- Moms af salg øger det, du skylder.
- Moms af køb mindsker det.
- Saldoen er det, du skal betale til skattemyndighederne, eller det, de skal betale tilbage til dig.

## Opret en momskode

Gå til `Settings` → `Tax Codes`, og klik på `New Tax Code`.

| Felt | Hvad du skal indtaste |
|---|---|
| `Name` | Det, du ser, når du vælger koden, for eksempel »GST 10%« eller »Moms 20% standard« |
| `Label` | Valgfrit. Det, der udskrives på dokumenter i stedet for navnet |
| Moms sats | `Zero (0%)`, `Pass-through (100%)` eller `Custom %` |
| `Rate` | For `Custom %`: procentsatsen |
| `Account` | Hvor momsen bogføres. Lad den stå som `Tax payable`, medmindre du har brug for særskilte konti |
| `Reverse charged` | Se nedenfor |
| `Custom sales invoice title`, `Custom credit note title` | Hvis fakturaer med denne kode for eksempel skal have overskriften »Momsfaktura« |
| `Inactive` | Skjuler en kode, du ikke længere bruger |

### Hvilke koder har jeg brug for?

Opret én for hver behandling, som din momsangivelse beder dig om at oplyse særskilt. Et typisk sæt:

| Kode | Sats | Til |
|---|---|---|
| Standardsats | Dit lands sats | De fleste salg og køb |
| Reduceret sats | En lavere sats | Varer og ydelser, der pålægges en reduceret sats |
| Nulsats | `Zero (0%)` | Momspligtigt med 0 %, for eksempel eksport. Skal stadig indberettes |
| Momsfritaget | `Zero (0%)` | Momsfritagne leverancer, hvis din angivelse beder om deres sum |

En kode med nulsats beregner ingen moms, men transaktionen vises i momsrapporterne. En linje helt uden momskode udelades af momsrapporterne. Det er forskellen mellem »momspligtigt med 0 %« og »har intet med moms at gøre«.

## Flere satser i én kode

Nogle steder opkræves der to afgifter af det samme salg, for eksempel en føderal og en delstatslig afgift. Vælg `Custom %`, derefter `Multiple rates`, og tilføj en linje for hver komponent med dens `Name`, `Rate` og `Account`. Satserne lægges sammen, og rapporterne viser hver komponent.

Hver komponent beregnes for sig af linjens beløb. Hvis én afgift beregnes oven i en anden, skal du indtaste den effektive sats for den komponent.

Hvis komponenterne betales til forskellige myndigheder eller på forskellige datoer, skal du give hver komponent sin egen gældskonto. `Summary` viser så, hvad du skylder hver myndighed, og du betaler hver af dem med en betaling til dens egen konto.

::: example Afgift til delstat, amt og trafikselskab
Et salg pålægges 4 % af delstaten, 1.5 % af amtet og 0.75 % af et trafikdistrikt. Én kode, »Omsætningsafgift 6.25%«, har tre komponenter, som bogføres på »Skyldig omsætningsafgift til delstaten«, »Skyldig omsætningsafgift til amtet« og »Skyldig trafikafgift«.

Salg, der leveres uden for amtet, pålægges ikke amtsafgiften. Til dem opretter du en anden kode, »Omsætningsafgift 4.75%«, med kun delstats- og trafikkomponenten, som bogføres på de samme to konti.
:::

Opret én kode for hver kombination af komponenter, der kan forekomme. Når satsen for én komponent ændres, skal du oprette nye koder med den nye sats og beholde de samme konti.

## Gennemgang (100%)

Med `Pass-through (100%)` er hele linjens beløb moms. Brug den, når du betaler moms for sig uden noget nettobeløb, for eksempel importmoms, der betales til toldvæsenet eller til en speditør.

## Omvendt betalingspligt

Ved omvendt betalingspligt køber du noget uden at blive opkrævet moms og skal selv afregne momsen, som om du var både sælger og køber. Det er almindeligt for ydelser, der købes i udlandet.

Sæt flueben i `Reverse charged` på en kode med `Custom %`. Manager beregner så momsen og bogfører den to gange, én gang som skyldig moms og én gang som moms, der kan fradrages. De to går ud med hinanden på `Tax payable`, det beløb, du betaler leverandøren, er uændret, og begge tal vises i dine momsrapporter.

::: example Software købt i udlandet for 1,000 med 5 % omvendt betalingspligt
| Konto | Debet | Kredit |
|---|--:|--:|
| It-omkostninger | 1,000.00 | |
| Skyldig moms | 50.00 | |
| Skyldig moms | | 50.00 |
| Skyldige poster (kreditorer) | | 1,000.00 |

Du betaler leverandøren 1,000. De 50 indberettes både som moms af salg og som moms af køb for denne kode.
:::

En kode med nulsats ville give den samme saldo, men momsangivelser beder som regel om begge tal. Det er det, en kode med omvendt betalingspligt er til for.

## Ordninger med fast sats

Under en ordning med fast sats opkræver du standardsatsen hos kunderne, men betaler en lavere procentsats til skattemyndighederne, og du fradrager ikke moms af køb. Forskellen beholder du som indtægt.

Sæt det op som en kode med `Multiple rates` og to komponenter:

| Komponent | `Name` | `Rate` | `Account` |
|---|---|--:|---|
| Den moms, kunden ser | For eksempel »GST« | 10 | Din momskonto |
| Den del, du beholder | Lad stå tom | -3 | Den samme momskonto |

Kunden opkræves 10 %. Kun 7 % bliver stående på momskontoen. De øvrige 3 % lægges til indtægtskontoen på linjen.

::: example Et salg på 100 med denne kode
| Konto | Debet | Kredit |
|---|--:|--:|
| Tilgodehavender | 110.00 | |
| Salg | | 103.00 |
| Skyldig moms | | 7.00 |
:::

Begge komponenter beregnes af beløbet før moms. Hvis din ordning angiver sin procentsats som en andel af totalen inklusive moms, skal du omregne den først. Under en sådan ordning skal du ikke bruge en momskode på køb: indtast dem med momsen indregnet i kostprisen.

## Særskilte momskonti

Som standard bogfører alle koder på `Tax payable`. Hvis du har brug for særskilte saldi, for eksempel for to forskellige afgifter, der betales til to myndigheder, skal du oprette gældskonti i din [kontoplan](/accountants/chart-of-accounts/) og vælge dem i `Account` på momskoden.

## Få momskoderne til at udfylde sig selv

Du har sjældent lyst til at vælge en momskode i hånden på hver linje.

| Angiv standarden på | Hvor | Virkning |
|---|---|---|
| En konto | `Settings` → `Chart of Accounts` → kontoen → `Autofill` → `Tax Code` | Når du vælger kontoen på en linje, udfyldes koden |
| En lagervare eller en ikke lagerført vare | Varen → `Autofill` → `Tax Code` | Når du vælger varen, udfyldes koden |

## Ændring af en sats

Når staten ændrer en sats, skal du **oprette en ny momskode** til den nye sats og markere den gamle som `Inactive`. Ret ikke satsen på den eksisterende kode: det ville genberegne momsen på alle tidligere transaktioner, der har brugt den.

En kode, der ikke er i brug, tilbydes ikke længere, når du vælger en momskode på en linje. Tidligere transaktioner beholder den, og du kan fjerne fluebenet i `Inactive`, hvis koden tages i brug igen. En kode, der har været brugt, kan ikke slettes. Hvis du omdøber den gamle kode, for eksempel til »GST 10% (indtil 2025)«, bliver gamle rapporter lettere at læse.

## Næste skridt

- [Moms på transaktioner](/tax/tax-on-transactions/): beløb inklusive og eksklusive moms.
- [Momsrapporter](/tax/tax-reports/): tallene til din angivelse og betaling af momsen.
