---
title: "Plaćanje dobavljačima"
description: "Evidentirajte plaćanje računa dobavljača, djelomična plaćanja, plaćanja unaprijed i prijeboj."
sourceHash: "f6985db32757"
---
Kad platite račun dobavljača, evidentirate isplatnicu na konto `Accounts payable`. Trošak je uračunat kad ste unijeli ulazni račun, pa plaćanje ne smije ponovno ići na konto troškova.

## Brži način

1. Otvorite ulazni račun klikom na `View`.
2. Kliknite `Copy to` → `New Payment`.
3. Manager ispunjava dobavljača, konto, račun i saldo dugovanja. Postavite `Date` i odaberite račun u polju `Paid from`.
4. Kliknite `Create`.

## Duži način

Na novoj isplatnici:

1. `Payee`: `Supplier`, a zatim odaberite dobavljača.
2. Na retku, `Account`: `Accounts payable`. Zatim odaberite vrijednosti u poljima `Supplier` i `Invoice`, ili ovo drugo ostavite na `Automatic`.
3. Unesite iznos.

## Kako se knjiži

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obveze prema dobavljačima (dobavljač) | 550.00 | |
| Novac i novčani ekvivalenti (bankovni račun) | | 550.00 |

## Više računa jednim plaćanjem

Dodajte po jedan redak za svaki račun ili koristite jedan redak s poljem `Invoice` na `Automatic`. Automatsko povezivanje radi kao i kod kupaca: novac ide na neplaćene račune dobavljača redom po datumu dospijeća. Pravilo i primjer koji možete isprobati naći ćete u vodiču [Naplata](/sales/getting-paid/).

Da biste jednom dobavljaču platili sve što mu dugujete, uz navođenje svakog računa: otvorite `Reports` → `Supplier Statements (Unpaid Invoices)`, prikažite izvod tog dobavljača i kliknite `Copy to` → `New Payment`. Isplatnica ima po jedan redak za svaki neplaćeni račun. Uklonite retke koje ne plaćate, odaberite račun u polju `Paid from` i kliknite `Create`.

## Djelomična plaćanja

Unesite koliko ste platili. Na računu za ostatak ostaje `Balance due`.

## Plaćanje unaprijed

Neki dobavljači prije isporuke traže predujam.

1. Evidentirajte isplatnicu na `Accounts payable` → dobavljač, bez računa.
2. Status dobavljača postaje `Overpaid`: duguje vam robu ili novac.
3. Kad njegov račun stigne i vi ga unesete, predujam se automatski primjenjuje na njega.

Na isplatnici za predujam:

- Nemojte ništa odabrati u polju `Item`, čak ni ako je predujam za zalihe. Još ništa nije kupljeno. Robu evidentira ulazni račun.
- Polje `Tax Code` ostavite prazno, osim ako se prema vašim poreznim propisima oporezuje i sam predujam. Ako niste sigurni, pitajte svog računovođu.

Isto vrijedi i za predujam hotelu, pretplatu komunalnom poduzeću ili jamčevinu koju najmoprimac plaća najmodavcu, pod uvjetom da će vam dobavljač poslije izdati račun. Predujam se troši samo ulaznim računom. Obična isplatnica na konto troškova ostavlja ga netaknutim.

## Popusti za prijevremeno plaćanje

Dobavljač nudi 5% popusta ako platite u roku od 10 dana. Vi to prihvatite. Popust je sniženje cijene i Manageru ga treba prijaviti, inače račun ostaje neplaćen u visini od 5%.

Račun na 300.00 uvećan za 10% poreza iznosi 330.00. Vi platite 313.50. Popust je 16.50.

**S knjižnom notom dobavljaču.** Unesite [knjižnu notu dobavljaču](/purchases/debit-notes/), s računom odabranim u polju `Purchase Invoice`:

- Redak: isti konto troškova kao na računu ili poseban konto, na primjer „Primljeni popusti”, ako želite vidjeti koliko uštedite. `Unit price` 16.50, ista `Tax Code` i označeno `Amounts are tax inclusive`.

Saldo računa pada na 313.50. Platite taj iznos.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obveze prema dobavljačima (dobavljač) | 16.50 | |
| Konto troškova | | 15.00 |
| Obveze za porez na dodanu vrijednost | | 1.50 |

**Bez knjižne note dobavljaču.** Popust unesite na samu isplatnicu, kao drugi redak s negativnim iznosom:

| Redak | Konto | Porezna stopa | Iznos |
|---|---|---|--:|
| 1 | `Accounts payable` → dobavljač → račun | | 330.00 |
| 2 | Konto troškova | 10% | −16.50 |

Isplatnica ukupno iznosi 313.50, račun je plaćen u cijelosti, a knjiženja su ista.

Ako je račun imao retke s različitim poreznim stopama, koristite po jedan redak popusta za svaku stopu.

::: warning Smanjuje li popust porez?
U većini zemalja popust za prijevremeno plaćanje snižava cijenu, pa snižava i porez koji možete odbiti, kao u gornjem primjeru. U nekima to nije tako. Tada na retku popusta ne navodite poreznu stopu. Provjerite propis koji vrijedi kod vas.
:::

## Dobavljač vam odobri iznos

Ako dobavljač smanji ono što mu dugujete, unesite [knjižnu notu dobavljaču](/purchases/debit-notes/). Ako vam vrati novac, evidentirajte uplatnicu od dobavljača na konto `Accounts payable`.

## Prijeboj sa saldom kupca

Kad je ista strana i kupac i dobavljač, a dogovorite se da ćete ta dva salda prebiti, upotrijebite temeljnicu:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obveze prema dobavljačima → dobavljač | 300.00 | |
| Potraživanja od kupaca → kupac | | 300.00 |

## Planiranje plaćanja

`Reports` → `Aged Payables` prikazuje neplaćene račune po starosti. Na kartici `Purchase Invoices` sortirajte po stupcu `Due date` ili `Days overdue`.

## Plaćanja koja stižu uvozom bankovnog izvoda

Ako plaćate internetskim bankarstvom i uvozite izvod, plaćanje stiže nekategorizirano. Kategorizirajte ga na `Accounts payable` → dobavljač. Za dobavljače kojima redovito plaćate to može obaviti [pravilo banke](/banking/bank-rules/).
