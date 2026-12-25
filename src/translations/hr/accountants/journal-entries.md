---
title: "Temeljnice"
description: "Kada koristiti temeljnicu, a kada ne, kako ispuniti obrazac te uobičajeni ispravci s razrađenim primjerima."
sourceHash: "f523927e0799"
---
Temeljnica je jedino mjesto u Manageru na kojem sami upisujete dugovne i potražne iznose. Namijenjena je ispravcima koje ne pokriva nijedan drugi dokument.

## Kada je koristiti, a kada ne

Kad god postoji kartica namijenjena baš tom poslu, koristite nju. Ona vam daje numeriranje, statuse, izvode i izvještaje koje temeljnica ne daje.

| Temeljnicu ne koristite za | Umjesto nje koristite |
|---|---|
| Primljeni ili plaćeni novac | `Receipts`, `Payments` |
| Prebacivanje novca između svojih računa | `Inter Account Transfers` |
| Prodaju i nabavu s odgodom plaćanja | `Sales Invoices`, `Purchase Invoices` |
| Plaće | `Payslips` |
| Amortizaciju | `Depreciation Entries` |
| Gubitke zaliha | `Inventory Write-offs` |
| Početna stanja | `Settings` → `Starting Balances` |

Temeljnicu koristite za:

- Obračunate troškove i unaprijed plaćene troškove na kraju razdoblja
- Ispravak iznosa koji je stavljen na pogrešan konto, kad izvorni dokument ne možete urediti
- Raspodjelu dobiti na kapitalne račune partnera
- Izglasavanje dividende
- Evidentiranje kamata pripisanih kreditu
- Otpis nenaplativog potraživanja
- Preknjižavanje između konta bilance

## Ispunjavanje obrasca

Otvorite `Journal Entries` i kliknite `New Journal Entry`.

| Polje | Što unijeti |
|---|---|
| `Date` | Datum na koji se ispravak odnosi |
| `Reference` | Broj. Označite `Automatic reference` da Manager numerira temeljnice umjesto vas |
| `Narration` | Zašto se temeljnica knjiži. Pišite za osobu koja će je čitati za dvije godine |
| `Currency` | Samo ako je temeljnica u stranoj valuti |

Svaki redak ima:

| Stupac | Što unijeti |
|---|---|
| `Account` | Konto. Sintetička konta traže kupca, dobavljača, zaposlenika, sredstvo i tako dalje |
| `Description` | Neobavezna pojedinost za redak |
| `Debit` ili `Credit` | Iznos, samo na jednoj strani |
| `Tax Code` | Samo ako se redak treba pojaviti u poreznim izvještajima. Pogledajte [Retci s poreznom stopom](#lines-with-a-tax-code) |
| `Project`, `Division` | Ako ih koristite i ako ih konto dopušta |

Za dodatne retke kliknite `Add line`. Temeljnica mora imati najmanje dva.

**Dugovni iznosi moraju biti jednaki potražnima.** Dok radite, Manager razliku prikazuje kao `Out of balance`. U popisu stupac `Status` prikazuje `Balanced` ili `Unbalanced`. Svaka razlika u neuravnoteženoj temeljnici knjiži se na konto `Suspense`, tako da knjige u cjelini ostaju u ravnoteži.

Mogućnosti ispod redaka:

- `Column` → `Item`, `Description`, `Qty`: dodatni stupci, za temeljnice koje pomiču artikle, kao što je [knjiženje pronađenog viška zaliha](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: ubrajaju li se retci s poreznom stopom u poreznim izvještajima u prodaju ili u nabavu.
- `Cash transaction for cash flow statement purposes`: označite ako temeljnica predstavlja kretanje novca.

### Retci s poreznom stopom

Na temeljnici je iznos s poreznom stopom uvijek iznos **s uključenim** porezom. Manager ga dijeli: neto dio odlazi na konto u retku, a porezni dio na porezni konto, na istu stranu. Retci bez porezne stope knjiže se u cijelosti.

Kad bilo koji redak ima poreznu stopu, pojavljuje se `For tax purposes, this is`. Odaberite `sale or sale adjustment` ili `purchase or purchase adjustment` kako bi porez završio na pravoj strani vaših poreznih izvještaja.

::: example Prijenos oporezovanog troška na osnovno sredstvo
Nosač za novi kamion stajao je 100.00 s uključenim porezom od 10% i evidentiran je kao trošak motornog vozila, uz odbitak poreza. Vaš računovođa odluči da cijelih 100.00, s porezom, pripada trošku nabave kamiona i da se porez ne može odbiti.

| Konto | Porezna stopa | Duguje | Potražuje |
|---|---|--:|--:|
| Nepokretna imovina, po cijeni → kamion | | 100.00 | |
| Troškovi motornog vozila | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Trošak nabave kamiona raste za 100.00. Trošak se smanjuje za 90.91, koliko je na njega prvotno i proknjiženo, a 9.09 odbijenog poreza se stornira.
:::

## Razrađeni primjeri

Iznosi su primjeri. Nazivi konta koji nisu Managerova ugrađena konta jesu konta koja biste sami otvorili.

### Obračunavanje troška

Električna energija potrošena u prosincu, 400, bit će fakturirana u siječnju.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Električna energija | 400.00 | |
| Obračunati troškovi | | 400.00 |

S datumom 31. prosinca. Kad račun stigne u siječnju, ulazni račun unesite na konto „Obračunati troškovi” umjesto na konto `Electricity`.

### Evidentiranje unaprijed plaćenog troška

Dana 1. listopada platili ste 1,200 za godišnje osiguranje i isplatnicu evidentirali na konto „Unaprijed plaćeni troškovi”. Na dan 31. prosinca iskorištena su tri mjeseca.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Osiguranje | 300.00 | |
| Unaprijed plaćeni troškovi | | 300.00 |

### Otpis nenaplativog potraživanja

Kupac nikad neće platiti račun 1042 na iznos od 950.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Nenaplativa potraživanja | 950.00 | |
| Potraživanja od kupaca → kupac → račun 1042 | | 950.00 |

Račun se nakon toga prikazuje kao plaćen. Prihod ostaje ondje gdje je prvotno evidentiran, pa vaši podaci o prodaji i dalje prikazuju tu prodaju, a trošak na kontu „Nenaplativa potraživanja” poništava ga.

Otpis služi za novac koji ne možete naplatiti. Vraćena roba, sniženja cijene i povrati po jamstvu su [odobrenja](/sales/credit-notes/), a ne nenaplativa potraživanja.

**Ako je račun sadržavao porez**, knjiženje ovisi o vašim poreznim propisima. Pitajte svog računovođu što vrijedi za vas. Uzmimo račun na 350.00 uvećan za 10% poreza, ukupno 385.00.

*Porez i dalje morate platiti iako vam račun nikad nije plaćen.* Otpišite punih 385.00 bez porezne stope. Porez od 35.00 postaje dio vašeg gubitka.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Nenaplativa potraživanja | 385.00 | |
| Potraživanja od kupaca → kupac → račun | | 385.00 |

*Porez možete dobiti natrag.* Unesite iste iznose, u redak „Nenaplativa potraživanja” stavite poreznu stopu računa i postavite `For tax purposes, this is` na `sale or sale adjustment`. Manager knjiži 350.00 na konto „Nenaplativa potraživanja” i umanjuje `Tax payable` za 35.00.

| Konto | Porezna stopa | Duguje | Potražuje |
|---|---|--:|--:|
| Nenaplativa potraživanja | 10% | 385.00 | |
| Potraživanja od kupaca → kupac → račun | | | 385.00 |

**Ako kupac ipak plati**, ne brišite otpis. Na dan kad za to saznate proknjižite suprotnu temeljnicu: duguje `Accounts receivable` za tog kupca i račun, potražuje „Nenaplativa potraživanja”, s istom poreznom stopom ako ste je koristili. Račun je ponovno neplaćen i uplatnicu na njega evidentirate na uobičajeni način.

### Prijeboj onoga što vam kupac duguje s onim što vi dugujete njemu

Jedna tvrtka istodobno je vaš kupac i vaš dobavljač. Ona vama duguje 1,000 po izlaznom računu, a vi njoj 200 po ulaznom računu. Dogovorite se da jedno prebijete drugim.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obveze prema dobavljačima → dobavljač → ulazni račun | 200.00 | |
| Potraživanja od kupaca → kupac → izlazni račun | | 200.00 |

Iznos je manji od dvaju salda. Ulazni račun prikazuje se kao plaćen, a po izlaznom računu ostaje naplatiti još 800.

Ako je uključeno više računa, u oba retka ostavite polje `Invoice` na vrijednosti `Automatic`. Manager iznos raspoređuje najprije na račune s najranijim datumima dospijeća.

Temeljnica je interna evidencija i nema se što poslati drugoj strani, pa prijeboj s njom dogovorite pisanim putem. Ako biste radije razmijenili dokumente, izdajte joj [odobrenje](/sales/credit-notes/) kao kupcu i unesite [knjižnu notu dobavljaču](/purchases/debit-notes/) za nju kao dobavljača, svako na iznos koji se prebija.

### Pripis kamata kreditu

Banka je saldu vašeg kredita pripisala 85 kamata.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Rashodi od kamata | 85.00 | |
| Bankovni zajam | | 85.00 |

### Podjela dobiti među partnerima

Dobit godine od 60,000 dijeli se na jednake dijelove između dva partnera.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana dobit | 60,000.00 | |
| Kapitalni računi → Partner A → Udio u dobiti | | 30,000.00 |
| Kapitalni računi → Partner B → Udio u dobiti | | 30,000.00 |

Pogledajte [Kapitalni računi](/assets/capital-accounts/).

### Izglasavanje dividende

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zadržana dobit | 10,000.00 | |
| Obveze za dividende | | 10,000.00 |

Kasnija isplata je isplatnica na konto „Obveze za dividende”.

## Ponavljajuće temeljnice

Za temeljnicu koju knjižite svaki mjesec, kao što je prijenos dijela unaprijed plaćenog troška u trošak, postavite ponavljajuću temeljnicu pod `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Storniranje temeljnice

Manager nema gumb za storno. Da u sljedećem razdoblju stornirate obračunati trošak, otvorite temeljnicu gumbom `View`, kliknite `Clone`, promijenite datum i zamijenite dugovni i potražni iznos.
