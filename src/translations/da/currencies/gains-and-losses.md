---
title: "Kursgevinster og kurstab"
description: "Hvor tallet i Kursgevinst (tab) kommer fra, realiseret over for urealiseret, og hvordan du kontrollerer det."
sourceHash: "4ab156596423"
---
Hvis du har saldi i fremmedvaluta, har din resultatopgørelse en linje, der hedder `Foreign exchange gains (losses)`. Du bogfører aldrig på den. Denne side forklarer, hvordan Manager når frem til tallet.

## Beregningen

Hver gang der udarbejdes en rapport for en dato, gør Manager følgende for hver bankkonto, kunde, leverandør, medarbejder og særlig konto i fremmedvaluta:

1. Lægger saldoen i **fremmedvalutaen** sammen frem til rapportdatoen.
2. Lægger sammen, hvad den saldo er bogført til i **basisvaluta**, ud fra den kurs, hver transaktion blev indtastet til.
3. Omregner saldoen i fremmedvaluta til **balancedagens kurs**: den seneste valutakurs på eller før rapportdatoen.
4. Forskellen mellem 3 og 2 er gevinsten eller tabet.

Balancen viser saldoen til værdien efter balancedagens kurs. Gevinsten eller tabet går til `Foreign exchange gains (losses)`.

For en periode viser resultatopgørelsen **ændringen** i dette tal mellem dagen før periodens begyndelse og den dag, den slutter.

::: example
På en bankkonto i euro står der 5,000 EUR. Euroene kom ind, da kursen var 1.08, så bogholderiet har dem med til 5,400 USD.

| Rapportdato | Balancedagens kurs | Værdi på balancen | Gevinst (tab) til dato |
|---|--:|--:|--:|
| 31. marts | 1.10 | 5,500 | 100 |
| 30. april | 1.07 | 5,350 | (50) |

Resultatopgørelsen for april viser et tab på 150: bevægelsen fra +100 til −50.
:::

## Realiseret og urealiseret

| | Betydning |
|---|---|
| **Urealiseret** | Saldoen er stadig åben. Gevinsten findes på papiret og ændrer sig med den næste kurs |
| **Realiseret** | Saldoen er blevet udlignet eller vekslet. Gevinsten er endelig |

Resultatopgørelsen adskiller **ikke** de to. `Foreign exchange gains (losses)` er det samlede tal.

Vil du se den realiserede del, skal du bruge `Reports` → `Realized Currency Gains and Losses`. Rapporten viser udligninger med deres `Acquisition cost`, `Settlement amount` og `Realized Gain`. Den urealiserede del er tallet i resultatopgørelsen minus denne rapports total.

::: accountant
Rapporten over realiserede gevinster og tab samler alle saldi i en pulje **pr. valuta**, ikke pr. konto, og opgør kostprisen for hver reduktion af puljen til puljens gennemsnitskurs. En overførsel mellem to konti i den samme fremmedvaluta er derfor ikke en realisation. Hvis dine skatteregler kræver en anden metode, for eksempel først ind, først ud pr. faktura, skal du beregne det uden for Manager.
:::

## Den kurs, der betyder mest: balancedagens kurs

Balanceværdien af enhver saldo i fremmedvaluta afhænger af den seneste valutakurs på eller før rapportdatoen. Hvis din seneste eurokurs er fra januar, og du udarbejder en balance for juni, værdiansættes euroene til januars kurs.

Indtast kursen for periodens slutdato, før du udarbejder rapporter ved periodens udgang. Se [Opsætning af valutaer](/currencies/setup/).

Hvis der slet ingen kurs er, falder Manager tilbage på valutakursen fra udgangsbalancen, og findes der heller ikke nogen af dem, på 1.

## Hvorfor ændrer tallet sig, når jeg ikke ændrer noget

Fordi det bliver beregnet på ny hver gang. Når du tilføjer en ny valutakurs, ændres balancedagens kurs for alle rapporter, der er dateret på eller efter den. Det er meningen: det er sådan, saldi holdes på aktuel værdi.

Rapporter for en tidligere periode ændrer sig ikke, medmindre du tilføjer eller redigerer en kurs, der er dateret i eller før den periode, eller redigerer transaktioner i den. Brug [låsedatoen](/accountants/lock-date/) til at forhindre det.

## Kontrol af en saldo

1. Klik under `Summary` på samlekontoen, for eksempel `Accounts receivable`.
2. Klik på den udenlandske kundes saldo.
3. Transaktionslisten viser hvert beløb i kundens valuta og i basisvaluta, og kursreguleringen som en linje for sig.

En saldo på nul i fremmedvaluta sammen med en saldo i basisvaluta, der ikke er nul, er normalt: beløbet i basisvaluta er den realiserede gevinst eller det realiserede tab på de udlignede transaktioner.

## Almindelige problemer

| Symptom | Sandsynlig årsag |
|---|---|
| En kæmpe gevinst eller et kæmpe tab | Ingen valutakurs for valutaen (så der blev brugt 1), en kurs indtastet omvendt eller et dokument gemt med en forkert kurs |
| En faktura, der er betalt fuldt ud, viser stadig en lille saldo | Indbetalingen (i Manager: »Kvittering«) havde intet valutabeløb, så kursen fra tabellen blev brugt. Redigér indbetalingen, og indtast beløbet i fremmedvaluta |
| Saldoen på en bankkonto i fremmedvaluta afviger i Manager fra bankens | Sammenlign i **fremmedvalutaen**. Værdien i basisvaluta kommer aldrig til at stemme med noget, banken viser |
| Der opstår gevinster på en konto, som du mener er i basisvaluta | Dens felt `Currency` er udfyldt. Kontrollér posten |

## Skal jeg nogensinde bogføre en kursregulering?

Nej. Og bogfør ikke en »for en sikkerheds skyld«: Manager ville stadig foretage sin egen kursregulering, og gevinsten ville blive talt med to gange.
