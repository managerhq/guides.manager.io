---
title: "Plăți refuzate și stornate"
navTitle: "Plăți refuzate"
description: "Ce faceți când cecul unui client este returnat neplătit sau când banca retrage o depunere pe care o înregistraserăți deja."
sourceHash: "15e4fd83a520"
---
Ați înregistrat o chitanță de la un client. Apoi cecul este returnat neplătit sau banca stornează depunerea. Clientul vă datorează în continuare banii, iar contabilitatea dumneavoastră trebuie să arate acest lucru.

Care dintre cele trei soluții este potrivită depinde de o singură întrebare: **au apărut vreodată banii pe extrasul de cont?**

| Ce s-a întâmplat la bancă | Ce faceți în Manager |
|---|---|
| Încă nimic. Cecul va fi prezentat din nou la plată | Lăsați chitanța în așteptare |
| Nimic. Cecul nu are nicio valoare și nu a ajuns niciodată pe extras | Ștergeți chitanța |
| Depunerea a apărut pe extras și apoi a fost retrasă | Înregistrați stornarea ca plată |

## Lăsați chitanța în așteptare

Folosiți această soluție când problema este temporară și banca va accepta cecul din nou.

Editați chitanța, alegeți `On a later date` la `Cleared` și lăsați data goală. Chitanța este acum `Pending`. Când cecul este în sfârșit decontat, introduceți data.

Acest lucru funcționează numai pentru un cont bancar care are bifată opțiunea `Can have pending transactions`. Vedeți [Conturi bancare și de numerar](/banking/bank-accounts/).

## Ștergeți chitanța

Un cec care nu a fost onorat niciodată este totuna cu nicio plată. Dacă nu a apărut niciodată pe extrasul de cont, ștergeți chitanța. Factura redevine neachitată.

::: warning Nu pentru o vânzare cu plata pe loc
Dacă chitanța era o vânzare cu plata pe loc, fără o factură de vânzare în spate, chitanța este singura evidență a vânzării și a stocului care a ieșit. Dacă o ștergeți, ștergeți vânzarea. Stornați-o în schimb, așa cum este descris mai jos.
:::

## Înregistrați stornarea

Dacă banca a înregistrat depunerea și apoi a retras-o, extrasul arată două rânduri: bani intrați și bani ieșiți. Contabilitatea dumneavoastră are nevoie de amândouă, altfel contul nu se va [reconcilia](/banking/reconciliation/).

Păstrați chitanța inițială. Înregistrați o plată pentru banii care au ieșit:

| Câmp | Ce introduceți |
|---|---|
| `Date` | Data la care banca a stornat depunerea |
| `Paid from` | Contul bancar |
| `Payee` | `Customer`, apoi alegeți clientul |
| `Account` | `Accounts receivable`, apoi clientul, apoi aceeași factură căreia îi fusese alocată chitanța |
| Suma | Suma cecului |
| `Description` | De exemplu „Cecul 1234 returnat neplătit” |

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe (clientul) | 550.00 | |
| Numerar și asimilate (contul bancar) | | 550.00 |

Factura este din nou neachitată și apare ca restantă dacă scadența ei a trecut.

Dacă importați extrase bancare, stornarea sosește de la sine, ca plată necategorizată. Categorizați-o în același fel.

### Dacă nu a existat o factură

La o vânzare cu plata pe loc nu există o factură de redeschis și poate nici o fișă a clientului. Creați clientul, apoi înregistrați plata pe `Accounts receivable` și pe client, fără factură. Vânzarea și mișcarea de stoc rămân așa cum erau, iar clientul vă datorează acum banii.

Când plătește cum trebuie, înregistrați o chitanță pe `Accounts receivable` și pe client. Dacă nu plătește niciodată, scoateți soldul din evidență ca o creanță nerecuperabilă: vedeți [Înregistrări în jurnal](/accountants/journal-entries/#write-off-a-bad-debt).

## Comisionul băncii

Un comision pe care banca vi-l percepe pentru cecul returnat este o plată separată: la `Payee` banca, iar contul este contul dumneavoastră de cheltuieli cu comisioanele bancare.

Dacă refacturați comisionul clientului, emiteți pentru el o factură de vânzare separată. Nu îl adăugați la stornare.
