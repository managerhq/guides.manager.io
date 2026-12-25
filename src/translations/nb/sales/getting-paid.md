---
title: "Få betalt"
description: "Registrer en kundes betaling mot en faktura. Delbetalinger, én betaling for flere fakturaer, forskudd, og hvordan Manager selv avregner betalinger mot fakturaer."
sourceHash: "1d26f8855b38"
---
Når en kunde betaler en faktura, registrerer du en innbetaling (i Manager kalt «Kvittering»). Innbetalingen føres mot `Accounts receivable`, ikke mot en salgskonto: salget ble allerede regnet med da du utstedte fakturaen. Fører du det som salg en gang til, blir det talt to ganger.

## Den raske måten

1. Åpne fakturaen med `View`.
2. Klikk på `Copy to` → `New Receipt`.
3. Manager fyller ut kunden, kontoen, fakturaen og det utestående beløpet. Sett `Date`, velg kontoen i `Received in`, og endre beløpet hvis det er en delbetaling.
4. Klikk på `Create`.

## Den lange måten

På en ny innbetaling:

1. `Paid by`: `Customer`, og velg kunden.
2. På linjen, `Account`: `Accounts receivable`.
3. To felt til dukker opp. `Customer`: velg kunden. `Invoice`: velg fakturaen, eller la feltet stå på `Automatic`.
4. Skriv inn beløpet.

## Hva det gjør med regnskapet ditt

| Konto | Debet | Kredit |
|---|--:|--:|
| Kontanter og kontantekvivalenter (bankkontoen) | 1,100.00 | |
| Kundefordringer (kunden) | | 1,100.00 |

Resultatet påvirkes ikke.

## Delbetalinger

Skriv inn beløpet du faktisk mottok. Fakturaen blir stående som `Coming due` eller `Overdue` med et lavere beløp i `Balance due`. Registrer neste betaling på samme måte.

## Én betaling for flere fakturaer

Enten:

- legg til én linje for hver faktura, hver med `Accounts receivable`, kunden, fakturaen og beløpet for den fakturaen; eller
- bruk én linje, la `Invoice` stå på `Automatic`, og la Manager fordele pengene.

Fra en rapport av typen `Customer Statements (Unpaid Invoices)` oppretter `Copy to` → `New Receipt` en innbetaling med én linje for hver ubetalte faktura.

## Automatisk avregning

Når penger krediteres en kunde uten at det er oppgitt noen faktura, fordeler Manager dem for deg:

1. Programmet tar kundens ubetalte fakturaer i rekkefølge etter **forfallsdato**, den tidligste først. Fakturaer som forfaller samme dag, tas i rekkefølge etter referanse.
2. Det betaler ned den første og tar med seg det som er igjen, til den neste.
3. Det som er til overs når alle fakturaer er betalt, blir stående på kundens konto som et tilgodehavende og brukes av kundens neste faktura.

Oppgir du en faktura på linjen, overstyrer det dette for det beløpet.

Prøv selv. Kunden nedenfor har tre ubetalte fakturaer. Skriv inn et mottatt beløp og se hvor det havner. Bruk deretter knappen «+ Legg til» øverst for å oppgi en faktura på innbetalingslinjen.

<div data-widget="allocation"></div>

Den samme avregningen gjelder for kreditnotaer der det ikke er valgt noen faktura, og på kjøpssiden for betalinger du gjør til leverandører.

::: tip Når du bør oppgi fakturaen
La det stå på automatisk når kunden ganske enkelt betaler det kunden skylder, den eldste først. Oppgi fakturaen når kunden forteller hvilken faktura betalingen gjelder, særlig hvis kunden bestrider en eldre faktura.
:::

## Forskudd og forhåndsbetalinger

En kunde betaler før du har fakturert.

1. Registrer innbetalingen mot `Accounts receivable` → kunden. Det finnes ingen faktura å velge.
2. Kundens `Status` blir `Overpaid`, og saldoen er negativ: du skylder kunden varer eller pengene tilbake.
3. Når du utsteder fakturaen, avregnes forskuddet automatisk mot den.

Inntil da er pengene ikke inntekt. De står på bankkontoen din, men du skylder kunden for dem.

Ting du må passe på:

- **Ikke velg en `Item`** på forskuddslinjen, selv om forskuddet gjelder varer. En artikkel ville registrert et salg. Salget registreres senere, av fakturaen.
- **Avgift.** Et forskudd har vanligvis ingen `Tax Code`, fordi ingenting er levert ennå. Noen skattemyndigheter avgiftsbelegger likevel forskudd når de mottas. Sjekk hvilken regel som gjelder der du er.
- **Noen andre betaler forskuddet.** Sett `Paid by` til `Other` og skriv inn betalerens navn. På linjen med `Accounts receivable` kan du da velge en hvilken som helst kunde.
- **Forskuddet brukes bare av en faktura.** Hvis du senere registrerer salget som en vanlig innbetaling mot en inntektskonto, blir forskuddet stående urørt på kundens konto. Utsted en faktura for salget, og registrer en innbetaling mot den for den delen forskuddet ikke dekket.
- **Kunden har eldre ubetalte fakturaer.** Et forskudd som registreres på denne måten, avregnes mot dem først, eldste forfallsdato først, og det er kanskje ikke det dere ble enige om. Vil du unngå det, holder du forskuddet utenfor `Accounts receivable` slik det er beskrevet nedenfor.

### Holde et forskudd atskilt

Hvis et forskudd ikke må bli slukt av andre fakturaer, eller du vil at forskudd skal vises som et eget tall i balansen, oppbevarer du det på en [spesiell konto](/assets/special-accounts/).

1. Opprett en spesiell konto for kundens forskudd, i en kontrollkonto under gjeld, for eksempel «Mottatte forskudd fra kunder».
2. Registrer innbetalingen mot den spesielle kontoen i stedet for `Accounts receivable`. Kundens fakturaer forblir ubetalte, og den spesielle kontoen viser hva du holder.
3. Når du fakturerer oppdraget, legger du til en linje på fakturaen for den samme spesielle kontoen, med forskuddet som et negativt beløp. Fakturaens totalbeløp er det kunden fortsatt må betale, og den spesielle kontoen går tilbake til null.

::: example
En kunde med to ubetalte fakturaer betaler 5,000 i forskudd på en ny ordre. Ført mot `Accounts receivable` ville de 5,000 ha betalt ned de to gamle fakturaene. Ført mot den spesielle kontoen forblir de gamle fakturaene skyldige. Ordren faktureres senere med 12,000 og en ekstra linje på −5,000 mot den spesielle kontoen, slik at fakturaen ber om 7,000.
:::

Dette er valgfritt. For de fleste bedrifter er den enkle måten ovenfor nok.

## For mye betalt

Hvis en kunde betaler mer enn kunden skylder, registrerer du det du mottok. Det overskytende blir stående som et tilgodehavende på kundens konto. La det enten stå til neste faktura, eller [betal det tilbake](/sales/credit-notes/).

## Når avregningen overrasker deg

### En ny faktura er allerede delvis betalt

Du oppretter en faktura, og `Balance due` er lavere enn totalbeløpet med en gang. Kunden hadde et tilgodehavende på kontoen sin, og Manager brukte det. Som regel er det riktig: du skal ikke be en kunde om penger du allerede har.

Hvis du ikke ventet noe tilgodehavende, finner du ut hvor det kom fra:

1. Klikk på fakturaens `Balance due`. Listen viser hvilken innbetaling eller kreditnota som ble avregnet.
2. For å se hele bildet klikker du på kundens tall i `Accounts receivable` på fanen `Customers`, eller du oppretter en rapport av typen `Customer Statements (Transactions)` for kunden.

De vanligste årsakene:

| Årsak | Løsning |
|---|---|
| Kunden betalte faktisk for mye eller på forhånd | Ingenting. Dette er riktig |
| En innbetaling ble registrert på feil kunde | Rediger innbetalingen og velg riktig kunde |
| En innbetaling eller kreditnota som var ment for én faktura, ble stående på `Automatic`, og den fakturaen var ikke den eldste | Rediger den og velg fakturaen |

### En faktura viser `Overpaid`

Det er avregnet mer mot fakturaen enn totalbeløpet, så `Balance due` er negativ. Klikk på `Balance due` for å se alt som er avregnet mot den, og rediger deretter transaksjonen som er feil.

| Årsak | Løsning |
|---|---|
| Kunden betalte mer enn fakturaen lød på | Rediger innbetalingen og del den i to linjer: fakturabeløpet med fakturaen valgt, og resten med `Invoice` stående på `Automatic`. Resten går til kundens andre ubetalte fakturaer eller blir stående som et tilgodehavende |
| En innbetaling oppgir feil faktura | Rediger innbetalingen og velg den riktige |
| En kreditnota oppgir en faktura som allerede var betalt | Det er ingenting galt med kundens saldo. Vil du la krediteringen gå videre til andre fakturaer, redigerer du kreditnotaen og tømmer `Sales Invoice` |
| Du oppga én faktura på en innbetaling, og kunden mente en annen | Se eksempelet |

::: example Feil faktura oppgitt
En kunde har to ubetalte fakturaer: en eldre på 5,000 og en nyere på 150.

1. Kunden betaler 150 uten å si hva det gjelder. Du fører det mot den eldre fakturaen, som nå viser 4,850 utestående.
2. Kunden betaler 5,000 og sier at det gjelder den eldre fakturaen. Du fører det slik.

Den eldre fakturaen er nå `Overpaid` med 150, og den nyere viser fortsatt 150 utestående, selv om kunden ikke skylder noe. Det var den første innbetalingen som var feil. Rediger den og tøm feltet `Invoice`. Manager flytter de 150 til fakturaen som fortsatt trenger dem, og begge viser `Paid in full`.
:::

En faktura med statusen `Overpaid` betyr ikke at kundens totalsaldo er feil. Kundens `Accounts receivable` er den samme uansett. Det betyr at pengene står mot feil dokument. Rydd opp i slike før du sender kontoutdrag.

## Betaling med noe annet enn penger

| Situasjon | Hvordan du registrerer det |
|---|---|
| Kunden returnerte varer, eller dere ble enige om et avslag | En [kreditnota](/sales/credit-notes/) |
| Kunden holdt tilbake skatt fra betalingen | [Kildeskatt](/tax/withholding-tax/) |
| Du skylder den samme parten penger som leverandør, og dere blir enige om å motregne | En postering: debet `Accounts payable` → leverandøren, kredit `Accounts receivable` → kunden |
| Fordringen blir aldri betalt | Avskriv den: se [Posteringer](/accountants/journal-entries/) |
| Banken trakk et gebyr fra betalingen | To linjer på innbetalingen: `Accounts receivable` med hele fakturabeløpet, og en negativ linje mot en utgiftskonto for bankgebyrer med gebyret |

## Betalinger som kommer inn via bankimport

Når du importerer en kontoutskrift fra banken, kommer en kundes betaling inn som en ukategorisert innbetaling. Kategoriser den til `Accounts receivable` → kunden. En [bankregel](/banking/bank-rules/) kan gjøre dette for kunder som betaler regelmessig.

## Sjekk hvem som har betalt

- Fanen `Sales Invoices`: sorter etter `Status` eller `Days overdue`.
- Fanen `Customers`: kolonnen `Accounts receivable`.
- `Reports` → `Aged Receivables`.
