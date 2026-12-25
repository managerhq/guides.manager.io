---
title: "Postavljanje valuta"
description: "Postavite domaću valutu, dodajte strane valute i unesite tečajeve."
sourceHash: "679d68fe80f9"
---
Postavke valuta nalaze se pod `Settings` → `Currencies`. Sastoje se od tri dijela: `Base Currency`, `Foreign Currencies` i `Exchange Rates`.

## Domaća valuta

Valuta u kojoj su vaše knjige i izvještaji. Obično je to valuta države u kojoj poslujete i plaćate porez.

Otvorite `Base Currency` i ispunite:

| Polje | Primjer |
|---|---|
| `Code` | USD |
| `Name` | Američki dolar |
| Simbol ispred iznosa | $ |
| Simbol iza iznosa | (prazno) |
| Decimalna mjesta | 2 |

::: warning Postavite je jednom
Domaću valutu odaberite prije nego što unesete transakcije i poslije je ne mijenjajte. Naknadnom promjenom šifre ili broja decimalnih mjesta ne preračunavaju se nikakvi iznosi.
:::

## Strane valute

Otvorite `Foreign Currencies` i kliknite `New Foreign Currency` za svaku valutu u kojoj poslujete. Polja su ista kao za domaću valutu.

Valutu označite kao `Inactive` kada je prestanete koristiti.

Dodavanjem prve strane valute nastaje konto `Foreign exchange gains (losses)`, a na bankovnim računima, kupcima, dobavljačima, zaposlenicima i analitičkim kontima pojavljuju se polja za valutu.

## Tečajevi

Otvorite `Exchange Rates` i kliknite `New Exchange Rate`.

| Polje | Što unijeti |
|---|---|
| `Date` | Datum od kojeg tečaj vrijedi |
| `Currency` | Strana valuta |
| `Exchange rate` | Koliko jedinica domaće valute vrijedi jedna jedinica strane valute |

Na obrascu piše, na primjer, `1 EUR = [ ] USD`. Ako tečaj imate izražen obrnuto, gumbom pokraj polja okrenite ga tako da piše `1 USD = [ ] EUR`.

### Kako se tečajevi koriste

- Tečaj vrijedi **od svojeg datuma do sljedećeg tečaja** koji unesete za tu valutu. Ne treba vam tečaj za svaki dan.
- Kada je dokumentu potreban tečaj, Manager uzima posljednji tečaj na datum dokumenta ili prije njega.
- Kada izvještaj vrednuje saldo u stranoj valuti, uzima posljednji tečaj na datum izvještaja ili prije njega.

### Koliko često unositi tečajeve

| Vaša situacija | Tečajeve unosite |
|---|---|
| Nekoliko transakcija u stranoj valuti godišnje | Na datum svake transakcije i na kraju godine |
| Redovito poslovanje s inozemstvom | Barem mjesečno, na kraju mjeseca |
| Salda bankovnih računa u stranoj valuti koja su važna za vaš rezultat | Kad god izrađujete izvještaje |

Uvijek unesite tečaj za **datum kraja godine**, kako bi bilanca salda u stranoj valuti vrednovala po zaključnom tečaju.

::: warning Tečaj koji nedostaje znači 1
Ako Manager za neku valutu ne pronađe nijedan tečaj, koristi 1: jedan euro računa se kao jedan dolar. Ništa vas na to ne upozorava. Ako saldo u stranoj valuti izgleda posve pogrešno, provjerite ima li ta valuta tečajeve.
:::

### Dohvaćanje tečajeva

Otvorite `Settings` → `Web Services` i uključite uslugu za tečajeve. Pokraj polja za tečaj tada se pojavljuje gumb za osvježavanje, koji dohvaća tečaj za taj datum.

### Provjera tečajeva na dokumentima

Svaki dokument čuva tečaj s kojim je spremljen. Popis `Exchange Rates` ima stupac `Transactions`, koji pokazuje koliko transakcija pada u razdoblje svakog tečaja. Kliknite ga da biste tečaj svake transakcije usporedili s tečajem u tablici i da biste ih skupno ažurirali ako ste tečajeve unijeli sa zakašnjenjem.

## Označite tko je i što je u stranoj valuti

Na svakome od sljedećeg odaberite valutu u polju `Currency`:

- [Bankovni i gotovinski računi](/banking/bank-accounts/)
- [Kupci](/sales/customers/)
- [Dobavljači](/purchases/suppliers/)
- [Zaposlenici](/payroll/employees/)
- [Analitička konta](/assets/special-accounts/)

Za domaću valutu ostavite ga praznim.

::: warning Valutu odaberite prije prve transakcije
Valutu kupca, dobavljača ili bankovnog računa postavite kada ga izrađujete. Ako je promijenite poslije, svaki postojeći iznos tog zapisa tumači se kao da je u novoj valuti.
:::

Kupcu kojem se računi izdaju u dvije valute potrebna su dva zapisa kupca, po jedan za svaku valutu.

## Početna stanja

Ako počinjete sa saldima u stranoj valuti, tečaj za svaku valutu unesite pod `Settings` → `Starting Balances` → `Exchange Rates`. Njime se preračunavaju početna stanja u stranoj valuti i on se koristi sve dok ne unesete tečaj s datumom. Pogledajte [Početna stanja](/accountants/starting-balances/).
