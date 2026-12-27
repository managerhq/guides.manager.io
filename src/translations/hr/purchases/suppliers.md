---
title: "Dobavljači"
description: "Dodajte tvrtke od kojih kupujete na odgodu i pratite koliko kojoj dugujete."
sourceHash: "d66bb6988759"
---
Dobavljač je u Manageru netko tko vam šalje račune koje plaćate kasnije. Za ono što plaćate odmah ne treba vam zapis o dobavljaču: evidentirajte [isplatnicu](/banking/receipts-and-payments/) i upišite ime.

Karticu `Suppliers` uključite pomoću opcije `Customize`.

## Dodavanje dobavljača

Otvorite karticu `Suppliers`, kliknite `New Supplier`, ispunite obrazac i kliknite `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv dobavljača |
| `Code` | Nije obavezno. Možete je upisivati umjesto naziva |
| `Credit limit` | Najveći iznos koji vam dobavljač dopušta dugovati. Manager pokazuje koliko je još preostalo |
| `Currency` | Prikazuje se ako imate strane valute. Narudžbe, računi i knjižne note dobavljaču za tog dobavljača tada su u toj valuti |
| `Address` | Ispisuje se na narudžbama dobavljačima |
| `Email` | Koristi se kad narudžbu dobavljaču šaljete e-poštom |
| `Division` | Prikazuje se ako koristite odjele |
| `Control account` | Prikazuje se ako ste za dobavljače izradili vlastita sintetička konta |
| `Inactive` | Skriva dobavljača s popisa |

Dobavljača koji ima transakcije nije moguće izbrisati jer bi transakcije ostale bez dobavljača. Umjesto toga označite polje `Inactive`. Neaktivni dobavljači ostaju na dnu popisa na kartici `Suppliers`, izblijedjeli, i ondje ih možete urediti i ponovno ukloniti tu oznaku.

Polje `Code` ne služi samo bržem unosu: po njemu se razlikuju dva dobavljača istog naziva ili dva odjela nabave iste tvrtke koje ste unijeli kao zasebne dobavljače. Želite li o dobavljaču zabilježiti još nešto, na primjer kontakt-osobu, dodajte [prilagođeno polje](/customize/custom-fields/).

## Čitanje popisa

| Stupac | Značenje |
|---|---|
| `Accounts payable` | Koliko trenutačno dugujete dobavljaču, u njegovoj valuti. Kliknite za prikaz transakcija |
| `Status` | `Paid` kad je saldo nula, `Unpaid` kad vi dugujete dobavljaču, `Overpaid` kad on duguje vama |
| `Available credit` | `Credit limit` umanjen za `Accounts payable` |
| `Qty to receive` | Roba koju je dobavljač fakturirao, a još nije stigla |
| `Qty awaiting invoice` | Roba koja je stigla, a dobavljač je još nije fakturirao |
| `Withholding tax payable` | Porez koji ste obustavili od plaćanja dobavljaču i još ga dugujete poreznoj upravi |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Koliko ima kojih dokumenata. Kliknite da biste ih vidjeli |

Zbroj stupca `Accounts payable` jednak je stavci `Accounts payable` u vašoj bilanci.

## Izvodi i starosna struktura

| Izvještaj | Prikazuje |
|---|---|
| `Aged Payables` | Neplaćene račune dobavljača prema tome koliko kasne. Služi za planiranje plaćanja |
| `Supplier Summary` | Početno stanje, fakturirano, plaćeno i završno stanje za svakog dobavljača u razdoblju |
| `Supplier Statements (Unpaid Invoices)` | Neplaćene račune jednog dobavljača |
| `Supplier Statements (Transactions)` | Sve s jednim dobavljačem u razdoblju, za usporedbu s izvodom koji vam je on poslao |

Izvodi dobavljača služe vama. Dobavljaču se rijetko šalju.

U izvještaju `Supplier Statements (Transactions)` dugovna i potražna strana gledaju se sa stajališta onoga što dugujete: račun potražuje, jer povećava dug, a plaćanje duguje.

Na izvodu je samo ono što je prošlo kroz konto `Accounts payable`. Račun koji ste platili običnom isplatnicom na konto troškova nije na njemu, čak ni ako ste dobavljača odabrali u polju `Payee`.

## Kad vam dobavljači uopće ne trebaju

Ako svaki račun platite čim stigne, kartice `Suppliers` i `Purchase Invoices` možete preskočiti i svaki račun evidentirati kao isplatnicu na konto troškova. Gubite mogućnost da vidite koliko dugujete, jer nikad ništa ne dugujete dugo.

Oba načina možete kombinirati: ulazni računi za dobavljače koji vam daju odgodu plaćanja, a obične isplatnice za trgovinu, režije i sve što kupujete karticom. Imajte na umu da obična isplatnica ne troši predujam ni odobrenje koje imate kod dobavljača i da nije dio povijesti tog dobavljača. Za to unesite ulazni račun i platite ga.

Dobavljače i ulazne račune koristite kad:

- račune plaćate neko vrijeme nakon što ih primite,
- želite da se troškovi računaju u mjesecu kojem pripadaju, a ne u mjesecu plaćanja,
- kupujete zalihe na odgodu ili
- trebate popis onoga što dugujete.
