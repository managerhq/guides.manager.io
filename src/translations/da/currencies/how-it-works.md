---
title: "Sådan fungerer flere valutaer"
description: "Idéerne bag fremmedvalutaer i Manager, med en faktura i euro, som du kan eksperimentere med."
sourceHash: "e65e509fb28f"
---
Hvis du kun handler i én valuta, kan du springe dette afsnit over. Hvis du har en bankkonto i en anden valuta, eller kunder eller leverandører, der fakturerer og betaler i en anden valuta, så læs videre.

## Tre idéer

### 1. Én basisvaluta

Dit bogholderi føres i én valuta, din **basisvaluta**. Alle rapporter er i den. Ethvert beløb i en anden valuta omregnes til basisvaluta i bogholderiet.

### 2. Saldi, der hører hjemme i en fremmedvaluta

Nogle ting har en saldo, der reelt er i en anden valuta: på en bankkonto i euro står der euro, og en kunde, du fakturerer i euro, skylder dig euro. Manager holder styr på **beløbet i fremmedvaluta** og dets **værdi i basisvaluta** side om side.

Disse kan være i en fremmedvaluta:

- bank- og kontantkonti
- kunder
- leverandører
- medarbejdere
- særlige konti

Alt andet er altid i basisvaluta: dine indtægts- og udgiftskonti, varelager, anlægsaktiver, kapitalkonti og øvrige balancekonti.

### 3. Valutakurser ændrer sig, så værdier ændrer sig

En euro, du har til gode, er et forskelligt antal dollar værd fra dag til dag. Derfor:

- Når en transaktion finder sted, omregnes den til **den dags kurs**, og dens værdi i basisvaluta ligger fast.
- Når du ser på en rapport, vises enhver saldo i fremmedvaluta, der stadig er åben, til **den seneste kurs på eller før rapportdatoen**.
- Forskellen er en **kursgevinst eller et kurstab**.

Manager foretager denne kursregulering af sig selv, hver gang en rapport åbnes. Du bogfører den aldrig.

## Prøv det

Dit bogholderi er i amerikanske dollar. Du fakturerer en kunde 1,000 euro. Eksemplet begynder med to valutakurser: den dag, du fakturerer, og den dag, du får pengene. Flyt på dem.

Brug derefter knappen »+ Tilføj« øverst i eksemplet til at tilføje en rapport ved månedens udgang imellem de to dage, og bagefter en faktura, der forbliver ubetalt.

<div data-widget="currency"></div>

Ting, du kan prøve:

- Sæt kurserne lige. Ingen gevinst og intet tab.
- Hæv kursen på betalingsdagen. Euroene bliver til flere dollar, end du registrerede som salg: en gevinst.
- Når rapporten ved månedens udgang er tilføjet, så hæv kursen ultimo januar. Tilgodehavendet er flere dollar værd: der opstår en gevinst i januar, selvom intet er betalt. Det er en **urealiseret** gevinst.
- Ændr kursen på betalingsdagen igen. Når kunden betaler, ligger gevinsten fast ud fra det, der faktisk kom ind. Det er en **realiseret** gevinst.
- Når den ubetalte faktura er tilføjet, så fjern fluebenet ved `The customer pays in February`. Tilgodehavendet forbliver åbent og bliver fortsat kursreguleret.

## Det samme eksempel i tal

| Dato | Begivenhed | Kurs (1 EUR =) | I bogholderiet |
|---|---|--:|---|
| 10. jan. | Faktura 1,000 EUR | 1.10 USD | Tilgodehavende og salg på 1,100 USD |
| 31. jan. | Månedens udgang | 1.12 USD | Tilgodehavendet vises til 1,120 USD. Gevinst i januar: 20 |
| 15. feb. | Kunden betaler; din bank veksler til 1,150 USD | 1.15 USD | Banken stiger med 1,150 USD. Tilgodehavendet er udlignet. Gevinst i februar: 30 |

Samlet gevinst: 50, som er de modtagne 1,150 minus de 1,100, der blev registreret som salg.

## Hvem bestemmer et dokuments valuta

På de fleste dokumenter vælger du ikke en valuta. Den følger af, hvem eller hvad dokumentet vedrører.

| Dokument | Dets valuta er valutaen for |
|---|---|
| Salgstilbud, ordre, salgsfaktura; kreditnota | Kunden |
| Indkøbstilbud, indkøbsordre, købsfaktura; debetnota | Leverandøren |
| Indbetaling (i Manager: »Kvittering«), betaling | Bank- eller kontantkontoen |
| Lønseddel | Medarbejderen |
| Postering, udgiftsbilag | Du vælger den i formularen |

Vil du fakturere nogen i euro, skal du altså oprette dem som en kunde i euro.

## Hvor gevinster og tab havner

På én konto i resultatopgørelsen: `Foreign exchange gains (losses)`. Manager tilføjer den, når du opretter din første fremmedvaluta.

## Hvad du skal gøre

1. Angiv din basisvaluta, og tilføj fremmedvalutaerne. Se [Opsætning af valutaer](/currencies/setup/).
2. Indtast valutakurser regelmæssigt: mindst ved hver måneds og hvert års udgang.
3. Markér bankkonti, kunder og leverandører med deres valuta.
4. Indtast transaktioner som sædvanlig. Se [Transaktioner i fremmedvaluta](/currencies/transactions/).

Hvordan du forstår tallene for gevinst og tab, er beskrevet i [Kursgevinster og kurstab](/currencies/gains-and-losses/).
