---
title: "Slik fungerer flere valutaer"
description: "Tankegangen bak utenlandske valutaer i Manager, med en faktura i euro du kan eksperimentere med."
sourceHash: "e65e509fb28f"
---
Hvis du bare har med én valuta å gjøre, kan du hoppe over denne delen. Hvis du har en bankkonto i en annen valuta, eller kunder eller leverandører som fakturerer og betaler i en annen valuta, bør du lese videre.

## Tre ideer

### 1. Én basisvaluta

Regnskapet ditt føres i én valuta, **basisvalutaen** din. Alle rapporter er i den. Ethvert beløp i en annen valuta regnes om til basisvaluta i regnskapet.

### 2. Saldoer som lever i en utenlandsk valuta

Noen ting har en saldo som egentlig er i en annen valuta: en bankkonto i euro inneholder euro, og en kunde du fakturerer i euro, skylder deg euro. Manager holder **beløpet i utenlandsk valuta** og **verdien i basisvaluta** side om side.

Disse kan være i en utenlandsk valuta:

- bank- og kontantkontoer
- kunder
- leverandører
- ansatte
- spesielle kontoer

Alt annet er alltid i basisvaluta: inntekts- og utgiftskontoene dine, varelager, anleggsmidler, kapitalkontoer og andre balansekontoer.

### 3. Valutakursene endrer seg, så verdiene endrer seg

En euro du har til gode, er verdt et ulikt antall dollar fra dag til dag. Derfor:

- Når en transaksjon skjer, regnes den om til **den dagens kurs**, og verdien i basisvaluta ligger fast.
- Når du ser på en rapport, vises enhver saldo i utenlandsk valuta som fortsatt er åpen, til **den siste kursen på eller før rapportdatoen**.
- Differansen er en **valutagevinst eller et valutatap**.

Manager gjør denne omvurderingen av seg selv, hver gang en rapport åpnes. Du bokfører den aldri.

## Prøv selv

Regnskapet ditt er i amerikanske dollar. Du fakturerer en kunde 1,000 euro. Eksempelet starter med to valutakurser: dagen du fakturerer, og dagen du får betalt. Flytt på dem.

Bruk deretter knappen «+ Legg til» øverst i eksempelet for å legge til en rapport ved månedsslutt imellom, og etter det en faktura som forblir ubetalt.

<div data-widget="currency"></div>

Ting du kan prøve:

- Sett kursene like. Ingen gevinst og ikke noe tap.
- Hev kursen på betalingsdagen. Euroene blir til flere dollar enn du førte som salg: en gevinst.
- Når rapporten ved månedsslutt er lagt til, hever du kursen ved utgangen av januar. Fordringen er verdt flere dollar: det oppstår en gevinst i januar, selv om ingenting er betalt. Det er en **urealisert** gevinst.
- Endre kursen på betalingsdagen igjen. Når kunden betaler, ligger gevinsten fast ut fra det som faktisk kom inn. Det er en **realisert** gevinst.
- Når den ubetalte fakturaen er lagt til, fjerner du krysset for `The customer pays in February`. Fordringen blir stående åpen og blir stadig omvurdert.

## Det samme eksempelet i tall

| Dato | Hendelse | Kurs (1 EUR =) | I regnskapet |
|---|---|--:|---|
| 10. jan. | Faktura 1,000 EUR | 1.10 USD | Fordring og salg på 1,100 USD |
| 31. jan. | Månedsslutt | 1.12 USD | Fordringen vises til 1,120 USD. Gevinst i januar: 20 |
| 15. feb. | Kunden betaler; banken din veksler til 1,150 USD | 1.15 USD | Banken opp 1,150 USD. Fordringen er gjort opp. Gevinst i februar: 30 |

Samlet gevinst: 50, altså 1,150 mottatt minus 1,100 ført som salg.

## Hvem bestemmer valutaen på et dokument

På de fleste dokumenter velger du ikke valuta. Den følger av hvem eller hva dokumentet gjelder.

| Dokument | Valutaen er valutaen til |
|---|---|
| Pristilbud, ordre og faktura til kunde; kreditnota | Kunden |
| Innkjøpstilbud, innkjøpsordre og kjøpsfaktura; debetnota | Leverandøren |
| Innbetaling (i Manager kalt «Kvittering»), betaling | Bank- eller kontantkontoen |
| Lønnsslipp | Den ansatte |
| Postering, utlegg | Du velger den i skjemaet |

Vil du fakturere noen i euro, gjør du dem altså til en eurokunde.

## Hvor gevinster og tap havner

På én konto i resultatregnskapet: `Foreign exchange gains (losses)`. Manager legger den til når du oppretter den første utenlandske valutaen.

## Hva du må gjøre

1. Angi basisvalutaen og legg til de utenlandske valutaene. Se [Sett opp valutaer](/currencies/setup/).
2. Legg inn valutakurser jevnlig: minst ved hver månedsslutt og ved årsslutt.
3. Merk bankkontoer, kunder og leverandører med valutaen deres.
4. Legg inn transaksjoner som vanlig. Se [Transaksjoner i utenlandsk valuta](/currencies/transactions/).

Hvordan du forstår tallene for gevinst og tap, er forklart i [Valutagevinster og valutatap](/currencies/gains-and-losses/).
