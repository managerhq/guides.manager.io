---
title: "Datum zatvaranja"
description: "Sprečite da se transakcije u završenom periodu dodaju, menjaju ili brišu."
sourceHash: "39a4e0c0ca23"
---
Pošto Manager svoje izveštaje izračunava iz vaših dokumenata, izmena starog dokumenta menja i stare izveštaje. To je korisno dok je period otvoren, a opasno kada su za njega već podneti izveštaji. Datum zatvaranja štiti završene periode.

## Podesite ga

1. Idite na `Settings` → `Lock Date`.
2. Označite `Lock accounting periods`.
3. U polje `Until` unesite poslednji dan perioda koji želite da zaštitite.
4. Kliknite na `Update`.

Dok je datum zatvaranja podešen, na vrhu preduzeća se prikazuje katanac. Zadržite pokazivač iznad njega da biste videli datum. Kliknite na njega da biste prešli pravo na obrazac `Lock Date`.

## Šta blokira

Transakcije sa datumom **na datum zatvaranja ili pre njega** ne mogu se:

- kreirati,
- brisati, niti
- menjati na način koji bi promenio stanje na kontima.

Na zaključanoj transakciji i dalje možete ispraviti ono što ne utiče na iznose, na primer opis.

Blokira i:

- devizne kurseve i jedinične troškove zaliha sa datumom u zaključanom periodu,
- `Batch Delete` zaključanih transakcija,
- uvezene stavke bankarskog izvoda sa datumom na datum zatvaranja ili pre njega, koje se preskaču.

`Inventory Cost Correction` preračunava samo datume posle datuma zatvaranja.

## Kada ga pomeriti

| Kada | Podesite datum zatvaranja na |
|---|---|
| Podneli ste poresku prijavu za neki period | Poslednji dan tog perioda |
| Vaš računovođa je završio godišnji obračun | Datum kraja godine |
| Završili ste i proverili mesec | Poslednji dan tog meseca, ako želite kontrolu iz meseca u mesec |

## Izmena zaključanog perioda

Ako morate nešto da ispravite u zaključanom periodu:

1. Idite na `Settings` → `Lock Date` i vratite datum unazad ili uklonite oznaku iz polja.
2. Unesite izmenu.
3. Ponovo podesite datum zatvaranja.

Dok je zaključavanje isključeno, katanac se prikazuje otvoren, kao podsetnik da ga ponovo uključite.

Datum zatvaranja je zaštita od slučajnih grešaka, a ne bezbednosna prepreka: svako ko može da otvori podešavanje `Lock Date` može i da ga promeni. U serverskom i cloud izdanju dajte tu dozvolu samo onima koji treba da je imaju. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

::: warning Razmislite pre otključavanja
Ako su iznosi za taj period već otišli poreskom organu, banci ili akcionarima, izmena znači da se knjige više ne slažu sa onim što je prijavljeno. Često je bolje da ispravku unesete u tekućem periodu i zabeležite razlog.
:::
