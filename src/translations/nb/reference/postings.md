---
title: "Hva hver transaksjon bokfører"
description: "Oppslag: debet- og kreditføringene Manager utleder av hver type dokument, medregnet virkningene på avgift, lager og utenlandsk valuta."
sourceHash: "68c539744401"
---
Manager lagrer dokumenter og utleder hovedboken av dem. Denne siden viser hva hvert dokument bokfører. Bruk den til å forutsi virkningen av et dokument, til å forklare et tall, eller når du skriver programvare som oppretter dokumenter gjennom [API-et](/admin/api/). Det som her kalles avgift, heter «skatt» på skjermen i Manager.

Konvensjoner:

- **Dr** er debet, **Cr** er kredit.
- Føringene dateres på dokumentets dato hvis ikke annet er oppgitt.
- «Linjens konto» betyr kontoen som er valgt på linjen, eller kontoen som følger av varen på linjen.
- Kontrollkontoer føres alltid sammen med underkontoen: kunden, leverandøren, den ansatte, eiendelen og så videre.
- Beløp omregnes til basisvalutaen med dokumentets valutakurs.

## Dokumenter som ikke bokfører noe

Disse registrerer intensjoner eller fysiske bevegelser. De påvirker aldri en kontosaldo.

| Dokument | Virkning |
|---|---|
| Pristilbud, innkjøpstilbud | Ingen |
| Salgsordre | `Qty reserved` |
| Innkjøpsordre | `Qty on order` |
| Pakkseddel | `Qty on hand` ned. `Qty to deliver` ned, eller `Qty to invoice` opp hvis varene ikke er fakturert ennå |
| Varemottak | `Qty on hand` opp. `Qty to receive` ned, eller `Qty awaiting invoice` opp hvis varene ikke er fakturert ennå |
| Lageroverføring | `Qty on hand` flyttes mellom lagersteder |

Se [Antallene Manager holder rede på](/inventory/quantities/).

## Bank og kontanter

### Innbetaling

Manager kaller dette dokumentet «Kvittering».

| | Konto |
|---|---|
| Dr | Bank- eller kontantkontoen (inngår i `Cash & cash equivalents`), med totalbeløpet |
| Cr | Linjens konto, med nettobeløpet for hver linje |
| Cr | Skattekodens konto (normalt `Tax payable`), med avgiften på hver linje |

Andre virkninger:

- En linje med en lagervare er et kontantsalg: Den fører også varekostnadsparet som er vist under Salgsfaktura, og reduserer `Qty on hand` og `Qty owned`.
- En linje uten konto føres på `Suspense`.
- Med `Fixed total` føres en eventuell differanse mellom totalbeløpet og linjene på `Suspense`.

### Betaling

| | Konto |
|---|---|
| Dr | Linjens konto, med nettobeløpet for hver linje |
| Dr | Skattekodens konto, med avgiften på hver linje |
| Cr | Bank- eller kontantkontoen, med totalbeløpet |

En linje med en lagervare debiterer `Inventory on hand` og øker `Qty on hand` og `Qty owned`.

### Overføring mellom kontoer

| | Konto |
|---|---|
| Dr | Bankkontoen pengene kommer inn på |
| Cr | Bankkontoen pengene betales fra |

De to bankkontoene føres direkte. Kontoen `Inter Account Transfers` brukes bare når en overføring registreres som en separat betaling og innbetaling som begge er ført på den: se [Overføringer mellom kontoer](/banking/transfers/).

### Bankavstemming

Bokfører ingenting. Den sammenligner saldoen på en kontoutskrift med klarerte transaksjoner.

## Salg

### Salgsfaktura

| | Konto |
|---|---|
| Dr | `Accounts receivable` (kunden, denne fakturaen), med totalbeløpet |
| Cr | Linjens konto, med nettobeløpet for hver linje. For en lagervare: `Inventory - sales`, eller varens egendefinerte inntektskonto |
| Cr | Skattekodens konto, med avgiften |

For hver linje med en lagervare i tillegg:

| | Konto | Beløp |
|---|---|---|
| Dr | `Inventory - cost`, eller varens egendefinerte utgiftskonto | Antall × varens enhetskostnad på fakturadatoen |
| Cr | `Inventory on hand` | Det samme |

Valg:

| Valg | Føring |
|---|---|
| `Rounding` | Avrundingsdifferansen føres på `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (kunden), Cr `Accounts receivable`, med det tilbakeholdte beløpet |

Mengder: `Qty owned` ned. `Qty to deliver` opp, eller `Qty on hand` ned hvis det er krysset av for `Also acts as delivery note`. Hvis varene ble levert før fakturaen, går `Qty to invoice` ned, og `Qty to deliver` endres ikke.

### Kreditnota

Det motsatte av en salgsfaktura.

| | Konto |
|---|---|
| Dr | Linjens konto, netto |
| Dr | Skattekodens konto, avgift |
| Cr | `Accounts receivable` (kunden; den valgte fakturaen, eller automatisk avregnet) |

For lagervarer: Dr `Inventory on hand`, Cr `Inventory - cost`, til enhetskostnaden på kreditnotaens dato.

### Forsinkelsesgebyr

| | Konto |
|---|---|
| Dr | `Accounts receivable` (kunden, fakturaen) |
| Cr | `Late payment fees` |

### Fakturerbar tid

| Når | Dr | Cr |
|---|---|---|
| Registrert | `Billable time` (kunden) | `Billable time - movement` |
| Fakturert, på fakturadatoen | `Billable time - movement` | `Billable time` (kunden) |
| | (og fakturalinjen krediterer `Billable time - invoiced`) | |
| Avskrevet, på avskrivningsdatoen | `Billable time - movement` | `Billable time` (kunden) |

### Kvittering for kildeskatt

| | Konto |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (kunden) |

## Kjøp

### Kjøpsfaktura

Manager kaller dette dokumentet «Transport faktura».

| | Konto |
|---|---|
| Dr | Linjens konto, netto. For en lagervare: `Inventory on hand` |
| Dr | Skattekodens konto, avgift |
| Cr | `Accounts payable` (leverandøren, denne fakturaen), med totalbeløpet |

Valg:

| Valg | Føring |
|---|---|
| `Freight-in` | Fraktbeløpet legges til lagerlinjene i forhold til verdien deres |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (leverandøren) |

Mengder: `Qty owned` opp. `Qty to receive` opp, eller `Qty on hand` opp hvis det er krysset av for `Also acts as goods receipt`. Hvis varene ble mottatt før fakturaen, går `Qty awaiting invoice` ned, og `Qty to receive` endres ikke.

### Debetnota

Det motsatte av en kjøpsfaktura: Dr `Accounts payable`; Cr linjens konto eller `Inventory on hand`; Cr avgift.

### Utlegg

| | Konto |
|---|---|
| Dr | Linjens konto, netto |
| Dr | Skattekodens konto, avgift |
| Cr | Avhenger av `Paid by`: en ansatt → `Employee clearing account`; en kapitalkonto → `Capital Accounts`; en utleggsbetaler → `Expense claims` |

## Lønn

### Lønnsslipp

| | Konto | Beløp |
|---|---|---|
| Dr | Utgiftskontoen til hvert inntektselement | Inntekter |
| Cr | Kontoen til hvert fradragselement | Fradrag |
| Cr | `Employee clearing account` (den ansatte) | Nettolønn = inntekter − fradrag |
| Dr | Utgiftskontoen til hvert bidragselement | Bidrag |
| Cr | Gjeldskontoen til hvert bidragselement | Bidrag |

## Eiendeler

### Avskrivningspost

| | Konto |
|---|---|
| Dr | `Fixed assets - depreciation`, eller anleggsmiddelets egendefinerte utgiftskonto |
| Cr | `Fixed assets, accumulated depreciation` (anleggsmiddelet) |

### Amortiseringspost

| | Konto |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (eiendelen) |

### Avhending av et anleggsmiddel eller en immateriell eiendel

Ikke et dokument: Det følger av at du krysser av i avkrysningsboksen for avhending på eiendelen. På avhendingsdatoen:

| | Konto | Beløp |
|---|---|---|
| Dr | Akkumulerte avskrivninger (eiendelen) | Akkumulerte avskrivninger |
| Dr | `Fixed assets - loss on disposal`, eller den valgte kontoen | Bokført verdi |
| Cr | `Fixed assets, at cost` (eiendelen) | Kostpris |

Salgssum som er ført mot eiendelens kostpriskonto og datert på eller før avhendingsdatoen, reduserer beløpet som føres som tap ved avhending. Se [Anleggsmidler](/assets/fixed-assets/).

## Lager

### Lageravskrivning

| | Konto | Beløp |
|---|---|---|
| Dr | Den valgte avskrivningskontoen (standard: utgiftskontoen Lageravskrivninger) | Antall × enhetskostnad på den datoen |
| Cr | `Inventory on hand` | Det samme |

### Produksjonsordre

Manager kaller dette dokumentet «Lagerpåfyll».

| | Konto | Beløp |
|---|---|---|
| Cr | `Inventory on hand`, for hvert materiale | Antall × enhetskostnad |
| Cr | Hver utgiftskonto som er lagt til for andre kostnader enn lagervarer | Det angitte beløpet |
| Dr | `Inventory on hand`, for den ferdige varen | Summen av det ovenstående |

### Enhetskostnad

Hver «enhetskostnad» ovenfor er varens oppføring under `Settings` → `Inventory Unit Costs` med den seneste datoen på eller før transaksjonsdatoen. Uten en oppføring er kosten null. Se [Kostnadsberegning av lager](/inventory/costing/).

## Postering

Nøyaktig de debet- og kreditbeløpene som er lagt inn, pluss avgiftslinjer der en skattekode er brukt. En differanse som ikke balanserer, føres på `Suspense`.

## Startsaldoer

Hver startsaldo føres på sin egen konto og får motposten sin fra `Retained earnings`. Startsaldoer kommer før alle daterte transaksjoner. Se [Startsaldoer](/accountants/starting-balances/).

## Avgift

| På linjen | Føring |
|---|---|
| Beløp eksklusive avgift | Netto til linjens konto; avgiften legges til og føres på skattekodens konto |
| Beløp inklusive avgift | Avgift = beløp ÷ (100 + sats) × sats, tatt ut av beløpet; resten til linjens konto |
| Kode med `Reverse charged` | Avgiften føres to ganger, som debet og som kredit, og går i null |
| Kode med `Pass-through (100%)` | Hele linjebeløpet til skattekodens konto |
| En kode med flere satser | Hver komponent til sin egen konto |

## Føringer Manager legger til ved rapportering

Disse lagres ikke og er ikke knyttet til et dokument. De beregnes hver gang en rapport kjøres.

| Føring | Hva den gjør | Se |
|---|---|---|
| Resultat til egenkapital | Hver føring på en inntekts- eller utgiftskonto regnes også med i `Retained earnings` i balansen | [Årsavslutning](/accountants/year-end/) |
| Omvurdering av utenlandsk valuta | Regner om hver saldo i utenlandsk valuta til den seneste kursen på eller før rapportdatoen; differansen føres på `Foreign exchange gains (losses)` | [Valutagevinster og valutatap](/currencies/gains-and-losses/) |
| Omvurdering av investeringer | Regner om hver investering til antall × seneste markedspris; differansen føres på `Investment gains (losses)` | [Investeringer](/assets/investments/) |
| Negativt lager | Flytter verdien av varer med eid mengde lik null eller negativ fra `Inventory on hand` til `Negative inventory clearing` | [Lagerproblemer](/inventory/troubleshooting/) |
| Automatisk avregning mot fakturaer | Avregner innbetalinger, betalinger og krediteringer som ikke oppgir noen faktura, mot fakturaer i rekkefølge etter forfallsdato | [Få betalt](/sales/getting-paid/) |
| Kontantprinsippet | Når en rapport bruker `Cash basis`: fjerner den ubetalte andelen av inntekt, kostnad og avgift på hver faktura | [Overskudd er ikke penger](/concepts/profit-vs-cash/) |
| Lån mellom avdelinger | Balanserer hver avdeling når en transaksjon går på tvers av avdelinger | [Avdelinger og prosjekter](/accountants/divisions-and-projects/) |
