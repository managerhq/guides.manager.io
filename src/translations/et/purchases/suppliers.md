---
title: "Tarnijad"
description: "Lisa ettevõtted, kellelt ostad maksetähtajaga, ja jälgi, kui palju sa igaühele võlgned."
sourceHash: "d66bb6988759"
---
Tarnija on Manageris keegi, kes saadab sulle arveid, mille tasud hiljem. Tarnija kirjet ei ole vaja asjade jaoks, mille eest maksad kohe: kirjenda [tasumine](/banking/receipts-and-payments/) ja sisesta nimi käsitsi.

Lülita vahekaart `Suppliers` sisse valiku `Customize` alt.

## Tarnija lisamine

Ava `Suppliers`, klõpsa nuppu `New Supplier`, täida vorm ja klõpsa nuppu `Create`.

| Väli | Mida see teeb |
|---|---|
| `Name` | Tarnija nimi |
| `Code` | Valikuline. Selle võid sisestada nime asemel |
| `Credit limit` | Suurim summa, mille tarnija lubab sul võlgu olla. Manager näitab, kui palju sellest on alles |
| `Currency` | Kuvatakse, kui kasutad välisvaluutasid. Tarnija tellimused, arved ja ostu-kreeditarved on siis selles valuutas |
| `Address` | Trükitakse ostutellimustele |
| `Email` | Kasutatakse, kui saadad ostutellimuse e-kirjaga |
| `Division` | Kuvatakse, kui kasutad osakondi |
| `Control account` | Kuvatakse, kui oled loonud tarnijate jaoks kohandatud kontrollkontosid |
| `Inactive` | Peidab tarnija loenditest |

Tehingutega tarnijat ei saa kustutada, sest tehingud jääksid tarnijata. Märgi selle asemel `Inactive`. Kasutusest eemaldatud tarnijad jäävad loendi `Suppliers` lõppu tuhmilt kuvatuna, kus saad neid muuta ja märke uuesti eemaldada.

`Code` on kasulik enamaks kui kiireks sisestamiseks: selle abil saab eristada kaht sama nimega tarnijat või ühe ettevõtte kaht tellimusi vastu võtvat osakonda, mille oled seadistanud eraldi tarnijatena. Kui soovid tarnija kohta kirja panna midagi muud, näiteks kontaktisiku, lisa [lisaväli](/customize/custom-fields/).

## Loendi lugemine

| Veerg | Tähendus |
|---|---|
| `Accounts payable` | Kui palju sa tarnijale praegu võlgned, tema valuutas. Klõpsa, et näha tehinguid |
| `Status` | `Paid`, kui saldo on null, `Unpaid`, kui sina võlgned tarnijale, `Overpaid`, kui tarnija võlgneb sulle |
| `Available credit` | `Credit limit` miinus `Accounts payable` |
| `Qty to receive` | Kaup, mille kohta tarnija on arve esitanud, kuid mis ei ole veel saabunud |
| `Qty awaiting invoice` | Kaup, mis on saabunud, kuid mille kohta tarnija ei ole arvet esitanud |
| `Withholding tax payable` | Maks, mille pidasid tarnijale tehtud maksetelt kinni ja mille oled veel maksuhaldurile võlgu |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Mitu igaüht on. Klõpsa, et neid näha |

Veeru `Accounts payable` kogusumma on sinu bilansi rida `Accounts payable`.

## Väljavõtted ja võlgade vanus

| Aruanne | Näitab |
|---|---|
| `Aged Payables` | Tarnijate maksmata arveid selle järgi, kui kaua need on üle tähtaja. Kasuta seda maksete kavandamiseks |
| `Supplier Summary` | Iga tarnija algsaldot, arvete summat, tasutud summat ja lõppsaldot perioodis |
| `Supplier Statements (Unpaid Invoices)` | Ühe tarnija maksmata arveid |
| `Supplier Statements (Transactions)` | Kõike, mis ühe tarnijaga perioodis toimus, et võrrelda seda väljavõttega, mille tarnija sulle saatis |

Tarnijate väljavõtted on sinu enda tarbeks. Tarnijale saadetakse neid harva.

Aruandes `Supplier Statements (Transactions)` on deebet ja kreedit sinu võla vaatepunktist: arve on kreedit, sest see suurendab võlga, ja tasumine on deebet.

Väljavõttel on ainult see, mis läks läbi konto `Accounts payable`. Arvet, mille tasusid tavalise tasumisega kulukontole, seal ei ole, isegi kui valisid tarnija väljal `Payee`.

## Kui sul ei ole tarnijaid üldse vaja

Kui tasud iga arve kohe selle saabudes, võid vahekaardid `Suppliers` ja `Purchase Invoices` vahele jätta ning kirjendada iga arve tasumisena kulukontole. Sa kaotad võimaluse näha, kui palju võlgned, sest sa ei võlgne kunagi midagi kaua.

Neid kaht võib kombineerida: arved tarnijatele, kes annavad sulle maksetähtaja, ja tavalised tasumised poe, kommunaalteenuste ja kõige kaardiga ostetu jaoks. Pea meeles, et tavaline tasumine ei kasuta ära ettemaksu ega kreeditsaldot, mis sul tarnija juures on, ega kuulu selle tarnija ajalukku. Selleks sisesta ostuarve ja tasu see.

Kasuta tarnijaid ja ostuarveid, kui:

- tasud arved mõni aeg pärast nende saamist,
- soovid, et kulud läheksid arvesse kuus, kuhu need kuuluvad, mitte kuus, mil maksad,
- ostad laokaupa maksetähtajaga või
- vajad loendit sellest, mida võlgned.
