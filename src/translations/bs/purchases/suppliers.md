---
title: "Dobavljači"
description: "Dodajte firme od kojih kupujete na odgodu plaćanja i pratite koliko kojoj dugujete."
sourceHash: "d66bb6988759"
---
Dobavljač je u Manager neko ko vam šalje račune koje plaćate kasnije. Za ono što plaćate odmah ne treba vam zapis o dobavljaču: evidentirajte [isplatu](/banking/receipts-and-payments/) i upišite naziv.

Uključite karticu `Suppliers` preko opcije `Customize`.

## Dodavanje dobavljača

Otvorite `Suppliers`, kliknite `New Supplier`, popunite obrazac i kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv dobavljača |
| `Code` | Nije obavezno. Možete je ukucati umjesto naziva |
| `Credit limit` | Najveći iznos koji vam dobavljač dopušta da dugujete. Manager pokazuje koliko je još preostalo |
| `Currency` | Prikazuje se ako imate strane valute. Narudžbenice, računi i knjižna terećenja za tog dobavljača tada su u toj valuti |
| `Address` | Štampa se na narudžbenicama |
| `Email` | Koristi se kada narudžbenicu šaljete emailom |
| `Division` | Prikazuje se ako koristite divizije |
| `Control account` | Prikazuje se ako ste izradili vlastite kontrolne račune za dobavljače |
| `Inactive` | Sakriva dobavljača iz lista |

Dobavljač koji ima transakcije ne može se obrisati, jer bi transakcije ostale bez dobavljača. Umjesto toga označite `Inactive`. Neaktivni dobavljači ostaju na dnu liste `Suppliers`, izblijedjeli, i tu ih možete urediti i ponovo skinuti oznaku.

`Code` ne služi samo za brz unos: po njoj se razlikuju dva dobavljača istog naziva ili dva odjela nabavke iste firme koja ste unijeli kao zasebne dobavljače. Da o dobavljaču zabilježite bilo šta drugo, na primjer kontakt osobu, dodajte [dodatno polje](/customize/custom-fields/).

## Čitanje liste

| Kolona | Značenje |
|---|---|
| `Accounts payable` | Koliko sada dugujete dobavljaču, u njegovoj valuti. Kliknite da vidite transakcije |
| `Status` | `Paid` kada je saldo nula, `Unpaid` kada vi dugujete dobavljaču, `Overpaid` kada dobavljač duguje vama |
| `Available credit` | `Credit limit` umanjen za `Accounts payable` |
| `Qty to receive` | Roba koju je dobavljač fakturisao, a koja još nije stigla |
| `Qty awaiting invoice` | Roba koja je stigla, a koju dobavljač još nije fakturisao |
| `Withholding tax payable` | Porez koji ste obustavili od isplata dobavljaču i još ga dugujete poreznoj upravi |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` (isplate) | Koliko ima svakog od tih dokumenata. Kliknite da ih vidite |

Zbir kolone `Accounts payable` jednak je stavci `Accounts payable` u vašem bilansu stanja.

## Izvodi i starosna struktura

| Izvještaj | Prikazuje |
|---|---|
| `Aged Payables` | Neplaćene račune dobavljača prema tome koliko kasne. Koristite ga za planiranje plaćanja |
| `Supplier Summary` | Početno stanje, fakturisano, plaćeno i završno stanje za svakog dobavljača u periodu |
| `Supplier Statements (Unpaid Invoices)` | Neplaćene račune jednog dobavljača |
| `Supplier Statements (Transactions)` | Sve s jednim dobavljačem u periodu, za poređenje s izvodom koji vam je poslao |

Izvodi dobavljača, koje Manager na ekranu zove „izjave dobavljača“, služe vama. Rijetko se šalju dobavljaču.

U izvještaju `Supplier Statements (Transactions)` dugovna i potražna strana prikazane su sa stanovišta onoga što dugujete: račun je na potražnoj strani, jer povećava dug, a isplata na dugovnoj.

U izvodu je samo ono što je prošlo kroz `Accounts payable`. Račun koji ste platili običnom isplatom na konto rashoda nije u njemu, čak ni ako ste dobavljača izabrali u polju `Payee`.

## Kada vam dobavljači uopšte ne trebaju

Ako svaki račun platite čim stigne, možete preskočiti `Suppliers` i `Purchase Invoices` i svaki račun evidentirati kao isplatu na konto rashoda. Gubite mogućnost da vidite koliko dugujete, jer nikada ništa i ne dugujete dugo.

Možete kombinovati oba načina: računi nabavke za dobavljače koji vam daju odgodu plaćanja, obične isplate za prodavnicu, komunalije i sve što kupite karticom. Imajte na umu da obična isplata ne troši avans ni preplatu koju imate kod dobavljača i da ne ulazi u historiju tog dobavljača. Za to unesite račun nabavke i platite ga.

Koristite dobavljače i račune nabavke kada:

- račune plaćate neko vrijeme nakon što ih primite,
- želite da troškovi budu uračunati u mjesec kojem pripadaju, a ne u mjesec u kojem plaćate,
- kupujete zalihe na odgodu plaćanja, ili
- trebate listu onoga što dugujete.
