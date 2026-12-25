---
title: "Contabilitatea în zece minute"
navTitle: "Contabilitatea în zece minute"
description: "Toată ideea evidenței contabile pe o singură pagină, pentru cei care nu au studiat-o niciodată. Cu o mică brutărie pe care o puteți conduce chiar dumneavoastră."
sourceHash: "d15c51860822"
---
Nu trebuie să fiți contabil ca să folosiți Manager. Aveți însă nevoie de o imagine aproximativă a ceea ce înseamnă numerele de pe ecran, pentru că Manager vi le arată din prima zi. Această pagină vă oferă acea imagine.

## La ce răspunde contabilitatea

Ținerea contabilității răspunde la două întrebări:

1. **Unde se află firma chiar acum?** Ce are și cine are drepturi asupra a ceea ce are?
2. **Cum i-a mers într-o perioadă?** A câștigat mai mult decât a consumat?

Fiecare întrebare are propriul raport. Primul este **bilanțul**. Al doilea este **contul de profit și pierdere**. În Manager, amândouă se află pe primul ecran pe care îl vedeți, tabul `Summary`, unul lângă altul.

## Cinci feluri de conturi

Tot ce înregistrați este sortat în **conturi**. Un cont este doar o grămadă cu nume, cum ar fi „banii din bancă” sau „chiria”. Fiecare cont aparține unuia dintre cele cinci feluri:

| Fel | Ce conține | Exemple | Raport |
|---|---|---|---|
| **Active** | Ce are firma | Banii din bancă, banii pe care vi-i datorează clienții, stocuri, echipamente | Bilanț |
| **Datorii** | Ce datorează firma altora | Facturi neplătite către furnizori, împrumuturi, taxe colectate pentru stat | Bilanț |
| **Capitaluri proprii** | Ce rămâne pentru proprietari | Banii aduși de proprietari, plus profitul păstrat în firmă | Bilanț |
| **Venituri** | Ce a câștigat firma | Vânzări, dobânzi încasate | Profit și pierdere |
| **Cheltuieli** | Ce a consumat firma ca să câștige | Chirie, salarii, costul bunurilor vândute | Profit și pierdere |

## Singura regulă

Tot ce are firma a venit de undeva. Fie cineva i-a împrumutat, fie proprietarii au adus, fie firma a câștigat. Prin urmare, următoarea egalitate este întotdeauna adevărată:

**Active = Datorii + Capitaluri proprii**

Această propoziție se numește ecuația contabilă. Ea este motivul pentru care un bilanț „se echilibrează”. Nu este ceva ce trebuie să faceți dumneavoastră să fie adevărat: dacă fiecare eveniment este înregistrat corect, nu poate fi falsă.

Profitul aparține proprietarilor, deci **profitul face parte din capitalurile proprii**. Când firma câștigă 100, activele ei cresc cu 100 și la fel cresc și capitalurile proprii. Aceasta este legătura dintre cele două rapoarte.

## Fiecare eveniment atinge două conturi

Pentru că ecuația trebuie să rămână adevărată, nimic nu se poate schimba într-un singur loc. Dacă intră bani în bancă, există întotdeauna un motiv: a plătit un client, a intrat un împrumut, proprietarul a adus fonduri. Înregistrarea ambelor părți ale fiecărui eveniment se numește **contabilitate în partidă dublă**.

Cele două părți au nume ciudate, **debit** și **credit**. Deocamdată tratați-le ca „partea stângă” și „partea dreaptă”. Ghidul următor, [Debit și credit](/concepts/debits-and-credits/), le explică pe îndelete.

## Încercați: conduceți o brutărie

Faceți clic pe evenimentele de mai jos, în orice ordine. Urmăriți două lucruri: înregistrarea care se face și cele două bare care rămân mereu la fel de lungi.

Exemplul pornește simplu, cu cinci evenimente. Când acestea vă sunt clare, folosiți butonul „+ Adaugă” din partea lui de sus ca să aduceți cele două rapoarte, apoi vânzarea pe credit și împrumutul, apoi stocurile.

<div data-widget="ledger"></div>

Lucruri care merită încercate:

În varianta simplă:

- Faceți clic pe `Owner puts in 10,000`. Numerarul este 10,000 și nu s-a câștigat nimic. **Banii care intră nu sunt același lucru cu venitul.**
- Faceți clic pe `Buy an oven for 3,000`. Barele nu își schimbă lungimea. **Cumpărarea unui lucru care durează nu este o cheltuială.** Ea schimbă un activ cu altul.
- Faceți clic pe `Sell 400 of bread for cash`, apoi pe `Pay 600 rent`. Venitul face partea proprietarilor să crească, o cheltuială o face să scadă.

După ce adăugați cele două rapoarte, repetați aceste clicuri și urmăriți în ce raport ajunge fiecare eveniment.

După ce adăugați creditul și împrumuturile:

- Faceți clic pe `Borrow 5,000 from the bank`. Numerarul crește, iar profitul nu. Nici împrumutul nu este venit.
- Faceți clic pe `Invoice a café 1,200 for cakes`. Profitul crește, deși nu a intrat niciun ban. **Venitul îl câștigați când faceți vânzarea, nu când sunteți plătit.**
- Faceți clic pe `The café pays 1,200`. Numerarul crește. Profitul nu se schimbă.
- Faceți clic pe `Owner takes out 500`. Numerarul scade. Profitul nu se schimbă. **Banii pe care îi ia proprietarul nu sunt o cheltuială.**

După ce adăugați stocurile:

- Faceți clic pe `Buy 800 of flour on credit`. Încă nu există nicio cheltuială: făina este un activ aflat pe raftul dumneavoastră.
- Faceți clic pe `Invoice a café 1,200 for cakes`. De data aceasta, vânzarea mută și ingrediente de 500 de pe raft într-o cheltuială, așa că profitul crește cu 700, nu cu 1,200.

::: manager Cum arată asta în Manager
Nu introduceți niciodată înregistrări ca acelea de mai sus. Completați o chitanță, o plată, o factură de vânzare sau o factură de achiziții, iar Manager face înregistrarea. Conturile `Cash & cash equivalents`, `Accounts receivable` și `Accounts payable` ale brutăriei sunt conturi pe care Manager le creează pentru dumneavoastră. Vedeți [Cum ține Manager contabilitatea în locul dumneavoastră](/concepts/documents-not-journals/).
:::

## Același exemplu într-un tabel

Dacă preferați să citiți în loc să faceți clic, iată un parcurs posibil prin luna brutăriei.

| Eveniment | Active | Datorii | Capitaluri proprii | Profit până acum |
|---|--:|--:|--:|--:|
| Proprietarul aduce 10,000 | 10,000 | 0 | 10,000 | 0 |
| Împrumut de 5,000 de la bancă | 15,000 | 5,000 | 10,000 | 0 |
| Cumpărarea unui cuptor de 3,000 | 15,000 | 5,000 | 10,000 | 0 |
| Cumpărarea pe credit a unei cantități de făină de 800 | 15,800 | 5,800 | 10,000 | 0 |
| Factură de 1,200 către o cafenea (prăjiturile au costat 500) | 16,500 | 5,800 | 10,700 | 700 |
| Cafeneaua plătește 1,200 | 16,500 | 5,800 | 10,700 | 700 |
| Plata chiriei de 600 | 15,900 | 5,800 | 10,100 | 100 |

Pe fiecare rând, activele sunt egale cu datoriile plus capitalurile proprii.

## Ce să rețineți

- **Bilanțul** este o fotografie la o anumită dată. **Contul de profit și pierdere** este un film al unei perioade.
- Active = Datorii + Capitaluri proprii, întotdeauna.
- Profitul este creșterea capitalurilor proprii pe care firma a câștigat-o singură.
- Numerarul și profitul sunt lucruri diferite. [Profitul nu înseamnă bani în cont](/concepts/profit-vs-cash/) explică de ce.
