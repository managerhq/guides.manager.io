---
title: "Dobavljači"
description: "Dodajte preduzeća od kojih kupujete na odloženo plaćanje i pratite koliko dugujete svakom od njih."
sourceHash: "d66bb6988759"
---
Dobavljač je u Manageru neko ko vam šalje fakture koje plaćate kasnije. Za ono što plaćate odmah nije vam potrebna evidencija dobavljača: evidentirajte [isplatu](/banking/receipts-and-payments/) i upišite naziv.

Uključite tab `Suppliers` pomoću opcije `Customize`.

## Dodavanje dobavljača

Otvorite `Suppliers`, kliknite na `New Supplier`, popunite obrazac i kliknite na `Create`.

| Polje | Čemu služi |
|---|---|
| `Name` | Naziv dobavljača |
| `Code` | Nije obavezno. Možete ga kucati umesto naziva |
| `Credit limit` | Najveći iznos koji vam dobavljač dozvoljava da dugujete. Manager prikazuje koliko je još preostalo |
| `Currency` | Prikazuje se ako imate strane valute. Narudžbenice, fakture i knjižna zaduženja za tog dobavljača tada su u toj valuti |
| `Address` | Štampa se na narudžbenicama |
| `Email` | Koristi se kada narudžbenicu šaljete e-poštom |
| `Division` | Prikazuje se ako koristite ogranke |
| `Control account` | Prikazuje se ako ste kreirali prilagođene kontrolne račune za dobavljače |
| `Inactive` | Sakriva dobavljača iz lista |

Dobavljač koji ima transakcije ne može se obrisati, jer bi transakcije ostale bez svog dobavljača. Umesto toga označite `Inactive`. Neaktivni dobavljači ostaju na dnu liste `Suppliers`, prikazani bledo, i tu ih možete izmeniti i ponovo skinuti oznaku.

`Code` je koristan ne samo za brz unos: po njemu se razlikuju dva dobavljača istog naziva, ili dva odeljenja jednog preduzeća od kojih naručujete i koja ste otvorili kao zasebne dobavljače. Da biste o dobavljaču evidentirali bilo šta drugo, na primer kontakt osobu, dodajte [prilagođeno polje](/customize/custom-fields/).

## Čitanje liste

| Kolona | Značenje |
|---|---|
| `Accounts payable` | Koliko sada dugujete dobavljaču, u njegovoj valuti. Kliknite da vidite transakcije |
| `Status` | `Paid` kada je saldo nula, `Unpaid` kada vi dugujete njemu, `Overpaid` (to jest preplaćeno) kada on duguje vama |
| `Available credit` | `Credit limit` umanjen za `Accounts payable` |
| `Qty to receive` | Roba koju je dobavljač fakturisao, a koja još nije stigla. Naziv kolone na ekranu kaže „primljena“, ali je to količina koja tek treba da se primi |
| `Qty awaiting invoice` | Roba koja je stigla, a koju dobavljač još nije fakturisao |
| `Withholding tax payable` | Porez koji ste obustavili od isplata dobavljaču i koji još dugujete poreskoj upravi |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Koliko ima svakog od tih dokumenata. Kliknite da ih vidite |

Zbir kolone `Accounts payable` jednak je poziciji `Accounts payable` u vašem bilansu stanja.

## Kartice dobavljača i starosna struktura

| Izveštaj | Šta prikazuje |
|---|---|
| `Aged Payables` | Neplaćene fakture dobavljača prema tome koliko kasne. Koristite ga za planiranje plaćanja |
| `Supplier Summary` | Početno stanje, fakturisano, plaćeno i završni saldo za svakog dobavljača u periodu |
| `Supplier Statements (Unpaid Invoices)` | Neplaćene fakture jednog dobavljača |
| `Supplier Statements (Transactions)` | Sve transakcije sa jednim dobavljačem u periodu, za poređenje sa izvodom koji vam je on poslao |

Kartice dobavljača služe vama. Dobavljaču se retko šalju.

U izveštaju `Supplier Statements (Transactions)` dugovna i potražna strana gledaju se iz ugla onoga što dugujete: faktura je na potražnoj strani, jer povećava dug, a isplata na dugovnoj.

Na kartici je samo ono što je prošlo kroz konto `Accounts payable`. Fakture koju ste platili običnom isplatom na konto troškova tu nema, čak ni ako ste dobavljača izabrali u polju `Payee`.

## Kada vam dobavljači uopšte nisu potrebni

Ako svaku fakturu plaćate čim stigne, možete da preskočite `Suppliers` i `Purchase Invoices` i da svaku fakturu evidentirate kao isplatu na konto troškova. Gubite mogućnost da vidite koliko dugujete, jer nikada ništa i ne dugujete dugo.

Možete kombinovati oba načina: fakture za dobavljače koji vam daju odloženo plaćanje, obične isplate za prodavnicu, komunalije i sve što kupujete karticom. Imajte na umu da obična isplata ne troši avans ili preplatu koju imate kod dobavljača i da ne ulazi u istoriju tog dobavljača. Za to unesite ulaznu fakturu i platite je.

Koristite dobavljače i ulazne fakture kada:

- fakture plaćate neko vreme pošto ih primite,
- želite da troškovi budu uračunati u mesecu kome pripadaju, a ne u mesecu u kome plaćate,
- kupujete zalihe na odloženo plaćanje, ili
- vam treba spisak onoga što dugujete.
