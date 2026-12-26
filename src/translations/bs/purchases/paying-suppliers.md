---
title: "Plaćanje dobavljačima"
description: "Evidentirajte plaćanje računa dobavljača, djelimična plaćanja, avanse i prebijanje."
sourceHash: "f6985db32757"
---
Kada platite račun dobavljača, evidentirate isplatu na konto `Accounts payable`. Trošak je uračunat kada ste unijeli račun nabavke, pa isplata ne smije ponovo ići na konto rashoda.

## Brži način

1. Otvorite račun nabavke pomoću `View`.
2. Kliknite `Copy to` → `New Payment`.
3. Manager popunjava dobavljača, konto, račun i preostali dug. Podesite `Date` i izaberite račun u polju `Paid from`.
4. Kliknite `Create`.

## Duži način

Na novoj isplati:

1. `Payee`: `Supplier`, pa izaberite dobavljača.
2. U redu, `Account`: `Accounts payable`. Zatim izaberite `Supplier` i `Invoice`, ili ostavite `Automatic`.
3. Unesite iznos.

## Šta se njime knjiži

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obaveze (dobavljač) | 550.00 | |
| Novac i novčani ekvivalenti (bankovni račun) | | 550.00 |

## Više računa u jednoj isplati

Dodajte po jedan red za svaki račun, ili koristite jedan red u kojem je `Invoice` ostavljeno na `Automatic`. Automatsko povezivanje radi isto kao kod kupaca: novac ide na neplaćene račune dobavljača redom po datumu dospijeća. Pravilo i primjer koji možete isprobati pogledajte u vodiču [Naplata](/sales/getting-paid/).

Da platite sve što dugujete jednom dobavljaču, tako da je svaki račun naveden: otvorite `Reports` → `Supplier Statements (Unpaid Invoices)`, prikažite izvod tog dobavljača i kliknite `Copy to` → `New Payment`. Isplata ima po jedan red za svaki neplaćeni račun. Uklonite redove koje ne plaćate, izaberite račun u polju `Paid from` i kliknite `Create`.

## Djelimična plaćanja

Unesite koliko ste platili. Na računu ostaje `Balance due` za ostatak.

## Plaćanje unaprijed

Neki dobavljači traže avans prije isporuke.

1. Evidentirajte isplatu na `Accounts payable` → dobavljač, bez računa.
2. Stanje dobavljača postaje `Overpaid`: duguje vam robu ili novac.
3. Kada njegov račun stigne i vi ga unesete, avans se automatski iskoristi za taj račun.

Na avansu:

- Nemojte birati `Item`, čak ni kada je avans za zalihe. Još ništa nije kupljeno. Robu evidentira račun nabavke.
- Polje `Tax Code` ostavite prazno, osim ako po vašim poreznim propisima i sam avans podliježe porezu. Ako niste sigurni, pitajte svog računovođu.

Isti postupak odgovara i za depozit hotelu, avans komunalnom preduzeću ili kauciju koju zakupac plaća zakupodavcu, pod uslovom da će vam dobavljač kasnije ispostaviti račun. Avans se može iskoristiti samo računom nabavke. Obična isplata na konto rashoda ostavlja ga neiskorištenim.

## Popusti za prijevremeno plaćanje

Dobavljač nudi 5% popusta ako platite u roku od 10 dana. Vi to prihvatite. Popust je sniženje cijene i Manager mora znati za njega, inače račun ostaje 5% neplaćen.

Račun na 300.00 plus 10% poreza iznosi 330.00. Vi platite 313.50. Popust je 16.50.

**Uz knjižno terećenje.** Unesite [knjižno terećenje](/purchases/debit-notes/) za tog dobavljača, s računom izabranim u polju `Purchase Invoice`:

- Red: isti konto rashoda kao na računu, ili zaseban konto kao što je „Primljeni popusti“ ako želite vidjeti koliko uštedite. `Unit price` 16.50, ista `Tax Code` i označeno `Amounts are tax inclusive`.

Saldo računa pada na 313.50. Platite taj iznos.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obaveze (dobavljač) | 16.50 | |
| Konto rashoda | | 15.00 |
| Obaveza za porez | | 1.50 |

**Bez knjižnog terećenja.** Unesite popust na samu isplatu, kao drugi red s negativnim iznosom:

| Red | Konto | Šifra poreza | Iznos |
|---|---|---|--:|
| 1 | `Accounts payable` → dobavljač → račun | | 330.00 |
| 2 | Konto rashoda | 10% | −16.50 |

Isplata ukupno iznosi 313.50, račun je plaćen u cijelosti, a knjiženja su ista.

Ako je račun imao redove s različitim poreznim stopama, koristite po jedan red popusta za svaku stopu.

::: warning Da li popust smanjuje porez?
U većini zemalja popust za prijevremeno plaćanje snižava cijenu, pa snižava i porez koji možete odbiti, kao u primjeru iznad. U nekima ne snižava. Tada u redu popusta nemojte birati šifru poreza. Provjerite propis koji važi kod vas.
:::

## Dobavljač vam odobri umanjenje

Ako dobavljač smanji ono što dugujete, unesite [knjižno terećenje](/purchases/debit-notes/). Ako vam vrati novac, evidentirajte priznanicu od dobavljača na `Accounts payable`.

## Prebijanje sa saldom kupca

Kada je ista strana i kupac i dobavljač, a dogovorite se da međusobno prebijete ta dva salda, koristite unos u dnevnik:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Obaveze → dobavljač | 300.00 | |
| Potraživanja → kupac | | 300.00 |

## Planiranje plaćanja

`Reports` → `Aged Payables` prikazuje neplaćene račune po starosti. Na kartici `Purchase Invoices` sortirajte po koloni `Due date` ili `Days overdue`.

## Isplate koje stignu uvozom bankovnog izvoda

Ako plaćate preko internet bankarstva i uvozite izvod, isplata stiže nekategorisana. Kategorišite je na `Accounts payable` → dobavljač. Za dobavljače kojima redovno plaćate to može raditi [pravilo banke](/banking/bank-rules/).
