---
title: "Porez na transakcijama"
description: "Stavljanje šifre poreza na red, iznosi s porezom i bez poreza te gdje se polje za potvrdu razlikuje od dokumenta do dokumenta."
sourceHash: "faf4d62d41a2"
---
Čim imate barem jednu [šifru poreza](/tax/tax-codes/), na redovima vaših transakcija pojavljuje se kolona `Tax Code`. Odaberite šifru na redu i Manager izračunava porez za taj red.

## S porezom ili bez poreza

Cijena se može iskazati **prije** poreza („100 plus porez“) ili **s porezom** („110 s porezom“). Manageru kažete koju vrstu broja kucate.

<div data-widget="tax"></div>

Obračun za iznos od 110 po stopi od 10%:

| Kucate | Značenje | Porez | Neto | Ukupno |
|---|---|--:|--:|--:|
| 110, bez poreza | 110 prije poreza | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, s porezom | 110 uključujući porez | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Porez se obračunava i zaokružuje na svakom redu.

## Polje za potvrdu razlikuje se na različitim dokumentima

Na ovome se često pogriješi.

| Dokument | Iznosi se tretiraju kao | Da to promijenite, označite |
|---|---|---|
| Prodajne ponude, narudžbe i fakture; knjižna odobrenja | **Bez** poreza | `Amounts are tax inclusive` |
| Ponude za kupovinu, narudžbenice i računi nabavke; knjižna terećenja | **Bez** poreza | `Amounts are tax inclusive` |
| Zahtjevi za nadoknadu troškova | **Bez** poreza | `Amounts are tax inclusive` |
| Priznanice i isplate | **S** porezom | `Amounts are tax exclusive` |
| Unosi u dnevnik | **S** porezom, uvijek | – |

Obrazloženje: faktura se obično sastavlja od cijena prije poreza. Priznanica ili isplata polazi od iznosa koji je stvarno prošao kroz banku, a on uključuje porez.

Ako uvijek radite na isti način, postavite polje za potvrdu u `Form Defaults` za tu karticu.

::: warning Cijene artikala se ne preračunavaju
Prodajna ili nabavna cijena sačuvana na artiklu na zalihi ili stavci izvan inventara upisuje se onakva kakva jeste. Označavanje polja za potvrdu ili uklanjanje oznake ne preračunava je. Odlučite da li cijene vaših artikala uključuju porez i u skladu s tim postavite polje za potvrdu.
:::

## Šta se knjiži

Neto iznos ide na konto naveden na redu. Porez ide na konto šifre poreza, obično `Tax payable`.

Prodaja od 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja | 110.00 | |
| Prodaja | | 100.00 |
| Obaveza za porez | | 10.00 |

Nabavka od 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Popravke | 100.00 | |
| Obaveza za porez | 10.00 | |
| Obaveze | | 110.00 |

Nakon obje transakcije `Tax payable` je na nuli: prikupili ste 10 i platili 10.

## Redovi na kojima ne treba koristiti šifru poreza

- **Plaćanje fakture.** Red priznanice ili isplate na `Accounts receivable` ili `Accounts payable` nema šifru poreza. Porez je riješen na fakturi.
- **Novac koji nije prodaja ni nabavka:** prijenosi, krediti, novac vlasnika, plate.
- **Plaćanje poreznoj upravi.** To je isplata na `Tax payable` bez šifre poreza.
- **Nabavke kod kojih ne možete odbiti porez.** Unesite puni iznos bez šifre poreza, tako da porez postane dio troška.

## Djelimično privatni troškovi

Kada je dio nabavke namijenjen privatnoj upotrebi vlasnika, porez na taj dio obično se ne može odbiti. Podijelite nabavku na dva reda: poslovni dio sa šifrom poreza i privatni dio, zajedno s njegovim porezom, bez šifre poreza i knjižen na vlasnika.

::: example Gorivo za 110 s uključenih 10% poreza, od čega je pola privatno
Uneseno na isplati, gdje iznosi uključuju porez:

| Red | Konto | Iznos | Šifra poreza |
|---|---|--:|---|
| Poslovni dio | Troškovi motornih vozila | 55.00 | GST 10% |
| Privatni dio | Konto kapitala vlasnika (u Manageru „Kapitalni troškovi“), kao povlačenje | 55.00 | Bez šifre |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Troškovi motornih vozila | 50.00 | |
| Obaveza za porez | 5.00 | |
| Kapitalni troškovi (vlasnik) | 55.00 | |
| Novac i novčani ekvivalenti | | 110.00 |

Od 10 poreza odbija se samo 5, a porezni izvještaji prikazuju nabavku od 50.
:::

Ista podjela radi i na računu nabavke ili zahtjevu za nadoknadu troškova. Pitajte svog računovođu koji je udio dozvoljen.

## Porez na unosima u dnevnik

Ako se red unosa u dnevnik treba pojaviti u poreznim izvještajima, dajte mu šifru poreza. Iznos se tretira kao iznos s porezom, a Manager iz njega izdvaja porez. Pomoću `For tax purposes, this is` navedite da li se računa kao prodaja ili kao nabavka.

## Različite stope na jednom dokumentu

Svaki red ima vlastitu šifru poreza, pa jedna faktura može kombinovati redove sa standardnom, sniženom i nultom stopom.

## Kolona poreza na odštampanim dokumentima

Označite `Show tax amount column` na dokumentu da se štampa porez za svaki red. Zbirovi za svaku šifru poreza štampaju se na dnu.

## Porez po gotovinskoj osnovi

Ako porez prijavljujete kada vam je plaćeno, a ne kada fakturišete, sve i dalje unosite na isti način. Na poreznim izvještajima kao `Accounting method` odaberite `Cash basis` (gotovinska osnova). Pogledajte [Porezni izvještaji](/tax/tax-reports/).
