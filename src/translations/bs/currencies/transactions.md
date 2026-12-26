---
title: "Transakcije u stranoj valuti"
description: "Fakture, priznanice, isplate i prijenosi u kojima učestvuje strana valuta, uključujući plaćanje fakture u stranoj valuti s bankovnog računa u osnovnoj valuti."
sourceHash: "0b6732fe6993"
---
Transakcija u stranoj valuti unosi se isto kao i svaka druga, uz jedno ili dva dodatna polja. Koja će se polja pojaviti zavisi od valuta onoga što u transakciji učestvuje.

## Ista valuta na obje strane

Kupac u eurima uplaćuje na vaš bankovni račun u eurima. Dobavljaču u eurima plaća se s tog računa.

Dokument je u eurima. Na vrhu se pojavljuje polje `Exchange rate`.

- Ostavite ga praznim i Manager će upisati najnoviji kurs iz vaše tabele `Exchange Rates` na datum dokumenta ili prije njega.
- Ili upišite stvarni kurs.

Kurs se čuva na dokumentu i ostaje uz njega. Kasnija promjena tabele ne mijenja sačuvane dokumente.

Isto važi i za fakture: prodajna faktura za kupca u eurima je u eurima i ima polje `Exchange rate`.

## Različite valute: polje za iznos u valuti

Često su dvije strane u različitim valutama. Kupac u eurima plaća, a novac stiže na vaš bankovni račun u dolarima kao dolari.

Kada konto nekog reda pripada nekome čija se valuta razlikuje od valute dokumenta, u tom redu se pojavljuje dodatno polje, označeno šifrom druge valute. Nazovimo ga **iznos u valuti**.

Tada unosite oba iznosa, a to su upravo podaci s vašeg bankovnog izvoda i s fakture:

| Polje | Unesite |
|---|---|
| Iznos reda | Šta je prošlo kroz bankovni račun, u valuti bankovnog računa |
| Iznos u valuti | Šta se time izmiruje, u valuti kupca ili dobavljača |

Kurs proizlazi iz ta dva iznosa. Nikada ga ne morate sami računati.

Polje se pojavljuje u redovima na `Accounts receivable`, `Accounts payable`, `Employee clearing account`, posebne račune i bankovne račune.

### Primjer: faktura u eurima plaćena na račun u dolarima

Kupcu u eurima fakturisali ste 1,000 EUR. Vaša banka vam odobrava 1,150 USD.

Na priznanici:

- `Received in`: bankovni račun u USD.
- Red: `Accounts receivable` → kupac → faktura.
- Iznos: 1,150.00.
- Iznos u valuti (EUR): 1,000.00.

Faktura je plaćena u cijelosti, u eurima. Vaš bankovni račun veći je za 1,150 dolara.

### Primjer: plaćanje dobavljaču u eurima s računa u dolarima

Faktura dobavljača glasi na 2,000 EUR. Vaša banka vam tereti 2,240 USD.

Na isplati:

- `Paid from`: bankovni račun u USD.
- Red: `Accounts payable` → dobavljač → račun.
- Iznos: 2,240.00.
- Iznos u valuti (EUR): 2,000.00.

### Primjer: kupac u osnovnoj valuti uplaćuje na devizni račun

Kupac u dolarima uplaćuje 500 USD po svojoj fakturi na vaš račun u eurima, kojem se odobrava 455 EUR.

- `Received in`: bankovni račun u EUR. Iznos: 455.00.
- Iznos u valuti (USD): 500.00.

### Ako iznos u valuti ostavite praznim

Manager preračunava pomoću tabele `Exchange Rates` na datum dokumenta. Rezultat će se rijetko tačno poklopiti s fakturom, pa će na njoj ostati mali saldo. Iznos u valuti unesite kad god ga znate.

## Prijenosi između vlastitih računa

Na [prijenosu između računa](/banking/transfers/) u različitim valutama pored polja `Received in` pojavljuje se drugo polje `Amount`. Unesite koliko je otišlo s jednog računa i koliko je stiglo na drugi.

| Računi | Unosite |
|---|---|
| Osnovna valuta ↔ strana valuta | Oba iznosa. Kurs proizlazi iz njih |
| Strana valuta ↔ druga strana valuta | Oba iznosa i `Exchange rate` za valutu računa s kojeg se plaća, kako bi se prijenos mogao vrednovati u osnovnoj valuti |

## Bankarske naknade i marža banke

Kurs vaše banke obično je lošiji od tržišnog, a banka može naplatiti i naknadu. Evidentirajte ono što se stvarno dogodilo: iznos koji je zaista stigao na vaš račun ili s njega otišao. Marža banke završava na kontu `Foreign exchange gains (losses)` bez ikakvog dodatnog posla. Posebna naknada prikazana na izvodu posebna je isplata, ili drugi red na istoj isplati, na konto bankarskih provizija.

## Unosi u dnevnik i zahtjevi za nadoknadu troškova

Ova dva dokumenta imaju vlastito polje `Currency`. Odaberite stranu valutu i svi iznosi na dokumentu bit će u njoj, preračunati po kursu u polju `Exchange rate` tog dokumenta.

## Zalihe i stalna sredstva kupljeni u stranoj valuti

Zalihe i stalna sredstva uvijek se vode u osnovnoj valuti. Račun nabavke u stranoj valuti preračunava se po vlastitom kursu i ta vrijednost u osnovnoj valuti postaje nabavna vrijednost artikla. Kasnije se ne revalorizira. Pobrinite se da kurs na takvom računu bude ispravan, jer on određuje vašu nabavnu vrijednost.

## Štampanje fakture u stranoj valuti s ukupnim iznosom u osnovnoj valuti

Na prodajnoj fakturi za kupca u stranoj valuti označite `Total amount in base currency` da se ukupan iznos odštampa i u vašoj valuti. Neke porezne uprave to zahtijevaju.
