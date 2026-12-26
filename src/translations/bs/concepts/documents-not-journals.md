---
title: "Kako Manager vodi knjige umjesto vas"
navTitle: "Kako Manager vodi knjige"
description: "Ono što se desilo evidentirate kao priznanicu, isplatu ili fakturu. Manager to pretvara u dvojno knjiženje. Evo kako je to dvoje povezano."
sourceHash: "1e9c951303ec"
---
Stariji računovodstveni sistemi, kao i većina udžbenika, polaze od dnevnika: napišete knjiženje, a zatim ga prenesete u glavnu knjigu. Manager radi obrnuto. Vi evidentirate **ono što se desilo**, koristeći vrstu dokumenta koju firma ionako ima, a Manager iz toga izvodi knjiženje.

## Vi evidentirate dokumente

| Šta se desilo | Šta unosite u Manager | Kartica |
|---|---|---|
| Novac je stigao na bankovni ili gotovinski račun | Priznanicu | `Receipts` (priznanice) |
| Novac je otišao s bankovnog ili gotovinskog računa | Isplatu | `Payments` (isplate) |
| Prebacili ste novac između vlastitih računa | Prijenos između računa | `Inter Account Transfers` |
| Fakturisali ste kupcu koji će platiti kasnije | Prodajnu fakturu | `Sales Invoices` |
| Dobavljač vam je fakturisao, a platit ćete kasnije | Račun nabavke | `Purchase Invoices` |
| Kupcu ste vratili novac ili umanjili ono što duguje | Knjižno odobrenje | `Credit Notes` |
| Dobavljač je umanjio ono što dugujete | Knjižno terećenje | `Debit Notes` |
| Neko je poslovni trošak platio iz vlastitog džepa | Zahtjev za nadoknadu troškova | `Expense Claims` |
| Obračunali ste platu zaposlenika | Platnu listu | `Payslips` |
| Sve što ne spada nigdje drugdje | Unos u dnevnik | `Journal Entries` |

Svaka kartica se uključuje tek kad vam zatreba. Firma koja prodaje za gotovinu i nema zalihe može koristiti kartice `Bank and Cash Accounts`, `Receipts` i `Payments` i ništa više. Pogledajte [Odaberite svoje kartice](/start/tabs/).

## Manager pravi knjiženja

Svaki dokument ima utvrđen obrazac knjiženja. Nekoliko primjera, svaki na iznos od 100, bez poreza:

**Isplata zakupa s bankovnog računa**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zakup | 100.00 | |
| Novac i novčani ekvivalenti | | 100.00 |

**Prodajna faktura za konsultantske usluge**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja | 100.00 | |
| Prihod od konsultantskih usluga | | 100.00 |

**Priznanica od tog kupca, kojom plaća fakturu**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Novac i novčani ekvivalenti | 100.00 | |
| Potraživanja | | 100.00 |

Na dokumentima ste odabrali samo „koji bankovni račun“, „koji kupac“ i „koji konto prihoda ili rashoda“. Druga strana proizašla je iz vrste dokumenta.

Potpun spisak nalazi se u pregledu [Šta knjiži svaka transakcija](/reference/postings/).

## Glavna knjiga je uvijek ažurna

Manager ne sprema stavke glavne knjige. On ih izvodi iz vaših dokumenata svaki put kad prikazuje neki iznos. Iz toga slijede tri korisne stvari:

- **Nema koraka „proknjiži“.** Dokument utiče na izvještaje čim ga spremite.
- **Izmjena ispravlja sve.** Ako na staroj fakturi promijenite iznos, datum ili konto, svaki izvještaj odražava tu izmjenu. Nema ničega što treba stornirati i ponovo unositi.
- **Brisanje ga zaista uklanja.** Izbrisani dokument ne ostavlja nikakav trag na kontima.

Zbog te slobode Manager ima i [datum zaključavanja](/accountants/lock-date/): kad je neki period konačan, zaključate ga da ga niko ne bi slučajno izmijenio.

## Pogledajte knjiženja iza svakog broja

Na kartici `Summary` svaki saldo je link. Kliknite iznos pored stavke `Accounts receivable` i Manager će prikazati ko duguje taj novac. Kliknite saldo nekog kupca i navest će fakture i priznanice od kojih se sastoji. Kliknite iznos pored nekog konta rashoda i vidjet ćete svaku transakciju na njemu, s kolonama `Debit` i `Credit`.

Kad neki broj izgleda pogrešno, ovako ćete saznati zašto: kliknite ga i nastavite klikati dok ne dođete do dokumenta.

## Konta koja nikad ne morate kreirati

Neka konta se pojavljuju sama kad počnete koristiti neku funkciju:

| Kad dodate | Manager dodaje konto |
|---|---|
| Bankovni ili gotovinski račun | `Cash & cash equivalents` |
| Kupca | `Accounts receivable` |
| Dobavljača | `Accounts payable` |
| Artikal na zalihi | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Zaposlenika | `Employee clearing account` |
| Stalno sredstvo | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Šifru poreza | `Tax payable` |

Svako od njih je jedan red u bilansu stanja koji zbraja mnogo manjih salda. `Accounts receivable` je ukupan iznos koji duguju svi kupci, a iznos za svakog kupca nalazi se na kartici `Customers`. Računovođe ih zovu **kontrolni računi**. Možete ih preimenovati i možete ih razdvojiti, ali ih ne možete izbrisati dok je funkcija u upotrebi. Više u vodiču [Kontrolni računi](/accountants/control-accounts/).

Konta prihoda i rashoda osmišljavate sami. Pogledajte [Kontni plan](/accountants/chart-of-accounts/).

## Kad Manager ne zna gdje nešto da stavi

Ako red spremite a da niste odabrali konto, iznos odlazi na konto pod nazivom `Suspense` (prolazni konto). On se na kartici `Summary` pojavljuje samo kad nešto sadrži. Posmatrajte ga kao spisak onoga što treba uraditi: kliknite saldo, otvorite svaku transakciju i odaberite pravi konto. U dovršenim knjigama konto `Suspense` nema salda. Pogledajte [Prolazni konto](/accountants/suspense/).
