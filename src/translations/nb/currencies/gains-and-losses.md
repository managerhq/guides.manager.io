---
title: "Valutagevinster og valutatap"
description: "Hvor tallet i Valutagevinster (Tapt) kommer fra, realisert kontra urealisert, og hvordan du kontrollerer det."
sourceHash: "4ab156596423"
---
Hvis du har saldoer i utenlandsk valuta, har resultatregnskapet ditt en linje som heter `Foreign exchange gains (losses)`. Du bokfører aldri noe på den. Denne siden forklarer hvordan Manager kommer frem til tallet.

## Beregningen

Hver gang en rapport lages for en dato, gjør Manager dette for hver bankkonto, kunde, leverandør, ansatt og spesiell konto i utenlandsk valuta:

1. Summerer saldoen i den **utenlandske valutaen** frem til rapportdatoen.
2. Summerer hva den saldoen er bokført til i **basisvaluta**, med kursen hver transaksjon ble lagt inn til.
3. Regner om saldoen i utenlandsk valuta til **sluttkursen**: den siste valutakursen på eller før rapportdatoen.
4. Differansen mellom 3 og 2 er gevinsten eller tapet.

Balansen viser saldoen til verdien etter sluttkursen. Gevinsten eller tapet går til `Foreign exchange gains (losses)`.

For en periode viser resultatregnskapet **endringen** i dette tallet mellom dagen før perioden starter og dagen den slutter.

::: example
En bankkonto i euro inneholder 5,000 EUR. Euroene kom inn da kursen var 1.08, så de står i regnskapet til 5,400 USD.

| Rapportdato | Sluttkurs | Verdi i balansen | Gevinst (tap) hittil |
|---|--:|--:|--:|
| 31. mars | 1.10 | 5,500 | 100 |
| 30. april | 1.07 | 5,350 | (50) |

Resultatregnskapet for april viser et tap på 150: bevegelsen fra +100 til −50.
:::

## Realisert og urealisert

| | Betydning |
|---|---|
| **Urealisert** | Saldoen er fortsatt åpen. Gevinsten finnes på papiret og endrer seg med neste kurs |
| **Realisert** | Saldoen er gjort opp eller vekslet. Gevinsten er endelig |

Resultatregnskapet skiller **ikke** mellom de to. `Foreign exchange gains (losses)` er summen.

Vil du se den realiserte delen, bruker du `Reports` → `Realized Currency Gains and Losses`. Rapporten viser oppgjørene med `Acquisition cost`, `Settlement amount` og `Realized Gain`. Den urealiserte delen er tallet i resultatregnskapet minus summen i denne rapporten.

::: accountant
Rapporten over realiserte gevinster samler alle saldoer i én beholdning **per valuta**, ikke per konto, og hver reduksjon av beholdningen kostnadsføres til beholdningens gjennomsnittskurs. En overføring mellom to kontoer i samme utenlandske valuta er derfor ingen realisasjon. Hvis skattereglene dine krever en annen metode, for eksempel først inn, først ut per faktura, må du beregne det utenfor Manager.
:::

## Kursen som betyr mest: sluttkursen

Balanseverdien av enhver saldo i utenlandsk valuta avhenger av den siste valutakursen på eller før rapportdatoen. Hvis den siste eurokursen din er fra januar og du lager en balanse for juni, verdsettes euroene til januarkursen.

Før du lager rapporter ved periodeslutt, legger du inn kursen for periodens sluttdato. Se [Sett opp valutaer](/currencies/setup/).

Hvis det ikke finnes noen kurs i det hele tatt, faller Manager tilbake på valutakursen fra startsaldoene, og hvis det heller ikke finnes noen slik, på 1.

## Hvorfor tallet endrer seg når jeg ikke endrer noe

Fordi det beregnes på nytt hver gang. Når du legger til en ny valutakurs, endres sluttkursen for alle rapporter som er datert på eller etter den. Det er meningen: slik holdes saldoene på dagens verdi.

Rapporter for en tidligere periode endrer seg ikke med mindre du legger til eller redigerer en kurs som er datert i eller før den perioden, eller redigerer transaksjoner i den. Bruk [låsedatoen](/accountants/lock-date/) til å forhindre det.

## Kontrollere en saldo

1. På `Summary` klikker du på kontrollkontoen, for eksempel `Accounts receivable`.
2. Klikk på saldoen til den utenlandske kunden.
3. Transaksjonslisten viser hvert beløp i kundens valuta og i basisvaluta, og omvurderingen som en egen linje.

En saldo på null i utenlandsk valuta sammen med en saldo i basisvaluta som ikke er null, er normalt: det beløpet i basisvaluta er den realiserte gevinsten eller det realiserte tapet på de oppgjorte transaksjonene.

## Vanlige problemer

| Symptom | Sannsynlig årsak |
|---|---|
| En enorm gevinst eller et enormt tap | Ingen valutakurs for valutaen (slik at 1 ble brukt), en kurs lagt inn opp ned, eller et dokument lagret med feil kurs |
| En faktura som er betalt i sin helhet, viser fortsatt en liten saldo | Innbetalingen (i Manager kalt «Kvittering») hadde ikke noe valutabeløp, så kursen fra tabellen ble brukt. Rediger innbetalingen og skriv inn beløpet i utenlandsk valuta |
| Saldoen på en utenlandsk bankkonto i Manager avviker fra bankens | Sammenlign i den **utenlandske** valutaen. Verdien i basisvaluta vil aldri stemme med noe banken viser |
| Det dukker opp gevinster på en konto du mener er i basisvaluta | Feltet `Currency` er fylt ut på den. Kontroller posten |

## Skal jeg noen gang bokføre et omvurderingsbilag?

Nei. Og ikke bokfør et «for sikkerhets skyld»: Manager ville fortsatt bruke sin egen omvurdering, og gevinsten ville bli regnet med to ganger.
