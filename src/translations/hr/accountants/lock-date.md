---
title: "Datum zaključavanja"
description: "Spriječite dodavanje, izmjenu i brisanje transakcija u završenom razdoblju."
sourceHash: "39a4e0c0ca23"
---
Budući da Manager izvještaje izračunava iz vaših dokumenata, izmjena starog dokumenta mijenja stare izvještaje. To je korisno dok je razdoblje otvoreno, a opasno kad su izvještaji za njega već predani. Datum zaključavanja štiti završena razdoblja. Na zaslonu se ta postavka trenutačno zove „Datum izvršenja”.

## Postavljanje

1. Idite na `Settings` → `Lock Date`.
2. Označite `Lock accounting periods`.
3. U polje `Until` unesite posljednji dan razdoblja koje želite zaštititi.
4. Kliknite `Update`.

Dok je datum zaključavanja postavljen, pri vrhu poslovanja prikazuje se lokot. Zadržite pokazivač na njemu da vidite datum. Kliknite ga da odete ravno na obrazac `Lock Date`.

## Što blokira

Transakcije s datumom **na datum zaključavanja ili prije njega** ne mogu se:

- kreirati,
- izbrisati, ni
- urediti na način koji bi promijenio knjige.

Na zaključanoj transakciji i dalje možete ispraviti ono što ne utječe na iznose, primjerice opis.

Blokira i:

- tečajeve i jedinične troškove zaliha s datumom u zaključanom razdoblju,
- `Batch Delete` zaključanih transakcija,
- uvezene stavke bankovnog izvoda s datumom na datum zaključavanja ili prije njega, koje se preskaču.

`Inventory Cost Correction` preračunava samo datume nakon datuma zaključavanja.

## Kada ga pomaknuti

| Kada | Datum zaključavanja postavite na |
|---|---|
| Predali ste poreznu prijavu za neko razdoblje | Posljednji dan tog razdoblja |
| Vaš je računovođa završio godišnje izvještaje | Datum kraja godine |
| Završili ste i provjerili mjesec | Posljednji dan tog mjeseca, ako želite kontrolu iz mjeseca u mjesec |

## Izmjena u zaključanom razdoblju

Ako morate nešto ispraviti u zaključanom razdoblju:

1. Idite na `Settings` → `Lock Date` i pomaknite datum unatrag ili uklonite kvačicu.
2. Napravite izmjenu.
3. Ponovno postavite datum zaključavanja.

Dok je zaključavanje isključeno, lokot je prikazan otvoren, kao podsjetnik da ga ponovno uključite.

Datum zaključavanja zaštita je od slučajnih pogrešaka, a ne sigurnosna prepreka: može ga promijeniti svatko tko može otvoriti postavku `Lock Date`. U poslužiteljskom izdanju i izdanju u oblaku tu dozvolu dajte samo onima koji je trebaju imati. Pogledajte [Korisnici i dozvole](/admin/users-and-permissions/).

::: warning Razmislite prije otključavanja
Ako su iznosi za to razdoblje već otišli poreznoj upravi, banci ili dioničarima, izmjena znači da se knjige više ne slažu s onim što je prijavljeno. Često je bolje ispravak napraviti u tekućem razdoblju i zabilježiti razlog.
:::
