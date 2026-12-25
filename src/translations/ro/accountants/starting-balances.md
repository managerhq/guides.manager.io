---
title: "Solduri inițiale"
description: "Cum aduceți în Manager o afacere care există deja. Alegerea datei de început și introducerea a ceea ce aveați și datorați în acea zi."
sourceHash: "54928ee58f72"
---
O afacere nou-nouță nu are nimic de preluat: săriți peste acest ghid. O afacere care există deja are, în ziua în care începe să folosească Manager, solduri bancare, facturi neplătite, marfă, echipamente și datorii. Acestea sunt soldurile ei inițiale.

## Alegeți o dată de început

Alegeți ziua de la care fiecare tranzacție va fi introdusă în Manager. Prima zi a unui exercițiu financiar este cea mai ușoară variantă, pentru că puteți lua cifrele din bilanțul de închidere al anului trecut. Prima zi a oricărei luni este și ea bună.

Soldurile dumneavoastră inițiale sunt soldurile **de la sfârșitul zilei precedente**.

Manager nu are un câmp pentru data de început. Soldurile inițiale sunt pur și simplu așezate înaintea oricărei tranzacții datate. Vă respectați data de început neintroducând tranzacții obișnuite cu date anterioare ei.

## Unde se introduc soldurile inițiale

Mergeți la `Settings` → `Starting Balances`. Ecranul afișează câte o secțiune pentru fiecare fel de cont care poate avea un sold inițial. Deschideți o secțiune și faceți clic pe `New Starting Balance`.

| Secțiune | Ce introduceți |
|---|---|
| `Bank and Cash Accounts` | Contul și `Cleared balance` al lui: soldul din extrasul de cont la început |
| `Sales Invoices` | Pentru o factură care a fost plătită parțial înainte de început: factura și `Partial payment` |
| `Purchase Invoices` | La fel, pentru facturile de la furnizori |
| `Inventory Items` | Cantitățile și `Average cost` pentru fiecare articol |
| `Fixed Assets` | `Acquisition cost` și `Accumulated depreciation` pentru fiecare activ |
| `Intangible Assets` | Costul de achiziție și amortizarea cumulată |
| `Investments` | Cantitatea și `Market price` |
| `Employees` | Dacă soldul este `Debit` sau `Credit`, și suma |
| `Capital Accounts` | `Debit` sau `Credit`, și suma |
| `Special Accounts` | `Debit` sau `Credit`, și suma |
| `Balance Sheet Accounts` | Pentru conturile pe care le-ați creat singur: `Debit` sau `Credit`, și suma |
| `Exchange Rates` | Cursul fiecărei valute străine la început |

Conturile de venituri și de cheltuieli nu au solduri inițiale. Ele pornesc de la zero.

::: tip Debit sau credit?
Activele sunt debite. Datoriile și capitalurile proprii sunt credite. Așadar, un împrumut pe care îl datorați este un credit. Salariile pe care le datorați unui angajat sunt un credit. Banii pe care vi-i datorează un angajat sunt un debit.
:::

## Conturi bancare

Introduceți în `Cleared balance` soldul arătat de extrasul de cont la sfârșitul zilei dinaintea datei de început.

Dacă cecurile pe care le emiseserăți sau depunerile pe care le făcuserăți nu apăreau încă în extras, introduceți-le pe fiecare ca plată sau chitanță obișnuită, cu data la care a fost făcută, și lăsați-o în așteptare. Vedeți [Reconcilierea bancară](/banking/reconciliation/).

Pentru verificare, uitați-vă la tabul `Bank and Cash Accounts`. `Cleared balance` trebuie să fie egal cu extrasul, iar `Actual balance` trebuie să fie egal cu soldul din vechea dumneavoastră evidență, diferența fiind dată de `Pending deposits` și `Pending withdrawals`.

## Clienți și furnizori

Nu există un singur „sold inițial” pentru un client. Manager trebuie să știe care facturi sunt neplătite, pentru ca plățile să poată fi potrivite cu ele, iar extrasele și rapoartele de vechime să fie corecte.

1. Pentru fiecare factură care era neplătită la început, creați-o în tabul `Sales Invoices` cu data emiterii, scadența și referința ei **inițiale**.
2. Dacă o factură fusese plătită parțial, mergeți la `Settings` → `Starting Balances` → `Sales Invoices`, faceți clic pe `New Starting Balance`, alegeți factura și introduceți în `Partial payment` suma deja încasată.

Procedați la fel pentru furnizori, cu `Purchase Invoices`.

Un client care vă plătise în avans sau căruia îi datorați o restituire se introduce ca notă de credit.

::: warning Facturile vechi și profitul acestui an
O factură datată înaintea datei de început își poartă venitul la acea dată anterioară. Dacă tabul `Summary` arată toată perioada, acel venit este inclus în cifra profitului. Pentru a-l lăsa deoparte, setați perioada tabului Total la exercițiul financiar curent: în tabul `Summary` faceți clic pe `Edit`, bifați `Show balances for specified period` și stabiliți datele. Vedeți [Tabul Total](/reports/summary/).
:::

## Stocuri

Pentru fiecare articol, în `Settings` → `Starting Balances` → `Inventory Items`:

1. Alegeți în `Inventory Item` articolul.
2. Bifați `Qty on hand` și introduceți cantitatea din fiecare locație.
3. Dacă ați cumpărat bunuri care nu sosiseră, bifați `Qty to receive` și introduceți-le pe furnizori. Dacă ați vândut bunuri pe care nu le predaserăți, bifați `Qty to deliver` și introduceți-le pe clienți.
4. Introduceți `Average cost` pe unitate. Manager afișează `Qty owned` și `Total cost`.

Apoi adăugați un cost unitar pentru articol, astfel încât primele vânzări să preia un cost: vedeți [Costul stocurilor](/inventory/costing/).

::: warning Și facturile vechi mișcă stocul
O factură neplătită pe care o introduceți cu data ei inițială își numără în continuare articolele de stoc. O factură de vânzare veche își scoate unitățile din stoc, iar o factură de achiziții veche își adaugă unitățile în stoc, peste soldul inițial. Așadar, cantitatea inițială a unui articol este cantitatea **dinaintea** acelor facturi:

- adăugați la ceea ce ați numărat unitățile de pe facturile de vânzare vechi neplătite și
- lăsați deoparte unitățile de pe facturile de achiziții vechi neplătite.

Dacă bunurile fuseseră deja predate sau primite, bifați pe factura veche `Also acts as delivery note` sau `Also acts as goods receipt`. Apoi verificați că `Qty on hand` din tabul `Inventory Items` este egală cu ce se afla cu adevărat pe raft la data de început.
:::

## Mijloace fixe

Creați mai întâi fiecare activ în tabul `Fixed Assets`. Apoi, în `Starting Balances` → `Fixed Assets`, introduceți pentru el `Acquisition cost` inițial și `Accumulated depreciation` până la data de început. Diferența este valoarea lui contabilă.

## Tot restul din bilanț

Împrumuturi, taxe datorate, cheltuieli angajate, plăți în avans: creați contul în planul de conturi, apoi introduceți-i soldul în `Balance Sheet Accounts`.

Pentru `Tax payable`, cea mai simplă cale este să introduceți drept credit pe acel cont ceea ce datorați autorității fiscale la început.

## Cum se echilibrează

Fiecare sold inițial își înregistrează automat cealaltă parte în `Retained earnings`. Nu introduceți niciodată o cifră de echilibrare și nimic nu este „dezechilibrat” cât timp sunteți la jumătatea lucrului.

După ce ați introdus totul, `Retained earnings` este egal cu activele minus datoriile minus capitalul proprietarilor la început, adică exact cât trebuie să fie.

## Verificați-vă lucrul

1. Deschideți `Reports` → `Balance Sheet` și creați un raport cu data zilei dinaintea datei de început.
2. Comparați-l linie cu linie cu bilanțul de închidere din vechiul sistem.
3. Comparați totalul din `Accounts receivable` cu vechea listă de facturi neplătite ale clienților, iar `Accounts payable` cu facturile neplătite de la furnizori.

Dacă `Retained earnings` diferă de vechiul sistem, ceva lipsește sau este introdus pe partea greșită, ori vechiul bilanț nu era echilibrat. Găsiți cauza și corectați acel sold inițial. Nu înregistrați o ajustare în `Retained earnings` pentru a forța cifrele să se potrivească: aceasta ascunde eroarea și lasă greșit un alt cont.

## Dacă vechiul sistem poate exporta o balanță de verificare

Folosiți-o ca listă de control. Fiecare linie de bilanț din ea trebuie să ajungă în Manager printr-una dintre secțiunile de mai sus. Liniile de profit și pierdere dintr-o balanță de verificare de sfârșit de an se află deja în rezultatul reportat și nu se introduc.

Dacă începeți la mijlocul unui an și doriți în Manager veniturile și cheltuielile acestui an până la zi, fie introduceți tranzacțiile de la începutul anului, fie faceți o singură înregistrare în jurnal, cu data zilei dinaintea datei de început, cu totalurile de la începutul anului ale fiecărui cont de venituri și de cheltuieli, echilibrată prin `Retained earnings`.
