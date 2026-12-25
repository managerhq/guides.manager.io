---
title: "Kako Manager vodi knjige umjesto vas"
navTitle: "Kako Manager vodi knjige"
description: "Ono što se dogodilo bilježite kao uplatnicu, isplatnicu ili račun. Manager to pretvara u dvojno knjigovodstvo. Evo kako je to dvoje povezano."
sourceHash: "1e9c951303ec"
---
Stariji računovodstveni sustavi, kao i većina udžbenika, polaze od dnevnika: napišete knjiženje, a zatim ga prenesete u glavnu knjigu. Manager radi obrnuto. Vi bilježite **što se dogodilo**, na onoj vrsti dokumenta koju tvrtka ionako ima, a Manager iz toga izvodi knjiženje.

## Vi bilježite dokumente

| Što se dogodilo | Što unosite u Manager | Kartica |
|---|---|---|
| Novac je stigao na bankovni ili gotovinski račun | Uplatnicu | `Receipts` |
| Novac je otišao s bankovnog ili gotovinskog računa | Isplatnicu | `Payments` |
| Prebacili ste novac između vlastitih računa | Prebacivanje novčanih sredstava | `Inter Account Transfers` |
| Izdali ste račun kupcu koji će platiti poslije | Izlazni račun | `Sales Invoices` |
| Dobavljač vam je izdao račun koji ćete platiti poslije | Ulazni račun | `Purchase Invoices` |
| Kupcu ste vratili novac ili ste mu umanjili dug | Odobrenje | `Credit Notes` |
| Dobavljač vam je umanjio dug | Knjižnu notu dobavljaču | `Debit Notes` |
| Netko je poslovni trošak platio iz vlastitog džepa | Potraživanje za troškove | `Expense Claims` |
| Obračunali ste plaću zaposlenika | Obračunsku listu | `Payslips` |
| Sve što ne pripada nigdje drugdje | Temeljnicu | `Journal Entries` |

Svaka se kartica uključuje tek kad vam zatreba. Tvrtka koja prodaje za gotovinu i nema zaliha možda će koristiti `Bank and Cash Accounts`, `Receipts` i `Payments` i ništa više. Pogledajte [Odaberite svoje kartice](/start/tabs/).

## Manager izrađuje knjiženja

Svaki dokument ima stalan obrazac knjiženja. Nekoliko primjera, svaki na iznos od 100 bez poreza:

**Isplatnica za najam s bankovnog računa**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Najam | 100.00 | |
| Novac i novčani ekvivalenti | | 100.00 |

**Izlazni račun za savjetovanje**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca | 100.00 | |
| Prihodi od savjetovanja | | 100.00 |

**Uplatnica tog kupca kojom plaća račun**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Novac i novčani ekvivalenti | 100.00 | |
| Potraživanja od kupaca | | 100.00 |

Na dokumentima ste odabrali samo „koji bankovni račun”, „kojeg kupca” i „koji konto prihoda ili rashoda”. Druga strana proizlazi iz same vrste dokumenta.

Cijeli popis nalazi se u vodiču [Što knjiži svaka transakcija](/reference/postings/).

## Glavna knjiga uvijek je ažurna

Manager ne pohranjuje stavke glavne knjige. Izvodi ih iz vaših dokumenata svaki put kad prikazuje neku brojku. Iz toga slijede tri korisne stvari:

- **Nema koraka „proknjiži”.** Dokument utječe na izvještaje čim ga spremite.
- **Izmjena ispravlja sve.** Ako na starom računu promijenite iznos, datum ili konto, svaki izvještaj odražava tu promjenu. Ništa ne treba stornirati i ponovno unositi.
- **Brisanje doista uklanja.** Izbrisani dokument ne ostavlja nikakav trag na kontima.

Zbog te slobode Manager ima i [datum zaključavanja](/accountants/lock-date/): kad je neko razdoblje konačno, zaključate ga da ga nitko slučajno ne promijeni.

## Pogledajte knjiženja iza svakog broja

Na kartici `Summary` svaki je saldo poveznica. Kliknite brojku uz `Accounts receivable` i Manager će pokazati tko duguje taj novac. Kliknite saldo nekog kupca i ispisat će račune i uplatnice koji ga čine. Kliknite brojku uz neki konto rashoda i vidjet ćete svaku transakciju na njemu, sa stupcima `Debit` i `Credit`.

Kad neki broj izgleda pogrešno, ovako ćete otkriti zašto: kliknite ga i nastavite klikati dok ne dođete do dokumenta.

## Konta koja nikad ne morate otvarati

Neka se konta pojavljuju sama kad počnete koristiti neku mogućnost:

| Kad dodate | Manager dodaje konto |
|---|---|
| Bankovni ili gotovinski račun | `Cash & cash equivalents` |
| Kupca | `Accounts receivable` |
| Dobavljača | `Accounts payable` |
| Artikl | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Zaposlenika | `Employee clearing account` |
| Osnovno sredstvo | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Poreznu stopu | `Tax payable` |

Svaki je od njih jedan redak u bilanci koji zbraja mnogo manjih salda. `Accounts receivable` je ukupan iznos koji duguju svi kupci; iznos za svakog pojedinog kupca nalazi se na kartici `Customers`. Računovođe ih zovu **sintetička konta**. Možete ih preimenovati i možete ih raščlaniti, ali ih ne možete izbrisati dok se ta mogućnost koristi. Više u vodiču [Sintetička konta](/accountants/control-accounts/).

Konta prihoda i rashoda oblikujete sami. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

## Kad Manager ne zna kamo nešto staviti

Ako spremite redak, a niste odabrali konto, iznos odlazi na konto koji se zove `Suspense`. Na kartici `Summary` pojavljuje se samo kad na njemu nečega ima. Shvatite ga kao popis zadataka: kliknite saldo, otvorite svaku transakciju i odaberite pravi konto. U dovršenim knjigama `Suspense` nema salda. Pogledajte [Prijelazni konto](/accountants/suspense/).
