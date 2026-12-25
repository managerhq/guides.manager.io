---
title: "Primele dumneavoastră tranzacții"
description: "Un exercițiu de o jumătate de oră. Adăugați un cont bancar, înregistrați o plată și o chitanță, facturați un client, încasați banii și citiți rezultatul în tabul Total."
sourceHash: "a1d2e2c4a81c"
---
Acest exercițiu parcurge, într-o companie nouă și goală, lucrurile pe care majoritatea firmelor le fac în fiecare săptămână. Dacă doriți, folosiți o companie de test: creați una cu numele „Exercițiu” din ecranul `Businesses` și eliminați-o la sfârșit. Vedeți [Exersați într-o companie de test](/start/practice-business/).

## 1. Activați taburile

Faceți clic pe `Customize` și bifați `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` și `Sales Invoices`. Faceți clic pe `Update`.

## 2. Adăugați un cont bancar

1. Deschideți `Bank and Cash Accounts` și faceți clic pe `New Bank or Cash Account`.
2. În câmpul `Name`, scrieți cum numiți dumneavoastră contul, de exemplu „Cont curent firmă”.
3. Faceți clic pe `Create`.

Contul pornește de la zero. Dacă în contul dumneavoastră real există deja bani, îi comunicați programului în `Settings` → `Starting Balances`. Vedeți [Solduri inițiale](/accountants/starting-balances/). Pentru acest exercițiu, lăsați soldul zero.

Uitați-vă acum la tabul `Summary`. Sub `Assets` a apărut o linie nouă: `Cash & cash equivalents`. Manager a adăugat acest cont pentru dumneavoastră.

## 3. Înregistrați banii aduși de proprietar

Nu puteți cheltui dintr-un cont gol, așa că mai întâi înregistrați banii proprietarului.

1. Activați tabul `Capital Accounts` cu `Customize`, deschideți-l, faceți clic pe `New Capital Account`, introduceți numele proprietarului și faceți clic pe `Create`.
2. Deschideți `Receipts` și faceți clic pe `New Receipt`.
3. Completați câmpul `Date`. Alegeți contul bancar în câmpul `Received in`.
4. Pe prima linie, alegeți `Capital Accounts` în câmpul `Account`, apoi alegeți proprietarul.
5. Introduceți suma de 5,000. Faceți clic pe `Create`.

În `Summary`, `Cash & cash equivalents` arată 5,000.00, la fel și `Capital Accounts` de sub `Equity`. Profitul este tot zero: banii proprietarului nu sunt venit.

## 4. Creați un cont de cheltuieli și plătiți o factură

Manager nu vine cu o listă de conturi de venituri și cheltuieli. Le creați pe cele de care are nevoie firma dumneavoastră.

1. Mergeți la `Settings` → `Chart of Accounts`.
2. În partea `Profit and Loss Statement`, faceți clic pe `New Account`.
3. Dați-i numele „Chirie” și faceți clic pe `Create`. Procedați la fel pentru „Vânzări” și „Rechizite de birou”.

Acum plătiți chiria:

1. Deschideți `Payments` și faceți clic pe `New Payment`.
2. Completați câmpul `Date` și alegeți contul bancar în câmpul `Paid from`.
3. În câmpul `Payee`, alegeți `Other` și scrieți numele proprietarului spațiului închiriat.
4. Pe linie, alegeți `Rent` în câmpul `Account` și introduceți 800.
5. Faceți clic pe `Create`.

`Summary` arată acum `Rent` 800.00 la cheltuieli, o pierdere netă de 800.00 și 4,200.00 în bancă.

## 5. Facturați un client

1. Deschideți `Customers`, faceți clic pe `New Customer`, introduceți un nume și faceți clic pe `Create`.
2. Deschideți `Sales Invoices` și faceți clic pe `New Sales Invoice`.
3. Completați câmpul `Issue date` și alegeți clientul în câmpul `Customer`.
4. Pe linie, completați câmpul `Description`, alegeți `Sales` în câmpul `Account`, introduceți 1 în câmpul `Qty` și 1,500 în câmpul `Unit price`.
5. Faceți clic pe `Create`.

Acum vedeți factura așa cum o va vedea clientul. Folosiți `Print`, `PDF` sau `Email` ca să o trimiteți.

Verificați `Summary`: `Accounts receivable` arată 1,500.00, iar `Sales` 1,500.00. Aveți un profit de 700.00, iar soldul din bancă nu s-a schimbat. Vânzarea contează de la data facturii, indiferent dacă ați fost plătit sau nu.

În lista `Sales Invoices`, factura are în coloana `Balance due` suma de 1,500.00.

## 6. Încasați banii

1. Deschideți factura cu `View`.
2. Faceți clic pe `Copy to`, apoi pe `New Receipt`.
3. Manager completează clientul, contul `Accounts receivable`, factura și suma rămasă de încasat. Alegeți contul bancar în câmpul `Received in` și completați câmpul `Date`.
4. Faceți clic pe `Create`.

Starea facturii este acum `Paid in full`. În `Summary`, `Accounts receivable` a revenit la zero, iar în bancă sunt 5,700.00. Profitul este tot 700.00, pentru că încasarea doar a transformat un activ (o datorie a clientului față de dumneavoastră) în altul (bani).

## 7. Citiți rezultatul

Tabul `Summary` ar trebui să arate:

| Bilanț | | Profit și pierdere | |
|---|--:|---|--:|
| Numerar și asimilate | 5,700.00 | Vânzări | 1,500.00 |
| Conturi de capital | 5,000.00 | Chirie | 800.00 |
| Rezultat reportat | 700.00 | Profit (pierdere) net (ă) | 700.00 |

`Retained earnings` este numele pe care Manager îl dă profitului păstrat în firmă. Este întotdeauna egal cu tot profitul de până acum, așa că bilanțul se echilibrează: 5,700 active, 5,000 de la proprietar plus 700 câștigați.

Faceți clic pe oricare dintre cifre. Fiecare deschide tranzacțiile din spatele ei.

## Ce ați învățat

- Banii care intră sunt o **chitanță**. Banii care ies sunt o **plată**. Fiecare are nevoie de un cont bancar sau de numerar și de un cont care spune pentru ce au fost banii.
- O **factură de vânzare** înregistrează venitul în ziua în care facturați și o datorie a clientului față de dumneavoastră. O **chitanță** înregistrată în contul `Accounts receivable` stinge datoria.
- Unele conturi sunt create de Manager. Conturile de venituri și cheltuieli le creați dumneavoastră.
- `Summary` arată întotdeauna situația curentă. Nimic nu trebuie trecut în cartea mare și nimic nu trebuie închis.

## Ce urmează

- [Configurarea pentru lucrul real](/start/setup-checklist/)
- [Conturi bancare și de numerar](/banking/bank-accounts/)
- [Facturi de vânzare](/sales/sales-invoices/)
- [Contabilitatea în zece minute](/concepts/the-big-picture/), dacă termenii de mai sus au fost noi pentru dumneavoastră
