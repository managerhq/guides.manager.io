---
title: "Välisvaluutatehingud"
description: "Arved, laekumised, tasumised ja ümberkanded, millega on seotud välisvaluuta, sealhulgas välisvaluutas arve tasumine baasvaluutas pangakontolt."
sourceHash: "0b6732fe6993"
---
Välisvaluutatehingu sisestamine käib samamoodi nagu iga teise tehingu sisestamine, ainult et lisandub üks või kaks välja. Millised väljad ilmuvad, sõltub tehinguga seotud osapoolte ja kontode valuutadest.

## Mõlemal poolel sama valuuta

Euro klient maksab sinu euro pangakontole. Euro tarnijale makstakse sealt.

Dokument on eurodes. Ülaossa ilmub väli `Exchange rate`.

- Jäta see tühjaks ja Manager täidab selle kõige hilisema kursiga, mis on sinu tabelis `Exchange Rates` dokumendi kuupäeval või enne seda.
- Või sisesta tegelik kurss.

Kurss salvestatakse dokumendile ja jääb selle juurde. Tabeli hilisem muutmine salvestatud dokumente ei muuda.

Sama kehtib arvete kohta: euro kliendile esitatud müügiarve on eurodes ja sellel on väli `Exchange rate`.

## Erinevad valuutad: valuutasumma väli

Sageli on kaks poolt eri valuutades. Euro klient maksab ja raha jõuab sinu dollari pangakontole dollaritena.

Kui rea konto kuulub kellelegi, kelle valuuta erineb dokumendi valuutast, ilmub sellele reale lisaväli, mille sildiks on teise valuuta kood. Nimetame seda **valuutasummaks**.

Seejärel sisestad mõlemad summad ehk täpselt selle teabe, mis on sinu pangakonto väljavõttel ja arvel:

| Väli | Sisesta |
|---|---|
| Rea summa | Mis pangakontol liikus, pangakonto valuutas |
| Valuutasumma | Kui palju see katab, kliendi või tarnija valuutas |

Vahetuskurss tuleneb nendest kahest summast. Sul pole seda kunagi vaja välja arvutada.

See väli ilmub ridadele, mille konto on `Accounts receivable`, `Accounts payable`, `Employee clearing account`, erikonto või pangakonto.

### Näide: eurodes arve tasutakse dollarikontole

Esitasid euro kliendile arve 1,000 EUR. Sinu pank kannab kontole 1,150 USD.

Laekumisel:

- `Received in`: USD pangakonto.
- Rida: `Accounts receivable` → klient → arve.
- Summa: 1,150.00.
- Valuutasumma (EUR): 1,000.00.

Arve on täielikult tasutud, eurodes. Sinu pangakontol on 1,150 dollarit rohkem.

### Näide: euro tarnijale maksmine dollarikontolt

Tarnija arve on 2,000 EUR. Sinu pank võtab kontolt 2,240 USD.

Tasumisel:

- `Paid from`: USD pangakonto.
- Rida: `Accounts payable` → tarnija → arve.
- Summa: 2,240.00.
- Valuutasumma (EUR): 2,000.00.

### Näide: baasvaluuta klient maksab välisvaluutakontole

Dollari klient maksab oma arvest 500 USD sinu eurokontole, kuhu laekub 455 EUR.

- `Received in`: EUR pangakonto. Summa: 455.00.
- Valuutasumma (USD): 500.00.

### Kui jätad valuutasumma tühjaks

Manager arvestab summa ümber tabeli `Exchange Rates` kursiga, mis kehtib dokumendi kuupäeval. Tulemus ühtib arvega täpselt vaid harva ja arvele jääb väike saldo. Sisesta valuutasumma alati, kui seda tead.

## Ümberkanded sinu enda kontode vahel

Eri valuutades kontode vahelisel [kontodevahelisel ümberkandel](/banking/transfers/) ilmub välja `Received in` kõrvale teine `Amount`. Sisesta, kui palju lahkus ühelt kontolt ja kui palju jõudis teisele.

| Kontod | Mida sisestad |
|---|---|
| Baasvaluuta ↔ välisvaluuta | Mõlemad summad. Kurss tuleneb neist |
| Välisvaluuta ↔ teine välisvaluuta | Mõlemad summad ning lisaks `Exchange rate` selle konto valuuta kohta, kust makstakse, et ümberkannet saaks hinnata baasvaluutas |

## Panga teenustasud ja panga marginaal

Sinu panga kurss on tavaliselt turukursist halvem ja pank võib võtta ka teenustasu. Kirjenda see, mis tegelikult toimus: summa, mis päriselt sinu kontole jõudis või sealt lahkus. Panga marginaal jõuab ilma lisatööta kontole `Foreign exchange gains (losses)`. Väljavõttel eraldi näidatud teenustasu on eraldi tasumine või teine rida samal tasumisel, panga teenustasude kontole.

## Pearaamatu kanded ja kuluaruanded

Neil kahel on oma väli `Currency`. Vali välisvaluuta ja kõik dokumendi summad on selles valuutas ning need arvestatakse ümber dokumendi väljal `Exchange rate` oleva kursiga.

## Välisvaluutas ostetud varud ja põhivarad

Varusid ja põhivarasid kajastatakse alati baasvaluutas. Välisvaluutas ostuarve arvestatakse ümber selle enda vahetuskursiga ja sellest baasvaluuta väärtusest saab artikli või vara soetusmaksumus. Hiljem seda ümber ei hinnata. Veendu, et sellise arve vahetuskurss on õige, sest see määrab sinu soetusmaksumuse.

## Välisvaluutas arve printimine baasvaluutas kogusummaga

Märgi välismaisele kliendile esitatud müügiarvel `Total amount in base currency`, et printida kogusumma ka sinu enda valuutas. Mõni maksuhaldur nõuab seda.
