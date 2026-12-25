---
title: "Deconturi de cheltuieli"
description: "Înregistrați costurile afacerii pe care cineva le-a plătit din banii proprii și restituiți-i banii."
sourceHash: "c3de8b983313"
---
Un angajat cumpără hârtie de imprimantă cu cardul personal. Proprietarul plătește un prânz de afaceri cu numerar din portofelul lui. Afacerea nu a plătit, deci nu există nicio plată de înregistrat, dar există o cheltuială, iar afacerea îi datorează acum bani acelei persoane.

Un decont de cheltuieli le înregistrează pe amândouă. Pe ecran, Manager îl numește „Solicitare cheltuială”.

Folosiți-l și pentru un cost al afacerii plătit cu un card de credit personal. Nu configurați cardul personal ca pe un cont bancar.

Deconturile de cheltuieli sunt bune și pentru indemnizații: un tarif pe kilometru pentru folosirea unei mașini personale sau o diurnă zilnică de masă. Niciun magazin nu a fost plătit, dar afacerea are un cost și îi datorează bani persoanei. Descrieți indemnizația în `Payee` sau în `Description`, de exemplu „Indemnizație kilometrică”, și introduceți cantitatea și tariful pe linie.

Activați `Expense Claims` cu `Customize`.

## Cine poate fi plătitorul

| Plătitor | Se configurează în | Afacerea îi datorează apoi prin |
|---|---|---|
| Un angajat | Tabul `Employees` | `Employee clearing account` |
| Un proprietar | Tabul `Capital Accounts` | Contul lui de capital |
| Oricine altcineva | `Settings` → `Expense Claim Payers` | `Expense claims` |

O persoană poate fi configurată în mai multe dintre aceste locuri. Un asociat poate fi adăugat și ca plătitor de deconturi de cheltuieli, pentru ca deconturile de zi cu zi să nu ajungă în contul lui de capital. El apare atunci de două ori în lista `Paid by`, așa că dați celor două înregistrări nume pe care să le puteți deosebi.

## Introducerea unui decont

Deschideți `Expense Claims` și faceți clic pe `New Expense Claim`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Data de pe bon |
| `Reference` | Opțional |
| `Paid by` | Persoana care a plătit |
| `Payee` | Magazinul sau furnizorul la care au ajuns banii |
| `Description` | Opțional |
| Linii | `Account` (cheltuiala), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Bifați dacă sumele de pe bon includ taxa, așa cum se întâmplă de obicei |

Atașați o fotografie a bonului după salvare.

Dacă acest cost va fi refacturat unui client, alegeți drept cont `Billable expenses` și apoi clientul. Vedeți [Timp și cheltuieli facturabile](/sales/billable-time/).

## Ce face

Un decont al unui angajat pentru birotică de 66.00, cu taxă de 10% inclusă:

| Cont | Debit | Credit |
|---|--:|--:|
| Birotică | 60.00 | |
| TVA de plată | 6.00 | |
| Cont bancar angajat (angajatul) | | 66.00 |

## Restituirea banilor către persoană

Înregistrați o plată pe același cont pe care l-a creditat decontul:

| Plătitorul a fost | Linia plății |
|---|---|
| Un angajat | `Employee clearing account` → angajatul. Sau adăugați suma la următoarea plată a salariului său: decontul este deja în soldul lui |
| Un proprietar | Adesea nimic. Decontul a mărit suma pe care afacerea o datorează proprietarului, la fel ca un aport. Dacă totuși o plătiți: `Capital Accounts` → proprietarul |
| Un plătitor de deconturi de cheltuieli | `Expense claims` → plătitorul |

Un administrator sau un întreprinzător individual configurat ca plătitor de deconturi de cheltuieli poate să nu vrea banii înapoi. Atunci închideți decontul cu o [înregistrare în jurnal](/accountants/journal-entries/): debitați `Expense claims` → plătitorul și creditați contul de împrumut al administratorului sau contul de capitaluri proprii al proprietarului.

## Decont de cheltuieli sau plată?

| Cine a plătit | Folosiți |
|---|---|
| Afacerea, din contul bancar, cu cardul sau din casă | O plată |
| O persoană, din banii proprii | Un decont de cheltuieli |
| Un furnizor, pe credit | O factură de achiziții |

`Reports` → `Expense Claims Summary` arată deconturile, restituirile și soldul datorat pentru fiecare plătitor de deconturi de cheltuieli. Nu include deconturile angajaților, care se află în soldul fiecărui angajat din tabul `Employees`, și nici pe cele ale proprietarilor, care se află în conturile lor de capital. Dacă vreți deconturile tuturor într-un singur raport, configurați pe toată lumea ca plătitor de deconturi de cheltuieli.
