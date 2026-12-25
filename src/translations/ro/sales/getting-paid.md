---
title: "Încasarea facturilor"
description: "Înregistrați plata unui client pe o factură. Plăți parțiale, o singură plată pentru mai multe facturi, avansuri și felul în care Manager potrivește singur plățile cu facturile."
sourceHash: "1d26f8855b38"
---
Când un client plătește o factură, înregistrați o chitanță. Chitanța merge la `Accounts receivable`, nu într-un cont de vânzări: vânzarea a fost deja luată în calcul când ați emis factura. Dacă ați înregistra-o din nou ca vânzare, ar fi numărată de două ori.

## Calea rapidă

1. Deschideți factura cu `View`.
2. Faceți clic pe `Copy to` → `New Receipt`.
3. Manager completează clientul, contul, factura și soldul scadent. Setați `Date`, alegeți contul la `Received in` și modificați suma dacă este o plată parțială.
4. Faceți clic pe `Create`.

## Calea lungă

Pe o chitanță nouă:

1. `Paid by`: `Customer`, apoi alegeți clientul.
2. Pe linie, `Account`: `Accounts receivable`.
3. Apar încă două câmpuri. `Customer`: alegeți clientul. `Invoice`: alegeți factura sau lăsați afișat `Automatic`.
4. Introduceți suma.

## Ce efect are asupra conturilor dumneavoastră

| Cont | Debit | Credit |
|---|--:|--:|
| Numerar și asimilate (contul bancar) | 1,100.00 | |
| Creanțe (clientul) | | 1,100.00 |

Profitul nu este afectat.

## Plăți parțiale

Introduceți suma încasată efectiv. Factura rămâne `Coming due` sau `Overdue`, cu un `Balance due` mai mic. Înregistrați următoarea plată în același fel.

## O singură plată pentru mai multe facturi

Aveți două variante:

- adăugați câte o linie pentru fiecare factură, fiecare cu `Accounts receivable`, clientul, factura și suma aferentă acelei facturi; sau
- folosiți o singură linie, lăsați `Invoice` pe `Automatic` și îl lăsați pe Manager să repartizeze banii.

Dintr-un raport `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` creează o chitanță cu câte o linie pentru fiecare factură neplătită.

## Potrivirea automată

Când un client este creditat cu bani fără să se indice o factură, Manager îi aplică în locul dumneavoastră:

1. Ia facturile neplătite ale clientului în ordinea **datei scadente**, începând cu cea mai veche. Facturile scadente în aceeași zi se iau în ordinea referinței.
2. O stinge pe prima, apoi duce ce a rămas la următoarea.
3. Tot ce rămâne după ce toate facturile sunt plătite stă în contul clientului ca un credit și este folosit de următoarea lui factură.

Indicarea unei facturi pe linie are prioritate față de această regulă, pentru suma respectivă.

Încercați. Clientul de mai jos are trei facturi neplătite. Introduceți o sumă încasată și vedeți unde ajunge. Apoi folosiți butonul „+ Adaugă” din partea de sus pentru a indica o factură pe linia chitanței.

<div data-widget="allocation"></div>

Aceeași potrivire se aplică notelor de credit pentru care nu s-a ales nicio factură, iar pe partea de achiziții plăților pe care le faceți către furnizori.

::: tip Când să indicați factura
Lăsați pe automat atunci când clientul pur și simplu plătește ce datorează, începând cu cea mai veche factură. Indicați factura atunci când clientul vă spune pe care o plătește, mai ales dacă o contestă pe una mai veche.
:::

## Avansuri și plăți anticipate

Un client plătește înainte să fi facturat.

1. Înregistrați chitanța la `Accounts receivable` → clientul. Nu există nicio factură de ales.
2. `Status` al clientului devine `Overpaid`, iar soldul lui este negativ: îi datorați bunuri sau banii înapoi.
3. Când emiteți factura, avansul i se aplică automat.

Până atunci banii nu sunt venit. Se află în contul dumneavoastră bancar, dar îi datorați clientului.

La ce să fiți atent:

- **Nu alegeți un `Item`** pe linia avansului, chiar dacă avansul este pentru bunuri. Un articol ar înregistra o vânzare. Vânzarea se înregistrează mai târziu, prin factură.
- **Taxa.** De regulă un avans nu poartă niciun `Tax Code`, pentru că încă nu s-a livrat nimic. Unele autorități fiscale impozitează totuși avansurile la încasare. Verificați regula din țara dumneavoastră.
- **Avansul este plătit de altcineva.** Setați `Paid by` la `Other` și scrieți numele plătitorului. Pe linia `Accounts receivable` puteți alege apoi orice client.
- **Avansul este folosit numai de o factură.** Dacă mai târziu înregistrați vânzarea ca o simplă chitanță către un cont de venituri, avansul rămâne neatins în contul clientului. Emiteți o factură pentru vânzare și înregistrați pe ea o chitanță pentru partea pe care avansul nu a acoperit-o.
- **Clientul are facturi mai vechi neplătite.** Un avans înregistrat astfel se aplică mai întâi acelora, începând cu cea mai veche dată scadentă, ceea ce s-ar putea să nu fie ce ați convenit. Ca să evitați acest lucru, țineți avansul în afara `Accounts receivable`, așa cum se arată în continuare.

### Păstrarea separată a unui avans

Dacă un avans nu trebuie să fie înghițit de alte facturi sau dacă vreți ca avansurile să apară în bilanț ca o cifră aparte, țineți-l într-un [cont special](/assets/special-accounts/).

1. Creați un cont special pentru avansul clientului, într-un cont de control din categoria datoriilor, cum ar fi „Avansuri primite de la clienți”.
2. Înregistrați chitanța în acel cont special, nu la `Accounts receivable`. Facturile clientului rămân neplătite, iar contul special arată cât dețineți.
3. Când facturați lucrarea, adăugați pe factură o linie pentru același cont special, cu avansul ca sumă negativă. Totalul facturii este ceea ce mai are clientul de plătit, iar contul special revine la zero.

::: example
Un client cu două facturi neplătite plătește 5,000 ca avans pentru o comandă nouă. Dacă ar fi înregistrați la `Accounts receivable`, cei 5,000 ar stinge cele două facturi vechi. Dacă sunt înregistrați în contul special, facturile vechi rămân de plată. Comanda este facturată ulterior la 12,000, cu o a doua linie de −5,000 către contul special, astfel încât factura cere 7,000.
:::

Acest lucru este opțional. Pentru cele mai multe firme, calea simplă de mai sus este suficientă.

## Plăți în plus

Dacă un client plătește mai mult decât datorează, înregistrați ce ați încasat. Surplusul rămâne ca un credit în contul lui. Fie îl lăsați pentru următoarea factură, fie [îl rambursați](/sales/credit-notes/).

## Când potrivirea vă surprinde

### O factură nouă este deja plătită parțial

Creați o factură, iar `Balance due` al ei este din prima clipă mai mic decât totalul. Clientul avea un credit în cont, iar Manager l-a folosit. De obicei este corect: nu ar trebui să îi cereți unui client bani pe care îi aveți deja.

Dacă nu vă așteptați la un credit, aflați de unde provine:

1. Faceți clic pe `Balance due` al facturii. Lista arată ce chitanță sau notă de credit a fost aplicată.
2. Pentru imaginea de ansamblu, faceți clic pe cifra `Accounts receivable` a clientului din tabul `Customers` sau creați pentru el un raport `Customer Statements (Transactions)`.

Cauzele obișnuite:

| Cauză | Rezolvare |
|---|---|
| Clientul chiar a plătit în plus sau în avans | Nimic. Este corect |
| O chitanță a fost înregistrată pe clientul greșit | Editați chitanța și alegeți clientul corect |
| O chitanță sau o notă de credit destinată unei anumite facturi a fost lăsată pe `Automatic`, iar acea factură nu era cea mai veche | Editați-o și alegeți factura |

### O factură arată `Overpaid`

Facturii i s-a aplicat mai mult decât totalul ei, așa că `Balance due` al ei este negativ. Faceți clic pe `Balance due` pentru a vedea tot ce i s-a aplicat, apoi editați tranzacția greșită.

| Cauză | Rezolvare |
|---|---|
| Clientul a plătit mai mult decât valoarea facturii | Editați chitanța și împărțiți-o în două linii: suma facturii, cu factura aleasă, și restul, cu `Invoice` lăsat pe `Automatic`. Restul merge la celelalte facturi neplătite ale clientului sau rămâne ca un credit |
| O chitanță indică factura greșită | Editați chitanța și alegeți-o pe cea corectă |
| O notă de credit indică o factură care era deja plătită | Soldul clientului este în regulă. Pentru a lăsa creditul să treacă la alte facturi, editați nota de credit și goliți câmpul `Sales Invoice` |
| Ați indicat o factură pe o chitanță, iar clientul se referea la alta | Vedeți exemplul |

::: example Indicarea facturii greșite
Un client are două facturi neplătite: una mai veche, de 5,000, și una mai nouă, de 150.

1. Plătește 150 fără să spună pentru ce. Înregistrați suma pe factura mai veche, care arată acum 4,850 de plată.
2. Plătește 5,000 și spune că este pentru factura mai veche. Înregistrați plata astfel.

Factura mai veche are acum starea `Overpaid` cu 150, iar cea mai nouă arată în continuare 150 de plată, deși clientul nu mai datorează nimic. Greșeala a fost la prima chitanță. Editați-o și goliți câmpul `Invoice`. Manager mută cei 150 la factura care încă are nevoie de ei și ambele arată `Paid in full`.
:::

O factură cu starea `Overpaid` nu înseamnă că totalul clientului este greșit. `Accounts receivable` al clientului este același în ambele cazuri. Înseamnă că banii stau pe documentul greșit. Lămuriți aceste situații înainte de a trimite extrase de cont.

## Plata prin altceva decât bani

| Situație | Cum o înregistrați |
|---|---|
| Clientul a returnat bunuri sau ați convenit o reducere | O [notă de credit](/sales/credit-notes/) |
| Clientul a reținut impozit din plată | [Impozit cu reținere la sursă](/tax/withholding-tax/) |
| Datorați bani aceleiași părți în calitatea ei de furnizor și conveniți să compensați | O înregistrare în jurnal: debitați `Accounts payable` → furnizorul, creditați `Accounts receivable` → clientul |
| Datoria nu va fi plătită niciodată | Scoateți-o din evidență: vedeți [Înregistrări în jurnal](/accountants/journal-entries/) |
| Banca a reținut un comision din plată | Două linii pe chitanță: `Accounts receivable` pentru întreaga sumă a facturii și o linie negativă către un cont de cheltuieli cu comisioanele bancare, pentru comision |

## Plăți care sosesc într-un import bancar

Când importați un extras bancar, plata unui client sosește ca o chitanță necategorizată. Încadrați-o la `Accounts receivable` → clientul. O [regulă bancară](/banking/bank-rules/) poate face acest lucru pentru clienții care plătesc regulat.

## Verificați cine a plătit

- Tabul `Sales Invoices`: sortați după `Status` sau `Days overdue`.
- Tabul `Customers`: coloana `Accounts receivable`.
- `Reports` → `Aged Receivables`.
