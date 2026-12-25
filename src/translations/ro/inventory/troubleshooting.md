---
title: "Probleme cu stocurile și cum le rezolvați"
navTitle: "Probleme cu stocurile"
description: "Cantități negative, cost al vânzărilor zero, un sold în „Compensarea stocului negativ” și cantități care nu scad niciodată."
sourceHash: "2d39c5898243"
---
Cele mai multe probleme cu stocurile au una dintre aceste trei cauze: documente introduse în ordine greșită, caseta de bifat „servește și ca” sau costuri unitare care nu sunt la zi. Această pagină enumeră simptomele și soluția pentru fiecare.

## „Stoc disponibil” nu scade niciodată (sau nu crește niciodată)

**Simptom.** Vindeți de luni de zile, iar `Qty on hand` este neschimbată. `Qty to deliver` este mare.

**Cauză.** Facturile dumneavoastră de vânzare nu au bifată caseta `Also acts as delivery note` și nu introduceți note de livrare. Varianta de pe partea de achiziții: `Qty to receive` este mare, pentru că facturile de achiziții nu au bifată caseta `Also acts as goods receipt`.

**Soluție.**

1. Pentru viitor, bifați caseta în `Form Defaults`, în taburile `Sales Invoices` și `Purchase Invoices`.
2. Pentru facturile existente, folosiți `Batch Update` în aceste taburi pentru a bifa caseta pe toate deodată. Vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/).

Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

## Costul vânzărilor este zero sau profitul pare prea mare

**Simptom.** `Inventory - cost` este zero sau mult prea mic. `Inventory Profit Margin` arată o marjă apropiată de 100%.

**Cauză.** Articolele nu au cost unitar sau costurile unitare nu sunt la zi.

**Soluție.** Rulați `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, apoi `Apply Changes`. Vedeți [Costul stocurilor](/inventory/costing/).

## „Cantitate proprie” sau „Stoc disponibil” este negativă

**Simptom.** O cantitate este sub zero și este afișată cu roșu.

**Cauză.** Potrivit evidențelor dumneavoastră, ați vândut sau ați livrat mai mult decât ați cumpărat sau ați primit vreodată. Manager permite acest lucru, pentru că în viața reală vânzarea este adesea introdusă înaintea cumpărării. Motive obișnuite:

| Motiv | Soluție |
|---|---|
| Cumpărarea nu a fost încă introdusă | Introduceți-o |
| Cumpărarea are o dată ulterioară vânzării | Corectați data |
| Cumpărarea a fost introdusă pe alt articol | Editați cumpărarea și alegeți articolul corect |
| O vânzare a fost introdusă de două ori | Ștergeți duplicatul |
| Exista marfă înainte să începeți să folosiți Manager | Introduceți un sold inițial pentru articol |
| Unitățile nu se potrivesc: cumpărat la cutie, vândut la bucată | Folosiți consecvent o singură unitate sau convertiți cu o comandă de producție |

Faceți clic pe cantitate pentru a vedea tranzacțiile în ordinea datelor și pentru a găsi unde a devenit negativă prima oară.

::: note Vânzări cu plata pe loc ale unor bunuri pe care nu le aveți încă
O chitanță ia întotdeauna bunurile de pe raft imediat. Dacă încasați bani pentru ceva ce nu este în stoc, articolul devine negativ și nimic nu apare în `Qty to deliver` ca să vă amintească faptul că clientul încă așteaptă. Țineți-vă propria evidență a ceea ce datorați. Sau înregistrați vânzarea ca factură de vânzare fără `Also acts as delivery note` și o chitanță pentru acea factură: bunurile apar atunci în `Qty to deliver` până când le predați.
:::

## Un sold în „Compensarea stocului negativ”

**Simptom.** Un cont numit `Negative inventory clearing` arată un sold în tabul `Summary`.

**Ce este.** Când cantitatea proprie a unui articol este zero sau negativă, pe raft nu se află nimic pe care `Inventory on hand` să îl evalueze. Orice sumă de cost rămasă atașată articolului este arătată în schimb în `Negative inventory clearing`, astfel încât `Inventory on hand` să arate întotdeauna numai valoarea mărfii pe care o dețineți cu adevărat.

Un sold acolo înseamnă: aceste articole au o cantitate zero sau mai mică, iar costurile lor nu au fost regularizate.

**Soluție.**

1. Faceți clic pe sold. Manager afișează articolele implicate.
2. Rezolvați cauza: de obicei o cumpărare lipsă sau întârziată, ca în tabelul de mai sus.
3. Faceți clic pe `Recalculate` pentru a rula `Inventory Cost Correction`.

De îndată ce articolul are din nou stoc și costurile lui sunt recalculate, soldul se stinge de la sine.

Dacă rămâne o sumă mică pentru un articol pe care nu îl mai țineți în stoc, pe același ecran există un buton `New Journal Entry`. El pregătește o înregistrare care mută soldurile selectate în `Inventory - cost`.

## „Cost total” din tabul „Stocuri” nu corespunde cu bilanțul

**Verificați.**

- `Negative inventory clearing`: sumele de acolo nu se află în `Inventory on hand`.
- Conturile de control personalizate: articolele atribuite altui cont de control se află pe altă linie din bilanț.
- Datele: tabul arată situația de astăzi; bilanțul dumneavoastră poate fi pentru altă dată.

`Reports` → `Inventory Value Summary` reconciliază valoarea inițială, mișcările și valoarea finală pentru fiecare articol.

## Costul mediu al unui articol pare greșit

Faceți clic pe valoarea `Total cost` sau `Qty owned` a articolului pentru a vedea fiecare tranzacție, cu suma ei.

| Ce vedeți | Semnificație |
|---|---|
| O cumpărare cu cantitate și fără sumă sau cu sumă și fără cantitate | O linie introdusă greșit. Editați documentul |
| O cumpărare în valută cu o valoare ciudată | Cursul de schimb de pe acea factură este greșit |
| O factură de achiziții cu prețuri care includ taxa și fără cod de taxă | Taxa a fost inclusă în cost |
| Vânzări cu costuri unitare foarte diferite la date apropiate | Costurile unitare au fost introduse manual sau corecția trebuia făcută de mult. Rulați `Inventory Cost Correction` |

## Am modificat o cumpărare veche și costul vânzărilor nu s-a schimbat

Costurile unitare se actualizează numai când rulați `Inventory Cost Correction`. Rulați-o.

Dacă perioada este blocată, costurile unitare din ea nu vor fi modificate. Vedeți [Data de blocare](/accountants/lock-date/).

## Nu pot șterge un articol de stoc

Este folosit pe cel puțin un document. Manager le afișează. Bifați în schimb `Inactive` pe articol: el dispare din liste, iar istoricul lui rămâne.
