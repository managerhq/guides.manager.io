---
title: "Transaksjoner i utenlandsk valuta"
description: "Fakturaer, innbetalinger, betalinger og overføringer der en utenlandsk valuta er involvert, blant annet betaling av en utenlandsk faktura fra en bankkonto i basisvaluta."
sourceHash: "0b6732fe6993"
---
Å legge inn en transaksjon i utenlandsk valuta er som å legge inn en hvilken som helst annen, med ett eller to ekstra felt. Hvilke felt som vises, avhenger av valutaene til det som er involvert.

## Samme valuta på begge sider

En eurokunde betaler inn på eurokontoen din. En euroleverandør får betalt fra den.

Dokumentet er i euro. Øverst vises et felt som heter `Exchange rate`.

- La det stå tomt, så fyller Manager inn den nyeste kursen fra tabellen `Exchange Rates` på eller før dokumentdatoen.
- Eller skriv inn den faktiske kursen.

Kursen lagres på dokumentet og blir værende der. Om du senere endrer tabellen, påvirker det ikke lagrede dokumenter.

Det samme gjelder fakturaer: en salgsfaktura til en eurokunde er i euro og har feltet `Exchange rate`.

## Forskjellige valutaer: feltet for valutabeløp

Ofte er de to sidene i forskjellige valutaer. En eurokunde betaler, og pengene lander på dollarkontoen din som dollar.

Når kontoen på en linje tilhører noen med en annen valuta enn dokumentets valuta, vises et ekstra felt på den linjen, merket med koden til den andre valutaen. Vi kaller det **valutabeløpet**.

Da skriver du inn begge beløpene, og det er nettopp de opplysningene som står på kontoutskriften og fakturaen:

| Felt | Skriv inn |
|---|---|
| Linjens beløp | Det som gikk inn eller ut av bankkontoen, i bankkontoens valuta |
| Valutabeløpet | Det som dermed gjøres opp, i kundens eller leverandørens valuta |

Valutakursen følger av de to beløpene. Du trenger aldri å regne den ut.

Feltet vises på linjer mot `Accounts receivable`, `Accounts payable`, `Employee clearing account`, spesielle kontoer og bankkontoer.

### Eksempel: en eurofaktura betalt inn på en dollarkonto

Du har fakturert en eurokunde 1,000 EUR. Banken din godskriver 1,150 USD.

På innbetalingen (i Manager kalt «Kvittering»):

- `Received in`: bankkontoen i USD.
- Linje: `Accounts receivable` → kunden → fakturaen.
- Beløp: 1,150.00.
- Valutabeløp (EUR): 1,000.00.

Fakturaen er betalt i sin helhet, i euro. Bankkontoen din har økt med 1,150 dollar.

### Eksempel: betaling til en euroleverandør fra en dollarkonto

Leverandørens faktura er på 2,000 EUR. Banken din belaster 2,240 USD.

På betalingen:

- `Paid from`: bankkontoen i USD.
- Linje: `Accounts payable` → leverandøren → fakturaen.
- Beløp: 2,240.00.
- Valutabeløp (EUR): 2,000.00.

### Eksempel: en kunde i basisvaluta betaler inn på en konto i utenlandsk valuta

En dollarkunde betaler 500 USD av fakturaen sin inn på eurokontoen din, som godskrives 455 EUR.

- `Received in`: bankkontoen i EUR. Beløp: 455.00.
- Valutabeløp (USD): 500.00.

### Hvis du lar valutabeløpet stå tomt

Manager regner om med tabellen `Exchange Rates` på dokumentdatoen. Resultatet stemmer sjelden nøyaktig med fakturaen, og det blir stående en liten saldo på den. Skriv inn valutabeløpet hver gang du kjenner det.

## Overføringer mellom dine egne kontoer

På en [overføring mellom kontoer](/banking/transfers/) i forskjellige valutaer vises et ekstra felt `Amount` ved siden av `Received in`. Skriv inn hva som gikk ut av den ene kontoen, og hva som kom inn på den andre.

| Kontoer | Du skriver inn |
|---|---|
| Basisvaluta ↔ utenlandsk valuta | Begge beløpene. Kursen følger av dem |
| Utenlandsk valuta ↔ en annen utenlandsk valuta | Begge beløpene, pluss `Exchange rate` for valutaen det betales fra, slik at overføringen kan verdsettes i basisvaluta |

## Bankgebyrer og bankens margin

Bankens kurs er som regel dårligere enn markedskursen, og banken kan ta et gebyr. Registrer det som faktisk skjedde: beløpet som virkelig kom inn på eller gikk ut av kontoen din. Bankens margin havner i `Foreign exchange gains (losses)` uten noe ekstra arbeid. Et eget gebyr som vises på kontoutskriften, er en egen betaling, eller en ekstra linje på den samme, mot en konto for bankgebyrer.

## Posteringer og utlegg

Disse to har sitt eget felt `Currency`. Velg en utenlandsk valuta, så er alle beløp på dokumentet i den, omregnet etter kursen i dokumentets felt `Exchange rate`.

## Varelager og anleggsmidler kjøpt i utenlandsk valuta

Varelager og anleggsmidler føres alltid i basisvaluta. En kjøpsfaktura i utenlandsk valuta regnes om etter sin egen valutakurs, og den verdien i basisvaluta blir varens eller anleggsmiddelets kostpris. Den omvurderes ikke senere. Sørg for at valutakursen på en slik faktura er riktig, for den bestemmer kostprisen din.

## Skrive ut en utenlandsk faktura med totalbeløp i basisvaluta

På en salgsfaktura til en utenlandsk kunde krysser du av for `Total amount in base currency` for å skrive ut totalbeløpet også i din egen valuta. Noen skattemyndigheter krever dette.
