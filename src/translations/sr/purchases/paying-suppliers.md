---
title: "Plaćanje dobavljačima"
description: "Evidentirajte plaćanje faktura dobavljača, delimična plaćanja, avanse i prebijanje."
sourceHash: "f6985db32757"
---
Kada plaćate fakturu dobavljača, evidentirate isplatu na konto `Accounts payable`. Trošak je uračunat kada ste uneli ulaznu fakturu, pa isplata ne sme ponovo da ide na konto troškova.

## Brži način

1. Otvorite ulaznu fakturu dugmetom `View`.
2. Kliknite na `Copy to` → `New Payment`.
3. Manager popunjava dobavljača, konto, fakturu i preostali dug. Podesite `Date` i izaberite račun u polju `Paid from`.
4. Kliknite na `Create`.

## Duži način

Na novoj isplati:

1. `Payee`: `Supplier`, pa izaberite dobavljača.
2. U stavci, `Account`: `Accounts payable`. Zatim izaberite `Supplier`, pa `Invoice` ili ostavite `Automatic`.
3. Unesite iznos.

## Šta ona radi

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Obaveza (dobavljač) | 550.00 | |
| Gotovina i Gotovinski Ekvivalenti (račun u banci) | | 550.00 |

## Više faktura u jednoj isplati

Dodajte po jednu stavku za svaku fakturu, ili koristite jednu stavku u kojoj je `Invoice` ostavljeno na `Automatic`. Automatsko povezivanje radi isto kao kod kupaca: novac ide na neplaćene fakture dobavljača redom po roku plaćanja. Pravilo i primer koji možete isprobati naći ćete u vodiču [Naplata](/sales/getting-paid/).

Da biste platili sve što dugujete jednom dobavljaču, sa navedenom svakom fakturom: otvorite `Reports` → `Supplier Statements (Unpaid Invoices)`, prikažite karticu dobavljača i kliknite na `Copy to` → `New Payment`. Isplata ima po jednu stavku za svaku neplaćenu fakturu. Uklonite stavke koje ne plaćate, izaberite račun u polju `Paid from` i kliknite na `Create`.

## Delimična plaćanja

Unesite koliko ste platili. Na fakturi ostaje `Balance due` za ostatak.

## Plaćanje unapred

Neki dobavljači traže avans pre isporuke.

1. Evidentirajte isplatu na `Accounts payable` → dobavljač, bez fakture.
2. Status dobavljača postaje `Overpaid` (to znači „preplaćeno“): duguje vam robu ili novac.
3. Kada stigne njegova faktura i vi je unesete, avans se automatski primenjuje na nju.

Na avansu:

- Nemojte birati `Item`, čak ni kada je avans za zalihe. Još ništa nije kupljeno. Robu evidentira ulazna faktura.
- Polje `Tax Code` ostavite prazno, osim ako vaši poreski propisi sam avans smatraju oporezivim. Ako niste sigurni, pitajte svog računovođu.

Isti postupak odgovara i za depozit hotelu, avans komunalnom preduzeću ili depozit koji zakupac plaća zakupodavcu, pod uslovom da će vam dobavljač kasnije ispostaviti fakturu. Avans se može iskoristiti samo ulaznom fakturom. Obična isplata na konto troškova ostavlja ga da i dalje stoji neiskorišćen.

## Popusti za plaćanje pre roka

Dobavljač nudi 5% popusta ako platite u roku od 10 dana. Vi to prihvatite. Popust je sniženje cene i Manageru to treba reći, inače faktura ostaje neplaćena za tih 5%.

Faktura na 300.00 plus 10% poreza iznosi 330.00. Vi plaćate 313.50. Popust je 16.50.

**Pomoću knjižnog zaduženja.** Unesite [knjižno zaduženje](/purchases/debit-notes/) za dobavljača, sa fakturom izabranom u polju `Purchase Invoice`:

- Stavka: isti konto troškova kao na fakturi, ili poseban konto kao što je „Primljeni popusti“ ako želite da vidite koliko uštedite. `Unit price` 16.50, ista `Tax Code` i označena opcija `Amounts are tax inclusive`.

Saldo fakture pada na 313.50. Platite taj iznos.

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Obaveza (dobavljač) | 16.50 | |
| Konto troškova | | 15.00 |
| Porez za plaćanje | | 1.50 |

**Bez knjižnog zaduženja.** Stavite popust na samu isplatu, kao drugu stavku sa negativnim iznosom:

| Stavka | Konto | Poreska šifra | Iznos |
|---|---|---|--:|
| 1 | `Accounts payable` → dobavljač → faktura | | 330.00 |
| 2 | Konto troškova | 10% | −16.50 |

Isplata ukupno iznosi 313.50, faktura je plaćena u celosti, a knjiženja su ista.

Ako je faktura imala stavke sa različitim poreskim stopama, koristite po jednu stavku popusta za svaku stopu.

::: warning Da li popust smanjuje porez?
U većini zemalja popust za plaćanje pre roka snižava cenu, pa snižava i porez koji možete da odbijete, kao u primeru iznad. U nekima ne snižava. Tada u stavci popusta izostavite poresku šifru. Proverite pravilo koje važi kod vas.
:::

## Dobavljač vam odobri iznos

Ako dobavljač smanji ono što mu dugujete, unesite [knjižno zaduženje](/purchases/debit-notes/). Ako vam vrati novac, evidentirajte uplatu od dobavljača na konto `Accounts payable`.

## Prebijanje sa saldom kupca

Kada je ista strana i kupac i dobavljač i dogovorite se da prebijete ta dva salda, koristite nalog za knjiženje:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Obaveza → dobavljač | 300.00 | |
| Računi Potraživanja → kupac | | 300.00 |

## Planiranje plaćanja

`Reports` → `Aged Payables` prikazuje neplaćene fakture po starosti. Na tabu `Purchase Invoices` sortirajte po koloni `Due date` ili `Days overdue`.

## Isplate koje stignu uvozom izvoda iz banke

Ako plaćate preko elektronskog bankarstva i uvozite izvod, isplata stiže neraspoređena. Rasporedite je na `Accounts payable` → dobavljač. Za dobavljače kojima redovno plaćate to može da uradi [bankarsko pravilo](/banking/bank-rules/).
