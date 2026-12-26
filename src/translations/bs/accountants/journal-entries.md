---
title: "Unosi u dnevnik"
description: "Kada koristiti unos u dnevnik, a kada ne, kako popuniti obrazac i uobičajene korekcije s razrađenim primjerima."
sourceHash: "f523927e0799"
---
Unos u dnevnik je jedino mjesto u Manageru gdje dugovne i potražne iznose upisujete sami. Namijenjen je korekcijama koje ne pokriva nijedan drugi dokument.

## Kada ga koristiti, a kada ne

Kad god postoji namjenska kartica, koristite nju. Ona vam daje numerisanje, statuse, izvode i izvještaje koje unos u dnevnik ne daje.

| Ne koristite unos u dnevnik za | Umjesto toga koristite |
|---|---|
| Primljeni ili isplaćeni novac | `Receipts` (priznanice), `Payments` (isplate) |
| Prijenos novca između vaših računa | `Inter Account Transfers` |
| Prodaju i nabavku na odgođeno plaćanje | `Sales Invoices`, `Purchase Invoices` |
| Plate | `Payslips` |
| Amortizaciju | `Depreciation Entries` |
| Gubitke zaliha | `Inventory Write-offs` |
| Početna stanja | `Settings` → `Starting Balances` |

Unos u dnevnik koristite za:

- Obračunate i unaprijed plaćene troškove na kraju perioda
- Ispravku iznosa koji je stavljen na pogrešan konto, kada ne možete urediti izvorni dokument
- Raspodjelu dobiti na konta kapitala ortaka
- Objavu dividende
- Evidentiranje kamate pripisane zajmu
- Otpis nenaplativog potraživanja
- Preknjižavanje između konta bilansa stanja

## Popunjavanje obrasca

Otvorite `Journal Entries` i kliknite `New Journal Entry`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Datum na koji se korekcija odnosi |
| `Reference` | Broj. Označite `Automatic reference` da Manager numeriše unose umjesto vas |
| `Narration` | Zašto se unos pravi. Napišite to za osobu koja će ga čitati za dvije godine |
| `Currency` | Samo ako je unos u stranoj valuti |

Svaki red ima:

| Kolona | Šta unijeti |
|---|---|
| `Account` | Konto. Kontrolni računi traže kupca, dobavljača, zaposlenika, sredstvo i tako dalje |
| `Description` | Neobavezni detalji za red |
| `Debit` ili `Credit` | Iznos, samo na jednoj strani |
| `Tax Code` | Samo ako se red treba pojaviti u poreznim izvještajima. Pogledajte [Redovi sa šifrom poreza](#lines-with-a-tax-code) |
| `Project`, `Division` | Ako ih koristite i ako ih konto dozvoljava |

Kliknite `Add line` za dodatne redove. Unosu su potrebna najmanje dva.

**Dugovna strana mora biti jednaka potražnoj.** Dok radite, Manager prikazuje razliku kao `Out of balance`. U listi, kolona `Status` prikazuje `Balanced` ili `Unbalanced`. Svaka razlika u neuravnoteženom unosu knjiži se na konto `Suspense` (prolazni konto), tako da knjige u cjelini ostanu u ravnoteži.

Opcije ispod redova:

- `Column` → `Item`, `Description`, `Qty`: dodatne kolone, za unose koji pomjeraju artikle zaliha, kao što je [knjiženje viška zaliha koji pronađete](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: da li se redovi sa šifrom poreza u poreznim izvještajima računaju kao prodaja ili kao nabavka.
- `Cash transaction for cash flow statement purposes`: označite ako unos predstavlja kretanje novca.

### Redovi sa šifrom poreza

U unosu u dnevnik iznos sa šifrom poreza uvijek je iznos **s uključenim** porezom. Manager ga razdvaja: neto dio ide na konto u redu, a porezni dio na porezni konto, na istoj strani. Redovi bez šifre poreza knjiže se u punom iznosu.

Kada bilo koji red ima šifru poreza, pojavljuje se `For tax purposes, this is`. Odaberite `sale or sale adjustment` ili `purchase or purchase adjustment` da porez završi na pravoj strani vaših poreznih izvještaja.

::: example Prijenos oporezovanog rashoda na stalno sredstvo
Nosač za novi kamion koštao je 100.00 s uključenim porezom od 10% i evidentiran je kao trošak motornih vozila, uz odbitak poreza. Vaš računovođa odluči da cijelih 100.00, zajedno s porezom, pripada nabavnoj vrijednosti kamiona i da se porez ne može odbiti.

| Konto | Šifra poreza | Duguje | Potražuje |
|---|---|--:|--:|
| Fiksna imovina, po cijeni → kamion | | 100.00 | |
| Troškovi motornih vozila | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Nabavna vrijednost kamiona raste za 100.00. Rashod se smanjuje za 90.91, koliko je prvobitno i proknjiženo na njega, a 9.09 odbijenog poreza se stornira.
:::

## Razrađeni primjeri

Iznosi su primjeri. Nazivi konta koji nisu Managerovi ugrađeni su konta koja biste sami kreirali.

### Obračun troška

Električna energija potrošena u decembru, 400, bit će fakturisana u januaru.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Električna energija | 400.00 | |
| Obračunati troškovi | | 400.00 |

Datum unosa je 31. decembar. Kada račun stigne u januaru, unesite račun nabavke na konto „Obračunati troškovi“ umjesto na `Electricity`.

### Evidentiranje unaprijed plaćenog troška

Dana 1. oktobra platili ste 1,200 za godišnje osiguranje i isplatu evidentirali na konto „Unaprijed plaćeni troškovi“. Na dan 31. decembra potrošena su tri mjeseca.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Osiguranje | 300.00 | |
| Unaprijed plaćeni troškovi | | 300.00 |

### Otpis nenaplativog potraživanja

Kupac nikada neće platiti fakturu 1042 na iznos od 950.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Nenaplativa potraživanja | 950.00 | |
| Potraživanja → kupac → faktura 1042 | | 950.00 |

Faktura se zatim prikazuje kao plaćena. Prihod ostaje tamo gdje je prvobitno evidentiran, pa vaši iznosi prodaje i dalje prikazuju tu prodaju, a rashod na kontu „Nenaplativa potraživanja“ je poništava.

Otpis služi za novac koji ne možete naplatiti. Vraćena roba, sniženja cijene i povrati po garanciji su [knjižna odobrenja](/sales/credit-notes/), a ne nenaplativa potraživanja.

**Ako je faktura sadržavala porez**, unos zavisi od vaših poreznih propisa. Pitajte svog računovođu šta se primjenjuje. Uzmimo fakturu na 350.00 plus 10% poreza, ukupno 385.00.

*Porez se i dalje mora platiti iako vam nikada nije plaćeno.* Otpišite punih 385.00 bez šifre poreza. Porez od 35.00 postaje dio vašeg gubitka.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Nenaplativa potraživanja | 385.00 | |
| Potraživanja → kupac → faktura | | 385.00 |

*Porez se može povratiti.* Unesite iste iznose, u red „Nenaplativa potraživanja“ stavite šifru poreza s fakture i postavite `For tax purposes, this is` na `sale or sale adjustment`. Manager knjiži 350.00 na „Nenaplativa potraživanja“ i skida 35.00 s konta `Tax payable`.

| Konto | Šifra poreza | Duguje | Potražuje |
|---|---|--:|--:|
| Nenaplativa potraživanja | 10% | 385.00 | |
| Potraživanja → kupac → faktura | | | 385.00 |

**Ako kupac ipak plati**, nemojte brisati otpis. Onog dana kada to saznate napravite suprotan unos: duguje `Accounts receivable` za tog kupca i fakturu, potražuje „Nenaplativa potraživanja“, s istom šifrom poreza ako ste je koristili. Faktura je ponovo neplaćena i priznanicu na nju evidentirate na uobičajen način.

### Prebijanje onoga što vam kupac duguje s onim što vi dugujete njemu

Jedna firma je istovremeno vaš kupac i vaš dobavljač. Ona vama duguje 1,000 po prodajnoj fakturi, a vi njoj 200 po računu nabavke. Dogovorite se da jedno prebijete drugim.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obaveze → dobavljač → račun nabavke | 200.00 | |
| Potraživanja → kupac → prodajna faktura | | 200.00 |

Iznos je manji od dva salda. Račun nabavke prikazuje se kao plaćen, a po prodajnoj fakturi ostaje 800 za naplatu.

Ako se radi o više faktura, u oba reda ostavite polje `Invoice` na `Automatic`. Manager iznos primjenjuje prvo na fakture s najranijim datumima dospijeća.

Unos u dnevnik je interna evidencija i nema šta da se pošalje drugoj strani, zato prebijanje s njom dogovorite pismeno. Ako biste radije razmijenili dokumente, izdajte joj [knjižno odobrenje](/sales/credit-notes/) kao kupcu i unesite [knjižno terećenje](/purchases/debit-notes/) za nju kao dobavljača, svako na iznos koji se prebija.

### Pripis kamate zajmu

Banka je saldu vašeg kredita pripisala 85 kamate.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Rashodi kamata | 85.00 | |
| Bankovni kredit | | 85.00 |

### Podjela dobiti između ortaka

Dobit godine od 60,000 dijeli se na jednake dijelove između dva ortaka.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana dobit | 60,000.00 | |
| Kapitalni troškovi (konta kapitala) → Ortak A → Udio u dobiti | | 30,000.00 |
| Kapitalni troškovi → Ortak B → Udio u dobiti | | 30,000.00 |

Pogledajte [Konta kapitala](/assets/capital-accounts/).

### Objava dividende

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana dobit | 10,000.00 | |
| Obaveze za dividende | | 10,000.00 |

Kasnija isplata dividende je isplata na konto „Obaveze za dividende“.

## Ponavljajući unosi u dnevnik

Za unos koji pravite svakog mjeseca, kao što je prijenos unaprijed plaćenog troška u rashode, postavite ponavljajući unos u dnevnik pod `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Storniranje unosa

Manager nema dugme „storniraj“. Da biste u sljedećem periodu stornirali obračunati trošak, otvorite unos pomoću `View`, kliknite `Clone`, promijenite datum i zamijenite dugovne i potražne iznose.
