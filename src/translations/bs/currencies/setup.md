---
title: "Podešavanje valuta"
description: "Postavite osnovnu valutu, dodajte strane valute i unesite kurseve."
sourceHash: "679d68fe80f9"
---
Postavke valuta nalaze se na `Settings` → `Currencies`. Imaju tri dijela: `Base Currency`, `Foreign Currencies` i `Exchange Rates`.

## Osnovna valuta

Valuta u kojoj su vaše knjige i izvještaji. Obično je to valuta države u kojoj poslujete i plaćate porez.

Otvorite `Base Currency` i popunite:

| Polje | Primjer |
|---|---|
| `Code` | USD |
| `Name` | Američki dolar |
| Simbol ispred iznosa | $ |
| Simbol iza iznosa | (prazno) |
| Decimalna mjesta | 2 |

::: warning Postavite je jednom
Osnovnu valutu odaberite prije nego što počnete unositi transakcije i nakon toga je ne mijenjajte. Naknadna promjena šifre ili broja decimalnih mjesta ne preračunava nijedan iznos.
:::

## Strane valute

Otvorite `Foreign Currencies` i kliknite na `New Foreign Currency` za svaku valutu u kojoj poslujete. Polja su ista kao kod osnovne valute.

Kada neku valutu prestanete koristiti, označite je kao `Inactive`.

Dodavanjem prve strane valute nastaje konto `Foreign exchange gains (losses)`, a na bankovnim računima, kupcima, dobavljačima, zaposlenicima i posebnim računima pojavljuju se polja za valutu.

## Kursevi

Otvorite `Exchange Rates` i kliknite na `New Exchange Rate`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Datum od kojeg kurs važi |
| `Currency` | Strana valuta |
| `Exchange rate` | Koliko jedinica osnovne valute vrijedi jedna jedinica strane valute |

Na obrascu piše, na primjer, `1 EUR = [ ] USD`. Ako imate kurs izražen obrnuto, dugmetom pored polja okrenite ga tako da piše `1 USD = [ ] EUR`.

### Kako se kursevi koriste

- Kurs važi **od svog datuma do sljedećeg kursa** koji unesete za tu valutu. Ne treba vam kurs za svaki dan.
- Kada je nekom dokumentu potreban kurs, Manager uzima najnoviji na datum dokumenta ili prije njega.
- Kada izvještaj vrednuje saldo u stranoj valuti, uzima najnoviji kurs na datum izvještaja ili prije njega.

### Koliko često unositi kurseve

| Vaša situacija | Kurseve unosite |
|---|---|
| Nekoliko transakcija u stranoj valuti godišnje | Na datum svake transakcije i na kraju godine |
| Redovna trgovina s inostranstvom | Najmanje jednom mjesečno, na kraju mjeseca |
| Salda na deviznim bankovnim računima koja su bitna za vaš rezultat | Kad god izrađujete izvještaje |

Uvijek unesite kurs za **datum kraja godine**, kako bi bilans stanja salda u stranoj valuti vrednovao po zaključnom kursu.

::: warning Kurs koji nedostaje znači 1
Ako Manager za neku valutu ne nađe nijedan kurs, koristi 1: jedan euro računa se kao jedan dolar. Ništa vas na to ne upozorava. Ako neki saldo u stranoj valuti izgleda potpuno pogrešno, provjerite da li ta valuta ima kurseve.
:::

### Preuzimanje kurseva

Idite na `Settings` → `Web Services` i omogućite servis za kurseve. Pored polja za kurs tada se pojavljuje dugme za osvježavanje, koje preuzima kurs za taj datum.

### Provjera kurseva na dokumentima

Svaki dokument čuva kurs s kojim je sačuvan. Lista `Exchange Rates` ima kolonu `Transactions`, koja pokazuje koliko transakcija pada u period svakog kursa. Kliknite na nju da uporedite vlastiti kurs svake transakcije s kursom u tabeli i da ih zbirno ažurirate ako ste kurseve unijeli sa zakašnjenjem.

## Označite ko je i šta je u stranoj valuti

Na svakom od sljedećih zapisa odaberite valutu u polju `Currency`:

- [Bankovni i gotovinski računi](/banking/bank-accounts/)
- [Kupci](/sales/customers/)
- [Dobavljači](/purchases/suppliers/)
- [Zaposlenici](/payroll/employees/)
- [Posebni računi](/assets/special-accounts/)

Za osnovnu valutu ostavite ga praznim.

::: warning Odaberite valutu prije prve transakcije
Valutu kupca, dobavljača ili bankovnog računa postavite kada ga izrađujete. Ako je promijenite kasnije, svaki postojeći iznos za taj zapis tumači se kao da je u novoj valuti.
:::

Kupcu kojem se fakturiše u dvije valute trebaju dva zapisa kupca, po jedan za svaku valutu.

## Početna stanja

Ako počinjete sa saldima u stranoj valuti, unesite kurs za svaku valutu pod `Settings` → `Starting Balances` → `Exchange Rates`. Njime se preračunavaju početna stanja u stranoj valuti i taj se kurs koristi dok ne unesete kurs s datumom. Pogledajte [Početna stanja](/accountants/starting-balances/).
