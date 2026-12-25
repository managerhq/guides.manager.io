---
title: "Transakcije u stranoj valuti"
description: "Fakture, uplate, isplate i prenosi u kojima učestvuje strana valuta, uključujući plaćanje strane fakture sa bankarskog računa u osnovnoj valuti."
sourceHash: "0b6732fe6993"
---
Transakcija u stranoj valuti unosi se isto kao i svaka druga, uz jedno ili dva dodatna polja. Koja će se polja pojaviti zavisi od valuta onoga što u transakciji učestvuje.

## Ista valuta na obe strane

Kupac u evrima uplaćuje na vaš bankarski račun u evrima. Dobavljaču u evrima plaća se sa tog računa.

Dokument je u evrima. Na vrhu se pojavljuje polje `Exchange rate`.

- Ostavite ga prazno i Manager će upisati najnoviji kurs iz vaše tabele `Exchange Rates` na datum dokumenta ili pre njega.
- Ili upišite stvarni kurs.

Kurs se čuva na dokumentu i ostaje uz njega. Kasnija promena tabele ne menja sačuvane dokumente.

Isto važi i za fakture: izlazna faktura kupcu u evrima je u evrima i ima polje `Exchange rate`.

## Različite valute: polje za iznos u valuti

Često su dve strane u različitim valutama. Kupac u evrima plaća, a novac leže na vaš dolarski bankarski račun u dolarima.

Kada konto na nekoj stavki pripada nekome čija se valuta razlikuje od valute dokumenta, na toj stavki se pojavljuje dodatno polje, označeno kodom te druge valute. Nazovimo ga **iznos u valuti**.

Tada unosite oba iznosa, a to su upravo podaci sa vašeg izvoda banke i sa fakture:

| Polje | Šta se unosi |
|---|---|
| Iznos stavke | Koliko je prošlo kroz bankarski račun, u valuti bankarskog računa |
| Iznos u valuti | Koliko se time izmiruje, u valuti kupca ili dobavljača |

Devizni kurs proizlazi iz ta dva iznosa. Nikada ne morate sami da ga računate.

Pojavljuje se na stavkama za `Accounts receivable`, `Accounts payable`, `Employee clearing account`, posebne račune i bankarske račune.

### Primer: faktura u evrima plaćena na dolarski račun

Kupcu u evrima fakturisali ste 1,000 EUR. Vaša banka vam odobrava 1,150 USD.

Na uplati:

- `Received in`: bankarski račun u USD.
- Stavka: `Accounts receivable` → kupac → faktura.
- Iznos: 1,150.00.
- Iznos u valuti (EUR): 1,000.00.

Faktura je plaćena u celosti, u evrima. Vaš bankarski račun je veći za 1,150 dolara.

### Primer: plaćanje dobavljaču u evrima sa dolarskog računa

Faktura dobavljača glasi na 2,000 EUR. Vaša banka vas zadužuje za 2,240 USD.

Na isplati:

- `Paid from`: bankarski račun u USD.
- Stavka: `Accounts payable` → dobavljač → faktura.
- Iznos: 2,240.00.
- Iznos u valuti (EUR): 2,000.00.

### Primer: kupac u osnovnoj valuti uplaćuje na devizni račun

Dolarski kupac uplaćuje 500 USD po svojoj fakturi na vaš račun u evrima, kome se odobrava 455 EUR.

- `Received in`: bankarski račun u EUR. Iznos: 455.00.
- Iznos u valuti (USD): 500.00.

### Ako iznos u valuti ostavite prazan

Manager preračunava po tabeli `Exchange Rates` na datum dokumenta. Rezultat će se retko tačno poklopiti sa fakturom, pa će na njoj ostati mali saldo. Unesite iznos u valuti kad god ga znate.

## Prenosi između sopstvenih računa

Na [internom transferu gotovine](/banking/transfers/) između računa u različitim valutama, pored polja `Received in` pojavljuje se drugo polje `Amount`. Unesite koliko je otišlo sa jednog računa i koliko je stiglo na drugi.

| Računi | Unosite |
|---|---|
| Osnovna valuta ↔ strana valuta | Oba iznosa. Kurs proizlazi iz njih |
| Strana valuta ↔ druga strana valuta | Oba iznosa i `Exchange rate` za valutu računa sa kog se plaća, kako bi prenos mogao da se vrednuje u osnovnoj valuti |

## Bankarske naknade i marža banke

Kurs vaše banke obično je nepovoljniji od tržišnog, a banka može da naplati i naknadu. Evidentirajte ono što se zaista dogodilo: iznos koji je stvarno stigao na vaš račun ili otišao sa njega. Marža banke završava na kontu `Foreign exchange gains (losses)` bez ikakvog dodatnog posla. Posebna naknada prikazana na izvodu je posebna isplata, ili druga stavka na istoj isplati, na konto bankarskih troškova.

## Nalozi za knjiženje i potraživanja troškova

Ova dva dokumenta imaju sopstveno polje `Currency`. Izaberite stranu valutu i svi iznosi na dokumentu biće u njoj, preračunati po vrednosti iz polja `Exchange rate` na dokumentu.

## Zalihe i stalna imovina kupljeni u stranoj valuti

Zalihe i stalna imovina uvek se vode u osnovnoj valuti. Ulazna faktura u stranoj valuti preračunava se po sopstvenom deviznom kursu, i ta vrednost u osnovnoj valuti postaje nabavna vrednost artikla. Kasnije se ne vrednuje ponovo. Postarajte se da devizni kurs na takvoj fakturi bude tačan, jer on određuje vašu nabavnu vrednost.

## Štampanje strane fakture sa ukupnim iznosom u osnovnoj valuti

Na izlaznoj fakturi stranom kupcu označite `Total amount in base currency` da biste ukupan iznos odštampali i u svojoj valuti. Neki poreski organi to zahtevaju.
