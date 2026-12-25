---
title: "Snađite se u programu"
description: "Delovi ekrana i dugmad koja rade isto na svakom tabu."
sourceHash: "026399421cb0"
---
Manager izgleda isto na svakom ekranu. Kada naučite kako radi jedan tab, znate ih sve.

## Ekran Poslovni subjekti

Ovo je prvi ekran. Na njemu je lista vaših preduzeća. Kliknite na ime da otvorite neko od njih.

Duž vrha:

| Stavka | Čemu služi |
|---|---|
| `Businesses` | Povratak na listu preduzeća |
| `Users` | Osobe koje mogu da se prijave (serversko i cloud izdanje) |
| `Extensions` | Dodaci, među njima i poreske postavke za pojedine zemlje |
| `Support` | Gde da potražite pomoć |

Na gornjoj traci su i prekidač za jezik i prekidač za tamni režim. U serverskom i cloud izdanju ona prikazuje vaše ime i `Logout`.

## Unutar preduzeća

| Deo ekrana | Šta sadrži |
|---|---|
| Gore levo | Ime preduzeća, uz `Rename` |
| Gore desno | `Backup`, `History`, `Emails` i `Attachments` kada ih budete imali |
| Leva strana | Tabovi. Broj pored taba pokazuje koliko zapisa on sadrži |
| Ispod tabova | `Customize`, kojim se tabovi uključuju i isključuju |
| Desna strana | Tab u kom radite |
| Dno svakog ekrana | Verzija Managera koju koristite, ispisana sivom bojom |

U redu iznad taba u kom radite nalaze se dve male ikone:

| Ikona | Šta radi |
|---|---|
| Tri crte | Sužava tabove s leve strane na ikone, da na malom ekranu ostane više mesta. Pokažite na ikonu da vidite ime taba. Ponovo kliknite na crte da vratite imena |
| Maska | Zamućuje iznose na tabu `Summary` i na listama, za slučaj da neko može da vidi vaš ekran: kupac za pultom, posetilac za vašim stolom. Traka s obaveštenjem kaže `Obscure mode is on. Financial figures are concealed.` Pokažite na iznos da pročitate samo njega. Obrasci, pregledi i izveštaji se ne zamućuju |

Oba izbora pamti vaš pregledač, ne čuvaju se u preduzeću.

## Tab je lista

Kliknite na tab kao što je `Customers` i dobijate listu. Svaka lista radi na isti način.

| Kontrola | Gde | Šta radi |
|---|---|---|
| `New Customer`, `New Receipt`, … | Gore desno, plavo | Otvara prazan obrazac za dodavanje zapisa |
| `Search` | Gore desno | Sakriva redove koji ne sadrže ono što ukucate |
| `Edit` | Na početku svakog reda | Otvara obrazac za izmenu zapisa |
| `View` | Na početku svakog reda | Prikazuje gotov dokument, spreman za štampu ili slanje e-poštom |
| Zaglavlja kolona | Vrh liste | Kliknite da sortirate |
| Iznosi u plavoj boji | Unutar liste | Kliknite da vidite od čega se sastoje |
| `Edit columns` | Dole desno | Birate koje kolone lista prikazuje i kojim redom |
| `Form Defaults` | Dole desno | Podešavate vrednosti s kojima novi zapisi treba da počnu |
| `Batch Operations` | Dole desno | Pravite, menjate ili brišete mnogo zapisa odjednom |
| `Copy to clipboard` | Dole desno | Kopirate listu da biste je nalepili u tabelu za proračune |

Poslednje četiri kontrole opisane su u vodiču [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

## Obrazac pravi ili menja zapis

Obrasci imaju polja od vrha ka dnu i dugmad na dnu.

| Dugme | Šta radi |
|---|---|
| `Create` | Čuva novi zapis |
| `Create & add another` | Čuva ga i otvara prazan obrazac za sledeći |
| `Update` | Čuva izmene postojećeg zapisa |
| `Delete` | Uklanja zapis. Manager prethodno pita `Are you sure?` |

Šta treba znati o obrascima:

- **Polja za potvrdu otkrivaju dodatna polja.** Mnoge opcione funkcije su polje za potvrdu. Označite ga i pojaviće se polja za tu funkciju. Ako ne možete da nađete polje opisano u nekom vodiču, potražite polje za potvrdu s tim imenom.
- **Polja se pojavljuju tek kada mogu da se koriste.** `Tax Code` se prikazuje tek pošto napravite poresku šifru. `Currency` se prikazuje tek pošto dodate stranu valutu. `Division` se prikazuje tek pošto napravite ogranak.
- **Redovi.** Dokumenti kao što su fakture imaju redove. Kliknite na `Add line` da dodate još jedan.
- **Ne možete izbrisati nešto što je u upotrebi.** Ako pokušate da izbrišete kupca koji ima fakture, Manager to odbija i navodi te fakture.

## Pregled prikazuje gotov dokument

Kliknite na `View` u nekom redu da vidite dokument onako kako bi ga video vaš kupac. Dugmad duž vrha:

| Dugme | Šta radi |
|---|---|
| `Edit` | Povratak na obrazac |
| `Clone` | Započinje novi dokument iste vrste s istim sadržajem |
| `Copy to` | Od ovog dokumenta započinje dokument druge vrste. Na primer, ponuda kupcu postaje porudžbina kupca, a zatim izlazna faktura |
| `Print` | Štampa ga |
| `PDF` | Preuzima ga kao PDF datoteku |
| `Email` | Šalje ga e-poštom kao PDF. Prikazuje se pošto podesite [e-poštu](/customize/email/) |

Manager čini dokument onoliko jednostavnim koliko je jednostavno ono što ste uneli. Kolona koju nijedan red ne koristi se izostavlja: faktura čiji redovi nemaju `Qty` štampa se bez kolona za količinu i jediničnu cenu.

Svakom zapisu možete na ekranu pregleda priložiti datoteke, na primer skeniranu fakturu dobavljača. Malo dugme `History` na dnu pregleda navodi svaku izmenu tog zapisa. Pogledajte [Istorija](/admin/history-and-updates/).

## Plavi brojevi su linkovi

Na gotovo svaki zbir u Manageru može da se klikne. Na tabu `Summary` kliknite na saldo da vidite transakcije koje ga čine. Na tabu `Customers` kliknite na kupčev iznos u koloni `Accounts receivable` da vidite njegove fakture i uplate. To se zove spuštanje u detalje i najbrži je način da odgovorite na pitanje „odakle ovaj broj?“.

## Podešavanja

Tab `Settings` je skup pločica poređanih abecednim redom. Pri vrhu su one koje već koristite. Ispod linije, zasenčene, jesu one koje još niste koristili. Neke pločice se pojavljuju tek kada uključite tab kom pripadaju: za `Inventory Kits`, na primer, potreban je tab `Inventory Items`. Cela lista je u [Sva podešavanja](/reference/settings/).

## Pomoć

- Pretražite ove vodiče pomoću polja na vrhu ove stranice.
- Pitajte na [forumu](https://forum.manager.io).
