---
title: "Reconcilierea bancară"
description: "Dovediți că evidențele dumneavoastră corespund cu extrasul de cont și găsiți diferența atunci când nu corespund."
sourceHash: "27eb22e19144"
---
A reconcilia înseamnă a verifica dacă soldul din Manager corespunde cu soldul de pe extrasul de cont la aceeași dată. Astfel ies la iveală tranzacțiile lipsă, dublurile, sumele greșite și tranzacțiile trecute în contul greșit. Faceți reconcilierea pentru fiecare cont, de fiecare dată când sosește un extras.

## Ideea

Contabilitatea dumneavoastră și evidențele băncii descriu același cont, cu o singură diferență: **momentul**. Dumneavoastră înregistrați o plată în ziua în care o faceți. Banca o înregistrează în ziua în care o procesează.

Manager rezolvă acest lucru cu data decontării de pe fiecare tranzacție (vedeți [Conturi bancare și de numerar](/banking/bank-accounts/)):

- **Soldul decontat la o anumită dată** = tot ce procesase banca până la acea dată. Aceasta este cifra care trebuie să fie egală cu extrasul.
- Tranzacțiile **în așteptare** sunt în contabilitatea dumneavoastră, dar nu au ajuns încă pe un extras.

Exersați pe exemplul de mai jos. La început, în contabilitate este un singur lucru greșit. După ce l-ați corectat, folosiți butonul „+ Adaugă” de sus pentru a încerca o sumă tastată greșit, apoi un cec pe care banca nu l-a procesat încă.

<div data-widget="reconciliation"></div>

## Reconciliați un cont

Activați tabul `Bank Reconciliations` cu `Customize`.

1. Deschideți `Bank Reconciliations` și faceți clic pe `New Bank Reconciliation`.
2. Introduceți:
   - `Date`: data de final a extrasului de cont.
   - `Bank account`: contul.
   - `Statement balance`: soldul final tipărit pe extras.
3. Faceți clic pe `Create`.

Manager compară soldul de pe extras cu totalul tuturor tranzacțiilor din cont care fuseseră decontate la acea dată sau înainte de ea.

| `Status` | Semnificație |
|---|---|
| `Reconciled` | Cele două corespund. Ați terminat |
| `Not reconciled` | Diferă. Coloana `Discrepancy` arată cu cât |

Nu se bifează rânduri individuale. Dacă totalurile corespund la data extrasului, contul este reconciliat.

Faceți clic pe `View` la o reconciliere pentru a vedea calculul, pe care îl puteți tipări pentru evidențele dumneavoastră:

| Rând | Semnificație |
|---|---|
| `Closing balance as per bank statement` | Cifra pe care ați introdus-o |
| `Pending deposit`, `Pending withdrawal` | Câte un rând pentru fiecare tranzacție aflată în contabilitatea dumneavoastră până la acea dată, pe care banca nu o procesase încă |
| `Adjusted closing balance as per bank statement` | Soldul de pe extras după aceste elemente în așteptare |
| `Closing balance as per balance sheet` | Soldul contului în contabilitatea dumneavoastră la acea dată |
| `Discrepancy` | Diferența dintre ultimele două. Zero când contul este reconciliat |

## Găsiți o diferență

Faceți clic pe suma din `Discrepancy`. Manager vă conduce pas cu pas prin verificare:

1. Arată soldul final pe care l-ați introdus și pe cel din reconcilierea dinainte, dacă există una. Asigurați-vă că le-ați tastat corect.
2. Afișează tranzacțiile care sunt încă în așteptare. Verificați dacă vreuna dintre ele ajunsese de fapt la bancă până la data extrasului. Dacă da, faceți clic pe `Edit` și introduceți data decontării.
3. Afișează tranzacțiile decontate de la reconcilierea precedentă încoace, cu butoanele `New Receipt` și `New Payment` pentru rândurile care lipsesc. Mișcarea netă a acestor tranzacții trebuie să fie egală cu diferența dintre cele două solduri finale.

Comparați lista cu extrasul.

| Ce găsiți | Soluție |
|---|---|
| Un rând de pe extras care nu este în Manager | Introduceți chitanța sau plata care lipsește. De obicei este vorba de comisioane bancare și dobânzi |
| O tranzacție din Manager care nu este pe extras | Dacă nu a ajuns încă la bancă, editați-o și alegeți `On a later date` la `Cleared`, fără dată, ca să fie în așteptare. Dacă nu ar trebui să existe, ștergeți-o |
| Aceeași tranzacție de două ori | Ștergeți una |
| O sumă diferită | Corectați suma în Manager |
| Suma corectă, contul greșit | Editați tranzacția și alegeți contul bancar corect |
| O dată a decontării ulterioară datei extrasului, sau anterioară ei, când extrasul arată altceva | Corectați data decontării |

Trucuri utile:

- **Diferența este egală cu suma unei tranzacții:** acea tranzacție lipsește sau este dublată.
- **Diferența este dublul sumei unei tranzacții:** o chitanță a fost introdusă ca plată sau invers.
- **Diferența se împarte exact la 9:** două cifre au fost inversate, de exemplu 540 tastat ca 450.
- **Lista este lungă:** Manager vă propune să introduceți un sold final pentru o dată de la mijlocul perioadei. Citiți de pe extras soldul din acea zi și introduceți-l. Jumătatea care corespunde este acum reconciliată și verificați numai cealaltă jumătate. Repetați și veți ajunge repede să vă uitați la câteva zile în loc de o lună.
- **Diferența există de la un extras anterior:** reconciliați mai întâi data anterioară. Lucrați înainte, pornind de la ultima dată la care contul a fost reconciliat.

După ce ați corectat cauza, starea se schimbă singură în `Reconciled`. Nu este nevoie să editați reconcilierea.

## Cecuri și depuneri în curs de decontare

Un cec scris pe 28 iunie, pe care banca îl procesează pe 3 iulie, este corect în ambele locuri:

- În contabilitatea dumneavoastră, banii au ieșit pe 28 iunie. Contul de profit și pierdere pe iunie și bilanțul la 30 iunie îl includ.
- Pe extrasul din 30 iunie nu apare. Data decontării lui este 3 iulie, așa că reconcilierea de la 30 iunie îl lasă deoparte.

De aceea contul trebuie să aibă bifată opțiunea `Can have pending transactions`: ea dă fiecărei tranzacții o dată a decontării separată de data ei.

## Cât de des

Cel puțin lunar, pentru fiecare cont bancar și card de credit. Dacă importați extrasele săptămânal, verificarea valorii din `Cleared balance` față de soldul băncii durează câteva secunde de fiecare dată.

## După reconciliere

Tabul `Bank and Cash Accounts` arată data în `Last Bank Reconciliation`. Când o perioadă întreagă este reconciliată și verificată, luați în calcul stabilirea [datei de blocare](/accountants/lock-date/).
