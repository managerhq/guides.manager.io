---
title: "Închiderea anului și rezultatul reportat"
description: "Manager nu are înregistrare de închidere. Cum funcționează rezultatul reportat, ce aveți de făcut la sfârșitul unui exercițiu financiar și o listă de verificare."
navTitle: "Închiderea anului"
sourceHash: "44fa56712d7b"
---
În multe sisteme de contabilitate „închideți anul”: un proces mută profitul anului în rezultatul reportat și readuce la zero conturile de venituri și de cheltuieli. Manager nu are un astfel de proces, pentru că nu are nevoie de el.

## Cum funcționează

Fiecare sumă înregistrată într-un cont de venituri sau de cheltuieli este cuprinsă, în același moment, și în `Retained earnings` din bilanț.

Așadar:

- **Bilanțul include întotdeauna profitul la zi.** La orice dată, `Retained earnings` reprezintă tot profitul și toată pierderea înregistrate vreodată până la acea dată, plus tot ce a fost înregistrat direct în `Retained earnings`.
- **Contul de profit și pierdere doar însumează un interval de date.** Pentru intervalul de la 1 ianuarie la 31 decembrie arată acel an. Un an nou pornește de la zero pentru că cereți alte date.

::: owner
Gândiți-vă la o mașină. Kilometrajul total arată toți kilometrii parcurși vreodată: acesta este rezultatul reportat. Kilometrajul parțial arată kilometrii de când ați ales ultima oară să începeți numărătoarea: acesta este contul de profit și pierdere. Începerea unui an nou înseamnă apăsarea butonului kilometrajului parțial. Cu kilometrajul total nu se întâmplă nimic.
:::

În tabul `Summary`, `Net profit (loss)` din dreapta este deja cuprins în `Retained earnings` din stânga.

## Ce înseamnă „trecerea în anul următor” în Manager

Un singur lucru: schimbați datele la care vă uitați.

1. În tabul `Summary` faceți clic pe `Edit`.
2. Bifați `Show balances for specified period`.
3. Introduceți în `From` prima zi a noului exercițiu financiar.
4. Faceți clic pe `Update`.

Pentru rapoarte, creați un raport nou sau clonați-l pe cel de anul trecut și schimbați-i datele.

## Cum vedeți profitul anului separat de anii anteriori

Bilanțul arată o singură cifră pentru `Retained earnings`. Pentru a vedea din ce este compusă, folosiți `Reports` → `Statement of Changes in Equity`. Pentru rezultatul reportat, raportul arată soldul de la începutul perioadei, profitul sau pierderea perioadei, alte mișcări și soldul de la sfârșit.

## Trecerea profitului către proprietari

Ce se întâmplă cu profitul depinde de felul afacerii. Nimic din toate acestea nu este automat.

| Afacere | Ce se întâmplă de obicei | Cum |
|---|---|---|
| Întreprinzător individual | Profitul aparține proprietarului. Mulți îl lasă în `Retained earnings`; unii îl mută în contul de capital al proprietarului | Înregistrare în jurnal: debit `Retained earnings`, credit `Capital Accounts` → proprietar |
| Societate de persoane | Profitul se împarte între asociați potrivit contractului | Înregistrare în jurnal: debit `Retained earnings`, credit contul de capital al fiecărui asociat |
| Societate de capitaluri | Profitul rămâne în `Retained earnings` până când se declară un dividend | Înregistrare în jurnal: debit `Retained earnings`, credit un cont „Dividende de plată” |

Exemple rezolvate găsiți în [Înregistrări în jurnal](/accountants/journal-entries/).

## O configurare mai simplă pentru întreprinzătorii individuali

Dacă sunteți singurul proprietar, tot profitul este al dumneavoastră și la fel tot ce se află în `Retained earnings`. Atunci vă puteți lipsi cu totul de conturile de capital și de transferurile de la sfârșitul anului.

1. Mergeți la `Settings` → `Chart of Accounts`, faceți clic pe `Edit` de lângă `Retained earnings` și redenumiți-l, de exemplu, „Capitalul proprietarului”.
2. Când aduceți bani în afacere, înregistrați chitanța pe acest cont. Când scoateți bani, înregistrați plata pe el.
3. Dați acestor linii o descriere consecventă, cum ar fi „Retrageri” și „Fonduri aduse”.

Bilanțul are atunci o singură linie de capitaluri proprii. Pentru a vedea cât ați retras în acest an, creați un raport `Statement of Changes in Equity` pentru anul respectiv: mișcările din cont sunt totalizate după descriere, așa că toate liniile cu descrierea „Retrageri” apar ca o singură cifră lângă profitul anului.

Aceasta se potrivește numai unei afaceri cu un singur proprietar. Cu asociați sau acționari trebuie să știți partea fiecărei persoane, iar pentru asta există [conturile de capital](/assets/capital-accounts/).

## Listă de verificare pentru sfârșitul anului

| Pas | Ghid |
|---|---|
| Reconciliați fiecare cont bancar cu extrasul lui la data de sfârșit a anului | [Reconcilierea bancară](/banking/reconciliation/) |
| Goliți `Suspense` și tranzacțiile bancare neîncadrate | [Contul pentru sume tranzitorii](/accountants/suspense/) |
| Examinați `Aged Receivables`. Scoateți din evidență creanțele care nu vor fi încasate | [Clienți](/sales/customers/) |
| Examinați `Aged Payables`. Verificați dacă există facturi de la furnizori încă neintroduse | [Furnizori](/purchases/suppliers/) |
| Inventariați stocul. Scoateți din gestiune lipsurile. Rulați `Inventory Cost Correction` | [Costul stocurilor](/inventory/costing/) |
| Introduceți amortizarea anului | [Mijloace fixe și amortizare](/assets/fixed-assets/) |
| Introduceți cheltuielile angajate și cele în avans | [Înregistrări în jurnal](/accountants/journal-entries/) |
| Introduceți cursurile de schimb pentru data de sfârșit a anului, dacă aveți valute străine | [Configurarea valutelor](/currencies/setup/) |
| Verificați `Tax payable` cu declarațiile dumneavoastră fiscale | [Rapoarte de taxe](/tax/tax-reports/) |
| Întocmiți contul de profit și pierdere, bilanțul și balanța de verificare | [Situații financiare](/reports/financial-statements/) |
| Faceți o copie de siguranță și păstrați-o | [Copii de siguranță și restaurare](/admin/backup/) |
| Stabiliți data de blocare la data de sfârșit a anului | [Data de blocare](/accountants/lock-date/) |
| Mutați perioada din `Summary` pe noul an | Mai sus |
