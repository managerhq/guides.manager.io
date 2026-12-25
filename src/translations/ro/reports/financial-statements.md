---
title: "Situații financiare"
description: "Creați un cont de profit și pierdere, un bilanț, o situație a fluxurilor de numerar și o situație a modificărilor capitalurilor proprii, cu coloane comparative."
sourceHash: "3a6493047119"
---
Situațiile financiare sunt rapoartele pe care le dați proprietarilor, băncilor și autorităților fiscale. Se află în tabul `Reports`, sub `Financial Statements`.

## Cum funcționează rapoartele în Manager

Rapoartele se salvează, la fel ca documentele.

1. Faceți clic pe numele unui raport. Vedeți rapoartele de acel fel pe care le-ați creat până acum.
2. Faceți clic pe `New Report`.
3. Completați formularul și faceți clic pe `Create`.

Raportul este recalculat de fiecare dată când îl deschideți, deci reflectă întotdeauna datele dumneavoastră actuale. Pentru versiunea din acest an, deschideți-o pe cea de anul trecut, faceți clic pe `Clone` și schimbați datele calendaristice.

Ce salvează Manager este definiția raportului: datele calendaristice, titlul, coloanele și opțiunile. Cifrele nu le salvează. De aici decurg două lucruri:

- Ștergerea unui raport salvat nu pierde nimic. Îl puteți crea din nou și obțineți aceleași cifre, pentru că tranzacțiile rămân neatinse.
- Puteți configura un raport pentru întregul an chiar din prima zi a anului. De fiecare dată când îl deschideți, arată anul până la zi.

Pe orice cifră dintr-un raport se poate face clic pentru a vedea tranzacțiile din spatele ei. Dintr-un raport puteți folosi `Print`, puteți face un `PDF`, îl puteți trimite cu `Email` sau puteți folosi `Copy to clipboard` pentru a-l lipi într-o foaie de calcul.

## Opțiuni comune majorității rapoartelor

| Opțiune | Ce face |
|---|---|
| `Title`, `Description` | Antetul raportului |
| Coloane | Una sau mai multe perioade. Vedeți mai jos |
| `Accounting method` | `Accrual basis` (contabilitate de angajamente) sau `Cash basis` (contabilitate de casă). Vedeți [Profitul nu înseamnă bani în cont](/concepts/profit-vs-cash/) |
| `Rounding` | Rotunjește cifrele, de exemplu la unități întregi sau la mii |
| `Groups to collapse` | Afișează un grup de conturi ca un singur rând |
| `Show account codes` | Afișează codurile lângă numele conturilor |
| `Exclude zero balances` | Omite conturile goale |
| `Footer` | Text în partea de jos |

## Coloane comparative

Un raport poate avea mai multe coloane. Fiecare coloană are propriile date calendaristice și, în unele rapoarte, propria divizie.

Faceți clic pe `Add comparative column` pentru a adăuga una. Utilizări:

| Ce doriți | Coloane |
|---|---|
| Anul acesta față de anul trecut | Două coloane, fiecare cu datele unui an |
| Lună de lună | Douăsprezece coloane, câte una pentru fiecare lună |
| Sucursală cu sucursală | Câte o coloană pentru fiecare [divizie](/accountants/divisions-and-projects/), cu aceleași date |
| Curent și cumulat | O coloană pentru lună, una pentru anul până la zi |

## Raportul de Profit și Pierderi

Veniturile minus cheltuielile dintr-o perioadă. Fiecare coloană are datele `From` și `To`, un nume opțional și o divizie opțională.

Structura lui, inclusiv subtotalurile precum profitul brut, vine din partea de profit și pierdere a [planului de conturi](/accountants/chart-of-accounts/).

Cum îl citiți:

| Rând | Întrebarea la care răspunde |
|---|---|
| Vânzări minus costul vânzărilor = profit brut | Vindeți cu mai mult decât vă costă bunurile? |
| Profit brut minus cheltuieli de exploatare | Acoperă această marjă costul funcționării companiei? |
| `Net profit (loss)` | Ce rămâne |

`Profit and Loss Statement by Group` arată detaliile unui singur grup, util când în raportul principal grupul respectiv este restrâns.

## Bilanțul contabil

Activele, datoriile și capitalurile proprii la o dată. Fiecare coloană are un singur câmp `Date`.

`Layout` stabilește aranjarea:

- `Assets - Liabilities = Equity`
- `Assets = Liabilities + Equity`
- `Assets = Equity + Liabilities`

`Retained earnings` include tot profitul până la data raportului. Nu există un rând separat pentru „rezultatul exercițiului curent”: pentru această defalcare folosiți situația modificărilor capitalurilor proprii, numită pe ecran „Extras schimbări capitaluri proprii”.

`Balance Sheet by Group` arată detaliile unui singur grup.

## Declarația de flux de numerar

Explică de ce s-a modificat soldul bancar într-o perioadă, în trei secțiuni:

| Secțiune | Conținut tipic |
|---|---|
| Activități operaționale | Bani de la clienți, bani către furnizori și personal, taxe |
| Activități de investiții | Cumpărarea și vânzarea de echipamente și investiții |
| Activități de finanțare | Împrumuturi primite și rambursate, aporturi și retrageri ale proprietarilor |

Există în două forme: `Direct method`, care enumeră numerarul încasat și plătit, și `Indirect method`, care pornește de la profit și îl ajustează cu elementele care nu sunt numerar.

Secțiunea în care intră mișcările unui cont se stabilește pe cont, în câmpul `Cash Flow Statement`. Grupurile pentru această situație se creează din `Settings` → `Cash Flow Statement Groups`.

## Extras schimbări capitaluri proprii

Pentru fiecare cont de capitaluri proprii, pe o perioadă: soldul de la început, mișcările, soldul de la sfârșit. Pentru `Retained earnings` arată profitul sau pierderea perioadei pe un rând propriu. Aici vedeți profitul anului separat de cel al anilor anteriori.

## Balanța de verificare și cartea mare

Sub `General Ledger`:

| Raport | Ce arată |
|---|---|
| `Trial Balance` | Fiecare cont cu soldul său debitor sau creditor. Totalul debitelor este egal cu totalul creditelor |
| `General Ledger Summary` | Pentru fiecare cont: soldul inițial, debitele, creditele, soldul final |
| `General Ledger Transactions` | Fiecare înregistrare, pentru toate conturile sau pentru unul singur |

Acestea sunt rapoartele pe care le va cere un contabil sau un auditor.

## Situații din cifre pe care le aveți deja

Uneori aveți nevoie de o situație pentru o perioadă care nu a fost introdusă niciodată în Manager: o bancă vă cere contul de profit și pierdere de anul trecut sau vreți să aveți anii anteriori drept coloane comparative. Dacă știți totalurile, de exemplu dintr-o foaie de calcul, nu trebuie să introduceți fiecare tranzacție.

1. Creați o singură înregistrare în jurnal, datată în ultima zi a perioadei.
2. Creditați fiecare cont de venituri cu totalul lui pe perioadă și debitați fiecare cont de cheltuieli cu totalul lui.
3. Echilibrați înregistrarea prin `Retained earnings`: un debit, dacă perioada s-a încheiat cu profit.
4. Creați raportul `Profit and Loss Statement` pentru acea perioadă. Repetați pentru fiecare perioadă anterioară și adăugați-le drept coloane comparative.

Bilanțul nu este afectat, pentru că profitul face oricum parte din `Retained earnings`. Vedeți [Înregistrări în jurnal](/accountants/journal-entries/).

## Bugete și previziuni

Sub `Forecasts`, în tabul `Reports`, sunt două rapoarte. Ele funcționează diferit.

### Buget

Un buget este un plan pentru o perioadă, pe care îl comparați cu ce s-a întâmplat în realitate. Se introduce chiar în raport.

1. Faceți clic pe `Profit and Loss Statement (Actual vs Budget)`, apoi pe `New Report`.
2. Completați `From` și `To`, alegeți o valoare pentru `Accounting method` și, dacă bugetul este pentru o singură divizie, completați `Division`.
3. Adăugați câte un rând pentru fiecare cont de venituri și de cheltuieli pe care îl bugetați, cu valoarea lui pe perioadă în `Amount`. Introduceți veniturile ca numere pozitive, iar cheltuielile ca numere negative.
4. Opțional, bifați `Exclude zero balances` și `Round decimals`. Faceți clic pe `Create`.

Raportul arată cifrele reale și cele bugetate alăturat, pentru acea perioadă. Un raport conține un singur buget. Pentru un buget pe fiecare lună, creați-l pe primul, apoi folosiți `Clone` pentru fiecare lună următoare și schimbați datele și sumele.

Construiți mai întâi [planul de conturi](/accountants/chart-of-accounts/): puteți bugeta numai conturi care există.

### Previziune

O previziune proiectează veniturile și cheltuielile în viitor, pornind de la o sumă inițială și de la o rată de creștere.

1. Mergeți la `Settings` → `Forecasts` și faceți clic pe `New Forecast`.
2. Completați în `Date` data primei sume estimate și alegeți în `Repeat` cât de des se repetă, de la `Every day` până la `Every year`, sau `Never` pentru o sumă unică.
3. Dacă se repetă, completați `Growth`: procentul cu care fiecare sumă este mai mare decât cea dinaintea ei. Pentru o scădere, folosiți o valoare negativă.
4. Adăugați câte un rând pentru fiecare cont, cu suma lui de pornire în `Amount`. Veniturile sunt pozitive, cheltuielile sunt negative.
5. Mergeți la `Reports` → `Forecast Profit & Loss Statement` → `New Report` și adăugați câte o coloană pentru fiecare perioadă pe care vreți să o vedeți. Acest raport apare după ce aveți o previziune.

::: example
O previziune datată 1 aprilie, cu `Every month`, cu `Growth` de 5% și cu vânzări de 10,000, dă 10,000 în aprilie, 10,500 în mai și 11,025 în iunie.
:::

De știut:

- **Fiecare previziune contează în fiecare raport de previziune.** Nu puteți alege ce previziuni folosește un raport. Bifați `Inactive` pe o previziune pentru a o lăsa deoparte.
- Puteți folosi acest lucru în avantajul dumneavoastră. Faceți o previziune pentru venituri care cresc cu 5% și alta pentru cheltuieli care cresc cu 2%, iar raportul le combină.
- Potriviți `Repeat` cu coloanele pe care intenționați să le raportați. Pentru coloane lunare, introduceți sume lunare care se repetă cu `Every month`.

Când sunteți mulțumit de o previziune, introduceți-i cifrele într-un raport de buget pentru a urmări rezultatele reale față de ea.

## Partajarea situațiilor

Dați rapoartelor titluri clare și includeți perioada. Dacă trimiteți același set în fiecare lună, păstrați câte un raport salvat de fiecare fel și clonați-l în fiecare lună.
