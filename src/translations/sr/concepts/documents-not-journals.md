---
title: "Kako Manager vodi knjige umesto vas"
navTitle: "Kako Manager vodi knjige"
description: "Ono što se desilo evidentirate kao uplatu, isplatu ili fakturu. Manager to pretvara u dvojno knjiženje. Evo kako je to dvoje povezano."
sourceHash: "1e9c951303ec"
---
Stariji računovodstveni sistemi, kao i većina udžbenika, polaze od dnevnika: napišete knjiženje, a zatim ga prenesete u glavnu knjigu. Manager radi obrnuto. Vi evidentirate **šta se desilo**, koristeći vrstu dokumenta koju preduzeće već ima, a Manager iz toga izvodi knjiženje.

## Vi evidentirate dokumente

| Šta se desilo | Šta unosite u Manager | Tab |
|---|---|---|
| Novac je stigao na bankarski ili gotovinski račun | Uplatu | `Receipts` |
| Novac je otišao s bankarskog ili gotovinskog računa | Isplatu | `Payments` |
| Prebacili ste novac između svojih računa | Interni transfer gotovine | `Inter Account Transfers` |
| Fakturisali ste kupcu koji će platiti kasnije | Izlaznu fakturu | `Sales Invoices` |
| Dobavljač vam je fakturisao, a platićete kasnije | Ulaznu fakturu | `Purchase Invoices` |
| Vratili ste kupcu novac ili ste umanjili ono što duguje | Knjižno odobrenje | `Credit Notes` |
| Dobavljač je umanjio ono što mu dugujete | Knjižno zaduženje | `Debit Notes` |
| Neko je poslovni trošak platio iz svog džepa | Potraživanje troškova | `Expense Claims` |
| Obračunali ste zaradu zaposlenog | Platnu listu | `Payslips` |
| Sve što se ne uklapa nigde drugde | Nalog za knjiženje | `Journal Entries` |

Svaki tab uključujete tek kada vam zatreba. Preduzeće koje prodaje za gotovinu i nema zalihe može da koristi `Bank and Cash Accounts`, `Receipts` i `Payments` i ništa više. Pogledajte [Izaberite tabove](/start/tabs/).

## Manager pravi knjiženja

Svaki dokument ima utvrđen obrazac knjiženja. Nekoliko primera, svaki na iznos od 100 bez poreza:

**Isplata zakupa s bankarskog računa**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zakup | 100.00 | |
| Gotovina i Gotovinski Ekvivalenti | | 100.00 |

**Izlazna faktura za konsultantske usluge**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja | 100.00 | |
| Prihodi od konsultantskih usluga | | 100.00 |

**Uplata tog kupca kojom plaća fakturu**

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Gotovina i Gotovinski Ekvivalenti | 100.00 | |
| Računi Potraživanja | | 100.00 |

Na dokumentima ste izabrali samo „koji bankarski račun“, „kog kupca“ i „koji konto prihoda ili troškova“. Druga strana je proizašla iz vrste dokumenta.

Cela lista je u vodiču [Šta knjiži svaka transakcija](/reference/postings/).

## Glavna knjiga je uvek ažurna

Manager ne čuva stavke glavne knjige. On ih izračunava iz vaših dokumenata svaki put kada prikazuje neki iznos. Iz toga proizlaze tri korisne stvari:

- **Nema koraka „proknjiži“.** Dokument utiče na izveštaje onog trenutka kada ga sačuvate.
- **Izmena ispravlja sve.** Ako na staroj fakturi promenite iznos, datum ili konto, svaki izveštaj odražava tu izmenu. Nema šta da se stornira i ponovo unosi.
- **Brisanje zaista uklanja.** Izbrisani dokument ne ostavlja nikakav trag na kontima.

Zbog te slobode Manager ima i [datum zatvaranja](/accountants/lock-date/): kada je period konačan, zaključate ga da ga niko ne bi slučajno izmenio.

## Pogledajte knjiženja iza svakog broja

Na tabu `Summary` svaki saldo je link. Kliknite na iznos pored `Accounts receivable` i Manager će prikazati ko duguje novac. Kliknite na saldo nekog kupca i on će navesti fakture i uplate od kojih se taj saldo sastoji. Kliknite na iznos pored konta troškova i videćete svaku transakciju na njemu, s kolonama `Debit` i `Credit`.

Kada neki broj izgleda pogrešno, ovako ćete saznati zašto: kliknite na njega i nastavite da klikćete dok ne stignete do dokumenta.

## Konta koja nikada ne morate da pravite

Neka konta se pojavljuju sama kada počnete da koristite neku funkciju:

| Kada dodate | Manager dodaje konto |
|---|---|
| Bankarski ili gotovinski račun | `Cash & cash equivalents` |
| Kupca | `Accounts receivable` |
| Dobavljača | `Accounts payable` |
| Stavku zaliha | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Zaposlenog | `Employee clearing account` |
| Stalnu imovinu | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Poresku šifru | `Tax payable` |

Svaki od njih je jedan red u bilansu stanja koji sabira mnogo manjih salda. `Accounts receivable` je ukupan iznos koji duguju svi kupci; iznos za svakog kupca nalazi se na tabu `Customers`. Računovođe ih zovu **kontrolni računi**. Možete ih preimenovati i možete ih razdvojiti, ali ih ne možete izbrisati dok je funkcija u upotrebi. Više u vodiču [Kontrolni računi](/accountants/control-accounts/).

Konta prihoda i troškova osmišljavate sami. Pogledajte [Kontni okvir](/accountants/chart-of-accounts/).

## Kada Manager ne zna gde nešto da stavi

Ako sačuvate red a da niste izabrali konto, iznos odlazi na konto koji se zove `Suspense`. On se na tabu `Summary` pojavljuje samo kada na njemu nečeg ima. Posmatrajte ga kao listu obaveza: kliknite na saldo, otvorite svaku transakciju i izaberite pravi konto. Završene knjige nemaju saldo na kontu `Suspense`. Pogledajte [Privremeni račun](/accountants/suspense/).
