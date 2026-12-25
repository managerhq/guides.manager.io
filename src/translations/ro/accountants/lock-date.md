---
title: "Data de blocare"
description: "Împiedicați adăugarea, modificarea sau ștergerea tranzacțiilor dintr-o perioadă încheiată."
sourceHash: "39a4e0c0ca23"
---
Deoarece Manager își calculează rapoartele din documentele dumneavoastră, modificarea unui document vechi modifică rapoartele vechi. Acest lucru este util cât timp o perioadă este deschisă și periculos după ce a fost raportată. Data de blocare protejează perioadele încheiate.

## Stabilirea ei

1. Mergeți la `Settings` → `Lock Date`.
2. Bifați `Lock accounting periods`.
3. Introduceți în `Until` ultima zi a perioadei pe care vreți să o protejați.
4. Faceți clic pe `Update`.

Cât timp este stabilită o dată de blocare, în partea de sus a companiei apare un lacăt. Treceți cu cursorul peste el pentru a vedea data. Faceți clic pe el pentru a merge direct la formularul `Lock Date`.

## Ce blochează

Tranzacțiile datate **la data de blocare sau înaintea ei** nu pot fi:

- create,
- șterse și nici
- editate într-un fel care ar schimba conturile.

Pe o tranzacție blocată puteți corecta în continuare lucrurile care nu afectează cifrele, cum ar fi o descriere.

Ea blochează și:

- cursurile de schimb și costurile unitare ale stocurilor datate în perioada blocată,
- `Batch Delete` pentru tranzacțiile blocate,
- liniile de extras bancar importate datate la data de blocare sau înaintea ei, care sunt omise.

`Inventory Cost Correction` recalculează numai datele de după data de blocare.

## Când să o mutați

| Când | Stabiliți data de blocare la |
|---|---|
| Ați depus o declarație fiscală pentru o perioadă | Ultima zi a acelei perioade |
| Contabilul dumneavoastră a terminat situațiile anului | Data de sfârșit a anului |
| Ați terminat și ați verificat o lună | Ultima zi a acelei luni, dacă doriți un control lună de lună |

## Modificarea unei perioade blocate

Dacă trebuie să corectați ceva într-o perioadă blocată:

1. Mergeți la `Settings` → `Lock Date` și mutați data înapoi sau debifați caseta.
2. Faceți modificarea.
3. Stabiliți din nou data de blocare.

Cât timp blocarea este dezactivată, lacătul este afișat deschis, ca să vă amintească să o reactivați.

Data de blocare este o măsură de protecție împotriva accidentelor, nu o barieră de securitate: oricine poate deschide setarea `Lock Date` o poate schimba. În edițiile server și cloud, acordați această permisiune numai persoanelor care trebuie să o aibă. Vedeți [Utilizatori și permisiuni](/admin/users-and-permissions/).

::: warning Gândiți-vă înainte de a debloca
Dacă cifrele perioadei au ajuns deja la o autoritate fiscală, la o bancă sau la acționari, o modificare înseamnă că evidența nu mai corespunde cu ceea ce a fost raportat. Adesea este mai bine să faceți corecția în perioada curentă și să notați motivul.
:::
