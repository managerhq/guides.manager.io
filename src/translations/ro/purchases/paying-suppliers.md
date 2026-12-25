---
title: "Plata furnizorilor"
description: "Înregistrați plata facturilor de la furnizori, plățile parțiale, plățile în avans și compensările."
sourceHash: "f6985db32757"
---
Când plătiți factura unui furnizor, înregistrați o plată în `Accounts payable`. Cheltuiala a fost luată în calcul atunci când ați introdus factura de achiziții, așa că plata nu trebuie să meargă din nou pe un cont de cheltuieli.

## Calea rapidă

1. Deschideți factura de achiziții cu `View`.
2. Faceți clic pe `Copy to` → `New Payment`.
3. Manager completează furnizorul, contul, factura și soldul de plată. Stabiliți data în `Date` și alegeți contul în `Paid from`.
4. Faceți clic pe `Create`.

## Calea lungă

Pe o plată nouă:

1. `Payee`: `Supplier`, apoi alegeți furnizorul.
2. Pe linie, `Account`: `Accounts payable`. Apoi alegeți furnizorul în `Supplier` și factura în `Invoice`, sau lăsați pe `Automatic`.
3. Introduceți suma.

## Ce face

| Cont | Debit | Credit |
|---|--:|--:|
| Datorii furnizori (furnizorul) | 550.00 | |
| Numerar și asimilate (contul bancar) | | 550.00 |

## Mai multe facturi într-o singură plată

Adăugați câte o linie pentru fiecare factură sau folosiți o singură linie cu `Invoice` pe `Automatic`. Potrivirea automată funcționează ca la clienți: banii merg la facturile neplătite ale furnizorului, în ordinea scadenței. Vedeți [Încasarea facturilor](/sales/getting-paid/) pentru regulă și pentru un exemplu pe care îl puteți încerca.

Ca să plătiți tot ce datorați unui furnizor, cu fiecare factură numită: deschideți `Reports` → `Supplier Statements (Unpaid Invoices)`, vizualizați extrasul furnizorului și faceți clic pe `Copy to` → `New Payment`. Plata are câte o linie pentru fiecare factură neplătită. Ștergeți liniile pe care nu le plătiți, alegeți contul în `Paid from` și faceți clic pe `Create`.

## Plăți parțiale

Introduceți cât ați plătit. Factura păstrează un `Balance due` pentru rest.

## Plata în avans

Unii furnizori vor un avans înainte de livrare.

1. Înregistrați o plată în `Accounts payable` → furnizorul, fără factură.
2. Starea furnizorului devine `Overpaid`: vă datorează bunuri sau banii.
3. Când sosește factura lui și o introduceți, avansul i se aplică automat.

Pe avans:

- Nu alegeți nimic în `Item`, chiar dacă avansul este pentru stoc. Încă nu s-a cumpărat nimic. Bunurile sunt înregistrate de factura de achiziții.
- Lăsați `Tax Code` gol, cu excepția cazului în care regulile dumneavoastră fiscale consideră că avansul însuși este taxabil. Întrebați-vă contabilul dacă nu sunteți sigur.

Același tratament se potrivește unui avans la hotel, unei plăți anticipate către un furnizor de utilități sau unei garanții plătite de chiriaș proprietarului, cu condiția ca furnizorul să vă factureze ulterior. Avansul este consumat numai de o factură de achiziții. O plată simplă pe un cont de cheltuieli îl lasă neatins.

## Reduceri pentru plata anticipată

Un furnizor oferă o reducere de 5% dacă plătiți în 10 zile. O acceptați. Reducerea este o micșorare a prețului, iar Manager trebuie să afle de ea, altfel factura rămâne neplătită în proporție de 5%.

O factură de 300.00 plus taxă de 10% înseamnă 330.00. Plătiți 313.50. Reducerea este de 16.50.

**Cu o notă de debit.** Introduceți o [notă de debit](/purchases/debit-notes/) pentru furnizor, cu factura aleasă în `Purchase Invoice`:

- Linie: același cont de cheltuieli ca pe factură, sau un cont separat, cum ar fi „Reduceri primite”, dacă vreți să vedeți cât economisiți. `Unit price` 16.50, același `Tax Code` și `Amounts are tax inclusive` bifat.

Soldul facturii scade la 313.50. Plătiți această sumă.

| Cont | Debit | Credit |
|---|--:|--:|
| Datorii furnizori (furnizorul) | 16.50 | |
| Contul de cheltuieli | | 15.00 |
| TVA de plată | | 1.50 |

**Fără notă de debit.** Puneți reducerea chiar pe plată, ca a doua linie, cu sumă negativă:

| Linie | Cont | Cod taxă | Sumă |
|---|---|---|--:|
| 1 | `Accounts payable` → furnizorul → factura | | 330.00 |
| 2 | Contul de cheltuieli | 10% | −16.50 |

Plata totalizează 313.50, factura este achitată integral, iar înregistrările contabile sunt aceleași.

Dacă factura avea linii cu cote de taxă diferite, folosiți câte o linie de reducere pentru fiecare cotă.

::: warning Reducerea micșorează și taxa?
În cele mai multe locuri, o reducere pentru plata anticipată micșorează prețul, deci micșorează și taxa pe care o puteți deduce, ca mai sus. În unele locuri nu. Atunci nu puneți cod de taxă pe linia de reducere. Verificați regula locală.
:::

## Furnizorul vă acordă un credit

Dacă furnizorul reduce suma pe care o datorați, introduceți o [notă de debit](/purchases/debit-notes/). Dacă vă trimite bani înapoi, înregistrați o chitanță de la furnizor în `Accounts payable`.

## Compensarea cu soldul unui client

Când aceeași parte este și client, și furnizor și conveniți să compensați cele două solduri, folosiți o înregistrare în jurnal:

| Cont | Debit | Credit |
|---|--:|--:|
| Datorii furnizori → furnizorul | 300.00 | |
| Creanțe → clientul | | 300.00 |

## Planificarea plăților

`Reports` → `Aged Payables` arată facturile neplătite după vechime. În tabul `Purchase Invoices`, sortați după `Due date` sau după `Days overdue`.

## Plăți care sosesc printr-un import bancar

Dacă plătiți prin internet banking și importați extrasul, plata sosește necategorizată. Categorizați-o în `Accounts payable` → furnizorul. O [regulă bancară](/banking/bank-rules/) poate face acest lucru pentru furnizorii pe care îi plătiți regulat.
