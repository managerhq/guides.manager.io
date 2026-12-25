---
title: "Cum funcționează lucrul cu mai multe valute"
description: "Ideile din spatele valutelor străine în Manager, cu o factură în euro pe care puteți experimenta."
sourceHash: "e65e509fb28f"
---
Dacă lucrați întotdeauna într-o singură valută, săriți peste această secțiune. Dacă aveți un cont bancar în altă valută sau clienți ori furnizori care facturează și plătesc în altă valută, citiți mai departe.

## Trei idei

### 1. O singură valută de referință

Contabilitatea dumneavoastră este ținută într-o singură valută, **valuta de referință**. Toate rapoartele sunt în ea. Orice sumă în altă valută este convertită în valuta de referință pentru contabilitate.

### 2. Solduri care există într-o valută străină

Unele lucruri au un sold care este de fapt în altă valută: un cont bancar în euro conține euro, iar un client căruia îi facturați în euro vă datorează euro. Manager păstrează alături **suma în valută** și **valoarea ei în valuta de referință**.

Pot fi într-o valută străină:

- conturile bancare și de numerar
- clienții
- furnizorii
- angajații
- conturile speciale

Toate celelalte sunt întotdeauna în valuta de referință: conturile de venituri și de cheltuieli, stocurile, mijloacele fixe, conturile de capital și celelalte conturi de bilanț.

### 3. Cursurile de schimb se modifică, deci și valorile

Un euro care vi se datorează valorează în fiecare zi un alt număr de dolari. Prin urmare:

- Când are loc o tranzacție, ea este convertită la **cursul din acea zi**, iar valoarea ei în valuta de referință rămâne fixă.
- Când vă uitați la un raport, orice sold în valută încă deschis este arătat la **cel mai recent curs de la data raportului sau dinaintea ei**.
- Diferența este un **câștig sau o pierdere din schimbul valutar**.

Manager face singur această reevaluare, de fiecare dată când se deschide un raport. Dumneavoastră nu o înregistrați niciodată.

## Încercați

Contabilitatea dumneavoastră este în dolari americani. Facturați unui client 1,000 de euro. Exemplul pornește cu două cursuri de schimb: cel din ziua în care facturați și cel din ziua în care sunteți plătit. Modificați-le.

Apoi folosiți butonul „+ Adaugă” din partea de sus a exemplului pentru a adăuga, între cele două, un raport de sfârșit de lună și, după aceea, o factură care rămâne neachitată.

<div data-widget="currency"></div>

Ce puteți încerca:

- Faceți cursurile egale. Niciun câștig, nicio pierdere.
- Măriți cursul de la plată. Euro se transformă în mai mulți dolari decât ați înregistrat ca vânzări: un câștig.
- Cu raportul de sfârșit de lună adăugat, măriți cursul de la sfârșitul lui ianuarie. Creanța valorează mai mulți dolari: în ianuarie apare un câștig, deși nu s-a plătit nimic. Acesta este un câștig **nerealizat**.
- Modificați din nou cursul de la plată. Odată ce clientul plătește, câștigul este fixat de suma care a intrat efectiv. Acesta este un câștig **realizat**.
- Cu factura neachitată adăugată, debifați `The customer pays in February`. Creanța rămâne deschisă și este reevaluată în continuare.

## Același exemplu în cifre

| Data | Eveniment | Curs (1 EUR =) | În contabilitate |
|---|---|--:|---|
| 10 ian. | Factură de 1,000 EUR | 1.10 USD | Creanță și vânzări de 1,100 USD |
| 31 ian. | Sfârșit de lună | 1.12 USD | Creanța este arătată la 1,120 USD. Câștigul din ianuarie: 20 |
| 15 feb. | Clientul plătește; banca dumneavoastră convertește în 1,150 USD | 1.15 USD | Banca crește cu 1,150 USD. Creanța este stinsă. Câștigul din februarie: 30 |

Câștig total: 50, adică 1,150 încasați minus 1,100 înregistrați ca vânzări.

## Cine stabilește valuta unui document

Pe cele mai multe documente nu alegeți o valută. Ea rezultă din persoana sau din lucrul pentru care este documentul.

| Document | Valuta lui este valuta |
|---|---|
| Ofertă de preț, comandă de vânzare, factură de vânzare; notă de credit | Clientului |
| Ofertă de achiziție, comandă de achiziție, factură de achiziții; notă de debit | Furnizorului |
| Chitanță, plată | Contului bancar sau de numerar |
| Fluturaș de salariu | Angajatului |
| Înregistrare în jurnal, decont de cheltuieli | O alegeți pe formular |

Așadar, pentru a factura cuiva în euro, definiți-l drept client în euro.

## Unde ajung câștigurile și pierderile

Pe un singur cont din contul de profit și pierdere: `Foreign exchange gains (losses)`. Manager îl adaugă când creați prima valută străină.

## Ce aveți de făcut

1. Stabiliți valuta de referință și adăugați valutele străine. Vedeți [Configurarea valutelor](/currencies/setup/).
2. Introduceți cursurile de schimb cu regularitate: cel puțin la fiecare sfârșit de lună și de an.
3. Marcați conturile bancare, clienții și furnizorii cu valuta lor.
4. Introduceți tranzacțiile ca de obicei. Vedeți [Tranzacții în valută](/currencies/transactions/).

Cum se înțeleg cifrele de câștig și pierdere este explicat în [Câștiguri și pierderi valutare](/currencies/gains-and-losses/).
