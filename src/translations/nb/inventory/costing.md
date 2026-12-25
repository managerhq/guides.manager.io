---
title: "Kostnadsberegning av lager"
description: "Hvordan Manager regner ut hva varene du har solgt, har kostet deg. Gjennomsnittskostnad, enhetskostnader og «Korreksjon av varekostnader», som du må kjøre."
sourceHash: "88594c6d35e8"
---
Når du selger en vare, må Manager vite hva den varen har kostet deg, slik at fortjenesten kan vises. Hvis du har kjøpt den samme varen til ulike priser over tid, hvilken pris gjelder da?

## Gjennomsnittskostnad

Manager bruker et **glidende vektet gjennomsnitt**. Alle enheter av en vare behandles som én samlet beholdning. Hvert kjøp legger antallet og kostnaden sin til beholdningen. Kostnaden for én enhet er beholdningens totale kostnad delt på antallet. Hvert salg tar enheter ut til dette gjennomsnittet.

::: example
Du kjøper 10 til 5.00 og deretter 10 til 7.00. Du har 20 enheter som har kostet 120.00, så gjennomsnittet er 6.00. Du selger 8: kostnaden for dem er 48.00. Du har fortsatt 12 enheter til 6.00, verdt 72.00.
:::

Prøv selv. Kjøp til ulike priser og selg, og følg med på gjennomsnittet.

<div data-widget="average-cost"></div>

Legg merke til dette:

- Et kjøp til en ny pris flytter gjennomsnittet for alt som er på lager.
- Et salg flytter ikke gjennomsnittet.
- Salgsprisen har ingenting med kostnaden å gjøre.

## Der Manager oppbevarer kostnaden: enhetskostnader

Manager lagrer kostnaden per enhet for hver vare som en datert liste, under `Settings` → `Inventory Unit Costs`. Hver oppføring har en `Date`, en `Inventory Item` og en `Unit cost` i basisvalutaen din.

Når du selger en vare, skriver den av eller bruker den i produksjon, slår Manager opp varens enhetskostnad **på eller før transaksjonsdatoen** og bruker den nyeste. En oppføring gjelder helt til en oppføring med senere dato erstatter den.

| Hvis | Så |
|---|---|
| Varen har en enhetskostnad på eller før salgsdatoen | Kostnaden for salget = antall × den enhetskostnaden |
| Varen ikke har noen enhetskostnad i det hele tatt | Kostnaden for salget = null. Antallene endres likevel. Fortjenesten din vises for høy inntil du retter det |

## Korreksjon av varekostnader

Enhetskostnadene oppdateres **ikke** automatisk hver gang du kjøper. Du oppdaterer dem ved å kjøre `Inventory Cost Correction`.

Funksjonen går gjennom alle kjøp, salg, avskrivninger og produksjonsordrer for hver vare i datorekkefølge, regner ut det glidende gjennomsnittet på hvert tidspunkt og sammenligner resultatet med enhetskostnadene du har. Deretter viser den deg hva den foreslår å endre.

### Kjør den

1. Gå til `Settings` → `Inventory Unit Costs` og klikk på `Inventory Cost Correction`. Eller klikk på `Recalculate` over kolonnen `Total cost` på fanen `Inventory Items`.
2. Manager lister opp enhetskostnadene den vil opprette, oppdatere eller slette, vare for vare.
3. La avkrysningen stå på dem du godtar, og klikk på `Apply Changes`.

Rapportene dine endres med en gang: solgte varers kostnad, resultatet og lagerverdien bruker alle de nye enhetskostnadene.

### Når du bør kjøre den

- Før du ser på resultatet for en periode: minst hver måned.
- Etter at du har lagt inn eller rettet kjøp med dato tilbake i tid.
- Etter at du har lagt inn produksjonsordrer.
- Ved årsslutt, før du låser perioden.

### Hvorfor den ikke går automatisk

En endring i ett kjøp kan endre kostnaden for alle senere salg av den varen, og for alt som er produsert av den. Hvis det skjedde i det stille hver gang du lagrer et dokument, ville tidligere tall flytte seg uten forvarsel. Når du kjører den selv, bestemmer du når tallene endres.

Den respekterer [låsedatoen](/accountants/lock-date/): enhetskostnader i en låst periode blir ikke rørt.

### Du kan også sette enhetskostnader for hånd

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Nyttig for standardkost, eller for å gi en vare den første kostnaden sin den dagen du starter.

## Det samme eksempelet med datoer

| Dato | Dokument | Ant. | Verdi | Eid mengde | Total kostnad | Gjennomsnitt |
|---|---|--:|--:|--:|--:|--:|
| 1. mars | Kjøpsfaktura, 10 til 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8. mars | Kjøpsfaktura, 10 til 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15. mars | Salgsfaktura, 8 til 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` oppretter én enhetskostnad for varen: 15. mars, 6.00. Salget 15. mars bokføres da slik:

| Konto | Debet | Kredit |
|---|--:|--:|
| Kundefordringer | 96.00 | |
| Lager - salg | | 96.00 |
| Lager - kost | 48.00 | |
| Eiendeler | | 48.00 |

Manager kaller lagerkontoen «Eiendeler». Inntil du kjører korreksjonen, har varen ingen enhetskostnad, og de to siste linjene er null.

## Hva som inngår i kostnaden

| Dokument | Virkning på kostnaden |
|---|---|
| Kjøpsfaktura (i Manager: «Transport faktura»), betaling eller utlegg med varen | Legger linjebeløpet, omregnet til basisvalutaen med dokumentets valutakurs, til `Inventory on hand` |
| `Freight-in` på en kjøpsfaktura | Legger frakt, toll og lignende kostnader til lagervarene på den fakturaen, fordelt i forhold til verdien av hver linje |
| En kjøpslinje med varen og tomt felt `Qty` | Legger beløpet til varens verdi uten å endre antallet. Se [Frakt som faktureres av noen andre](#freight-billed-by-someone-else) |
| Debetnota | Trekker ut det returnerte beløpet |
| Produksjonsordre (i Manager: «Lagerpåfyll») | Kostnaden for den ferdige varen er materialene som er brukt, pluss eventuelle andre kostnader du legger til. Se [Varesett og produksjonsordrer](/inventory/kits-and-production/) |
| Startsaldo | Eid mengde × gjennomsnittskostnaden du legger inn |

Avgift du kan kreve tilbake, er ikke en del av kostnaden.

### Eksempel med frakt inn

En kjøpsfaktura har to linjer: vare A til 600 og vare B til 400. Frakten er 100. Kryss av for `Freight-in` og legg til en linje på 100.

- Kostnaden for vare A blir 600 + 60 = 660.
- Kostnaden for vare B blir 400 + 40 = 440.

### Frakt som faktureres av noen andre

`Freight-in` virker bare når frakten står på samme kjøpsfaktura som varene. Ofte gjør den ikke det: et fraktselskap, en speditør eller tollvesenet fakturerer deg separat, eller du betaler dem på stedet.

Legg disse kostnadene til varene selv. På kjøpsfakturaen eller betalingen for frakten:

1. Legg til en linje og velg lagervaren som kostnaden hører til.
2. Tøm feltet `Qty`, slik at det står tomt.
3. Legg inn kostnaden som beløp, og skriv i beskrivelsen hva den gjelder.

Beløpet legges til varens verdi på `Inventory on hand`. Antallet endres ikke, så varens gjennomsnittskostnad går opp. Legg til én linje for hver vare som skal ha en del av kostnaden.

::: example
Du kjøper 100 enheter til 4.00 fra en leverandør. Et budfirma fakturerer deg 20.00 for å levere dem. På fakturaen fra budfirmaet legger du til en linje med varen, uten antall og med 20.00. Varen har nå 100 enheter som har kostet 420.00: et gjennomsnitt på 4.20.
:::

Samme type linje kan brukes på leverandørens egen faktura, i stedet for `Freight-in`, når kostnaden ikke skal fordeles i forhold til verdi. En tung, billig vare bør kanskje bære mer av frakten enn en lett, dyr vare. Du bestemmer fordelingen.

De to dokumentene kan ha ulike datoer. Den ekstra kostnaden teller fra datoen på fraktdokumentet. Kjør `Inventory Cost Correction` etterpå.

## Når kostnaden regnskapsføres

Solgte varers kostnad bokføres på **fakturadatoen** (eller på innbetalingsdatoen ved kontantsalg), ikke på leveringsdatoen. Inntekten og kostnaden som hører til den, havner i samme periode.

## En startsaldo trenger også en enhetskostnad

En startsaldo angir antallet og verdien du begynner med. Den oppretter ingen enhetskostnad. Når du har lagt inn startsaldoer, kan du enten kjøre `Inventory Cost Correction` så snart du har noen transaksjoner, eller legge til en enhetskostnad for hver vare, datert på startdatoen din og lik varens gjennomsnittskostnad ved start.

## Feltet «Vurderingsmetode»

Hver vare har en `Valuation method` med valgene `First in, first out`, `Weighted average cost` og `Manual`. Feltet viser hvilken metode du bruker for varen, og kan vises som en kolonne. `Inventory Cost Correction` beregner et glidende vektet gjennomsnitt.

Rapporten `Inventory Costing Calculation Worksheet` kan verdsette den utgående beholdningen din på en dato etter enten først inn, først ut eller vektet gjennomsnitt. Den er et hjelpemiddel for beregning og endrer ikke regnskapet ditt.

## For regnskapsførere

::: accountant
- Systemet fører lageret løpende. Kjøp aktiveres på kontrollkontoen for lager; solgte varers kostnad kostnadsføres på salgsdatoen til den daterte enhetskostnaden.
- Enhetskostnaden er en tidsserie i stamdataene, ikke et lag på transaksjonsnivå. Hvis du endrer eller sletter en enhetskostnad, beregnes kostnaden på nytt for alle uttak i perioden den gjelder for.
- Korreksjonen går gjennom hver vare kronologisk, holder løpende antall og verdi, setter enhetskostnaden på hver dag med uttak til verdi ÷ antall og slår sammen påfølgende like kostnader. Den itererer slik at kjeder av produksjonsordrer konvergerer.
- Uttak som ville bringe antallet under null, kostnadsberegnes når senere tilganger har gjenopprettet et ikke-negativt antall.
- På rapporttidspunktet blir verdien flyttet til `Negative inventory clearing` for alle varer som har null eller negativt eid antall og en restverdi. Se [Lagerproblemer](/inventory/troubleshooting/).
- `Inventory Value Summary` skal stemme med kontrollkontoene for lager i balansen.
:::
