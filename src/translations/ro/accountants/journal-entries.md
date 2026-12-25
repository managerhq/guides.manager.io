---
title: "Înregistrări în jurnal"
description: "Când să folosiți o înregistrare în jurnal și când nu, cum se completează formularul și ajustări obișnuite cu exemple rezolvate."
sourceHash: "f523927e0799"
---
O înregistrare în jurnal este singurul loc din Manager în care introduceți singur debite și credite. Ea este pentru ajustările pe care nu le acoperă niciun alt document.

## Când să folosiți una și când nu

Folosiți tabul dedicat ori de câte ori există unul. El vă oferă numerotare, stări, extrase și rapoarte pe care o înregistrare în jurnal nu le oferă.

| Nu folosiți o înregistrare în jurnal pentru | Folosiți în schimb |
|---|---|
| Bani încasați sau plătiți | `Receipts`, `Payments` |
| Mutarea banilor între conturile dumneavoastră | `Inter Account Transfers` |
| Vânzări și achiziții pe credit | `Sales Invoices`, `Purchase Invoices` |
| Salarii | `Payslips` |
| Amortizare | `Depreciation Entries` |
| Pierderi de stoc | `Inventory Write-offs` |
| Solduri inițiale | `Settings` → `Starting Balances` |

Folosiți o înregistrare în jurnal pentru:

- Cheltuieli angajate și cheltuieli în avans la sfârșitul perioadei
- Corectarea unei sume puse în contul greșit, atunci când nu puteți edita documentul inițial
- Repartizarea profitului în conturile de capital ale asociaților
- Declararea unui dividend
- Înregistrarea dobânzii adăugate la un împrumut
- Scoaterea din evidență a unei creanțe nerecuperabile
- Reclasificarea între conturi de bilanț

## Completați formularul

Deschideți `Journal Entries` și faceți clic pe `New Journal Entry`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Data la care se referă ajustarea |
| `Reference` | Un număr. Bifați `Automatic reference` pentru ca Manager să numeroteze înregistrările în locul dumneavoastră |
| `Narration` | De ce se face înregistrarea. Scrieți pentru cel care o va citi peste doi ani |
| `Currency` | Numai dacă înregistrarea este într-o valută străină |

Fiecare linie are:

| Coloană | Ce introduceți |
|---|---|
| `Account` | Contul. Conturile de control cer clientul, furnizorul, angajatul, activul și așa mai departe |
| `Description` | Detaliu opțional pentru linie |
| `Debit` sau `Credit` | Suma, numai pe o singură parte |
| `Tax Code` | Numai dacă linia trebuie să apară în rapoartele de taxe. Vedeți [Linii cu cod de taxă](#lines-with-a-tax-code) |
| `Project`, `Division` | Dacă le folosiți și contul le permite |

Faceți clic pe `Add line` pentru mai multe linii. O înregistrare are nevoie de cel puțin două.

**Debitele trebuie să fie egale cu creditele.** Cât lucrați, Manager arată diferența ca `Out of balance`. În listă, o coloană `Status` arată `Balanced` sau `Unbalanced`. Orice diferență dintr-o înregistrare neechilibrată este trimisă în `Suspense`, astfel încât evidența în ansamblu să rămână echilibrată.

Opțiuni sub linii:

- `Column` → `Item`, `Description`, `Qty`: coloane suplimentare, pentru înregistrările care mișcă articole de stoc, cum ar fi [adăugarea în evidență a stocului pe care îl găsiți](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: dacă liniile cu cod de taxă se consideră vânzări sau achiziții în rapoartele de taxe.
- `Cash transaction for cash flow statement purposes`: bifați dacă înregistrarea reprezintă o mișcare de numerar.

### Linii cu cod de taxă

Într-o înregistrare în jurnal, o sumă cu cod de taxă este întotdeauna suma **cu taxa inclusă**. Manager o împarte: partea netă merge în contul de pe linie, iar partea de taxă merge în contul de taxe, pe aceeași parte. Liniile fără cod de taxă se înregistrează integral.

Când vreo linie are cod de taxă, apare `For tax purposes, this is`. Alegeți `sale or sale adjustment` sau `purchase or purchase adjustment`, pentru ca taxa să ajungă pe partea corectă a rapoartelor de taxe.

::: example Mutarea unei cheltuieli cu taxă într-un mijloc fix
Un suport pentru un camion nou a costat 100.00, inclusiv taxa de 10%, și a fost înregistrat drept cheltuială cu autovehiculele, cu taxa dedusă. Contabilul dumneavoastră hotărăște că întreaga sumă de 100.00, cu taxa inclusă, ține de costul camionului și că taxa nu poate fi dedusă.

| Cont | Cod taxă | Debit | Credit |
|---|---|--:|--:|
| Active fixe, la cost → camionul | | 100.00 | |
| Cheltuieli pentru automobile | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Costul camionului crește cu 100.00. Cheltuiala scade cu 90.91, adică atât cât fusese înregistrat în ea de la început, iar taxa dedusă de 9.09 este stornată.
:::

## Exemple rezolvate

Sumele sunt exemple. Numele de conturi, altele decât cele predefinite de Manager, sunt conturi pe care le-ați crea dumneavoastră.

### Angajarea unei cheltuieli

Energia electrică folosită în decembrie, 400, va fi facturată în ianuarie.

| Cont | Debit | Credit |
|---|--:|--:|
| Electricitate | 400.00 | |
| Cheltuieli angajate | | 400.00 |

Cu data de 31 decembrie. Când sosește factura în ianuarie, introduceți factura de achiziții pe „Cheltuieli angajate” în loc de `Electricity`.

### Înregistrarea unei cheltuieli în avans

La 1 octombrie ați plătit 1,200 pentru asigurarea pe un an și ați înregistrat plata pe „Cheltuieli în avans”. La 31 decembrie, trei luni sunt consumate.

| Cont | Debit | Credit |
|---|--:|--:|
| Asigurări | 300.00 | |
| Cheltuieli în avans | | 300.00 |

### Scoaterea din evidență a unei creanțe nerecuperabile

Un client nu va plăti niciodată factura 1042, de 950.

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe nerecuperabile | 950.00 | |
| Creanțe → clientul → factura 1042 | | 950.00 |

Factura apare apoi ca plătită. Venitul rămâne acolo unde a fost înregistrat la început, așa că cifrele de vânzări arată în continuare vânzarea, iar cheltuiala din „Creanțe nerecuperabile” o anulează.

Scoaterea din evidență este pentru banii pe care nu îi puteți încasa. Bunurile returnate, reducerile de preț și restituirile în garanție sunt [note de credit](/sales/credit-notes/), nu creanțe nerecuperabile.

**Dacă factura includea taxă**, înregistrarea depinde de regulile dumneavoastră fiscale. Întrebați-vă contabilul care dintre ele se aplică. Să luăm o factură de 350.00 plus taxă de 10%, în total 385.00.

*Taxa rămâne de plată, chiar dacă nu ați fost plătit niciodată.* Scoateți din evidență toată suma de 385.00, fără cod de taxă. Taxa de 35.00 devine parte din pierderea dumneavoastră.

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe nerecuperabile | 385.00 | |
| Creanțe → clientul → factura | | 385.00 |

*Taxa poate fi recuperată.* Introduceți aceleași sume, puneți codul de taxă al facturii pe linia „Creanțe nerecuperabile” și setați `For tax purposes, this is` la `sale or sale adjustment`. Manager înregistrează 350.00 în „Creanțe nerecuperabile” și scade 35.00 din `Tax payable`.

| Cont | Cod taxă | Debit | Credit |
|---|---|--:|--:|
| Creanțe nerecuperabile | 10% | 385.00 | |
| Creanțe → clientul → factura | | | 385.00 |

**Dacă până la urmă clientul plătește**, nu ștergeți scoaterea din evidență. Faceți înregistrarea inversă în ziua în care aflați: debit `Accounts receivable` pentru client și factură, credit „Creanțe nerecuperabile”, cu același cod de taxă, dacă ați folosit unul. Factura este din nou neplătită și înregistrați chitanța pe ea în modul obișnuit.

### Compensarea a ceea ce vă datorează un client cu ceea ce îi datorați

O firmă este și clientul, și furnizorul dumneavoastră. Ea vă datorează 1,000 pe o factură de vânzare, iar dumneavoastră îi datorați 200 pe o factură de achiziții. Vă înțelegeți să compensați una cu cealaltă.

| Cont | Debit | Credit |
|---|--:|--:|
| Datorii furnizori → furnizorul → factura de achiziții | 200.00 | |
| Creanțe → clientul → factura de vânzare | | 200.00 |

Suma este cel mai mic dintre cele două solduri. Factura de achiziții apare ca plătită, iar pe factura de vânzare rămân 800 de încasat.

Dacă sunt implicate mai multe facturi, lăsați `Invoice` pe `Automatic` pe ambele linii. Manager aplică suma mai întâi facturilor cu scadențele cele mai vechi.

O înregistrare în jurnal este o evidență internă, fără nimic de trimis celeilalte părți, așa că stabiliți compensarea cu ea în scris. Dacă preferați să faceți schimb de documente, emiteți-i o [notă de credit](/sales/credit-notes/) în calitate de client și introduceți o [notă de debit](/purchases/debit-notes/) pentru ea în calitate de furnizor, fiecare pentru suma compensată.

### Adăugarea dobânzii la un împrumut

Banca a adăugat o dobândă de 85 la soldul împrumutului dumneavoastră.

| Cont | Debit | Credit |
|---|--:|--:|
| Cheltuieli cu dobânzile | 85.00 | |
| Împrumut bancar | | 85.00 |

### Împărțirea profitului între asociați

Profitul anului, de 60,000, se împarte în mod egal între doi asociați.

| Cont | Debit | Credit |
|---|--:|--:|
| Rezultat reportat | 60,000.00 | |
| Conturi de capital → Asociatul A → Cotă din profit | | 30,000.00 |
| Conturi de capital → Asociatul B → Cotă din profit | | 30,000.00 |

Vedeți [Conturi de capital](/assets/capital-accounts/).

### Declararea unui dividend

| Cont | Debit | Credit |
|---|--:|--:|
| Rezultat reportat | 10,000.00 | |
| Dividende de plată | | 10,000.00 |

Achitarea lui ulterioară este o plată pe „Dividende de plată”.

## Înregistrări în jurnal recurente

Pentru o înregistrare pe care o faceți în fiecare lună, cum ar fi trecerea pe cheltuieli a unei plăți în avans, configurați o înregistrare în jurnal recurentă în `Settings` → `Recurring Transactions`. Vedeți [Tranzacții recurente](/customize/recurring-transactions/).

## Stornarea unei înregistrări

Manager nu are un buton de „stornare”. Pentru a storna în perioada următoare o cheltuială angajată, deschideți înregistrarea cu `View`, faceți clic pe `Clone`, schimbați data și inversați sumele de la debit și de la credit.
