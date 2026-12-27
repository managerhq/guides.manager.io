---
title: "Furnizori"
description: "Adăugați firmele de la care cumpărați pe credit și țineți evidența sumelor pe care le datorați fiecăreia."
sourceHash: "d66bb6988759"
---
Un furnizor în Manager este cineva care vă trimite facturi pe care le plătiți mai târziu. Nu aveți nevoie de o fișă de furnizor pentru lucrurile pe care le plătiți pe loc: înregistrați o [plată](/banking/receipts-and-payments/) și tastați numele.

Activați tabul `Suppliers` cu `Customize`.

## Adăugarea unui furnizor

Deschideți `Suppliers`, faceți clic pe `New Supplier`, completați formularul și faceți clic pe `Create`.

| Câmp | Ce face |
|---|---|
| `Name` | Numele furnizorului |
| `Code` | Opțional. Îl puteți tasta în locul numelui |
| `Credit limit` | Suma maximă pe care furnizorul vă lasă să i-o datorați. Manager arată cât a mai rămas |
| `Currency` | Apare dacă aveți valute străine. Comenzile, facturile și notele de debit pentru furnizor sunt atunci în acea valută |
| `Address` | Tipărită pe comenzile de achiziție |
| `Email` | Folosit când trimiteți prin e-mail o comandă de achiziție |
| `Division` | Apare dacă folosiți divizii |
| `Control account` | Apare dacă ați creat conturi de control personalizate pentru furnizori |
| `Inactive` | Ascunde furnizorul din liste |

Un furnizor cu tranzacții nu poate fi șters, pentru că tranzacțiile ar rămâne fără furnizor. Bifați în schimb `Inactive`. Furnizorii inactivi rămân la sfârșitul listei `Suppliers`, estompați, unde îi puteți edita și puteți debifa din nou caseta.

`Code` este util nu numai pentru introducerea rapidă: deosebește doi furnizori cu același nume sau două departamente de comenzi ale aceleiași firme, pe care le-ați configurat ca furnizori separați. Ca să înregistrați orice altceva despre un furnizor, de exemplu o persoană de contact, adăugați un [câmp personalizat](/customize/custom-fields/).

## Citirea listei

| Coloană | Semnificație |
|---|---|
| `Accounts payable` | Ce îi datorați furnizorului acum, în valuta lui. Faceți clic pentru tranzacții |
| `Status` | `Paid` când soldul este zero, `Unpaid` când îi datorați, `Overpaid` când el vă datorează dumneavoastră |
| `Available credit` | `Credit limit` minus `Accounts payable` |
| `Qty to receive` | Bunuri pe care furnizorul le-a facturat și care nu au sosit |
| `Qty awaiting invoice` | Bunuri care au sosit, dar pe care furnizorul nu le-a facturat |
| `Withholding tax payable` | Impozitul pe care l-ați reținut din plățile către furnizor și pe care încă îl datorați autorității fiscale |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Câte sunt din fiecare. Faceți clic ca să le vedeți |

Totalul coloanei `Accounts payable` este linia `Accounts payable` din bilanțul dumneavoastră.

## Extrase și vechimea datoriilor

| Raport | Arată |
|---|---|
| `Aged Payables` | Facturile neplătite ale furnizorilor, după cât de mult au depășit scadența. Folosiți-l ca să planificați plățile |
| `Supplier Summary` | Soldul inițial, sumele facturate, sumele plătite și soldul final pentru fiecare furnizor într-o perioadă |
| `Supplier Statements (Unpaid Invoices)` | Facturile neplătite ale unui singur furnizor |
| `Supplier Statements (Transactions)` | Tot ce s-a întâmplat cu un furnizor într-o perioadă, pentru verificarea cu extrasul pe care vi l-a trimis el |

Extrasele de furnizor sunt pentru uzul dumneavoastră. Rareori se trimit furnizorului.

În `Supplier Statements (Transactions)`, debitele și creditele sunt văzute din punctul de vedere al sumei pe care o datorați: o factură este un credit, pentru că mărește datoria, iar o plată este un debit.

Pe un extras apare numai ce a trecut prin `Accounts payable`. O factură pe care ați achitat-o printr-o plată simplă pe un cont de cheltuieli nu apare, chiar dacă ați ales furnizorul în `Payee`.

## Când nu aveți deloc nevoie de furnizori

Dacă plătiți fiecare factură imediat ce sosește, puteți renunța la `Suppliers` și la `Purchase Invoices` și puteți înregistra fiecare factură ca plată pe un cont de cheltuieli. Pierdeți posibilitatea de a vedea cât datorați, pentru că nu datorați niciodată nimic mult timp.

Puteți combina cele două: facturi pentru furnizorii care vă acordă credit, plăți simple pentru magazin, utilități și orice cumpărați cu cardul. Țineți minte că o plată simplă nu consumă un avans sau un credit pe care îl aveți la un furnizor și nu face parte din istoricul acelui furnizor. Pentru asta, introduceți o factură de achiziții și plătiți-o.

Folosiți furnizori și facturi de achiziții atunci când:

- plătiți facturile la ceva timp după ce le primiți,
- vreți ca fiecare cheltuială să fie luată în calcul în luna căreia îi aparține, nu în luna în care plătiți,
- cumpărați stoc pe credit, sau
- aveți nevoie de o listă cu ce datorați.
