---
title: "Snađite se u programu"
description: "Dijelovi ekrana i dugmad koja na svakoj kartici rade na isti način."
sourceHash: "026399421cb0"
---
Manager na svakom ekranu izgleda isto. Kad jednom shvatite kako radi jedna kartica, znate ih sve.

## Ekran Poslovanja

Ovo je prvi ekran. Na njemu su navedena vaša poslovanja. Kliknite naziv da otvorite jedno od njih.

Duž vrha:

| Stavka | Čemu služi |
|---|---|
| `Businesses` | Povratak na listu poslovanja |
| `Users` | Osobe koje se mogu prijaviti (serversko i cloud izdanje) |
| `Extensions` | Dodaci, uključujući porezne postavke za pojedine zemlje |
| `Support` | Gdje potražiti pomoć |

Na gornjoj traci nalaze se i prekidač za jezik i prekidač za tamni način rada. U serverskom i cloud izdanju ona prikazuje vaše ime i dugme `Logout`.

## Unutar poslovanja

| Dio ekrana | Šta sadrži |
|---|---|
| Gore lijevo | Naziv poslovanja, s dugmetom `Rename` |
| Gore desno | `Backup`, `History`, `Emails` te `Attachments` kad ih budete imali |
| Lijeva strana | Kartice. Broj pored kartice pokazuje koliko zapisa ona sadrži |
| Ispod kartica | `Customize`, kojim se kartice uključuju i isključuju |
| Desna strana | Kartica u kojoj radite |
| Dno svakog ekrana | Verzija Managera koju koristite, ispisana sivom bojom |

U redu iznad kartice u kojoj radite nalaze se dvije male ikone:

| Ikona | Šta radi |
|---|---|
| Tri crtice | Smanjuje kartice na lijevoj strani na ikone, da na malom ekranu ostane više mjesta. Pokažite na ikonu da vidite naziv kartice. Ponovo kliknite crtice da vratite nazive |
| Maska | Zamućuje iznose na kartici `Summary` i na listama, za slučaj kad neko može vidjeti vaš ekran: kupac na pultu, posjetilac za vašim stolom. Traka s obavještenjem kaže `Obscure mode is on. Financial figures are concealed.` Pokažite na iznos da pročitate samo njega. Obrasci, prikazi i izvještaji se ne zamućuju |

Oba izbora pamti vaš preglednik, a ne spremaju se u poslovanje.

## Kartica je lista

Kliknite karticu kao što je `Customers` i dobit ćete listu. Svaka lista radi na isti način.

| Kontrola | Gdje | Šta radi |
|---|---|---|
| `New Customer`, `New Receipt`, … | Gore desno, plavo | Otvara prazan obrazac za dodavanje zapisa |
| `Search` | Gore desno | Sakriva redove koji ne sadrže ono što upišete |
| `Edit` | Na početku svakog reda | Otvara obrazac za izmjenu zapisa |
| `View` | Na početku svakog reda | Prikazuje gotov dokument, spreman za štampanje ili slanje emailom |
| Zaglavlja kolona | Vrh liste | Kliknite za sortiranje |
| Iznosi u plavoj boji | Unutar liste | Kliknite da vidite od čega se sastoje |
| `Edit columns` | Dolje desno | Odaberite koje kolone lista prikazuje i kojim redoslijedom |
| `Form Defaults` | Dolje desno | Postavite vrijednosti s kojima novi zapisi trebaju počinjati |
| `Batch Operations` | Dolje desno | Kreirajte, mijenjajte ili brišite mnogo zapisa odjednom |
| `Copy to clipboard` | Dolje desno | Kopirajte listu da je možete zalijepiti u proračunsku tabelu |

Posljednje četiri obrađene su u vodiču [Liste i skupni alati](/customize/lists-and-bulk-tools/).

## Obrazac kreira ili mijenja zapis

Obrasci imaju polja od vrha prema dnu i dugmad na dnu.

| Dugme | Šta radi |
|---|---|
| `Create` | Sprema novi zapis |
| `Create & add another` | Sprema ga i otvara prazan obrazac za sljedeći |
| `Update` | Sprema izmjene postojećeg zapisa |
| `Delete` | Uklanja zapis. Manager najprije pita `Are you sure?` |

Šta treba znati o obrascima:

- **Polja za potvrdu otkrivaju dodatna polja.** Mnoge neobavezne funkcije su polje za potvrdu. Označite ga i pojavit će se polja za tu funkciju. Ako ne možete pronaći polje opisano u nekom vodiču, potražite polje za potvrdu s tim nazivom.
- **Polja se pojavljuju tek kad se mogu koristiti.** `Tax Code` se prikazuje tek nakon što kreirate šifru poreza. `Currency` se prikazuje tek nakon što dodate stranu valutu. `Division` se prikazuje tek nakon što kreirate diviziju.
- **Redovi.** Dokumenti kao što su fakture imaju redove. Kliknite `Add line` za još jedan.
- **Ne možete izbrisati nešto što je u upotrebi.** Ako pokušate izbrisati kupca koji ima fakture, Manager to odbija i navodi te fakture.

## Prikaz pokazuje gotov dokument

Kliknite `View` u nekom redu da vidite dokument onako kako bi ga vidio vaš kupac. Dugmad duž vrha:

| Dugme | Šta radi |
|---|---|
| `Edit` | Povratak na obrazac |
| `Clone` | Započinje novi dokument iste vrste s istim sadržajem |
| `Copy to` | Iz ovog dokumenta započinje dokument druge vrste. Na primjer, prodajna ponuda postaje prodajna narudžba, a zatim prodajna faktura |
| `Print` | Štampa ga |
| `PDF` | Preuzima ga kao PDF datoteku |
| `Email` | Šalje ga emailom kao PDF. Prikazuje se nakon što podesite [email](/customize/email/) |

Manager dokument drži onoliko jednostavnim koliko je ono što ste unijeli. Kolona koju ne koristi nijedan red izostavlja se: faktura čiji redovi nemaju vrijednost u polju `Qty` štampa se bez kolona za količinu i jediničnu cijenu.

Svakom zapisu možete na ekranu njegovog prikaza priložiti datoteke, na primjer skenirani račun dobavljača. Malo dugme `History` na dnu prikaza navodi svaku izmjenu tog zapisa. Pogledajte [Historija i ažuriranja](/admin/history-and-updates/).

## Plavi brojevi su linkovi

Gotovo svaki zbir u Manageru može se kliknuti. Na kartici `Summary` kliknite saldo da vidite transakcije od kojih se sastoji. Na kartici `Customers` kliknite iznos u koloni `Accounts receivable` kod nekog kupca da vidite njegove fakture i uplate. To se zove spuštanje u detalje i najbrži je način da odgovorite na pitanje „odakle dolazi ovaj broj?“.

## Postavke

Kartica `Settings` je skup pločica poredanih abecednim redom. One koje već koristite nalaze se na vrhu. One koje još niste koristili zasivljene su, ispod crte. Neke pločice se pojavljuju tek nakon što uključite karticu kojoj pripadaju: za `Inventory Kits`, na primjer, potrebna je kartica `Inventory Items`. Cijeli spisak nalazi se u pregledu [Sve postavke](/reference/settings/).

## Gdje potražiti pomoć

- Pretražite ove vodiče pomoću polja na vrhu ove stranice.
- Pitajte na [forumu](https://forum.manager.io).
