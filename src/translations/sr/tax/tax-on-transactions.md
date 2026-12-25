---
title: "Porez na transakcijama"
description: "Stavljanje poreske šifre na red, iznosi sa porezom i bez poreza i po čemu se polje za potvrdu razlikuje od dokumenta do dokumenta."
sourceHash: "faf4d62d41a2"
---
Čim imate bar jednu [poresku šifru](/tax/tax-codes/), u redovima vaših transakcija pojavljuje se kolona `Tax Code`. Izaberite šifru u redu i Manager će obračunati porez za taj red.

## Sa porezom ili bez poreza

Cena može biti iskazana **pre** poreza („100 plus porez“) ili **sa** porezom („110 sa porezom“). Manageru saopštavate koju vrstu broja kucate.

<div data-widget="tax"></div>

Obračun za iznos od 110 po stopi od 10%:

| Kucate | Značenje | Porez | Neto | Ukupno |
|---|---|--:|--:|--:|
| 110, bez poreza | 110 pre poreza | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, sa porezom | 110 uključujući porez | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Porez se obračunava i zaokružuje u svakom redu.

## Polje za potvrdu se razlikuje od dokumenta do dokumenta

Ovo mnoge zbuni.

| Dokument | Iznosi se tretiraju kao | Da biste to promenili, označite |
|---|---|---|
| Ponude kupcima, porudžbine kupaca i izlazne fakture; knjižna odobrenja | **Bez** poreza | `Amounts are tax inclusive` |
| Ponude dobavljača, narudžbenice i ulazne fakture; knjižna zaduženja | **Bez** poreza | `Amounts are tax inclusive` |
| Potraživanja troškova | **Bez** poreza | `Amounts are tax inclusive` |
| Uplate i isplate | **Sa** porezom | `Amounts are tax exclusive` |
| Nalozi za knjiženje | **Sa** porezom, uvek | – |

Obrazloženje: faktura se obično sastavlja od cena pre poreza. Uplata ili isplata polazi od iznosa koji je zaista prošao kroz banku, a on sadrži porez.

Ako uvek radite na isti način, podesite polje za potvrdu u `Form Defaults` za taj tab.

::: warning Cene artikala se ne preračunavaju
Prodajna ili nabavna cena sačuvana na stavci zaliha ili artiklu van zaliha upisuje se takva kakva jeste. Označavanje ili poništavanje polja za potvrdu je ne preračunava. Odlučite da li cene vaših artikala sadrže porez i podesite polje za potvrdu u skladu sa tim.
:::

## Šta se knjiži

Neto iznos ide na konto u redu. Porez ide na konto poreske šifre, obično `Tax payable`.

Prodaja od 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja | 110.00 | |
| Prodaja - učinaka | | 100.00 |
| Porez za plaćanje | | 10.00 |

Kupovina od 100 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Popravke | 100.00 | |
| Porez za plaćanje | 10.00 | |
| Računi Obaveza | | 110.00 |

Posle obe transakcije `Tax payable` je na nuli: prikupili ste 10 i platili 10.

## Redovi u kojima ne treba koristiti poresku šifru

- **Plaćanje fakture.** Red uplate ili isplate na konto `Accounts receivable` ili `Accounts payable` nema poresku šifru. Porez je već obuhvaćen na fakturi.
- **Novac koji nije prodaja ni kupovina:** transferi, zajmovi, novac vlasnika, zarade.
- **Plaćanje poreskom organu.** To je isplata na konto `Tax payable` bez poreske šifre.
- **Kupovine kod kojih ne možete da odbijete porez.** Unesite pun iznos bez poreske šifre, tako da porez postane deo troška.

## Delimično privatni troškovi

Kada je deo kupovine namenjen privatnoj upotrebi vlasnika, porez na taj deo obično ne može da se odbije. Podelite kupovinu na dva reda: poslovni deo sa poreskom šifrom i privatni deo, zajedno sa njegovim porezom, bez poreske šifre i knjižen na vlasnika.

::: example Gorivo za 110 sa uključenim porezom od 10%, od čega je polovina privatna
Uneto na isplati, gde iznosi sadrže porez:

| Red | Konto | Iznos | Poreska šifra |
|---|---|--:|---|
| Poslovni deo | Troškovi vozila | 55.00 | GST 10% |
| Privatni deo | Račun kapitala vlasnika, kao lično podizanje | 55.00 | Nema |

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Troškovi vozila | 50.00 | |
| Porez za plaćanje | 5.00 | |
| Računi Kapitala (vlasnik) | 55.00 | |
| Gotovina i Gotovinski Ekvivalenti | | 110.00 |

Od 10 poreza odbija se samo 5, a poreski izveštaji prikazuju kupovinu od 50.
:::

Ista podela važi i na ulaznoj fakturi ili potraživanju troškova. Pitajte svog računovođu koliki je udeo dozvoljen.

## Porez na nalozima za knjiženje

Ako red naloga za knjiženje treba da se pojavi u poreskim izveštajima, dodelite mu poresku šifru. Iznos se tretira kao iznos sa porezom, a Manager iz njega izdvaja porez. Pomoću polja `For tax purposes, this is` navedite da li se red računa kao prodaja ili kao kupovina.

## Različite stope na jednom dokumentu

Svaki red ima svoju poresku šifru, pa jedna faktura može da sadrži redove sa opštom, sniženom i nultom stopom.

## Kolona poreza na odštampanim dokumentima

Označite `Show tax amount column` na dokumentu da bi se štampao porez za svaki red. Zbirovi za svaku poresku šifru štampaju se na dnu.

## Porez po gotovinskoj osnovi

Ako porez prijavljujete kada vam je plaćeno, a ne kada fakturišete, sve i dalje unosite na isti način. Na poreskim izveštajima izaberite `Cash basis` u polju `Accounting method`. Pogledajte [Poreski izveštaji](/tax/tax-reports/).
