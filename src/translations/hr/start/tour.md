---
title: "Snađite se u programu"
description: "Dijelovi zaslona i gumbi koji na svakoj kartici rade na isti način."
sourceHash: "026399421cb0"
---
Manager na svakom zaslonu izgleda isto. Kad jednom naučite kako radi jedna kartica, znate ih sve.

## Zaslon „Poslovanja”

To je prvi zaslon. Na njemu su popisana vaša poslovanja, to jest tvrtke koje vodite u Manageru. Kliknite naziv da biste otvorili poslovanje.

Na vrhu:

| Stavka | Čemu služi |
|---|---|
| `Businesses` | Povratak na popis poslovanja |
| `Users` | Osobe koje se mogu prijaviti (poslužiteljsko izdanje i izdanje u oblaku) |
| `Extensions` | Dodaci, među njima i porezne postavke za pojedine zemlje |
| `Support` | Gdje potražiti pomoć |

Na gornjoj traci nalaze se i prekidač za jezik te prekidač za tamni način rada. U poslužiteljskom izdanju i izdanju u oblaku ondje su i vaše ime te `Logout`.

## Unutar poslovanja

| Dio zaslona | Što sadržava |
|---|---|
| Gore lijevo | Naziv poslovanja, uz `Rename` |
| Gore desno | `Backup`, `History`, `Emails` te `Attachments` kad ih budete imali |
| Lijeva strana | Kartice. Broj uz karticu pokazuje koliko je zapisa na njoj |
| Ispod kartica | `Customize`, kojim se kartice uključuju i isključuju |
| Desna strana | Kartica u kojoj radite |
| Dno svakog zaslona | Verzija Managera koju koristite, ispisana sivo |

U retku iznad kartice u kojoj radite nalaze se dvije male ikone:

| Ikona | Što radi |
|---|---|
| Tri crte | Sužava kartice s lijeve strane na ikone kako bi na malom zaslonu ostalo više mjesta. Zadržite pokazivač na ikoni da biste vidjeli naziv kartice. Ponovno kliknite crte da biste vratili nazive |
| Maska | Zamućuje brojke na kartici `Summary` i na popisima, za slučaj da netko vidi vaš zaslon: kupac na pultu, posjetitelj za vašim stolom. Natpis kaže `Obscure mode is on. Financial figures are concealed.` Zadržite pokazivač na brojci da biste pročitali samo nju. Obrasci, pregledi i izvještaji ne zamućuju se |

Oba izbora pamti vaš preglednik; ne spremaju se u poslovanje.

## Kartica je popis

Kliknite karticu, na primjer `Customers`, i dobit ćete popis. Svaki popis radi na isti način.

| Kontrola | Gdje | Što radi |
|---|---|---|
| `New Customer`, `New Receipt`, … | Gore desno, plavo | Otvara prazan obrazac za dodavanje zapisa |
| `Search` | Gore desno | Skriva retke koji ne sadržavaju ono što upišete |
| `Edit` | Na početku svakog retka | Otvara obrazac za izmjenu zapisa |
| `View` | Na početku svakog retka | Prikazuje gotov dokument, spreman za ispis ili slanje e-poštom |
| Zaglavlja stupaca | Vrh popisa | Kliknite za razvrstavanje |
| Brojke u plavom | Unutar popisa | Kliknite da biste vidjeli od čega se sastoje |
| `Edit columns` | Dolje desno | Odaberite koje stupce popis prikazuje i kojim redom |
| `Form Defaults` | Dolje desno | Postavite vrijednosti s kojima novi zapisi trebaju početi |
| `Batch Operations` | Dolje desno | Stvorite, izmijenite ili izbrišite mnogo zapisa odjednom |
| `Copy to clipboard` | Dolje desno | Kopirajte popis da biste ga zalijepili u proračunsku tablicu |

Posljednje četiri kontrole opisane su u vodiču [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

## Obrazac stvara ili mijenja zapis

Obrasci imaju polja od vrha prema dnu i gumbe na dnu.

| Gumb | Što radi |
|---|---|
| `Create` | Sprema novi zapis |
| `Create & add another` | Sprema ga i otvara prazan obrazac za sljedeći |
| `Update` | Sprema izmjene postojećeg zapisa |
| `Delete` | Uklanja zapis. Manager najprije pita `Are you sure?` |

Što treba znati o obrascima:

- **Potvrdni okviri otkrivaju dodatna polja.** Mnoge neobavezne mogućnosti zapravo su potvrdni okvir. Označite ga i pojavit će se polja te mogućnosti. Ako ne možete pronaći polje opisano u nekom vodiču, potražite potvrdni okvir s tim nazivom.
- **Polja se pojavljuju tek kad se mogu koristiti.** `Tax Code` se prikazuje tek kad izradite poreznu stopu. `Currency` se prikazuje tek kad dodate stranu valutu. `Division` se prikazuje tek kad izradite odjel.
- **Retci.** Dokumenti poput računa imaju retke. Za još jedan kliknite `Add line`.
- **Ne možete izbrisati nešto što se koristi.** Ako pokušate izbrisati kupca koji ima račune, Manager to odbija i ispisuje te račune.

## Pregled prikazuje gotov dokument

Kliknite `View` u retku da biste dokument vidjeli onako kako će ga vidjeti vaš kupac. Gumbi na vrhu:

| Gumb | Što radi |
|---|---|
| `Edit` | Povratak na obrazac |
| `Clone` | Započinje novi dokument iste vrste s istim sadržajem |
| `Copy to` | Iz ovog dokumenta započinje dokument druge vrste. Na primjer, ponuda postaje narudžba kupca, a zatim izlazni račun |
| `Print` | Ispisuje ga |
| `PDF` | Preuzima ga kao PDF datoteku |
| `Email` | Šalje ga e-poštom kao PDF. Prikazuje se nakon što postavite [e-poštu](/customize/email/) |

Manager dokument drži jednako jednostavnim kao ono što ste unijeli. Stupac koji ne koristi nijedan redak izostavlja se: račun čiji retci nemaju `Qty` ispisuje se bez stupaca za količinu i jediničnu cijenu.

Svakom zapisu na zaslonu pregleda možete priložiti datoteke, na primjer skenirani račun dobavljača. Mali gumb `History` na dnu pregleda ispisuje svaku izmjenu tog zapisa. Pogledajte [Povijest](/admin/history-and-updates/).

## Plavi brojevi su poveznice

Gotovo svaki zbroj u Manageru može se kliknuti. Na kartici `Summary` kliknite saldo da biste vidjeli transakcije koje ga čine. Na kartici `Customers` kliknite kupčev iznos u stupcu `Accounts receivable` da biste vidjeli njegove račune i uplate. To se zove raščlanjivanje do detalja i najbrži je način da odgovorite na pitanje „odakle taj broj?”.

## Postavke

Kartica `Settings` skup je pločica poredanih abecednim redom. Na vrhu su one koje već koristite. One koje još niste koristili zasivljene su i nalaze se ispod crte. Neke se pločice pojavljuju tek kad uključite karticu kojoj pripadaju: za `Inventory Kits`, na primjer, potrebna je kartica `Inventory Items`. Cijeli je popis u vodiču [Sve postavke](/reference/settings/).

## Pomoć

- Pretražite ove vodiče pomoću okvira na vrhu ove stranice.
- Pitajte na [forumu](https://forum.manager.io).
