---
title: "Datum zaključavanja"
description: "Spriječite dodavanje, izmjenu ili brisanje transakcija u završenom periodu."
sourceHash: "39a4e0c0ca23"
---
Budući da Manager svoje izvještaje izračunava iz vaših dokumenata, izmjena starog dokumenta mijenja stare izvještaje. To je korisno dok je period otvoren, a opasno kada se o njemu već izvijestilo. Datum zaključavanja štiti završene periode.

## Postavljanje

1. Idite na `Settings` → `Lock Date`.
2. Označite `Lock accounting periods`.
3. U polje `Until` unesite posljednji dan perioda koji želite zaštititi.
4. Kliknite `Update`.

Dok je datum zaključavanja postavljen, na vrhu poslovanja prikazuje se katanac. Zadržite pokazivač iznad njega da vidite datum. Kliknite ga da odete pravo na obrazac `Lock Date`.

## Šta blokira

Transakcije s datumom **na datum zaključavanja ili prije njega** ne mogu se:

- kreirati,
- izbrisati, niti
- urediti na način koji bi promijenio knjige.

Na zaključanoj transakciji i dalje možete ispraviti ono što ne utiče na iznose, na primjer opis.

Blokira i:

- kurseve i cijene po jedinici zaliha s datumom u zaključanom periodu,
- `Batch Delete` zaključanih transakcija,
- uvezene stavke bankovnog izvoda s datumom na datum zaključavanja ili prije njega, koje se preskaču.

`Inventory Cost Correction` ponovo izračunava samo datume poslije datuma zaključavanja.

## Kada ga pomjeriti

| Kada | Postavite datum zaključavanja na |
|---|---|
| Predali ste poreznu prijavu za neki period | Posljednji dan tog perioda |
| Vaš računovođa je završio godišnje izvještaje | Datum kraja godine |
| Završili ste i provjerili mjesec | Posljednji dan tog mjeseca, ako želite kontrolu iz mjeseca u mjesec |

## Izmjena u zaključanom periodu

Ako morate nešto ispraviti u zaključanom periodu:

1. Idite na `Settings` → `Lock Date` i vratite datum unazad, ili poništite oznaku u polju.
2. Napravite izmjenu.
3. Ponovo postavite datum zaključavanja.

Dok je zaključavanje isključeno, katanac je prikazan otvoren, kao podsjetnik da ga ponovo uključite.

Datum zaključavanja je zaštita od slučajnih grešaka, a ne sigurnosna prepreka: svako ko može otvoriti postavku `Lock Date` može ga promijeniti. U serverskom i cloud izdanju tu dozvolu dajte samo onima koji je trebaju imati. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

::: warning Razmislite prije otključavanja
Ako su iznosi za taj period već otišli poreznoj upravi, banci ili dioničarima, izmjena znači da se knjige više ne slažu s onim što je prijavljeno. Često je bolje ispravku napraviti u tekućem periodu i zabilježiti razlog.
:::
