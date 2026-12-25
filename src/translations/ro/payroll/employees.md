---
title: "Angajați"
description: "Adăugați persoanele pe care le plătiți și înțelegeți soldul pe care Manager îl ține pentru fiecare."
sourceHash: "8b2e4ff1237c"
---
Tabul `Employees` conține persoanele de pe statul dumneavoastră de plată. Pentru fiecare, Manager ține un sold curent: cât le datorează firma sau cât datorează ele firmei.

Activați `Employees` din `Customize`.

## Aveți nevoie de acest tab?

::: note Cine este considerat angajat
Hotărăște legislația locală. O persoană plătită cu regularitate poate fi totuși un asociat sau un întreprinzător individual, ale cărui venituri sunt [retrageri](/assets/capital-accounts/), ori un subcontractant, care este un [furnizor](/purchases/suppliers/). Introduceți o persoană ca angajat atunci când ceea ce îi plătiți este un salariu.
:::

Dacă un serviciu de salarizare sau contabilul dumneavoastră calculează salariile și ține evidența fiecărei persoane, s-ar putea să nu aveți nevoie deloc de `Employees` și de `Payslips`. Înregistrați în schimb fiecare plată a salariilor ca pe câteva sume globale, pornind de la cifrele pe care vi le dă serviciul: salariile plătite și impozitul și celelalte sume virate. Este varianta mai simplă acolo unde regulile de salarizare sunt complicate sau se schimbă des.

Folosiți taburile atunci când doriți ca Manager să întocmească fluturași de salariu și să țină un sold pentru fiecare persoană.

## Adăugarea unui angajat

Deschideți `Employees`, faceți clic pe `New Employee`, completați formularul și faceți clic pe `Create`.

| Câmp | La ce servește |
|---|---|
| `Name` | Se tipărește pe fluturașii de salariu |
| `Code` | Opțional: un număr de angajat |
| `Address` | Se tipărește pe fluturașii de salariu |
| `Email` | Se folosește când trimiteți fluturașii de salariu prin e-mail |
| `Currency` | Dacă angajatul este plătit într-o valută străină |
| `Division` | Dacă folosiți divizii |
| `Control account` | Dacă ați creat conturi de control personalizate pentru angajați |
| `Inactive` | Ascunde o persoană care a plecat. Istoricul ei rămâne. Debifați dacă se întoarce |

Dacă în ziua în care ați început să folosiți Manager datorați salarii unui angajat sau el vă datora bani, introduceți suma în `Settings` → `Starting Balances` → `Employees`. Vedeți [Solduri inițiale](/accountants/starting-balances/).

## Soldul angajatului

Soldul fiecărui angajat se află într-un cont numit `Employee clearing account`, care apare în bilanț la datorii.

| Ce se întâmplă | Efectul asupra soldului |
|---|---|
| Emiteți un fluturaș de salariu | Crește cu plata netă: îi datorați bani |
| Îi plătiți salariul | Scade |
| Solicită decontarea unor cheltuieli pe care le-a plătit el | Crește |
| Îi dați un avans | Scade, eventual sub zero: el vă datorează bani |

Lista arată soldul și o stare:

| `Status` | Semnificație |
|---|---|
| `Paid` | Soldul este zero |
| `Unpaid` | Îi datorați bani angajatului |
| `Paid in advance` | Angajatul vă datorează bani sau a fost plătit înaintea unui fluturaș de salariu |

Faceți clic pe un sold pentru a vedea fluturașii de salariu și plățile din spatele lui.

Butonul `Amount to pay` afișează toți angajații cărora le datorați bani, ceea ce este util în ziua de salarii.

## Rutina obișnuită

1. **Creați un fluturaș de salariu** pentru fiecare angajat, pentru perioada de plată. Acesta înregistrează costul salarial și ceea ce datorați. Vedeți [Fluturași de salariu](/payroll/payslips/).
2. **Plătiți** fiecare angajat. Înregistrați o plată cu `Employee clearing account` și cu angajatul pe linie.
3. **Plătiți autorității fiscale** și fondurilor de pensii sumele pe care le-ați reținut.

## Avansuri și împrumuturi acordate personalului

Pentru a da un avans, înregistrați o plată în `Employee clearing account` → angajatul. Starea lui devine `Paid in advance`. Următorul fluturaș de salariu o reduce.

Pentru un împrumut pe termen mai lung, rambursat în multe luni, ați putea prefera un cont de control personalizat separat pentru angajați, numit de exemplu „Împrumuturi acordate angajaților”, astfel încât împrumuturile să nu se amestece cu salariile datorate. Vedeți [Conturi de control](/accountants/control-accounts/).

O altă cale este să țineți împrumutul în afara soldului angajatului și să luați ratele din salariul lui:

1. Creați în planul de conturi un cont de activ, de exemplu „Împrumuturi acordate angajaților”.
2. Când predați împrumutul, înregistrați o plată în acel cont.
3. Creați un [element de fluturaș](/payroll/payslips/) de tip deducere, de exemplu „Rambursare împrumut”, având drept cont „Împrumuturi acordate angajaților”.
4. Adăugați deducerea pe fiecare fluturaș de salariu până când împrumutul este rambursat.

Fiecare fluturaș de salariu reduce atunci împrumutul și plata netă a angajatului cu aceeași sumă. Un cont obișnuit ține un singur total pentru tot personalul, așa că această cale se potrivește unei firme care are de urmărit doar câteva împrumuturi.

## Rapoarte

| Raport | Ce arată |
|---|---|
| `Employee Summary` | Totalurile fluturașilor de salariu pentru fiecare angajat, pe o perioadă |
| `Employee Statements (Transactions)` | Fiecare fluturaș de salariu și fiecare plată a unui angajat |
| `Payslip Summary` | Totalurile fiecărui element de fluturaș, pe o perioadă |
| `Payslip Totals per Item and Employee` | Același lucru, defalcat pe angajați |
