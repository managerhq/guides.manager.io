---
title: "Podešavanje valuta"
description: "Postavite osnovnu valutu, dodajte strane valute i unesite devizne kurseve."
sourceHash: "679d68fe80f9"
---
Podešavanja valuta nalaze se u `Settings` → `Currencies`. Postoje tri dela: `Base Currency`, `Foreign Currencies` i `Exchange Rates`.

## Osnovna valuta

Valuta u kojoj su vaše knjige i izveštaji. Obično je to valuta zemlje u kojoj poslujete i plaćate porez.

Otvorite `Base Currency` i popunite:

| Polje | Primer |
|---|---|
| `Code` | USD |
| `Name` | Američki dolar |
| Simbol ispred iznosa | $ |
| Simbol iza iznosa | (prazno) |
| Broj decimala | 2 |

::: warning Postavite je jednom
Izaberite osnovnu valutu pre nego što počnete da unosite transakcije i posle je ne menjajte. Naknadna promena koda ili broja decimala ne preračunava nijedan iznos.
:::

## Strane valute

Otvorite `Foreign Currencies` i kliknite na `New Foreign Currency` za svaku valutu u kojoj poslujete. Polja su ista kao za osnovnu valutu.

Kada prestanete da koristite neku valutu, označite za nju polje `Inactive`.

Dodavanjem prve strane valute nastaje konto `Foreign exchange gains (losses)`, a na bankarskim računima, kupcima, dobavljačima, zaposlenima i posebnim računima pojavljuju se polja za valutu.

## Devizni kursevi

Otvorite `Exchange Rates` i kliknite na `New Exchange Rate`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Datum od kog kurs važi |
| `Currency` | Strana valuta |
| `Exchange rate` | Koliko jedinica osnovne valute vredi jedna jedinica strane valute |

Na obrascu piše, na primer, `1 EUR = [ ] USD`. Ako imate kurs izražen obrnuto, upotrebite dugme pored polja da ga okrenete, tako da piše `1 USD = [ ] EUR`.

### Kako se kursevi koriste

- Kurs važi **od svog datuma do sledećeg kursa** koji unesete za tu valutu. Nije vam potreban kurs za svaki dan.
- Kada je dokumentu potreban kurs, Manager uzima najnoviji kurs na datum dokumenta ili pre njega.
- Kada izveštaj vrednuje saldo u stranoj valuti, uzima najnoviji kurs na datum izveštaja ili pre njega.

### Koliko često unositi kurseve

| Vaša situacija | Unosite kurseve |
|---|---|
| Nekoliko transakcija u stranoj valuti godišnje | Na datum svake transakcije i na kraju godine |
| Redovno poslovanje sa inostranstvom | Najmanje jednom mesečno, na kraju meseca |
| Salda na deviznim računima koja su važna za vaš rezultat | Kad god pravite izveštaje |

Uvek unesite kurs za **poslednji dan poslovne godine**, kako bi bilans stanja salda u stranoj valuti vrednovao po zaključnom kursu.

::: warning Kurs koji nedostaje znači 1
Ako Manager za neku valutu ne nađe nijedan kurs, koristi 1: jedan evro se računa kao jedan dolar. Ništa vas na to ne upozorava. Ako neki saldo u stranoj valuti izgleda potpuno pogrešno, proverite da li ta valuta ima devizne kurseve.
:::

### Preuzimanje kurseva

Idite na `Settings` → `Web Services` i uključite servis za devizne kurseve. Pored polja za devizni kurs tada se pojavljuje dugme za osvežavanje, koje preuzima kurs za taj datum.

### Provera kurseva na dokumentima

Svaki dokument čuva kurs sa kojim je sačuvan. Spisak `Exchange Rates` ima kolonu `Transactions`, koja pokazuje koliko transakcija pada u period svakog kursa. Kliknite na nju da biste uporedili sopstveni kurs svake transakcije sa kursom iz tabele i da biste ih zbirno ažurirali ako ste kurseve uneli sa zakašnjenjem.

## Označite ko je i šta je u stranoj valuti

Na svakom od sledećih zapisa izaberite valutu u polju `Currency`:

- [Bankarski i gotovinski računi](/banking/bank-accounts/)
- [Kupci](/sales/customers/)
- [Dobavljači](/purchases/suppliers/)
- [Zaposleni](/payroll/employees/)
- [Posebni računi](/assets/special-accounts/)

Ostavite ga prazno za osnovnu valutu.

::: warning Izaberite valutu pre prve transakcije
Valutu kupca, dobavljača ili bankarskog računa postavite kada ga pravite. Naknadnom promenom svaki postojeći iznos za taj zapis tumači se kao da je u novoj valuti.
:::

Kupcu kome se fakturiše u dve valute potrebna su dva zapisa kupca, po jedan za svaku valutu.

## Početna stanja

Ako počinjete sa saldima u stranoj valuti, unesite kurs za svaku valutu u `Settings` → `Starting Balances` → `Exchange Rates`. On preračunava početna stanja u stranoj valuti i koristi se sve dok ne unesete kurs sa datumom. Pogledajte [Početna stanja](/accountants/starting-balances/).
