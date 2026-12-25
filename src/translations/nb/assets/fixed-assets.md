---
title: "Anleggsmidler og avskrivning"
description: "Registrer utstyr, kjøretøy og bygninger, fordel kostnaden over årene du bruker dem, og håndter salg eller utrangering."
sourceHash: "60f9b8881bfa"
---
Et anleggsmiddel er noe bedriften kjøper for å bruke i flere år: et kjøretøy, en maskin, en datamaskin, møbler, en bygning. Kostnaden er ikke en utgift i det året du kjøper det. Den fordeles over den økonomiske levetiden. Den delen som kostnadsføres hvert år, kalles **avskrivning**.

::: owner
Du kjøper en varebil for 20,000 og regner med å bruke den i fem år. Hvis hele beløpet på 20,000 belastet årets resultat, ville dette året se elendig ut og de fire neste for gode ut, selv om varebilen jobbet like hardt hvert år. Avskrivning belaster hvert år med sin andel.
:::

## De tre kontoene

| Konto | Type | Inneholder |
|---|---|---|
| `Fixed assets, at cost` | Eiendel | Det du betalte for anleggsmidlene |
| `Fixed assets, accumulated depreciation` | Eiendel (negativ) | All avskrivning som er ført hittil |
| `Fixed assets - depreciation` | Utgift | Avskrivningen som er ført i perioden |

Manager viser samme navn, «Anleggsmidler, akkumulert avskrivning», for både den andre og den tredje kontoen.

**Bokført verdi** = kostpris − akkumulert avskrivning. Det er den verdien anleggsmiddelet står oppført med i balansen.

## 1. Opprett anleggsmiddelet

Slå på `Fixed Assets` med `Customize`. Klikk på `New Fixed Asset`.

| Felt | Hva du legger inn |
|---|---|
| `Item code` | Valgfritt: et anleggsnummer |
| `Item name` | For eksempel «Varebil, ABC-123» |
| `Description` | Valgfritt: serienummer, plassering |
| `Depreciation rate` | Prosent per år. Brukes av arbeidsarket for avskrivning |
| `Division` | Hvis du bruker avdelinger |
| Kontrollkontoer | Hvis du har opprettet egne, for kostpris og for akkumulert avskrivning |
| `Custom depreciation expense account` | For å føre avskrivningen på dette anleggsmiddelet mot en annen utgiftskonto |

Det finnes ikke noe felt for kostpris. Kostprisen kommer fra transaksjonen du kjøpte anleggsmiddelet med.

## 2. Registrer kjøpet

På betalingen eller kjøpsfakturaen (i Manager kalt «Transport faktura») for anleggsmiddelet:

1. Velg kontoen `Fixed assets, at cost` på linjen.
2. Velg anleggsmiddelet i feltet `Fixed asset` som dukker opp.
3. Legg inn beløpet.

| Konto | Debet | Kredit |
|---|--:|--:|
| Anleggsmidler, til kostpris (Varebil) | 20,000.00 | |
| Kontanter og kontantekvivalenter | | 20,000.00 |

Anleggsmiddelets `Acquisition cost` vises nå i fanen `Fixed Assets`.

Når du oppretter anleggsmiddelet, bokføres ingenting i regnskapet ditt. Inntil du legger inn kjøpet, står det i fanen `Fixed Assets` uten kostpris. Hvilket dokument du bruker, avhenger av hvordan du betalte:

| Slik kjøpte du det | Registrer |
|---|---|
| Betalt med en gang fra en bank- eller kontantkonto | Betaling |
| På kreditt fra en leverandør | [Kjøpsfaktura](/purchases/purchase-invoices/) |
| Noen betalte av egen lomme | [Utlegg](/purchases/expense-claims/) |
| Med et lån som ble utbetalt direkte til selgeren | [Postering](/accountants/journal-entries/): debiter `Fixed assets, at cost` → anleggsmiddelet, krediter lånekontoen |

::: note Avdrag på lån er ikke en del av anleggsmiddelet
Når et lån betaler for et anleggsmiddel, oppretter du først en gjeldskonto for lånet. Avdragene føres mot den lånekontoen, og rentene mot en utgiftskonto. De endrer ikke anleggsmiddelets kostpris, avskrivning eller bokførte verdi.
:::

Senere kostnader som forbedrer anleggsmiddelet, for eksempel en ny motor, legges til på samme måte. Reparasjoner og service er vanlige utgifter.

Hvis du allerede eide anleggsmiddelet før du begynte med Manager, legger du inn kostprisen og avskrivningen til nå under `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registrer avskrivning

Manager avskriver ikke automatisk. Du legger selv inn avskrivningen, vanligvis én gang i året eller én gang i måneden.

Slå på `Depreciation Entries`. Klikk på `New Depreciation Entry`.

| Felt | Hva du legger inn |
|---|---|
| `Date` | Den siste dagen i perioden |
| `Reference`, `Description` | Valgfritt |
| Linjer | `Fixed asset` og `Amount` for hvert anleggsmiddel |

| Konto | Debet | Kredit |
|---|--:|--:|
| Anleggsmidler, akkumulert avskrivning | 4,000.00 | |
| Anleggsmidler, akkumulert avskrivning (Varebil) | | 4,000.00 |

Den første linjen er utgiftskontoen for avskrivning, den andre er kontoen i balansen: Manager viser samme navn for begge.

Manager summerer det du legger inn. I fanen `Fixed Assets` kan du klikke på tallet under `Depreciation` for et anleggsmiddel for å se alle føringene som er gjort for det.

::: example Lineær avskrivning, månedlig
En pakkemaskin koster 10,500 og skal vare i 10 år, altså 120 måneder. Hver måned legger du inn 10,500 ÷ 120 = 87.50.
:::

### La Manager beregne den

`Reports` → `Depreciation Calculation Worksheet` regner ut beløpene for deg.

1. Klikk på `New Report` og legg inn perioden.
2. For hvert anleggsmiddel viser arbeidsarket avskrivningen det har beregnet, avskrivningen du allerede har lagt inn for perioden, og differansen.
3. Klikk på `New Depreciation Entry` i rapporten. Manager fyller ut en avskrivningsføring med differansene, datert den siste dagen i perioden. Kontroller tallene, endre dem du må, og klikk på `Create`.

Arbeidsarket bruker **saldometoden**: for hver periode bruker det anleggsmiddelets `Depreciation rate` på den bokførte verdien ved periodens start, i forhold til antall dager. Anleggsmidler som er kjøpt i løpet av perioden, avskrives fra den dagen du kjøpte dem.

To ting du bør vite:

- **Arbeid i datorekkefølge.** Arbeidsarket tar utgangspunkt i den bokførte verdien av hvert anleggsmiddel på den første dagen i perioden. Hvis avskrivningen for en tidligere periode ikke er lagt inn ennå, er den bokførte verdien for høy, og det blir resultatet også. Legg inn tidligere perioder først.
- **Satsen gjelder per 365 dager.** Avskrivningen for én dag er årssatsen ÷ 365, så et skuddår blir ørlite høyere enn et vanlig år.

### To metoder sammenlignet

| Metode | Avskrivning hvert år | Mønster |
|---|---|---|
| Lineær avskrivning | Kostpris × sats | Den samme hvert år, ned til null |
| Saldometoden | Bokført verdi × sats | Større i starten, mindre senere, aldri helt null |

<div data-widget="depreciation"></div>

Hvis du bruker lineær avskrivning, eller en annen metode som skattereglene dine foreskriver, regner du ut beløpene selv og skriver dem inn i avskrivningsføringen. Arbeidsarket er et hjelpemiddel, ikke et krav.

## Les fanen Anleggsmidler

| Kolonne | Betydning |
|---|---|
| `Acquisition cost` | Summen av det du har betalt |
| `Depreciation` | Akkumulert avskrivning |
| `Book value` | Kostpris minus avskrivning |
| `Status` | `Active` eller `Disposed` |

`Reports` → `Fixed Asset Summary` viser kostpris, avskrivning og bokført verdi for en periode: et anleggsregister.

## 4. Selg eller utranger et anleggsmiddel

Når et anleggsmiddel selges, utrangeres, går tapt eller gis bort, skal det tas ut av balansen. Ellers fortsetter kostpris og akkumulert avskrivning å vokse med anleggsmidler du ikke lenger har.

Gjør det i denne rekkefølgen:

1. **Før avskrivning** frem til avhendingsdatoen, hvis det er praksisen din.
2. **Hvis du solgte det, registrerer du salget først.** Legg inn en innbetaling (i Manager kalt «Kvittering»), eller en salgsfaktura hvis kjøperen betaler senere, datert på eller før avhendingsdatoen. Velg kontoen `Fixed assets, at cost` på linjen og deretter anleggsmiddelet, og legg inn salgsprisen. Det reduserer verdien anleggsmiddelet står med i regnskapet ditt.
3. **Merk det som avhendet.** Rediger anleggsmiddelet, kryss av for `Disposed fixed asset`, legg inn `Date of disposal` og klikk på `Update`.

På avhendingsdatoen fjerner Manager det som står igjen for anleggsmiddelet på `Fixed assets, at cost` og på `Fixed assets, accumulated depreciation`, og fører differansen mot utgiftskontoen `Fixed assets - loss on disposal`. Vil du bruke en annen konto, velger du den i feltet `Account` som dukker opp ved siden av datoen.

Siden salgsprisen allerede er trukket fra på anleggsmiddelet, er beløpet som havner på `Fixed assets - loss on disposal`, den bokførte verdien minus salgsprisen: tapet ditt ved salget. Hvis du solgte for mer enn bokført verdi, blir det en negativ utgift, altså en gevinst. Hvis du utrangerte anleggsmiddelet og ikke fikk noe for det, er det hele den bokførte verdien.

::: example
Varebilen kostet 20,000 og har 12,000 i akkumulert avskrivning, så den bokførte verdien er 8,000. Du selger den for 9,500.

Innbetalingen:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og kontantekvivalenter | 9,500.00 | |
| Anleggsmidler, til kostpris (Varebil) | | 9,500.00 |

Avhendingen, som Manager fører:

| Konto | Debet | Kredit |
|---|--:|--:|
| Anleggsmidler, akkumulert avskrivning (Varebil) | 12,000.00 | |
| Anleggsmidler, til kostpris (Varebil) | | 10,500.00 |
| Anleggsmidler - tap | | 1,500.00 |

En kreditpostering på 1,500 på en utgiftskonto: en gevinst ved salget på 1,500.
:::

::: warning Registrer salget før du setter krysset
Et avhendet anleggsmiddel kan ikke lenger velges på nye transaksjoner, og bare beløp som er datert på eller før avhendingsdatoen, tas med i avhendingen. Hvis du allerede har avhendet anleggsmiddelet, kan du enten fjerne krysset, legge inn salget og sette krysset igjen, eller registrere innbetalingen direkte mot `Fixed assets - loss on disposal`. Resultatet blir det samme uansett.
:::

`Reports` → `Fixed Asset Summary` viser hele historien for en periode. For hvert anleggsmiddel står kjøp under `Acquisition cost`, et salg som er registrert som beskrevet ovenfor, under `Consideration received`, og beløpene som ble fjernet ved avhendingen, under `Profit (loss)`. Et salg som er registrert direkte mot `Fixed assets - loss on disposal`, vises ikke i denne rapporten, fordi det ikke ble ført mot anleggsmiddelet.

Et avhendet anleggsmiddel blir stående i fanen `Fixed Assets` med statusen `Disposed`, og historikken beholdes.

## Avskrive hele kostprisen det første året

Noen skatteregler lar deg trekke fra hele kostprisen for et anleggsmiddel i det året du kjøper det. Opprett likevel anleggsmiddelet og registrer kjøpet som ovenfor. Legg deretter inn en avskrivningsføring for hele kostprisen. Anleggsmiddelet blir stående i registeret ditt med en bokført verdi på null, og det er det du ønsker: du eier det fortsatt, og hvis du selger det senere, er salgsprisen en gevinst.

Hvis slike regler krever at anleggsmiddelet er i bruk i et visst antall år, kan du holde oversikt med [egendefinerte felt](/customize/custom-fields/) på anleggsmidler, for eksempel datoen det ble tatt i bruk, metoden som er brukt, og datoen perioden utløper. Vist som kolonner gjør de fanen `Fixed Assets` til et register du kan sjekke før du avhender noe.

## Gjenstander av lav verdi

De fleste bedrifter setter en grense som gjør at et kjøp under den rett og slett er en utgift, selv om gjenstanden varer i mange år: en stiftemaskin, en stol. Skattereglene dine kan ha fastsatt denne grensen for deg.
