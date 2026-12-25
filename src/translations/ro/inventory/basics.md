---
title: "Noțiuni de bază despre stocuri"
description: "Ce este un articol de stoc, cum îl creați și ce se întâmplă când îl cumpărați și îl vindeți."
sourceHash: "8b1343ea0c40"
---
Un articol de stoc este un bun fizic pe care îl cumpărați sau îl produceți, îl păstrați și îl vindeți. Manager urmărește două lucruri despre el: **câte bucăți** aveți și **cât v-au costat**.

Folosiți articole de stoc atunci când trebuie să cunoașteți cantitățile sau profitul pe fiecare produs. Dacă vindeți numai servicii sau dacă bunurile cumpărate sunt consumate imediat, nu aveți nevoie de ele. Pentru serviciile și taxele pe care le facturați în mod repetat folosiți articole din afara stocului: vedeți [Facturi de vânzare](/sales/sales-invoices/).

## Ideea într-un singur paragraf

Cumpărarea de marfă nu este o cheltuială. Ea schimbă bani pe bunuri, iar bunurile rămân în bilanț, în contul `Inventory on hand`. Când vindeți un articol se întâmplă două lucruri: prețul de vânzare este venit (`Inventory - sales`), iar costul articolului trece din `Inventory on hand` într-un cont de cheltuieli (`Inventory - cost`). Diferența este profitul brut al vânzării.

## Crearea unui articol

Activați `Inventory Items` din `Customize`. Deschideți tabul și faceți clic pe `New Inventory Item`.

| Câmp | La ce servește |
|---|---|
| `Item code` | Opțional. Un cod de stoc sau SKU. Se afișează sub forma „cod - nume”. Nu folosiți numere de serie: fiecare bucată ar deveni un articol separat |
| `Item name` | Numele sub care articolul apare pe documente |
| `Unit Name` | Opțional: bucată, cutie, kg, metru. Se tipărește după cantități. Un articol are o singură unitate, deci cumpărați-l, vindeți-l și numărați-l în acea unitate |
| `Valuation method` | O etichetă care arată metoda pe care o folosiți. Vedeți [Costul stocurilor](/inventory/costing/) pentru felul în care Manager calculează costul |
| `Division` | Dacă folosiți divizii |
| `Control account` | Dacă ați creat conturi de control personalizate pentru stocuri |
| `Reorder point` | Bifați pentru a stabili `Qty desired`: nivelul pe care doriți să îl mențineți. Manager vă spune apoi câte bucăți să comandați |
| `Custom income account` | Bifați pentru a trimite vânzările acestui articol în alt cont decât `Inventory - sales` |
| `Custom expense account` | Bifați pentru a trimite costul vânzărilor lui în alt cont decât `Inventory - cost` |
| `Autofill` → `Line description` | Textul pus pe linie când este ales articolul |
| `Autofill` → `Purchases` → `Unit price` | Prețul dumneavoastră obișnuit de cumpărare |
| `Autofill` → `Sales` → `Unit price` | Prețul dumneavoastră obișnuit de vânzare |
| `Autofill` → `Tax Code` | Codul de taxă pus pe linie |
| `Hide item name on printed documents` | Se tipărește numai codul |
| `Inactive` | Ascunde un articol pe care nu îl mai vindeți |

Dacă schimbați mai târziu prețurile sau textul completate automat, schimbarea se aplică numai documentelor noi. Documentele deja introduse își păstrează cifrele.

Un articol nou nu are nicio cantitate. Pentru marfa pe care o aveți deja, introduceți un sold inițial: vedeți [Solduri inițiale](/accountants/starting-balances/).

Când adăugați primul articol, în planul de conturi apar patru conturi:

| Cont | Fel | Ce conține |
|---|---|---|
| `Inventory on hand` | Activ | Costul mărfii pe care o dețineți |
| `Inventory - sales` | Venituri | Vânzările de articole de stoc |
| `Inventory - cost` | Cheltuieli | Costul articolelor vândute |
| `Negative inventory clearing` | Activ | De obicei gol. Vedeți [Probleme cu stocurile](/inventory/troubleshooting/) |

## Cumpărarea de marfă

Alegeți articolul pe linia unei facturi de achiziții (sau a unei plăți, dacă plătiți pe loc). Introduceți cantitatea și prețul plătit.

O cumpărare de 10 bucăți la 5.00:

| Cont | Debit | Credit |
|---|--:|--:|
| Inventar pe mana | 50.00 | |
| Datorii furnizori | | 50.00 |

Deocamdată nu există nicio cheltuială.

## Vânzarea de marfă

Alegeți articolul pe linia unei facturi de vânzare (sau a unei chitanțe, pentru o vânzare cu plata pe loc). Introduceți cantitatea și prețul de vânzare.

O vânzare de 4 bucăți la 12.00, care au costat 5.00 fiecare:

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe | 48.00 | |
| Stoc - vânzări | | 48.00 |
| Stoc - cost | 20.00 | |
| Inventar pe mana | | 20.00 |

Profit brut: 28.00. A doua pereche de linii nu o introduceți niciodată dumneavoastră. Manager le adaugă singur, folosind costul unitar al articolului la data vânzării.

::: warning Două lucruri pe care trebuie să le faceți pentru ca totul să funcționeze
**1. Spuneți-i lui Manager când sosesc și când pleacă fizic bunurile.** O factură schimbă proprietarul bunurilor. Ea nu le pune pe raft și nu le ia de pe raft decât dacă bifați `Also acts as goods receipt` (la facturile de achiziții) sau `Also acts as delivery note` (la facturile de vânzare) ori dacă introduceți separat recipise de bunuri și note de livrare. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

**2. Țineți costurile unitare la zi.** Costul unei vânzări provine din costul unitar al articolului, iar costurile unitare se actualizează atunci când rulați `Inventory Cost Correction`. Dacă un articol nu are cost unitar, vânzările lui sunt înregistrate cu cost zero. Vedeți [Costul stocurilor](/inventory/costing/).
:::

## Retururi și schimburi

Bunurile returnate de un client căruia i-ați emis factură se înregistrează cu o [notă de credit](/sales/credit-notes/). Bunurile pe care le trimiteți înapoi unui furnizor care v-a emis factură se înregistrează cu o [notă de debit](/purchases/debit-notes/).

Când nu există nicio factură, pentru că bunurile au fost plătite pe loc, puteți înregistra un schimb într-un singur document. Puneți fiecare articol pe linia lui și introduceți o cantitate **negativă** pentru articolul returnat.

| Cine | Document | Cantitate pozitivă | Cantitate negativă |
|---|---|---|---|
| Un client schimbă un articol | Chitanță | Articolul pe care îl ia clientul | Articolul pe care îl aduce înapoi clientul |
| Schimbați un articol cu un furnizor | Plată | Articolul pe care îl primiți | Articolul pe care îl trimiteți înapoi |

Pentru articolul returnat folosiți același preț și același cod de taxă ca la vânzarea sau cumpărarea inițială. Totalul este diferența de preț. Un total negativ înseamnă că banii merg în sens invers: pe o chitanță, îi restituiți bani clientului.

::: example
Un client care a plătit 195 în numerar pentru o lampă o aduce înapoi și ia în schimb un set de lampă cu prețul de 87. Introduceți o chitanță cu două linii: set de lampă, cantitate 1, preț 87, și lampă, cantitate −1, preț 195. Totalul este −108, adică suma pe care o dați înapoi. Numărul de lămpi crește cu unu, iar cel de seturi de lampă scade cu unu.
:::

Folosiți o chitanță pentru un client și o plată pentru un furnizor, nu invers. O chitanță își tratează liniile ca vânzări, așa că articolul returnat stornează venitul și costul vânzărilor. O plată își tratează liniile ca achiziții, așa că articolul returnat iese din `Inventory on hand` la prețul pe care îl introduceți.

## Citirea tabului „Stocuri”

Lista începe cu aceste coloane:

| Coloană | Semnificație |
|---|---|
| `Item name` | |
| `Qty owned` | Câte bucăți dețineți |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Cât v-a costat marfa pe care o dețineți. Totalul acestei coloane este soldul contului `Inventory on hand` |

Există mult mai multe coloane de cantități. Le adăugați cu `Edit columns`. Toate sunt explicate în [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

Faceți clic pe orice cifră pentru a vedea tranzacțiile din spatele ei.

## O configurare simplă care funcționează

Pentru un magazin mic sau un comerciant care nu are nevoie de note de livrare și de recipise de bunuri:

1. Activați `Inventory Items`, `Suppliers`, `Purchase Invoices`, precum și `Customers` și `Sales Invoices` dacă vindeți pe credit.
2. În `Form Defaults` pentru facturile de achiziții bifați `Also acts as goods receipt`. În `Form Defaults` pentru facturile de vânzare bifați `Also acts as delivery note`.
3. Creați articolele, cu prețurile lor de vânzare.
4. Introduceți cumpărările și vânzările pe măsură ce au loc.
5. O dată pe lună sau înainte de a vă uita la profit, rulați `Inventory Cost Correction`.
6. Numărați marfa din când în când și scoateți diferența din gestiune. Vedeți [Locații, transferuri și scoateri din gestiune](/inventory/locations-and-write-offs/).

## Rapoarte

| Raport | Ce arată |
|---|---|
| `Inventory Value Summary` | Pentru fiecare articol, pe o perioadă: valoarea inițială, cumpărările, producția, ajustările, costul vânzărilor, valoarea finală |
| `Inventory Quantity Summary` | Același lucru, în unități |
| `Inventory Profit Margin` | Vânzările, costul vânzărilor, profitul și marja pentru fiecare articol |
| `Inventory Price List` | Prețurile dumneavoastră de vânzare |
| `Inventory Quantity by Location` | Cantitatea aflată fizic în fiecare locație |
