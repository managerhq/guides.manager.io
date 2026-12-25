---
title: "Kreditnotaer og tilbakebetalinger"
description: "Reduser det en kunde skylder ved returer, feil eller rabatter, og betal penger tilbake."
sourceHash: "d6652e82c708"
---
En kreditnota er det motsatte av en faktura. Den reduserer det kunden skylder deg, og reduserer inntekten din med samme beløp. Bruk en kreditnota når:

- kunden returnerer varer,
- du har fakturert for mye,
- dere blir enige om en rabatt etter fakturering, eller
- en faktura ikke skulle ha vært utstedt, og kunden allerede har fått den.

Slå på `Credit Notes` med `Customize`.

## Opprett en kreditnota

Den raskeste måten er å gå fra fakturaen: åpne den og velg `Copy to` → `New Credit Note`. Manager kopierer kunden og linjene og knytter kreditnotaen til fakturaen. Fjern linjene som ikke skal krediteres, og juster antall eller priser.

Du kan også klikke på `New Credit Note` på fanen `Credit Notes`.

| Felt | Hva du skriver inn |
|---|---|
| `Issue date` | Datoen for krediteringen |
| `Reference` | Kreditnotanummeret |
| `Customer` | Hvem som krediteres |
| `Sales Invoice` | Fakturaen den gjelder. La feltet stå på `Automatic` hvis Manager skal bruke krediteringen på kundens eldste fakturaer |
| Linjer | Det som krediteres: samme artikkel eller konto, antall og pris som på fakturaen |
| `Amounts are tax inclusive` | Som på fakturaen |
| `Also acts as delivery note` | For returnerte lagervarer: varene går tilbake på lager med denne kreditnotaen |

Skriv inn antall og beløp som positive tall. En kreditnota betyr allerede «minus».

::: tip Et prisavslag uten at noe kommer tilbake
Hvis du gir avslag i prisen på en lagervare og kunden beholder varene, lar du `Qty` stå tomt på den linjen og skriver inn avslaget i `Unit price`. Uten antall reduserer kreditnotaen inntekten og lar lageret være i fred.
:::

Hvis du bruker pakksedler og ikke krysser av for `Also acts as delivery note`, registrerer du varene som kommer tilbake, med en [pakkseddel](/sales/delivery-notes/) som har negativt antall i `Qty`.

## Hva den gjør

En kreditnota på 200 pluss 10 % avgift (på skjermen kalt «skatt»):

| Konto | Debet | Kredit |
|---|--:|--:|
| Salg | 200.00 | |
| Betalbar skatt | 20.00 | |
| Kundefordringer (kunden) | | 220.00 |

- Hvis fakturaen er ubetalt, går det utestående beløpet ned med 220.
- Hvis fakturaen allerede var betalt, har kunden nå 220 til gode på kontoen sin. Statusen blir `Overpaid`.

For lagervarer kommer de returnerte varene tilbake i `Inventory on hand`, og salgskostnaden tilbakeføres.

## Betal pengene tilbake

Hvis kunden har penger til gode og vil ha dem tilbakebetalt i stedet for å la dem stå til neste gang, registrerer du en betaling:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, og velg kunden.
3. Linje: `Account` `Accounts receivable`, deretter kunden. Beløp: det som tilbakebetales.
4. `Create`.

Kundens saldo går tilbake til null. Skriv inn beløpet som et positivt tall. Hvis tilbakebetalingen hører til én bestemt faktura, velger du den i `Invoice`; ellers lar du feltet stå på `Automatic`.

::: warning Betalingen flytter bare penger
En tilbakebetaling mot `Accounts receivable` reduserer verken inntekten eller avgiften din, og den legger ikke varer tilbake på lager. Det gjør kreditnotaen. Hvis kunden har krav på tilbakebetaling på grunn av en retur eller fordi du har fakturert for mye, utsteder du først kreditnotaen og betaler deretter ut tilgodehavendet den skaper.
:::

## Tilbakebetale et kontantsalg

Et salg som er registrert med en innbetaling (i Manager kalt «Kvittering») og uten faktura, har aldri gått gjennom `Accounts receivable`, så en kreditnota har ingenting å redusere. Tilbakefør salget slik det ble registrert: med en innbetaling, med negative tall.

1. Åpne den opprinnelige innbetalingen og klikk på `Clone`, eller start en `New Receipt`.
2. Behold én linje for hver ting som tilbakebetales, med samme `Item` eller `Account` og samme `Tax Code` som i salget.
3. Gjør `Qty` negativt for varer som kommer tilbake. Hvis det ikke finnes noen `Qty`-kolonne, krysser du av for `Column` → `Qty`. Ved prisavslag uten retur lar du `Qty` stå tomt og skriver inn beløpet som et negativt tall.
4. `Create`. Innbetalingen har en negativ totalsum: penger går ut av bankkontoen, og inntekt og avgift går ned.

::: warning Ikke tilbakebetal varesalg med en betaling
På en betaling betyr en lagervare at du kjøper den. En tilbakebetaling som legges inn på den måten, behandles som et kjøp: den tilbakefører verken salget eller kostnaden, og den endrer varens gjennomsnittskostnad. En innbetaling med negativt antall behandles som et omvendt salg. Varene går tilbake til `Inventory on hand`, og salgskostnaden tas tilbake.
:::

Hvis kontantkunden også er lagt inn som kunde og heller vil ha et tilgodehavende på kontoen sin enn penger tilbake, kan du utstede en kreditnota i stedet.

## Hva du skal bruke

| Situasjon | Gjør dette |
|---|---|
| Fakturaen har en feil og er ikke sendt | Rediger fakturaen |
| Fakturaen er sendt, og en del av den må tilbakeføres | Kreditnota for den delen |
| Fakturaen er sendt og er helt feil | Kreditnota for hele beløpet, deretter en ny, riktig faktura |
| Et kontantsalg uten faktura skal tilbakebetales | En negativ innbetaling. Se [Tilbakebetale et kontantsalg](#refunding-a-cash-sale) |
| Kunden betalte for mye ved en feil | Ingen kreditnota. Det som er betalt for mye, er allerede et tilgodehavende. Tilbakebetal det med en betaling, eller la det stå til neste faktura |
| En kunde kommer aldri til å betale | Kreditnota hvis avgiftsreglene dine lar deg kreve avgiften tilbake; ellers en [postering](/accountants/journal-entries/) for tap på fordringer |
