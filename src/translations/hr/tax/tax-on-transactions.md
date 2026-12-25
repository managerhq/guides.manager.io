---
title: "Porez na transakcijama"
description: "Stavljanje porezne stope u redak, iznosi s porezom i bez poreza te po čemu se potvrdni okvir razlikuje od dokumenta do dokumenta."
sourceHash: "faf4d62d41a2"
---
Čim imate barem jednu [poreznu stopu](/tax/tax-codes/), u recima vaših transakcija pojavljuje se stupac `Tax Code`. Odaberite poreznu stopu u retku i Manager će izračunati porez za taj redak.

## S porezom ili bez poreza

Cijena se može iskazati **prije** poreza („100 plus porez”) ili **s** porezom („110 s porezom”). Manageru kažete koju vrstu broja upisujete.

<div data-widget="tax"></div>

Izračun za iznos od 110 uz 10%:

| Upisujete | Značenje | Porez | Neto | Ukupno |
|---|---|--:|--:|--:|
| 110, bez poreza | 110 prije poreza | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, s porezom | 110 s uključenim porezom | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Porez se računa i zaokružuje u svakom retku.

## Potvrdni okvir razlikuje se od dokumenta do dokumenta

Na ovome se mnogi spotaknu.

| Dokument | Iznosi se smatraju | Za promjenu označite |
|---|---|---|
| Ponude, narudžbe kupaca i izlazni računi; odobrenja | Iznosima **bez** poreza | `Amounts are tax inclusive` |
| Ponude za kupnju, narudžbe dobavljačima i ulazni računi; knjižne note dobavljaču | Iznosima **bez** poreza | `Amounts are tax inclusive` |
| Potraživanja za troškove | Iznosima **bez** poreza | `Amounts are tax inclusive` |
| Uplatnice i isplatnice | Iznosima **s** porezom | `Amounts are tax exclusive` |
| Temeljnice | Iznosima **s** porezom, uvijek | – |

Objašnjenje: račun se obično sastavlja od cijena prije poreza. Uplatnica ili isplatnica polazi od iznosa koji je stvarno prošao kroz banku, a on uključuje porez.

Ako uvijek radite na isti način, postavite potvrdni okvir u `Form Defaults` za tu karticu.

::: warning Cijene artikala se ne preračunavaju
Prodajna ili nabavna cijena spremljena na artiklu ili stavci izvan inventara upisuje se onakva kakva jest. Označavanje ili poništavanje potvrdnog okvira ne preračunava je. Odlučite uključuju li cijene vaših artikala porez i u skladu s tim postavite potvrdni okvir.
:::

## Što se knjiži

Neto iznos ide na konto naveden u retku. Porez ide na konto porezne stope, obično `Tax payable`.

Prodaja od 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca | 110.00 | |
| Prodaja | | 100.00 |
| Obveze za porez na dodanu vrijednost | | 10.00 |

Nabava od 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Popravci | 100.00 | |
| Obveze za porez na dodanu vrijednost | 10.00 | |
| Obveze prema dobavljačima | | 110.00 |

Nakon obje transakcije `Tax payable` je na nuli: prikupili ste 10 i platili 10.

## Retci na kojima ne treba koristiti poreznu stopu

- **Plaćanje računa.** Redak uplatnice ili isplatnice na `Accounts receivable` ili `Accounts payable` nema poreznu stopu. Porez je riješen na računu.
- **Novac koji nije prodaja ni nabava:** prijenosi, zajmovi, novac vlasnika, plaće.
- **Plaćanje poreznoj upravi.** To je isplatnica na `Tax payable` bez porezne stope.
- **Nabava kod koje ne smijete odbiti porez.** Unesite puni iznos bez porezne stope, tako da porez postane dio troška.

## Djelomično privatni troškovi

Kad je dio nabave za privatnu upotrebu vlasnika, porez na taj dio obično se ne može odbiti. Podijelite nabavu na dva retka: poslovni dio s poreznom stopom i privatni dio, zajedno s njegovim porezom, bez porezne stope i proknjižen na vlasnika.

::: example Gorivo za 110 s uključenim porezom od 10%, pola privatno
Uneseno na isplatnici, gdje iznosi uključuju porez:

| Redak | Konto | Iznos | Porezna stopa |
|---|---|--:|---|
| Poslovni dio | Troškovi motornog vozila | 55.00 | GST 10% |
| Privatni dio | Kapitalni račun vlasnika, kao isplata vlasniku | 55.00 | Nijedna |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Troškovi motornog vozila | 50.00 | |
| Obveze za porez na dodanu vrijednost | 5.00 | |
| Kapitalni računi (vlasnik) | 55.00 | |
| Novac i novčani ekvivalenti | | 110.00 |

Od 10 poreza odbija se samo 5, a porezni izvještaji prikazuju nabavu od 50.
:::

Ista podjela vrijedi i na ulaznom računu ili potraživanju za troškove. Pitajte svog računovođu koliki je udio dopušten.

## Porez na temeljnicama

Ako se redak temeljnice treba pojaviti u poreznim izvještajima, dodijelite mu poreznu stopu. Iznos se smatra iznosom s porezom i Manager iz njega izdvaja porez. Poljem `For tax purposes, this is` određujete računa li se kao prodaja ili kao nabava.

## Različite stope na jednom dokumentu

Svaki redak ima vlastitu poreznu stopu, pa na jednom računu mogu biti retci sa standardnom, sniženom i nultom stopom.

## Stupac poreza na ispisanim dokumentima

Na dokumentu označite `Show tax amount column` da se ispiše porez za svaki redak. Zbrojevi za svaku poreznu stopu ispisuju se na dnu.

## Porez prema naplaćenim naknadama

Ako porez prijavljujete kad vam je plaćeno, a ne kad izdate račun, sve i dalje unosite na isti način. Na poreznim izvještajima u polju `Accounting method` odaberite `Cash basis`. Pogledajte [Porezni izvještaji](/tax/tax-reports/).
