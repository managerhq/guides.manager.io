---
title: "Importul extraselor bancare"
description: "Descărcați de la bancă un fișier cu extrasul, importați-l și transformați rândurile în chitanțe și plăți categorizate."
sourceHash: "620e975c6a2b"
---
În loc să tastați fiecare chitanță și fiecare plată, puteți descărca un fișier de la bancă și îl puteți lăsa pe Manager să le creeze. Apoi îi spuneți lui Manager pentru ce a fost fiecare.

## 1. Descărcați un fișier de la bancă

În aplicația de internet banking, căutați „export” sau „descărcare tranzacții”. Alegeți unul dintre aceste formate, dacă vă este oferit:

| Format | Extensia fișierului | Observații |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Fiabil |
| QIF | `.qif` | Fiabil |
| MT940 | `.sta`, `.swi`, `.940` | Fiabil |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Fiabil |
| IIF | `.iif` | Fiabil |
| CSV | `.csv` | Funcționează dacă fișierul are un rând de antet. Vedeți mai jos |

Extrasele în format PDF nu pot fi importate.

### Dacă folosiți CSV

Un fișier CSV este un tabel simplu, iar fiecare bancă își aranjează fișierele altfel. Manager are nevoie de:

- Un prim rând cu titlurile coloanelor.
- O coloană cu data, intitulată de exemplu ``Date`` sau ``Transaction Date``.
- O coloană cu suma, intitulată de exemplu ``Amount``. Sau două coloane, ``Debit`` și ``Credit``.
- Opțional, ``Description``, ``Payee`` și ``Reference``.

Dacă fișierul băncii are alte titluri, deschideți-l într-un program de calcul tabelar, redenumiți titlurile și salvați-l din nou ca CSV.

Un fișier CSV nu spune dacă 03/04 înseamnă 3 aprilie sau 4 martie. Manager deduce acest lucru din toate datele din fișier. Un fișier care acoperă numai primele douăsprezece zile ale unei luni nu îi oferă niciun indiciu, așa că verificați datele după ce importați un asemenea fișier. Folosiți CSV numai dacă banca nu oferă niciunul dintre celelalte formate.

## 2. Importați

1. Deschideți `Bank and Cash Accounts`.
2. Faceți clic pe `Import bank statement`.
3. Alegeți contul bancar și fișierul. Faceți clic pe `Next`.
4. Manager afișează un rezumat: soldul înainte și după, câte tranzacții vor fi importate și câte au fost recunoscute ca fiind deja importate.
5. Faceți clic pe `Import`.

Puteți porni și din interiorul unui cont: faceți clic pe suma din `Cleared balance` a contului, apoi pe `Import bank statement`. Contul este atunci deja ales.

Banii care intră devin o chitanță. Banii care ies devin o plată. Fiecare este creată fără cont, deci este **necategorizată**.

Fiecare preia data, descrierea și referința de pe extras și este decontată la data ei. Cine a plătit sau cine a fost plătit rămâne necompletat, pentru că un extras nu spune dacă un nume este un client, un furnizor sau niciuna dintre acestea. Completați `Paid by` sau `Payee` cu o regulă bancară sau editând tranzacția.

### Extrasele care se suprapun nu creează probleme

Dacă un rând din fișier are aceeași dată și aceeași sumă ca o tranzacție decontată care există deja în acel cont bancar, Manager îl consideră deja importat și îl omite. Puteți deci descărca „ultimele 30 de zile” în fiecare săptămână fără să creați dubluri.

Aceeași verificare poate, rareori, să omită un rând care nu este o dublură. Dacă două tranzacții diferite, cu aceeași sumă, au fost decontate în aceeași zi și pe una dintre ele o introduseserăți deja de mână, Manager nu poate ști căreia dintre cele două îi corespund rândurile din fișier. Verificați numărul de tranzacții recunoscute ca deja importate înainte de a face clic pe `Import` și comparați apoi `Cleared balance` cu extrasul.

### Data de blocare

Rândurile cu data egală sau anterioară [datei de blocare](/accountants/lock-date/) sunt omise.

## 3. Categorizați

După un import, tabul `Bank and Cash Accounts` arată numărul tranzacțiilor sub `Uncategorized Receipts` și `Uncategorized Payments`. Până le rezolvați, sumele lor stau în contul `Suspense`.

Faceți clic pe un număr. Manager afișează tranzacțiile necategorizate ale acelui cont.

Pentru fiecare rând există trei posibilități:

| Situație | Ce faceți |
|---|---|
| Se potrivește o regulă bancară | Manager arată contul propus de regulă. Bifați rândul |
| Nu se potrivește nicio regulă, iar acest fel de tranzacție se va repeta | Creați o regulă pornind de la rând. Este completată automat cu descrierea rândului. Vedeți [Reguli bancare](/banking/bank-rules/) |
| Un caz unic | Deschideți tranzacția cu `Edit` și alegeți contul |

După ce ați bifat rândurile ale căror propuneri sunt corecte, faceți clic pe `Batch Update`. Manager aplică tuturor, dintr-odată, conturile propuse.

Repetați pentru plăți.

## 4. Rezolvați rândurile speciale

Unele rânduri nu sunt simple venituri sau cheltuieli.

| Rândul de pe extras | Cum îl categorizați |
|---|---|
| Un client care achită o factură | `Accounts receivable` → clientul. Lăsați factura pe automat sau alegeți-o |
| Dumneavoastră achitați factura unui furnizor | `Accounts payable` → furnizorul |
| Un transfer către sau dintr-un alt cont al dumneavoastră | `Inter Account Transfers`. Vedeți [Transferuri între conturi](/banking/transfers/) |
| Salarii plătite | `Employee clearing account` → angajatul |
| Retragerile sau aporturile proprietarului | `Capital Accounts` → proprietarul |
| O singură depunere care acoperă mai multe facturi | Editați chitanța și adăugați câte o linie pentru fiecare factură |

::: warning Nu înregistrați de două ori
Dacă ați introdus deja de mână o chitanță pentru plata unui client, iar aceeași plată sosește apoi într-un import cu o altă dată, o veți avea de două ori. Pentru un anumit cont, fie introduceți plățile de mână, fie vă bazați pe importuri. Dacă le faceți pe amândouă, asigurați-vă că data decontării și suma celei introduse de mână corespund cu extrasul, astfel încât Manager să recunoască rândul ca deja importat.
:::

::: tip Importul vă scutește de tastat, nu de verificat
Parcurgeți ceea ce s-a importat și cum a fost categorizat. O regulă se poate potrivi cu o tranzacție la care nu v-ați gândit când ați scris-o.
:::

## 5. Verificați soldul

După categorizare, comparați `Cleared balance` al contului cu soldul final de pe extrasul de cont. Trebuie să fie egale. Apoi consemnați acest lucru formal printr-o [reconciliere bancară](/banking/reconciliation/).

## Anulați un import

Dacă ați importat fișierul greșit sau în contul greșit, deschideți `History` în partea din dreapta sus a companiei și anulați importul de acolo. Sau folosiți `Batch Delete` în taburile `Receipts` și `Payments` pentru a elimina tranzacțiile pe care le-a creat.
