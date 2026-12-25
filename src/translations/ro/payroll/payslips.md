---
title: "Fluturași de salariu"
description: "Configurați elementele de fluturaș, creați un fluturaș de salariu, plătiți angajatul și virați ceea ce ați reținut. Cu un exemplu practic."
sourceHash: "594e5123bd7a"
---
Un fluturaș de salariu arată cât a câștigat un angajat într-o perioadă de plată, ce i s-a reținut și cât primește. În contabilitatea dumneavoastră el înregistrează costul salarial și ceea ce datorați angajatului, autorității fiscale și altora.

Un fluturaș de salariu nu mișcă bani. Plata angajatului este un pas separat.

::: note Manager nu calculează impozitul
Manager nu cunoaște grilele de impozit pe venit și nici cotele de asigurări sociale din țara dumneavoastră. Calculați dumneavoastră deducerile sau folosiți un calculator al autorității fiscale și introduceți sumele. Verificați `Extensions` din bara de sus: pentru unele țări există o extensie de salarizare.
:::

## 1. Configurați elementele de fluturaș

Elementele de fluturaș sunt cărămizile: felurile de câștiguri, deduceri și contribuții care apar pe fluturașii dumneavoastră de salariu. Le configurați o singură dată în `Settings` → `Payslip Items`.

| Fel | Ce este | Exemple | Dumneavoastră alegeți |
|---|---|---|---|
| Câștiguri | Ce câștigă angajatul | Salariu lunar, salariu pe oră, ore suplimentare, primă, comision | Un cont de cheltuieli, de exemplu „Salarii” |
| Deduceri | Ce se reține din salariul angajatului | Impozit pe venit reținut, contribuția angajatului la pensie, rambursarea unui împrumut | De obicei un cont de datorii, de exemplu „Impozit pe salarii de plată” |
| Contribuții | Ce plătiți dumneavoastră peste salariul angajatului | Contribuția angajatorului la pensie, asigurările sociale datorate de angajator | Un cont de cheltuieli și un cont de datorii |

Creați mai întâi conturile în [planul de conturi](/accountants/chart-of-accounts/). Cele obișnuite:

- Cheltuieli: „Cheltuieli cu salariile”, „Contribuțiile angajatorului la pensii”
- Datorii: „Impozit pe salarii de plată”, „Contribuții la pensii de plată”

Un element fără cont își trimite sumele în `Suspense`.

Câteva lucruri care vă ajută când hotărâți asupra elementelor și a conturilor:

- **Elementele sunt ceea ce vede angajatul. Conturile sunt ceea ce vedeți dumneavoastră.** Mai multe elemente pot folosi același cont. „Salariu de bază”, „Indemnizație de concediu” și „Ore suplimentare” pot merge toate în „Cheltuieli cu salariile” sau fiecare în contul lui, dacă le vreți separate în contul de profit și pierdere. Verificați dacă autoritatea fiscală cere raportarea separată a unor feluri de venituri salariale.
- **Alegeți contul unei deduceri întrebându-vă cine primește banii.** Impozitul merge la autoritatea fiscală, iar cotizațiile sindicale la sindicat, deci acestea sunt conturi de datorii. O deducere pe care o păstrează chiar firma, cum ar fi rambursarea unui împrumut acordat unui angajat, merge în contul de activ în care se află împrumutul. Vedeți [Avansuri și împrumuturi acordate personalului](/payroll/employees/#advances-and-loans-to-staff).
- **O contribuție este în același timp un cost și o datorie.** O plătiți peste salariul angajatului, deci este o cheltuială. Nu ați virat-o încă, deci este și o datorie. De aceea un element de tip contribuție are două conturi. Contribuțiile la pensie ale angajatorului și ale angajatului pot folosi același cont de datorii, pentru că ambele merg la același fond.
- **Elemente vechi.** Bifați `Inactive` pe un element pe care nu îl mai folosiți. El rămâne pe fluturașii de salariu din trecut.

## 2. Creați un fluturaș de salariu

Activați `Payslips` din `Customize`. Faceți clic pe `New Payslip`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Data plății sau ultima zi a perioadei de plată |
| `Reference` | Opțional |
| `Employee` | Pentru cine este |
| `Description` | De exemplu „Salariu pentru martie” |
| Liniile din `Earnings` | `Item`, opțional `Description`, `Units` și tariful (de exemplu ore × tariful orar; pentru un salariu lunar, 1 × suma) |
| Liniile din `Deductions` | `Item`, `Amount` |
| Liniile din `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | Tipărește pe fluturaș totalurile de la începutul anului până la zi. Introduceți data de la care încep totalurile |

Faceți clic pe `Create`. Fluturașul de salariu arată `Gross pay`, `Deduction`, `Net pay` și `Contribution`.

- **Plată brută** = totalul câștigurilor
- **Plată netă** = plata brută − deducerile. Aceasta este suma pe care o primește angajatul.
- **Contribuțiile** nu schimbă plata netă.

## 3. Exemplu practic

Maria câștigă 3,000 pe lună. Îi rețineți 450 impozit pe venit și 150 pentru pensie. Dumneavoastră contribuiți în plus cu 240 la pensia ei.

| | Sumă |
|---|--:|
| Câștiguri: Salariu | 3,000.00 |
| Deducere: Impozit pe venit | 450.00 |
| Deducere: Pensie (angajat) | 150.00 |
| **Plată netă** | **2,400.00** |
| Contribuție: Pensie (angajator) | 240.00 |

Ce face fluturașul de salariu în conturile dumneavoastră:

| Cont | Debit | Credit |
|---|--:|--:|
| Cheltuieli cu salariile | 3,000.00 | |
| Contribuțiile angajatorului la pensii | 240.00 | |
| Impozit pe salarii de plată | | 450.00 |
| Contribuții la pensii de plată | | 390.00 |
| Cont bancar angajat (Maria) | | 2,400.00 |

Costul dumneavoastră salarial pe lună este 3,240. Îi datorați Mariei 2,400, autorității fiscale 450 și fondului de pensii 390.

## 4. Plătiți angajatul

Există trei moduri de a începe plata. Toate duc la aceeași înregistrare contabilă.

| Situație | Ce faceți |
|---|---|
| Un fluturaș de salariu pentru un angajat | Deschideți fluturașul și faceți clic pe `Copy to` → `New Payment`. Linia este completată cu `Employee clearing account`, cu angajatul și cu plata netă. Alegeți contul bancar în `Paid from` |
| Toți angajații deodată, în ziua de salarii | În tabul `Employees` deschideți `Amount to pay` și faceți clic pe `New Payment`. Plata are câte o linie pentru fiecare angajat căruia îi datorați bani, cu suma datorată. În `Payee` introduceți ceva de felul „Salarii” |
| Manual | `Payments` → `New Payment`. `Paid from`: contul dumneavoastră bancar. Linie: `Account` `Employee clearing account`, apoi angajatul. Sumă: cât plătiți |

Dacă îi datorați unui angajat bani pentru mai mulți fluturași de salariu sau și pentru deconturi de cheltuieli, plătiți-i întregul sold pe o singură linie. Faceți clic pe sold în tabul `Employees` pentru a vedea din ce este alcătuit.

Înregistrarea unei plăți nu trimite niciun ban. Faceți și transferurile bancare, scrieți cecurile sau pregătiți plicurile cu salarii.

| Cont | Debit | Credit |
|---|--:|--:|
| Cont bancar angajat (Maria) | 2,400.00 | |
| Numerar și asimilate | | 2,400.00 |

Soldul Mariei a revenit la zero.

::: warning Nu înregistrați salariile plătite drept cheltuială
Cheltuiala a fost înregistrată de fluturașul de salariu. Dacă și plata merge în „Salarii”, costul dumneavoastră salarial se dublează, iar `Employee clearing account` crește întruna. Plățile către personal merg în `Employee clearing account`.
:::

## 5. Virați deducerile

Când plătiți autorității fiscale, înregistrați o plată în „Impozit pe salarii de plată”. Când plătiți fondului de pensii, înregistrați o plată în „Contribuții la pensii de plată”. Aceste conturi trebuie să revină la zero după fiecare plată.

## Fluturași de salariu care se repetă

Pentru personalul cu salariu fix, al cărui fluturaș este același în fiecare lună, configurați un fluturaș de salariu recurent în `Settings` → `Recurring Transactions`. Vedeți [Tranzacții recurente](/customize/recurring-transactions/).

## Trimiterea fluturașilor de salariu

Din ecranul de vizualizare al unui fluturaș de salariu folosiți `Print`, `PDF` sau `Email`. Pentru a tipări deodată toți fluturașii unei perioade de plată, folosiți `Batch View` în tabul `Payslips`.

## Proiecte și divizii

Liniile de câștiguri pot avea `Project` și `Division`, astfel încât costul salarial să poată fi atribuit unei lucrări sau unui departament.

## Întrebări frecvente

**Un angajat a primit o sumă greșită.** Editați fluturașul de salariu. Soldul angajatului arată diferența, pe care o regularizați la următoarea plată.

**Indemnizație de concediu, indemnizație de boală, sporuri.** Creați câte un element de tip câștig pentru fiecare fel pe care vreți să îl vedeți separat pe fluturașii de salariu și în `Payslip Summary`.

**Beneficii care sunt impozitate, dar nu se plătesc în bani.** Adăugați-le ca element de tip câștig și scădeți aceeași sumă cu un element de tip deducere, astfel încât plata netă să rămână neschimbată, iar totalurile pentru impozit să fie corecte.

**Colaboratori independenți.** Un colaborator care vă emite factură este un furnizor, nu un angajat.
