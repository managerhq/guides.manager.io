---
title: "Transaktioner i fremmedvaluta"
description: "Fakturaer, indbetalinger, betalinger og overførsler, der involverer en fremmedvaluta, herunder betaling af en udenlandsk faktura fra en bankkonto i basisvaluta."
sourceHash: "0b6732fe6993"
---
Du indtaster en transaktion i fremmedvaluta på samme måde som enhver anden, med et eller to ekstra felter. Hvilke felter der vises, afhænger af valutaerne for det, der indgår.

## Samme valuta på begge sider

En kunde i euro betaler ind på din bankkonto i euro. En leverandør i euro bliver betalt fra den.

Dokumentet er i euro. Øverst vises et felt, `Exchange rate`.

- Lad det stå tomt, så udfylder Manager det med den seneste kurs på eller før dokumentdatoen fra din tabel `Exchange Rates`.
- Eller indtast den faktiske kurs.

Kursen gemmes på dokumentet og bliver hos det. Hvis tabellen ændres senere, ændrer det ikke gemte dokumenter.

Det samme gælder fakturaer: en salgsfaktura til en kunde i euro er i euro og har en `Exchange rate`.

## Forskellige valutaer: feltet med valutabeløbet

Ofte er de to sider i forskellige valutaer. En kunde i euro betaler, og pengene går ind på din bankkonto i dollar som dollar.

Når kontoen på en linje tilhører nogen, hvis valuta afviger fra dokumentets valuta, vises der et ekstra felt på den linje, mærket med den anden valutas kode. Lad os kalde det **valutabeløbet**.

Du indtaster så begge beløb, og det er præcis de oplysninger, der står på dit kontoudtog og på fakturaen:

| Felt | Angiv |
|---|---|
| Linjens beløb | Hvad der blev bevæget på bankkontoen, i bankkontoens valuta |
| Valutabeløbet | Hvad det udligner, i kundens eller leverandørens valuta |

Valutakursen fremgår af de to beløb. Du skal aldrig selv regne den ud.

Feltet vises på linjer til `Accounts receivable`, `Accounts payable`, `Employee clearing account`, særlige konti og bankkonti.

### Eksempel: en faktura i euro betalt ind på en konto i dollar

Du har faktureret en kunde i euro 1,000 EUR. Din bank krediterer 1,150 USD.

På indbetalingen (i Manager: »Kvittering«):

- `Received in`: bankkontoen i USD.
- Linje: `Accounts receivable` → kunden → fakturaen.
- Beløb: 1,150.00.
- Valutabeløb (EUR): 1,000.00.

Fakturaen er betalt fuldt ud, i euro. Din bankkonto er steget med 1,150 dollar.

### Eksempel: betaling af en leverandør i euro fra en konto i dollar

Leverandørens faktura er på 2,000 EUR. Din bank debiterer 2,240 USD.

På betalingen:

- `Paid from`: bankkontoen i USD.
- Linje: `Accounts payable` → leverandøren → fakturaen.
- Beløb: 2,240.00.
- Valutabeløb (EUR): 2,000.00.

### Eksempel: en kunde i basisvaluta betaler ind på en konto i fremmedvaluta

En kunde i dollar betaler 500 USD af sin faktura ind på din konto i euro, som krediteres 455 EUR.

- `Received in`: bankkontoen i EUR. Beløb: 455.00.
- Valutabeløb (USD): 500.00.

### Hvis du lader valutabeløbet stå tomt

Manager omregner ved hjælp af tabellen `Exchange Rates` på dokumentdatoen. Resultatet passer sjældent præcist med fakturaen, så der bliver en lille saldo stående på den. Indtast valutabeløbet, når du kender det.

## Overførsler mellem dine egne konti

På en [intern kontooverførsel](/banking/transfers/) mellem konti i forskellige valutaer vises der endnu et `Amount` ved siden af `Received in`. Angiv, hvad der forlod den ene konto, og hvad der kom ind på den anden.

| Konti | Du angiver |
|---|---|
| Basisvaluta ↔ fremmedvaluta | Begge beløb. Kursen fremgår af dem |
| Fremmedvaluta ↔ en anden fremmedvaluta | Begge beløb plus en `Exchange rate` for den valuta, der betales fra, så overførslen kan værdiansættes i basisvaluta |

## Bankgebyrer og bankens margen

Din banks kurs er som regel dårligere end markedskursen, og banken tager måske et gebyr. Registrér det, der faktisk skete: det beløb, der reelt kom ind på eller forlod din konto. Bankens margen ender i `Foreign exchange gains (losses)` uden ekstra arbejde. Et særskilt gebyr, der fremgår af kontoudtoget, er en særskilt betaling, eller en ekstra linje på den samme betaling, til en konto for bankgebyrer.

## Posteringer og udgiftsbilag

Disse to har deres eget felt, `Currency`. Vælg en fremmedvaluta, så er alle beløb på dokumentet i den og omregnes til dokumentets `Exchange rate`.

## Varelager og anlægsaktiver købt i fremmedvaluta

Varelager og anlægsaktiver står altid i bogholderiet i basisvaluta. En købsfaktura i fremmedvaluta omregnes til sin egen valutakurs, og den værdi i basisvaluta bliver varens eller aktivets kostpris. Den kursreguleres ikke senere. Sørg for, at valutakursen på sådan en faktura er rigtig, for den bestemmer din kostpris.

## Udskriv en faktura i fremmedvaluta med en total i basisvaluta

På en salgsfaktura til en udenlandsk kunde kan du sætte flueben ved `Total amount in base currency` for også at udskrive totalen i din egen valuta. Nogle skattemyndigheder kræver det.
