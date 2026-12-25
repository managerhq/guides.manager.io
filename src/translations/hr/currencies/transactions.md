---
title: "Transakcije u stranoj valuti"
description: "Računi, uplatnice, isplatnice i prijenosi u stranoj valuti, uključujući plaćanje računa u stranoj valuti s bankovnog računa u domaćoj valuti."
sourceHash: "0b6732fe6993"
---
Unos transakcije u stranoj valuti jednak je unosu bilo koje druge, uz jedno ili dva dodatna polja. Koja se polja pojavljuju ovisi o valutama onoga što u transakciji sudjeluje.

## Ista valuta na obje strane

Kupac u eurima uplaćuje na vaš bankovni račun u eurima. Dobavljaču u eurima plaćate s tog računa.

Dokument je u eurima. Na vrhu se pojavljuje polje `Exchange rate`.

- Ostavite ga praznim i Manager će upisati posljednji tečaj iz vaše tablice `Exchange Rates` na datum dokumenta ili prije njega.
- Ili upišite stvarni tečaj.

Tečaj se sprema na dokument i ostaje uz njega. Kasnija promjena tablice ne mijenja spremljene dokumente.

Isto vrijedi za račune: izlazni račun kupcu u eurima glasi na eure i ima polje `Exchange rate`.

## Različite valute: polje za iznos u valuti

Često su dvije strane u različitim valutama. Kupac u eurima plati, a novac sjedne na vaš bankovni račun u dolarima kao dolari.

Kada konto u retku pripada nekome čija se valuta razlikuje od valute dokumenta, u tom se retku pojavljuje dodatno polje, označeno šifrom druge valute. Nazovimo ga **iznos u valuti**.

Tada unosite oba iznosa, a to su upravo podaci s vašeg bankovnog izvoda i s računa:

| Polje | Unesite |
|---|---|
| Iznos retka | Ono što je prošlo kroz bankovni račun, u valuti bankovnog računa |
| Iznos u valuti | Ono što se time podmiruje, u valuti kupca ili dobavljača |

Tečaj proizlazi iz ta dva iznosa. Nikada ga ne morate računati.

Polje se pojavljuje u recima za `Accounts receivable`, `Accounts payable`, `Employee clearing account`, analitička konta i bankovne račune.

### Primjer: račun u eurima naplaćen na račun u dolarima

Kupcu u eurima izdali ste račun na 1,000 EUR. Vaša banka odobrava vaš račun za 1,150 USD.

Na uplatnici:

- `Received in`: bankovni račun u USD.
- Redak: `Accounts receivable` → kupac → račun.
- Iznos: 1,150.00.
- Iznos u valuti (EUR): 1,000.00.

Račun je plaćen u cijelosti, u eurima. Vaš bankovni račun veći je za 1,150 dolara.

### Primjer: plaćanje dobavljaču u eurima s računa u dolarima

Račun dobavljača glasi na 2,000 EUR. Vaša banka tereti vaš račun za 2,240 USD.

Na isplatnici:

- `Paid from`: bankovni račun u USD.
- Redak: `Accounts payable` → dobavljač → račun.
- Iznos: 2,240.00.
- Iznos u valuti (EUR): 2,000.00.

### Primjer: kupac u domaćoj valuti uplaćuje na račun u stranoj valuti

Kupac u dolarima uplaćuje 500 USD po svojem računu na vaš račun u eurima, koji je odobren za 455 EUR.

- `Received in`: bankovni račun u EUR. Iznos: 455.00.
- Iznos u valuti (USD): 500.00.

### Ako iznos u valuti ostavite praznim

Manager preračunava prema tablici `Exchange Rates` na datum dokumenta. Rezultat će rijetko točno odgovarati računu, pa na njemu ostaje mali saldo. Iznos u valuti unesite kad god ga znate.

## Prijenosi između vlastitih računa

Na [prebacivanju novčanih sredstava](/banking/transfers/) između računa u različitim valutama uz polje `Received in` pojavljuje se drugo polje `Amount`. Unesite koliko je otišlo s jednog računa i koliko je stiglo na drugi.

| Računi | Unosite |
|---|---|
| Domaća valuta ↔ strana valuta | Oba iznosa. Tečaj proizlazi iz njih |
| Strana valuta ↔ druga strana valuta | Oba iznosa i `Exchange rate` za valutu računa terećenja, kako bi se prijenos mogao vrednovati u domaćoj valuti |

## Bankovne naknade i marža banke

Tečaj vaše banke obično je lošiji od tržišnog, a banka može zaračunati i naknadu. Evidentirajte ono što se stvarno dogodilo: iznos koji je doista stigao na vaš račun ili s njega otišao. Marža banke završava na kontu `Foreign exchange gains (losses)` bez ikakvog dodatnog posla. Zasebna naknada prikazana na izvodu zasebna je isplatnica ili drugi redak na istoj isplatnici, na konto bankovnih naknada.

## Temeljnice i potraživanja za troškove

Ta dva dokumenta imaju vlastito polje `Currency`. Odaberite stranu valutu i svi iznosi na dokumentu bit će u njoj, preračunati po vrijednosti u polju `Exchange rate` na dokumentu.

## Zalihe i osnovna sredstva kupljeni u stranoj valuti

Zalihe i osnovna sredstva uvijek se vode u domaćoj valuti. Ulazni račun u stranoj valuti preračunava se po vlastitom tečaju i ta vrijednost u domaćoj valuti postaje trošak nabave artikla ili sredstva. Poslije se ne revalorizira. Pobrinite se da tečaj na takvom računu bude točan jer on određuje vaš trošak nabave.

## Ispis računa u stranoj valuti s ukupnim iznosom u domaćoj valuti

Na izlaznom računu kupcu u stranoj valuti označite `Total amount in base currency` da bi se ukupni iznos ispisao i u vašoj valuti. Neka porezna tijela to zahtijevaju.
