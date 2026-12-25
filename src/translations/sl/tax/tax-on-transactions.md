---
title: "Davek na transakcijah"
description: "Določanje davčne kode vrstici, zneski z vključenim davkom in brez njega ter razlike v potrditvenem polju med dokumenti."
sourceHash: "faf4d62d41a2"
---
Ko imate vsaj eno [davčno kodo](/tax/tax-codes/), se v vrsticah vaših transakcij prikaže stolpec `Tax Code`. V vrstici izberite kodo in Manager izračuna davek za to vrstico.

## Z vključenim davkom ali brez njega

Cena je lahko navedena **pred** davkom (»100 plus davek«) ali **z vključenim** davkom (»110 z davkom«). Managerju poveste, katero vrsto številke vpisujete.

<div data-widget="tax"></div>

Izračun za znesek 110 po stopnji 10 %:

| Vpišete | Pomen | Davek | Neto | Skupaj |
|---|---|--:|--:|--:|
| 110, brez davka | 110 pred davkom | 110 × 10 % = 11.00 | 110.00 | 121.00 |
| 110, z vključenim davkom | 110 z davkom | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Davek se izračuna in zaokroži v vsaki vrstici.

## Potrditveno polje je na različnih dokumentih različno

Tukaj se ljudje pogosto zmotijo.

| Dokument | Zneski se obravnavajo kot | Če želite to spremeniti, označite |
|---|---|---|
| Prodajne ponudbe, naročila in izdani računi; dobropisi | **Brez** davka | `Amounts are tax inclusive` |
| Ponudbe za nakup, naročilnice in prejeti računi; bremepisi | **Brez** davka | `Amounts are tax inclusive` |
| Zahtevki za povračilo stroškov (v Managerju »plačani izdatki«) | **Brez** davka | `Amounts are tax inclusive` |
| Prejemi in plačila | **Z vključenim** davkom | `Amounts are tax exclusive` |
| Temeljnice | **Z vključenim** davkom, vedno | – |

Razlog: račun se običajno sestavi iz cen pred davkom. Prejem ali plačilo pa izhaja iz zneska, ki se je dejansko premaknil na banki in ki vključuje davek.

Če vedno delate na en način, potrditveno polje nastavite z gumbom `Form Defaults` za ta zavihek.

::: warning Cene artiklov se ne preračunajo
Prodajna ali nabavna cena, shranjena pri artiklu na zalogi ali artiklu izven zalog, se vpiše takšna, kot je. Če potrditveno polje označite ali odznačite, se ne preračuna. Odločite se, ali cene vaših artiklov vključujejo davek, in potrditveno polje nastavite skladno s tem.
:::

## Kaj se knjiži

Neto znesek gre na konto v vrstici. Davek gre na konto davčne kode, običajno `Tax payable`.

Prodaja za 100 plus 10 % davka:

| Konto | V breme | V dobro |
|---|--:|--:|
| Konti prejemov | 110.00 | |
| Prodaja | | 100.00 |
| Obveznosti za plačilo davka | | 10.00 |

Nabava za 100 plus 10 % davka:

| Konto | V breme | V dobro |
|---|--:|--:|
| Popravila | 100.00 | |
| Obveznosti za plačilo davka | 10.00 | |
| Konti plačil | | 110.00 |

Po obeh je saldo konta `Tax payable` enak nič: pobrali ste 10 in plačali 10.

## Vrstice, v katerih ne uporabljajte davčne kode

- **Plačilo računa.** Vrstica prejema ali plačila na konto `Accounts receivable` ali `Accounts payable` nima davčne kode. Davek je bil urejen na računu.
- **Denar, ki ni prodaja ali nabava:** prenosi, posojila, lastnikov denar, plače.
- **Plačilo davčnemu organu.** To je plačilo na konto `Tax payable` brez davčne kode.
- **Nabave, pri katerih davka ne morete uveljavljati.** Vnesite celoten znesek brez davčne kode, tako da davek postane del stroška.

## Delno zasebni stroški

Kadar je del nabave namenjen lastnikovi zasebni rabi, davka na ta del običajno ni mogoče uveljavljati. Nabavo razdelite na dve vrstici: poslovni delež z davčno kodo in zasebni delež, skupaj z njegovim davkom, brez davčne kode in knjižen na lastnika.

::: example Gorivo za 110 z vključenim 10-odstotnim davkom, polovica je zasebna
Vneseno na plačilu, kjer zneski vključujejo davek:

| Vrstica | Konto | Znesek | Davčna koda |
|---|---|--:|---|
| Poslovni delež | Stroški motornih vozil | 55.00 | GST 10% |
| Zasebni delež | Lastnikov kapitalski račun, kot umik kapitala | 55.00 | Brez |

| Konto | V breme | V dobro |
|---|--:|--:|
| Stroški motornih vozil | 50.00 | |
| Obveznosti za plačilo davka | 5.00 | |
| Kapitalski računi (lastnik) | 55.00 | |
| Denarna sredstva | | 110.00 |

Od 10 davka uveljavljate samo 5, davčna poročila pa prikažejo nabavo za 50.
:::

Enaka razdelitev deluje na prejetem računu ali na zahtevku za povračilo stroškov. Kolikšen delež je dovoljen, vprašajte svojega računovodjo.

## Davek na temeljnicah

Če naj bo vrstica temeljnice prikazana v davčnih poročilih, ji določite davčno kodo. Znesek se obravnava kot znesek z vključenim davkom, Manager pa davek izloči. S poljem `For tax purposes, this is` določite, ali šteje kot prodaja ali kot nabava.

## Različne stopnje na enem dokumentu

Vsaka vrstica ima svojo davčno kodo, zato so na enem računu lahko vrstice s splošno, z znižano in z ničelno stopnjo.

## Stolpec z davkom na natisnjenih dokumentih

Na dokumentu označite `Show tax amount column`, da se natisne davek za vsako vrstico. Vsote za vsako davčno kodo se natisnejo na dnu.

## Davek po plačani realizaciji

Če davek poročate takrat, ko ste plačani, in ne takrat, ko izdate račun, vse še vedno vnašate enako. V davčnih poročilih v polju `Accounting method` izberite `Cash basis`. Glejte [Davčna poročila](/tax/tax-reports/).
