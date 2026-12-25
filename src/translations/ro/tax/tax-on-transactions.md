---
title: "Taxa pe tranzacții"
description: "Cum puneți un cod de taxă pe o linie, sume cu taxa inclusă și sume fără taxă și unde diferă caseta de bifat de la un document la altul."
sourceHash: "faf4d62d41a2"
---
De îndată ce aveți cel puțin un [cod de taxă](/tax/tax-codes/), pe liniile tranzacțiilor apare o coloană `Tax Code`. Alegeți un cod pe o linie, iar Manager calculează taxa pentru acea linie.

## Cu taxa inclusă sau fără taxă

Un preț poate fi exprimat **înainte de** taxă („100 plus taxă”) sau **cu** taxa inclusă („110 cu taxa inclusă”). Îi spuneți lui Manager ce fel de număr tastați.

<div data-widget="tax"></div>

Calculul, pentru o sumă de 110 la 10%:

| Tastați | Semnificație | Taxă | Net | Total |
|---|---|--:|--:|--:|
| 110, fără taxă | 110 înainte de taxă | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, cu taxa inclusă | 110 cu taxa inclusă | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

Taxa se calculează și se rotunjește pe fiecare linie.

## Caseta de bifat diferă de la un document la altul

Aici se încurcă multă lume.

| Document | Sumele sunt considerate | Pentru a schimba, bifați |
|---|---|---|
| Oferte de preț, comenzi și facturi de vânzare; note de credit | **Fără** taxă | `Amounts are tax inclusive` |
| Oferte, comenzi și facturi de achiziții; note de debit | **Fără** taxă | `Amounts are tax inclusive` |
| Solicitări de cheltuieli | **Fără** taxă | `Amounts are tax inclusive` |
| Chitanțe și plăți | **Cu** taxa inclusă | `Amounts are tax exclusive` |
| Înregistrări în jurnal | **Cu** taxa inclusă, întotdeauna | – |

Raționamentul: o factură se construiește de obicei pornind de la prețuri fără taxă. O chitanță sau o plată pornește de la suma care s-a mișcat efectiv în bancă, iar aceasta include taxa.

Dacă lucrați mereu în același fel, stabiliți caseta de bifat în `Form Defaults` pentru tabul respectiv.

::: warning Prețurile articolelor nu sunt convertite
Un preț de vânzare sau de achiziție salvat la un articol de stoc sau la un articol din afara stocului este completat așa cum este. Bifarea sau debifarea casetei nu îl recalculează. Hotărâți dacă prețurile articolelor dumneavoastră includ taxa și stabiliți caseta în consecință.
:::

## Ce se înregistrează

Suma netă ajunge în contul de pe linie. Taxa ajunge în contul codului de taxă, în mod normal `Tax payable`.

O vânzare de 100 plus taxă de 10%:

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe | 110.00 | |
| Vânzări | | 100.00 |
| TVA de plată | | 10.00 |

O cumpărare de 100 plus taxă de 10%:

| Cont | Debit | Credit |
|---|--:|--:|
| Reparații | 100.00 | |
| TVA de plată | 10.00 | |
| Datorii furnizori | | 110.00 |

După amândouă, `Tax payable` este zero: ați colectat 10 și ați plătit 10.

## Linii pe care nu trebuie să folosiți un cod de taxă

- **Plata unei facturi.** O linie de chitanță sau de plată către `Accounts receivable` sau `Accounts payable` nu are cod de taxă. Taxa a fost tratată pe factură.
- **Bani care nu reprezintă o vânzare sau o cumpărare:** transferuri, împrumuturi, banii proprietarului, salarii.
- **Plata către autoritatea fiscală.** Aceasta este o plată către `Tax payable`, fără cod de taxă.
- **Cumpărări la care nu puteți deduce taxa.** Introduceți suma întreagă fără cod de taxă, astfel încât taxa să devină parte a costului.

## Cheltuieli parțial personale

Când o parte dintr-o cumpărare este pentru uzul personal al proprietarului, taxa aferentă acelei părți de obicei nu poate fi dedusă. Împărțiți cumpărarea în două linii: partea afacerii, cu codul de taxă, și partea personală, cu tot cu taxa ei, fără cod de taxă și înregistrată în contul proprietarului.

::: example Combustibil de 110, cu taxa de 10% inclusă, din care jumătate în scop personal
Introdus pe o plată, unde sumele includ taxa:

| Linie | Cont | Sumă | Cod de taxă |
|---|---|--:|---|
| Partea afacerii | Cheltuieli pentru automobile | 55.00 | GST 10% |
| Partea personală | Contul de capital al proprietarului, ca retrageri | 55.00 | Niciunul |

| Cont | Debit | Credit |
|---|--:|--:|
| Cheltuieli pentru automobile | 50.00 | |
| TVA de plată | 5.00 | |
| Conturi de capital (proprietar) | 55.00 | |
| Numerar și asimilate | | 110.00 |

Din taxa de 10 se deduc numai 5, iar rapoartele de taxe arată o cumpărare de 50.
:::

Aceeași împărțire funcționează și pe o factură de achiziții sau pe un decont de cheltuieli. Întrebați-vă contabilul ce parte este admisă.

## Taxa pe înregistrările în jurnal

Dacă o linie a unei înregistrări în jurnal trebuie să apară în rapoartele de taxe, dați-i un cod de taxă. Suma este considerată ca incluzând taxa, iar Manager separă taxa din ea. Folosiți `For tax purposes, this is` pentru a preciza dacă linia contează ca vânzare sau ca o cumpărare.

## Cote diferite pe același document

Fiecare linie are propriul cod de taxă, așa că o factură poate combina linii cu cotă standard, cu cotă redusă și cu cotă zero.

## Coloana de taxă pe documentele tipărite

Bifați `Show tax amount column` pe un document pentru a tipări taxa de pe fiecare linie. Totalurile pentru fiecare cod de taxă sunt tipărite în partea de jos.

## Taxa în contabilitatea de casă

Dacă raportați taxa atunci când încasați, nu atunci când facturați, introduceți totuși totul în același fel. Alegeți `Cash basis` ca `Accounting method` în rapoartele de taxe. Vedeți [Rapoarte de taxe](/tax/tax-reports/).
