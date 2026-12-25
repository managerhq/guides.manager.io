---
title: "Ostu-kreeditarved"
description: "Kirjenda tarnijale võlgnetava summa vähenemine tagastuste, liiga suurte arvete ja tagantjärele saadud hinnaalanduste korral."
sourceHash: "c7f8e7cf32bd"
---
Ostu-kreeditarve on müügi-kreeditarve vaste ostude poolel. See vähendab summat, mille tarnijale võlgned, ning vähendab ka kulu või laovaru, mille olid kirjendanud.

Tarnijad nimetavad sulle saadetavat dokumenti tavaliselt lihtsalt kreeditarveks, sest nende poolt vaadates see seda ongi. Manageris sisestad selle ostu-kreeditarvena.

Kasuta seda siis, kui:

- tagastad tarnijale kaupa,
- tarnija küsis liiga palju ja parandab vea või
- tarnija annab sulle pärast arve esitamist hinnaalandust.

Lülita vahekaart `Debit Notes` sisse valiku `Customize` alt.

## Ostu-kreeditarve koostamine

Ostuarvelt: `Copy to` → `New Debit Note`. Eemalda read, mida muudatus ei puuduta, ja kohanda ülejäänuid.

Või klõpsa nuppu `New Debit Note`.

| Väli | Mida sisestada |
|---|---|
| `Issue date` | Tarnija kreeditarve kuupäev |
| `Reference` | Tarnija dokumendi number |
| `Supplier` | Kellelt see on |
| `Purchase Invoice` | Arve, mille kohta see käib, või jäta väärtuseks `Automatic` |
| Read | Samad artiklid või kontod mis arvel, koos koguste ja hindadega, mis tühistatakse |
| `Also acts as goods receipt` | Tagastatud laoartiklite puhul: kaup lahkub sinu laost selle ostu-kreeditarvega |

Sisesta positiivsed arvud.

Kui kasutad kauba sissetuleku dokumente ja tagastatud kaup oli sellisega vastu võetud, võid selle asemel jätta märkeruudu `Also acts as goods receipt` tühjaks ja kirjendada kauba lahkumise kauba sissetulekuga, millel on negatiivne kogus.

Ostu-kreeditarve on sinu enda arvestuse jaoks. Tavaliselt seda tarnijale ei saadeta.

## Mida see teeb

Ostu-kreeditarve summas 100 pluss 10% maks:

| Konto | Deebet | Kreedit |
|---|--:|--:|
| Maksmata ostuarved (tarnija) | 110.00 | |
| Kulukonto või Müügiks ostetud kaubad | | 100.00 |
| Käibemaksu võlg | | 10.00 |

- Kui arve on maksmata, siis selle tasumata summa väheneb.
- Kui olid arve juba tasunud, võlgneb tarnija sulle. Tarnija staatuseks saab `Overpaid`. Ettemaks kasutatakse ära tarnija järgmise arve katteks.

Kui valisid väljal `Purchase Invoice` juba tasutud arve, jääb ettemaks selle arve külge ja arve enda staatuseks saab `Overpaid`. Jäta välja väärtuseks `Automatic`, kui soovid, et ettemaks läheks järgmise arve katteks. Vaata [Ostuarved](/purchases/purchase-invoices/).

::: note Kui ost ei olnud arve
Ostu-kreeditarve vähendab konto `Accounts payable` saldot. Kui ostsid tavalise tasumisega, ei läinud midagi läbi konto `Accounts payable`, seega ära ostu-kreeditarvet kasuta. Kui raha tagasi tuleb, kirjenda laekumine samale kulukontole või artiklile, millele kirjendasid ostu.
:::

## Raha tagasisaamine

Kui tarnija maksab sulle raha tagasi, selle asemel et jätta see ettemaksuks:

1. `Receipts` → `New Receipt`.
2. `Paid by`: `Supplier`, ja vali tarnija.
3. Rida: `Accounts payable` → tarnija. Summa: tagasimakstud summa.
