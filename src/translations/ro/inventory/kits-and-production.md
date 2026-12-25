---
title: "Pachete și comenzi de producție"
description: "Vindeți mai multe articole ca un singur pachet și transformați materialele în produse finite."
sourceHash: "874ed90b192b"
---
Două funcții se ocupă de articolele alcătuite din alte articole. Ele se deosebesc într-o singură privință: un **pachet** nu se află niciodată el însuși în stoc, pe când o **comandă de producție** creează un articol nou, care se află.

| | Pachet de stoc | Comandă de producție |
|---|---|---|
| Ce este | Un set vândut pe o singură linie | O înregistrare a fabricării unui produs |
| Are cantitate proprie în stoc | Nu | Da: produsul finit |
| Când ies componentele din stoc | În momentul vânzării | În momentul producției |
| Potrivit pentru | Seturi cadou, pachete de început, seturi asamblate la vânzare | Fabricație, asamblare pe stoc, reambalare |

## Pachete de stoc

### Crearea unui pachet

Mergeți la `Settings` → `Inventory Kits` și faceți clic pe `New Inventory Kit`.

| Câmp | Ce introduceți |
|---|---|
| `Item code`, `Item name` | Cum apare pachetul pe documente |
| `Unit Name` | Opțional |
| `Bill of materials` | Articolele de stoc dintr-un pachet și cantitatea fiecăruia |
| Câmpurile din `Autofill` | Descrierea, prețul de vânzare și codul de taxă implicite |
| `Custom income account` | Dacă vânzările pachetului trebuie să ajungă în alt cont decât `Inventory - sales` |

### Vânzarea unui pachet

Alegeți pachetul în câmpul `Item` pe o factură de vânzare, o comandă sau o ofertă. Clientul vede o singură linie, cu un singur preț.

În culise, cantitatea fiecărei componente scade cu cantitatea ei dintr-un pachet înmulțită cu numărul de pachete vândute, iar costul fiecărei componente trece în costul vânzărilor.

::: example
Un „Pachet de început pentru cafea” conține 1 râșniță și 2 pungi de boabe și se vinde cu 90. Vindeți 3 pachete.

- Venit: 270.
- Stoc: râșnițele scad cu 3, pungile de boabe scad cu 6.
- Costul vânzărilor: 3 × costul unitar al râșniței + 6 × costul unitar al boabelor.
:::

Nu există nicio etapă de asamblare și nimic de numărat pentru pachetul în sine.

## Comenzi de producție

O comandă de producție spune: „la această dată am folosit aceste materiale și am făcut atâtea bucăți din acel articol”.

### Pregătirea

1. Creați articole de stoc pentru materiale și pentru produsul finit.
2. Activați `Production Orders` din `Customize`.

### Înregistrarea producției

Faceți clic pe `New Production Order`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Când s-a încheiat producția |
| `Reference` | Opțional |
| `Inventory Location` | Unde a avut loc. Materialele se iau din această locație, iar produsele finite se pun tot în ea |
| `Description` | Opțional |
| `Finished item`, `Qty` | Ce ați făcut și câte bucăți |
| `Bill of materials` | Fiecare material și cantitatea **totală** folosită pentru întregul lot, nu pe bucată |
| `Add non-inventory cost into production` | Bifați pentru a adăuga costuri care nu sunt materiale. Fiecare linie are `Account` și `Amount` |

### Ce face

- Cantitatea fiecărui material scade.
- Cantitatea produsului finit crește.
- Costul materialelor, la costurile lor unitare de la acea dată, plus orice costuri adăugate de dumneavoastră, devine costul produselor finite.

::: example
Faceți 100 de borcane de gem din 40 kg de fructe (cost unitar 2.00), 30 kg de zahăr (cost unitar 1.00) și 100 de borcane (cost unitar 0.50). Adăugați 60 pentru manoperă.

| | Cant. | Cost unitar | Cost |
|---|--:|--:|--:|
| Fructe | 40 | 2.00 | 80.00 |
| Zahăr | 30 | 1.00 | 30.00 |
| Borcane | 100 | 0.50 | 50.00 |
| Manoperă (cost adăugat) | | | 60.00 |
| **100 de borcane de gem** | | | **220.00** |

Fiecare borcan de gem costă 2.20.
:::

### Adăugarea manoperei și a cheltuielilor indirecte

`Add non-inventory cost into production` mută o sumă dintr-un alt cont în costul produselor finite. În exemplu, 60 se creditează în contul pe care îl alegeți, de obicei contul de cheltuieli cu salariile, și devine parte din `Inventory on hand`. Acest cost salarial ajunge apoi în contul de profit și pierdere drept cost al vânzărilor, atunci când gemul este vândut, și nu drept salarii, atunci când au fost plătite.

### Rulați apoi „Corecția costului stocului”

Costul unui produs finit depinde de costurile unitare ale materialelor lui, iar costul unitar al produsului finit însuși este stabilit de `Inventory Cost Correction`. Rulați-o după ce introduceți comenzi de producție. Ea rezolvă și lanțurile, în care rezultatul unei comenzi de producție este materialul alteia. Vedeți [Costul stocurilor](/inventory/costing/).

### Reparații și îmbunătățiri aduse unui articol din stoc

O comandă de producție poate și să adauge cost la un articol pe care îl aveți deja, fără a produce alte bucăți din el. Introduceți articolul la `Finished item`, cu `Qty` 0. Treceți piesele folosite în `Bill of materials` și adăugați manopera cu `Add non-inventory cost into production`.

Piesele ies din stoc. Costul lor și manopera se adaugă la valoarea produsului finit. Cantitatea lui rămâne aceeași, așa că îi crește costul mediu.

::: example
Un dealer auto ține fiecare mașină de vânzare ca articol de stoc, iar piesele de schimb tot ca articole de stoc. Înainte de a vinde o mașină rulată, atelierul montează două anvelope noi din stoc și cheltuiește 80 cu manopera. Comanda de producție are mașina ca produs finit, cu cantitatea 0, două anvelope în lista de materiale și 80 cost adăugat. Anvelopele ies din stoc, iar costul mașinii crește cu costul anvelopelor plus 80. Când mașina este vândută, tot acest cost devine cost al vânzărilor.
:::

### Bine de știut

- Producția se înregistrează într-un singur pas. Nu există o etapă separată de „producție în curs de execuție”: introduceți comanda de producție când bunurile sunt terminate.
- Dacă materialele folosite în realitate diferă de rețetă, introduceți ce s-a folosit în realitate.
- Pentru reambalare, de exemplu pentru a împărți un sac de 25 kg în pungi de 1 kg, folosiți o comandă de producție: materialul este 1 sac, iar produsul finit este 25 de pungi.

## Pe care să o folosesc?

- Țineți produsele finite pe raft și vreți să știți câte sunt: comandă de producție.
- Alcătuiți setul numai atunci când este comandat: pachet.
