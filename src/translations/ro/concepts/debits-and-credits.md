---
title: "Debit și credit"
description: "Ce înseamnă cele două cuvinte, o regulă care acoperă toate cazurile și un test care vă ajută să o rețineți."
sourceHash: "a68ec4320b0d"
---
Debitul și creditul sunt cele două părți ale oricărei înregistrări. Oamenii le găsesc derutante pentru că în limbajul de zi cu zi cuvintele sunt folosite altfel („v-am creditat contul” sună a veste bună). În contabilitate ele nu au niciun sens de bine sau de rău. Înseamnă doar **stânga** și **dreapta**.

## Regula

O înregistrare enumeră conturi și trece, la fiecare, o sumă în partea de debit sau în partea de credit. Totalul debitelor trebuie să fie egal cu totalul creditelor.

Partea care face un cont să crească depinde de felul contului:

| Felul contului | Crește printr-un | Scade printr-un |
|---|---|---|
| Activ | Debit | Credit |
| Cheltuială | Debit | Credit |
| Datorie | Credit | Debit |
| Capitaluri proprii | Credit | Debit |
| Venit | Credit | Debit |

Un mod de a o ține minte: **activele și cheltuielile arată unde s-au dus banii, deci stau în partea de debit. Datoriile, capitalurile proprii și veniturile arată de unde au venit banii, deci stau în partea de credit.**

<div data-widget="dc-rule"></div>

## De unde vine regula

Tabelul nu este arbitrar. Porniți de la ecuația contabilă:

Active = Datorii + Capitaluri proprii

Profitul aparține proprietarilor, așa că, până când este inclus în capitalurile proprii, veniturile se adaugă la partea dreaptă, iar cheltuielile se scad din ea:

Active = Datorii + Capitaluri proprii + Venituri − Cheltuieli

Mutați cheltuielile în cealaltă parte:

**Active + Cheltuieli = Datorii + Capitaluri proprii + Venituri**

Felurile de conturi din stânga cresc printr-un debit, care înseamnă „stânga”. Felurile din dreapta cresc printr-un credit, care înseamnă „dreapta”. Pentru că orice înregistrare are debite și credite egale, cele două părți rămân egale după fiecare tranzacție.

## Cum se citește o înregistrare

Iată o vânzare pe credit de 1,200, sub formă de înregistrare:

| Cont | Debit | Credit |
|---|--:|--:|
| Creanțe | 1,200.00 | |
| Vânzări | | 1,200.00 |

Citiți-o astfel: „Clientul ne datorează cu 1,200 mai mult (un activ a crescut, deci debit). Am câștigat 1,200 (veniturile au crescut, deci credit).”

Iar când clientul plătește:

| Cont | Debit | Credit |
|---|--:|--:|
| Numerar și asimilate | 1,200.00 | |
| Creanțe | | 1,200.00 |

„Soldul din bancă a crescut (debităm un activ). Clientul nu ne mai datorează nimic (credităm un activ ca să îl micșorăm).”

## De ce extrasul bancar pare pe dos

Extrasul bancar arată banii pe care îi depuneți ca pe un credit. Contabilitatea dumneavoastră îi arată ca pe un debit. Amândouă au dreptate. Extrasul este scris din punctul de vedere al băncii: depunerea dumneavoastră reprezintă bani pe care banca vi-i datorează, adică o datorie pentru bancă, iar datoriile cresc printr-un credit. În contabilitatea dumneavoastră, aceiași bani sunt un activ.

## Exersați

Zece evenimente de zi cu zi. Pentru fiecare, alegeți contul care se debitează și contul care se creditează.

<div data-widget="dc-quiz"></div>

## Am nevoie de asta ca să folosesc Manager?

Pentru munca de zi cu zi, nu. Când înregistrați o plată pentru chirie, Manager știe că soldul contului bancar scade și cheltuiala crește. Dumneavoastră alegeți contul, iar el stabilește părțile.

Aveți totuși nevoie de regulă în trei locuri:

- **Înregistrările în jurnal**, unde introduceți singur debitele și creditele. Vedeți [Înregistrări în jurnal](/accountants/journal-entries/).
- **Soldurile inițiale** ale unor conturi, unde Manager întreabă dacă soldul este debitor sau creditor. Activele au sold debitor. Datoriile și capitalurile proprii au sold creditor.
- **Citirea cărții mari.** Faceți clic pe orice cifră din tabul `Summary`, iar Manager afișează tranzacțiile din spatele ei, cu coloanele `Debit` și `Credit`.

::: tip O verificare rapidă
Dacă nu sunteți sigur în ce parte trebuie trecută o sumă, întrebați-vă ce s-a întâmplat cu contul bancar, pentru că acolo e simplu: banii care intră sunt un debit, banii care ies sunt un credit. Celălalt cont primește partea opusă.
:::
