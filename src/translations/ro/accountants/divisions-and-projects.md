---
title: "Divizii și proiecte"
description: "Două moduri de a vedea profitul unei părți a afacerii. Divizii pentru părțile permanente, cum sunt sucursalele, proiecte pentru lucrările cu un început și un sfârșit."
sourceHash: "bb71ad9292a0"
---
O singură evidență poate totuși răspunde la întrebări ca „cum merge sucursala din Sydney?” sau „am câștigat bani la renovarea Smith?”. Manager are două instrumente pentru aceasta.

| | Divizii | Proiecte |
|---|---|---|
| Pentru | Părți permanente ale afacerii: sucursale, departamente, fonduri, linii de produse | Lucrări cu un început și un sfârșit: un contract de construcții, un eveniment, o misiune pentru un client |
| Urmărește | Veniturile, cheltuielile și, în plus, activele și datoriile | Numai veniturile și cheltuielile |
| Se configurează în | `Settings` → `Divisions` | Tabul `Projects` |
| Vă oferă | Un cont de profit și pierdere și un bilanț pentru fiecare divizie, alăturate | O cifră a profitului pentru fiecare proiect |

Le puteți folosi pe amândouă în același timp.

## Divizii

### Crearea lor

`Settings` → `Divisions` → `New Division`. Completați `Name` și, opțional, `Code`.

Când o divizie se închide, editați-o și bifați `Inactive`. Ea nu mai este oferită în tranzacțiile noi și rămâne în rapoartele pentru perioadele anterioare.

### Marcarea tranzacțiilor

De îndată ce există o divizie, apare un câmp `Division` în două feluri de locuri.

**Pe liniile tranzacțiilor**, atunci când contul de pe linie este un cont de venituri sau de cheltuieli, un cont de bilanț creat de dumneavoastră sau `Retained earnings`. Alegeți divizia pentru acea linie.

**Pe fișe**, pentru lucrurile care aparțin în întregime unei singure divizii. Stabiliți divizia o singură dată pe fișă și toate tranzacțiile ei o urmează:

- conturi bancare și de numerar
- clienți și furnizori
- angajați
- mijloace fixe și active intangibile
- articole de stoc
- conturi de capital și conturi speciale
- plătitori ai deconturilor de cheltuieli

O fișă fără divizie aparține afacerii în ansamblu. Soldul ei apare în situațiile pentru întreaga afacere și în coloana niciunei divizii.

Pentru a împărți un cost între divizii, introduceți-l pe mai multe linii, câte una pentru fiecare divizie, fiecare cu partea ei din sumă.

::: tip Adăugarea diviziilor la o companie existentă
Nu trebuie să o luați de la capăt. Creați diviziile, apoi editați fiecare cont bancar, client, furnizor, activ și orice altă fișă și alegeți-i divizia. Tranzacțiile lor anterioare o urmează.
:::

### Când diviziile au de-a face una cu alta

Dacă din contul bancar al unei divizii se plătește cheltuiala altei divizii, prima i-a împrumutat bani celei de-a doua. Manager ține fiecare divizie în echilibru înregistrând diferența într-un cont numit `Interdivisional loan`. El apare în bilanțul unei divizii și se compensează până la zero la nivelul întregii afaceri.

### Raportarea pe divizii

În `Profit and Loss Statement`, `Balance Sheet` și `Trial Balance`, fiecare coloană poate fi setată pe o divizie. Adăugați câte o coloană pentru fiecare divizie ca să le comparați alăturat și lăsați `Division` gol într-o coloană în plus, pentru a arăta întreaga afacere. Vedeți [Situații financiare](/reports/financial-statements/).

Coloana unei divizii conține numai ce este marcat cu acea divizie. Veniturile și cheltuielile nemarcate apar doar în coloana întregii afaceri, așa că se poate ca suma coloanelor diviziilor să nu fie egală cu ea.

`Reports` → `Division Exception Report` găsește ce ați uitat să marcați. Pentru o perioadă, raportul enumeră conturile de venituri și de cheltuieli care au sume fără divizie. Faceți clic pe o sumă pentru a vedea tranzacțiile și deschideți-le pe fiecare cu `Edit` pentru a adăuga divizia. Raportul vă poate spune doar că lipsește o divizie, nu și că cea aleasă este cea corectă.

## Proiecte

### Crearea lor

Activați tabul `Projects` cu `Customize`. Faceți clic pe `New Project` și completați `Name`.

### Marcarea tranzacțiilor

Un câmp `Project` apare pe liniile chitanțelor, plăților, facturilor de vânzare și de achiziție, notelor de credit și de debit, înregistrărilor în jurnal, deconturilor de cheltuieli, fluturașilor de salariu, scoaterilor din gestiune și comenzilor de achiziție. El este oferit atunci când linia este un venit sau o cheltuială. Liniile care doar mută bani între conturi de bilanț, cum este plata unei facturi, nu se marchează. Venitul sau cheltuiala a fost deja marcată pe factură, iar marcarea plății ar număra-o de două ori.

Nu adăugați conturi în planul de conturi pentru un proiect. Proiectele se termină, iar conturile rămân în situațiile dumneavoastră pentru totdeauna.

### Citirea tabului Proiecte

| Coloană | Semnificație |
|---|---|
| `Income` | Veniturile marcate pe proiect |
| `Expenses` | Cheltuielile marcate pe proiect |
| `Profit` | Veniturile minus cheltuielile. Faceți clic pe el pentru o situație a profitului pe proiect |
| `Purchase Orders` | Comenzile de achiziție pentru proiect care nu au fost încă facturate: costuri pentru care v-ați angajat |
| `Revised profit` | Profitul minus aceste angajamente |

Când un proiect este încheiat, bifați `Inactive` pe el. Dispare din liste și își păstrează istoricul.

## Pe care să o folosesc?

- Dacă ați putea dori vreodată un **bilanț** pentru acel lucru sau dacă el va exista cât există și afacerea: o divizie.
- Dacă se termină și vreți doar să știți dacă a adus bani: un proiect.
- Dacă vreți doar să etichetați lucruri, de exemplu ce agent de vânzări a făcut o vânzare, folosiți în schimb un [câmp personalizat](/customize/custom-fields/).
