---
title: "Cum ține Manager contabilitatea în locul dumneavoastră"
navTitle: "Cum ține Manager contabilitatea"
description: "Înregistrați ce s-a întâmplat sub forma unei chitanțe, a unei plăți sau a unei facturi. Manager o transformă în partidă dublă. Iată cum se leagă cele două."
sourceHash: "1e9c951303ec"
---
Sistemele de contabilitate mai vechi și majoritatea manualelor pornesc de la jurnal: scrieți o înregistrare, apoi o treceți în cartea mare. Manager lucrează invers. Dumneavoastră înregistrați **ce s-a întâmplat**, folosind tipul de document pe care o firmă îl are deja, iar Manager deduce înregistrarea contabilă.

## Dumneavoastră înregistrați documente

| Ce s-a întâmplat | Ce introduceți în Manager | Tab |
|---|---|---|
| Au intrat bani într-un cont bancar sau de numerar | O chitanță | `Receipts` |
| Au ieșit bani dintr-un cont bancar sau de numerar | O plată | `Payments` |
| Ați mutat bani între propriile conturi | Un transfer între conturi | `Inter Account Transfers` |
| Ați facturat un client care va plăti mai târziu | O factură de vânzare | `Sales Invoices` |
| Un furnizor v-a facturat și veți plăti mai târziu | O factură de achiziții | `Purchase Invoices` |
| Ați restituit bani unui client sau ați redus suma pe care o datorează | O notă de credit | `Credit Notes` |
| Un furnizor a redus suma pe care i-o datorați | O notă de debit | `Debit Notes` |
| Cineva a plătit din propriul buzunar un cost al firmei | Un decont de cheltuieli | `Expense Claims` |
| Ați calculat salariul unui angajat | Un fluturaș de salariu | `Payslips` |
| Orice nu își găsește locul în altă parte | O înregistrare în jurnal | `Journal Entries` |

Fiecare tab se activează doar atunci când aveți nevoie de el. O firmă care vinde cu plata pe loc și nu are stocuri ar putea folosi `Bank and Cash Accounts`, `Receipts` și `Payments` și nimic altceva. Vedeți [Alegeți taburile](/start/tabs/).

## Manager face înregistrările

Fiecare document are un tipar fix. Câteva exemple, fiecare pentru o sumă de 100, fără taxe:

**O plată pentru chirie din contul bancar**

| Cont | Debit | Credit |
|---|--:|--:|
| Chirie | 100.00 | |
| Numerar și asimilate | | 100.00 |

**O factură de vânzare pentru consultanță**

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe | 100.00 | |
| Venituri din consultanță | | 100.00 |

**O chitanță de la acel client, care plătește factura**

| Cont | Debit | Credit |
|---|--:|--:|
| Numerar și asimilate | 100.00 | |
| Creanțe | | 100.00 |

Pe documente ați ales doar „ce cont bancar”, „ce client” și „ce cont de venituri sau de cheltuieli”. Cealaltă parte a rezultat din tipul documentului.

Lista completă este în [Ce înregistrează fiecare tranzacție](/reference/postings/).

## Cartea mare este mereu la zi

Manager nu stochează înregistrări în cartea mare. Le calculează din documentele dumneavoastră de fiecare dată când afișează o cifră. De aici decurg trei lucruri utile:

- **Nu există un pas de „trecere în cartea mare”.** Un document influențează rapoartele din clipa în care îl salvați.
- **Editarea corectează totul.** Dacă schimbați suma, data sau contul de pe o factură veche, toate rapoartele reflectă schimbarea. Nu aveți nimic de stornat și de reintrodus.
- **Ștergerea chiar elimină documentul.** Un document șters nu lasă nicio urmă în conturi.

Această libertate este motivul pentru care Manager are și o [dată de blocare](/accountants/lock-date/): odată ce o perioadă este definitivă, o blocați ca nimeni să nu o modifice din greșeală.

## Vedeți înregistrările din spatele oricărui număr

În tabul `Summary`, fiecare sold este un link. Faceți clic pe cifra de lângă `Accounts receivable`, iar Manager arată cine datorează banii. Faceți clic pe soldul unui client, iar el afișează facturile și chitanțele care îl alcătuiesc. Faceți clic pe cifra de lângă un cont de cheltuieli și vedeți toate tranzacțiile din el, cu coloanele `Debit` și `Credit`.

Când un număr pare greșit, așa aflați de ce: faceți clic pe el și continuați să faceți clic până ajungeți la document.

## Conturi pe care nu trebuie să le creați niciodată

Unele conturi apar singure atunci când începeți să folosiți o funcție:

| Când adăugați | Manager adaugă contul |
|---|---|
| Un cont bancar sau de numerar | `Cash & cash equivalents` |
| Un client | `Accounts receivable` |
| Un furnizor | `Accounts payable` |
| Un articol de stoc | `Inventory on hand`, `Inventory - sales`, `Inventory - cost` |
| Un angajat | `Employee clearing account` |
| Un mijloc fix | `Fixed assets, at cost`, `Fixed assets, accumulated depreciation` |
| Un cod de taxă | `Tax payable` |

Fiecare este o singură linie din bilanț care însumează multe solduri mai mici. `Accounts receivable` este totalul datorat de toți clienții; suma pentru fiecare client se află în tabul `Customers`. Contabilii le numesc **conturi de control**. Le puteți redenumi și le puteți împărți, dar nu le puteți șterge cât timp funcția este folosită. Mai multe în [Conturi de control](/accountants/control-accounts/).

Conturile de venituri și cheltuieli le concepeți dumneavoastră. Vedeți [Planul de conturi](/accountants/chart-of-accounts/).

## Când Manager nu știe unde să pună ceva

Dacă salvați o linie fără să alegeți un cont, suma ajunge într-un cont numit `Suspense`. El apare în tabul `Summary` doar atunci când conține ceva. Tratați-l ca pe o listă de lucruri de făcut: faceți clic pe sold, deschideți fiecare tranzacție și alegeți contul corect. O contabilitate încheiată nu are sold în `Suspense`. Vedeți [Contul pentru sume tranzitorii](/accountants/suspense/).
