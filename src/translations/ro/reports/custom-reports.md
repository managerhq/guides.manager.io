---
title: "Rapoarte personalizate și interogări avansate"
navTitle: "Rapoarte personalizate"
description: "Construiți propriul raport pe baza cărții mari sau propria vizualizare a oricărei liste, alegând coloanele, filtrele, sortarea și gruparea."
sourceHash: "1ab2f21e90d6"
---
Când niciun raport predefinit nu răspunde la întrebarea dumneavoastră, Manager are două instrumente cu care vă puteți concepe propriul raport. Ele folosesc aceleași patru elemente de construcție:

| Element | Ce stabilește |
|---|---|
| `Select` | Ce coloane se afișează |
| `Where` | Ce rânduri se includ |
| `Order by` | Cum se sortează |
| `Group by` | După ce se totalizează |

`Select` este prezent întotdeauna. Celelalte trei sunt casete de bifat: bifați una pentru a-i adăuga rândurile.

| | Rapoarte personalizate | Interogări avansate |
|---|---|---|
| Lucrează cu | Tranzacțiile din cartea mare: fiecare înregistrare din companie | Rândurile unui tab, de exemplu facturile de vânzare sau clienții |
| Se găsesc în | `Reports` → `Custom Reports` | Lista derulantă de lângă `Search`, în orice listă |
| Bune pentru | „Cheltuieli pe furnizori”, „vânzări pe proiecte și pe luni” | „Facturi neplătite de peste 1,000”, „clienții dintr-un oraș” |

## Interogări avansate

O interogare avansată este o vizualizare salvată a unei liste.

### Crearea unei interogări

1. Deschideți tabul, de exemplu `Sales Invoices`.
2. Deschideți lista derulantă de lângă caseta `Search` și faceți clic pe `New Advanced Query`.
3. Dați-i un nume în `Name`.
4. În `Select`, alegeți coloanele.
5. Opțional, adăugați condiții, sortare și grupare.
6. Faceți clic pe `Create`.

Interogarea este salvată pentru acel tab. O alegeți din aceeași listă derulantă ori de câte ori aveți nevoie de ea.

### Condiții

Fiecare condiție compară o coloană cu o valoare: este egal cu, conține, este mai mare decât, este gol și așa mai departe. Pentru ca un rând să fie afișat, toate condițiile trebuie să fie îndeplinite.

### Grupare

Grupați după o coloană pentru a obține câte un rând pentru fiecare valoare. Coloanele numerice sunt totalizate.

### Exemple

| Tab | Interogare | Configurare |
|---|---|---|
| `Sales Invoices` | Restanțe pe clienți | Condiție: `Status` este `Overdue`. Grupare după `Customer`. Coloane selectate: `Customer`, `Balance due` |
| `Sales Invoices` | Facturile din luna aceasta | Condiție: `Issue date` este în cursul lunii. Sortare după `Issue date` |
| `Payments` | Plățile către un beneficiar | Condiție: `Payee` conține numele |
| `Inventory Items` | Articole care trebuie comandate din nou | Condiție: `Qty to order` este mai mare decât 0. Coloane selectate: `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clienți care și-au depășit limita | Condiție: `Available credit` este mai mic decât 0 |

Câmpurile personalizate pot fi folosite drept coloane, condiții și grupuri. Acesta este principalul motiv pentru a le adăuga: vedeți [Câmpuri personalizate](/customize/custom-fields/).

Folosiți `Copy to clipboard` pentru a duce rezultatul într-o foaie de calcul.

## Rapoarte personalizate

Un raport personalizat interoghează cartea mare: fiecare debit și fiecare credit pe care Manager le deduce din documentele dumneavoastră.

### Crearea unui raport

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Introduceți un nume în `Name` și perioada în `From` și `To`.
3. Alegeți o valoare pentru `Accounting method`.
4. Construiți interogarea cu `Select` și, opțional, cu condiții, ordonare și grupare.
5. Faceți clic pe `Create`.

Fiecare rând din `Select` devine o coloană. Dacă numele câmpului este lung, scrieți-i un titlu mai scurt în `Alias`. Cu `Group by` bifat puteți bifa și `Groups to collapse`, care afișează fiecare grup ca un singur rând de total.

### Ce puteți întreba

Fiecare înregistrare din cartea mare își cunoaște data, contul, suma, documentul din care provine și, acolo unde este cazul, clientul, furnizorul, articolul de stoc, proiectul, divizia și codul de taxă. Așadar puteți pune întrebări precum:

| Întrebare | Grupare după | Condiție |
|---|---|---|
| Cheltuieli pe furnizori | Furnizor | Contul face parte din grupurile dumneavoastră de cheltuieli |
| Vânzări pe proiecte | Proiect | Contul este contul dumneavoastră de vânzări |
| Cheltuieli pe divizii și conturi | Divizie, cont | – |

Începeți cu o selecție mică și o perioadă scurtă, uitați-vă la rezultat, apoi rafinați.

Două lucruri îi încurcă pe utilizatori:

- **Rândurile sunt înregistrări contabile, nu documente.** O singură factură de vânzare pentru un articol de stoc se înregistrează în creanțe, vânzări, taxă, stocuri și costul vânzărilor, deci fără o condiție apare de mai multe ori. Adăugați o condiție `Where` pe cont pentru a păstra înregistrările pe care le doriți.
- **Condițiile sunt legate prin „și”.** O înregistrare trebuie să le îndeplinească pe toate. Nu există „sau”: pentru a obține „aceasta sau aceea”, excludeți în schimb tot restul.

Pentru a face o variantă a unui raport, deschideți-l cu `View`, faceți clic pe `Clone` și modificați copia.

## Ce instrument folosiți și când

| Ce doriți | Ce folosiți |
|---|---|
| Un alt set de coloane într-o listă | `Edit columns`: vedeți [Liste și instrumente pentru operațiuni în lot](/customize/lists-and-bulk-tools/) |
| O listă de documente filtrată sau totalizată | O interogare avansată |
| Totaluri ale mișcărilor din conturi după o anumită dimensiune | Un raport personalizat |
| Situații standard | [Toate rapoartele](/reports/all-reports/) |
