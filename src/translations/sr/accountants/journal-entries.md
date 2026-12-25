---
title: "Nalozi za knjiženje"
description: "Kada koristiti nalog za knjiženje, a kada ne, kako popuniti obrazac i uobičajene korekcije sa razrađenim primerima."
sourceHash: "f523927e0799"
---
Nalog za knjiženje je jedino mesto u Manageru gde dugovne i potražne iznose upisujete sami. Namenjen je korekcijama koje ne pokriva nijedan drugi dokument. Manager tab na ekranu naziva „Dnevnik Unosa“, a pojedinačni nalog „Knjiženje“.

## Kada ga koristiti, a kada ne

Kad god postoji namenski tab, koristite njega. On vam daje numeraciju, statuse, izvode i izveštaje koje nalog za knjiženje ne daje.

| Ne koristite nalog za knjiženje za | Umesto toga koristite |
|---|---|
| Primljeni ili plaćeni novac | `Receipts`, `Payments` |
| Prenos novca između vaših računa | `Inter Account Transfers` |
| Prodaje i nabavke na odloženo plaćanje | `Sales Invoices`, `Purchase Invoices` |
| Zarade | `Payslips` |
| Amortizaciju | `Depreciation Entries` |
| Gubitke na zalihama | `Inventory Write-offs` |
| Početna stanja | `Settings` → `Starting Balances` |

Nalog za knjiženje koristite za:

- Obračunate i unapred plaćene troškove na kraju perioda
- Ispravku iznosa koji je stavljen na pogrešan konto, kada izvorni dokument ne možete da izmenite
- Raspodelu dobiti na račune kapitala ortaka
- Objavu dividende
- Evidentiranje kamate pripisane zajmu
- Otpis nenaplativog potraživanja
- Preknjižavanje između konta bilansa stanja

## Popunite obrazac

Otvorite `Journal Entries` i kliknite na `New Journal Entry`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Datum na koji se korekcija odnosi |
| `Reference` | Broj. Označite `Automatic reference` da bi Manager numerisao naloge umesto vas |
| `Narration` | Zašto se nalog knjiži. Napišite to za osobu koja će ga čitati za dve godine |
| `Currency` | Samo ako je nalog u stranoj valuti |

Svaka stavka ima:

| Kolona | Šta se unosi |
|---|---|
| `Account` | Konto. Kontrolni računi traže kupca, dobavljača, zaposlenog, sredstvo i tako dalje |
| `Description` | Neobavezan detalj za stavku |
| `Debit` ili `Credit` | Iznos, samo na jednoj strani |
| `Tax Code` | Samo ako stavka treba da se pojavi u poreskim izveštajima. Pogledajte [Stavke sa poreskom šifrom](#lines-with-a-tax-code) |
| `Project`, `Division` | Ako ih koristite i ako ih konto dozvoljava |

Za još stavki kliknite na `Add line`. Nalog mora imati najmanje dve.

**Dugovni iznosi moraju biti jednaki potražnim.** Dok radite, Manager prikazuje razliku kao `Out of balance`. U listi kolona `Status` prikazuje `Balanced` ili `Unbalanced`. Svaka razlika u nalogu koji nije u ravnoteži knjiži se na konto `Suspense`, tako da knjige u celini ostanu u ravnoteži.

Opcije ispod stavki:

- `Column` → `Item`, `Description`, `Qty`: dodatne kolone, za naloge koji pomeraju stavke zaliha, kao što je [knjiženje viška zaliha koji pronađete](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: da li se stavke sa poreskom šifrom u poreskim izveštajima računaju kao prodaje ili kao nabavke.
- `Cash transaction for cash flow statement purposes`: označite ako nalog predstavlja kretanje gotovine.

### Stavke sa poreskom šifrom

Na nalogu za knjiženje iznos sa poreskom šifrom uvek je iznos **sa uračunatim** porezom. Manager ga deli: neto deo odlazi na konto sa stavke, a deo poreza na konto poreza, na istoj strani. Stavke bez poreske šifre knjiže se u punom iznosu.

Kada bilo koja stavka ima poresku šifru, pojavljuje se polje `For tax purposes, this is`. Izaberite `sale or sale adjustment` ili `purchase or purchase adjustment` da bi porez dospeo na pravu stranu vaših poreskih izveštaja.

::: example Prenos oporezovanog troška na stalno sredstvo
Nosač za novi kamion koštao je 100.00 sa uračunatim porezom od 10% i evidentiran je kao trošak vozila, uz odbitak poreza. Vaš računovođa odluči da celih 100.00, zajedno sa porezom, pripada nabavnoj vrednosti kamiona i da se porez ne može odbiti.

| Konto | Poreska šifra | Duguje | Potražuje |
|---|---|--:|--:|
| Stalna imovina, po trošku → kamion | | 100.00 | |
| Troškovi vozila | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Nabavna vrednost kamiona raste za 100.00. Trošak se smanjuje za 90.91, koliko je na njega prvobitno i proknjiženo, a odbijeni porez od 9.09 se stornira.
:::

## Razrađeni primeri

Iznosi su primeri. Nazivi konta koji nisu Managerova ugrađena konta jesu konta koja biste sami otvorili.

### Obračunajte trošak

Struja potrošena u decembru, 400, biće fakturisana u januaru.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Struja | 400.00 | |
| Obračunati troškovi | | 400.00 |

Sa datumom 31. decembar. Kada račun stigne u januaru, ulaznu fakturu unesite na konto „Obračunati troškovi“ umesto na konto `Electricity`.

### Evidentirajte unapred plaćen trošak

Prvog oktobra platili ste 1,200 za godišnje osiguranje i isplatu evidentirali na kontu „Unapred plaćeni troškovi“. Na dan 31. decembra iskorišćena su tri meseca.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Osiguranje | 300.00 | |
| Unapred plaćeni troškovi | | 300.00 |

### Otpišite nenaplativo potraživanje

Kupac nikada neće platiti fakturu 1042 na iznos od 950.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Nenaplativa potraživanja | 950.00 | |
| Računi Potraživanja → kupac → faktura 1042 | | 950.00 |

Faktura se zatim prikazuje kao plaćena. Prihod ostaje tamo gde je prvobitno evidentiran, pa vaši iznosi prodaje i dalje prikazuju tu prodaju, a trošak na kontu „Nenaplativa potraživanja“ je poništava.

Otpis je za novac koji ne možete da naplatite. Vraćena roba, sniženja cene i povraćaji po garanciji su [knjižna odobrenja](/sales/credit-notes/), a ne nenaplativa potraživanja.

**Ako je faktura sadržala porez**, knjiženje zavisi od vaših poreskih propisa. Pitajte svog računovođu šta važi. Uzmimo fakturu na 350.00 plus 10% poreza, ukupno 385.00.

*Porez se i dalje duguje iako vam nikada nije plaćeno.* Otpišite celih 385.00 bez poreske šifre. Porez od 35.00 postaje deo vašeg gubitka.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Nenaplativa potraživanja | 385.00 | |
| Računi Potraživanja → kupac → faktura | | 385.00 |

*Porez se može povratiti.* Unesite iste iznose, na stavku „Nenaplativa potraživanja“ stavite poresku šifru sa fakture i u polju `For tax purposes, this is` izaberite `sale or sale adjustment`. Manager knjiži 350.00 na konto „Nenaplativa potraživanja“ i umanjuje `Tax payable` za 35.00.

| Konto | Poreska šifra | Duguje | Potražuje |
|---|---|--:|--:|
| Nenaplativa potraživanja | 10% | 385.00 | |
| Računi Potraživanja → kupac → faktura | | | 385.00 |

**Ako kupac ipak plati**, ne brišite otpis. Onog dana kada to saznate proknjižite suprotan nalog: duguje `Accounts receivable` za tog kupca i tu fakturu, potražuje „Nenaplativa potraživanja“, sa istom poreskom šifrom ako ste je koristili. Faktura je ponovo neplaćena i uplatu evidentirate na njoj na uobičajen način.

### Prebijte ono što vam kupac duguje sa onim što vi dugujete njemu

Jedno preduzeće je i vaš kupac i vaš dobavljač. Ono vama duguje 1,000 po izlaznoj fakturi, a vi njemu 200 po ulaznoj fakturi. Dogovorite se da jedno prebijete drugim.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Obaveza → dobavljač → ulazna faktura | 200.00 | |
| Računi Potraživanja → kupac → izlazna faktura | | 200.00 |

Iznos je manji od dva salda. Ulazna faktura se prikazuje kao plaćena, a po izlaznoj fakturi ostaje 800 za naplatu.

Ako je obuhvaćeno više faktura, na obe stavke ostavite polje `Invoice` na vrednosti `Automatic`. Manager iznos raspoređuje najpre na fakture sa najranijim rokovima plaćanja.

Nalog za knjiženje je interna evidencija i nema šta da se pošalje drugoj strani, zato prebijanje dogovorite sa njom u pisanom obliku. Ako biste radije razmenili dokumente, izdajte joj kao kupcu [knjižno odobrenje](/sales/credit-notes/) i unesite za nju kao dobavljača [knjižno zaduženje](/purchases/debit-notes/), svako na iznos koji se prebija.

### Pripišite kamatu zajmu

Banka je saldu vašeg zajma pripisala kamatu od 85.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Troškovi kamata | 85.00 | |
| Bankarski zajam | | 85.00 |

### Podelite dobit između ortaka

Dobit godine od 60,000 deli se na jednake delove između dva ortaka.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana Dobit | 60,000.00 | |
| Računi Kapitala → Ortak A → Raspodela profita | | 30,000.00 |
| Računi Kapitala → Ortak B → Raspodela profita | | 30,000.00 |

Pogledajte [Računi kapitala](/assets/capital-accounts/).

### Objavite dividendu

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana Dobit | 10,000.00 | |
| Obaveze za dividende | | 10,000.00 |

Njena kasnija isplata je isplata na kontu „Obaveze za dividende“.

## Ponavljajući nalozi za knjiženje

Za nalog koji knjižite svakog meseca, kao što je prenos dela unapred plaćenog troška na troškove perioda, podesite ponavljajući nalog za knjiženje pod `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Storniranje naloga

Manager nema dugme za storniranje. Da biste u narednom periodu stornirali obračunati trošak, otvorite nalog dugmetom `View`, kliknite na `Clone`, promenite datum i zamenite dugovne i potražne iznose.
