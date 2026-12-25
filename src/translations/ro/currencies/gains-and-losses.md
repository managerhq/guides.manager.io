---
title: "Câștiguri și pierderi valutare"
description: "De unde provine cifra din Câștiguri (pierderi) din schimbul valutar, diferența dintre realizat și nerealizat și cum o verificați."
sourceHash: "4ab156596423"
---
Dacă aveți solduri în valută, contul dumneavoastră de profit și pierdere are un rând numit `Foreign exchange gains (losses)`. Nu înregistrați niciodată nimic direct pe el. Această pagină explică modul în care Manager ajunge la această cifră.

## Calculul

De fiecare dată când se întocmește un raport pentru o anumită dată, Manager face următoarele pentru fiecare cont bancar, client, furnizor, angajat și cont special în valută:

1. Adună soldul în **valuta străină** până la data raportului.
2. Adună valoarea la care acel sold este înregistrat în **valuta de referință**, folosind cursul la care a fost introdusă fiecare tranzacție.
3. Convertește soldul în valută la **cursul de închidere**: cel mai recent curs de schimb de la data raportului sau dinaintea ei.
4. Diferența dintre 3 și 2 este câștigul sau pierderea.

Bilanțul arată soldul la valoarea dată de cursul de închidere. Câștigul sau pierderea ajunge în `Foreign exchange gains (losses)`.

Pentru o perioadă, contul de profit și pierdere arată **variația** acestei cifre între ziua dinaintea începutului perioadei și ziua în care perioada se încheie.

::: example
Un cont bancar în euro are 5,000 EUR. Euro au intrat când cursul era 1.08, deci în contabilitate figurează cu 5,400 USD.

| Data raportului | Cursul de închidere | Valoarea din bilanț | Câștig (pierdere) până la zi |
|---|--:|--:|--:|
| 31 martie | 1.10 | 5,500 | 100 |
| 30 aprilie | 1.07 | 5,350 | (50) |

Contul de profit și pierdere pe aprilie arată o pierdere de 150: mișcarea de la +100 la −50.
:::

## Realizat și nerealizat

| | Semnificație |
|---|---|
| **Nerealizat** | Soldul este încă deschis. Câștigul există pe hârtie și se va schimba odată cu următorul curs |
| **Realizat** | Soldul a fost decontat sau convertit. Câștigul este definitiv |

Contul de profit și pierdere **nu** le separă pe cele două. `Foreign exchange gains (losses)` este totalul.

Pentru a vedea partea realizată, folosiți `Reports` → `Realized Currency Gains and Losses`. Raportul enumeră decontările, cu `Acquisition cost`, `Settlement amount` și `Realized Gain`. Partea nerealizată este cifra din contul de profit și pierdere minus totalul acestui raport.

::: accountant
Raportul câștigurilor realizate grupează toate soldurile **pe valută**, nu pe cont, și evaluează fiecare micșorare a grupului la cursul mediu al grupului. Prin urmare, un transfer între două conturi în aceeași valută străină nu este o realizare. Dacă regulile dumneavoastră fiscale cer o altă metodă, cum ar fi primul intrat, primul ieșit pe factură, calculați în afara lui Manager.
:::

## Cursul care contează cel mai mult: cursul de închidere

Valoarea din bilanț a fiecărui sold în valută depinde de cel mai recent curs de schimb de la data raportului sau dinaintea ei. Dacă ultimul curs pentru euro este din ianuarie și întocmiți un bilanț pentru iunie, euro sunt evaluați la cursul din ianuarie.

Înainte de a întocmi rapoartele de sfârșit de perioadă, introduceți cursul pentru data de sfârșit a perioadei. Vedeți [Configurarea valutelor](/currencies/setup/).

Dacă nu există niciun curs, Manager recurge la cursul de schimb inițial, iar dacă nu există nici acesta, la 1.

## De ce se schimbă cifra când eu nu schimb nimic

Pentru că este recalculată de fiecare dată. Adăugarea unui nou curs de schimb modifică cursul de închidere pentru fiecare raport cu data egală sau ulterioară lui. Așa este gândit: în acest fel soldurile rămân la valoarea curentă.

Rapoartele pentru o perioadă trecută nu se schimbă decât dacă adăugați sau editați un curs cu data din acea perioadă sau dinaintea ei ori dacă editați tranzacții din ea. Folosiți [data de blocare](/accountants/lock-date/) pentru a împiedica acest lucru.

## Verificarea unui sold

1. În `Summary`, faceți clic pe contul de control, de exemplu `Accounts receivable`.
2. Faceți clic pe soldul clientului străin.
3. Lista tranzacțiilor arată fiecare sumă în valuta clientului și în valuta de referință, iar reevaluarea pe un rând separat.

Un sold în valută egal cu zero, cu un sold în valuta de referință diferit de zero, este normal: acea sumă în valuta de referință este câștigul sau pierderea realizată din tranzacțiile decontate.

## Probleme frecvente

| Simptom | Cauza probabilă |
|---|---|
| Un câștig sau o pierdere uriașă | Niciun curs de schimb pentru valută (așa că s-a folosit 1), un curs introdus invers sau un document salvat cu un curs greșit |
| O factură achitată integral arată încă un sold mic | Chitanța nu avea suma în valută, așa că s-a folosit cursul din tabel. Editați chitanța și introduceți suma în valută |
| Soldul din Manager al unui cont bancar în valută diferă de cel al băncii | Comparați în valuta **străină**. Valoarea în valuta de referință nu va corespunde niciodată cu nimic din ce arată banca |
| Apar câștiguri pe un cont despre care credeți că este în valuta de referință | Câmpul `Currency` al contului este completat. Verificați fișa |

## Trebuie să fac vreodată o înregistrare în jurnal de reevaluare?

Nu. Și nu înregistrați una „ca să fiți sigur”: Manager și-ar aplica în continuare propria reevaluare, iar câștigul ar fi luat în calcul de două ori.
