---
title: "Popisi i skupni alati"
description: "Odaberite stupce, zadajte početne vrijednosti za nove zapise, izvezite podatke u proračunsku tablicu te kreirajte, mijenjajte ili brišite mnogo zapisa odjednom."
sourceHash: "38eaa623057d"
---
Četiri mala gumba u donjem desnom kutu svakog popisa obavljaju mnogo posla: `Edit columns`, `Form Defaults`, `Batch Operations` i `Copy to clipboard`.

## Uredi stupce

Svaki popis može prikazati mnogo više stupaca nego što ih prikazuje u početku.

1. Kliknite `Edit columns`.
2. Označite stupce koje želite prikazati. Povlačenjem im promijenite redoslijed.
3. Kliknite `Update`.

Prilagođena polja ponuđena su kao stupci. Ponuđen je i stupac `Timestamp`, koji pokazuje kada je svaki zapis zadnji put promijenjen.

Odabir se sprema za tu karticu.

## Pretraživanje

Polje `Search` skriva retke koji ne sadrže ono što upišete. Pretražuje tekst svakog prikazanog stupca: nazive, reference, opise, iznose. Redak ispod popisa govori vam koliko je redaka skriveno i sadrži poveznicu za poništavanje pretrage.

Kako pretraga radi:

- Upišite više riječi da suzite rezultat. Redak mora sadržavati sve njih, bilo kojim redoslijedom: i „bob ware” i „ware bob” pronalaze „Bob's Hardware”.
- Pronalaze se i dijelovi riječi, a velika i mala slova ne čine razliku.
- Brojevi i datumi uspoređuju se kao tekst. „55” pronalazi račun 55, ali i saldo od 1,550.00.
- Navodnici nemaju posebno značenje. Izostavite ih.
- Pretražuje se cijeli popis, a ne samo stranica na kojoj se nalazite.
- Pretražuju se samo prikazani stupci. Da biste pretraživali po nečem drugom, najprije dodajte taj stupac gumbom `Edit columns`.
- Zbrojevi stupaca na dnu mijenjaju se u zbroj pronađenih redaka.

::: example
Kupac pita za nešto što je kupio početkom 2015. Na kartici `Sales Invoices` zajedno upišite njegovo ime i „2015” da vidite samo te račune.
:::

## Sortiranje

Kliknite zaglavlje stupca da popis sortirate po tom stupcu. Kliknite ponovno da obrnete redoslijed.

Sortiranje i pretraživanje rade zajedno: najprije sortirajte pa pretražite, ili obrnuto, i oboje ostaje na snazi. `Copy to clipboard` i skupne operacije koriste popis onako kako ste ga suzili.

## Kretanje kroz zapise

Kad zapis otvorite s popisa gumbom `View`, strelice u gornjem desnom kutu zaslona pregleda vode vas na prvi, prethodni, sljedeći i zadnji zapis tog popisa a da se ne vraćate na popis. Između strelica vidite gdje se nalazite, na primjer 5 / 51.

Strelice slijede popis onakav kakav je bio kad ste ga napustili, uključujući vašu pretragu i redoslijed sortiranja. Na kartici `Sales Invoices` potražite kupca, otvorite prvi račun i krećite se samo kroz račune tog kupca.

Za preciznije filtre koristite [napredni upit](/reports/custom-reports/).

## Zadane vrijednosti obrazaca

Gumb `Form Defaults` određuje s čime počinje novi zapis na toj kartici. Kliknite ga, ispunite obrazac onako kako novi zapis treba izgledati i kliknite `Update`. `Reset` briše zadane vrijednosti.

Najkorisnije zadane vrijednosti:

| Kartica | Zadana vrijednost |
|---|---|
| `Sales Invoices` | Označeno `Automatic reference`; vaš uobičajeni rok u polju `Due date`; podnožje s podacima za plaćanje; `Also acts as delivery note` ako ne koristite otpremnice |
| `Purchase Invoices` | `Also acts as goods receipt` ako ne koristite primke |
| `Sales Quotes` | `Automatic reference`; broj dana u polju `Valid for` |
| `Receipts`, `Payments` | Vaš glavni bankovni račun |
| Bilo koji dokument | `Custom theme`; vrijednosti prilagođenih polja |

Zadane vrijednosti utječu samo na nove zapise. Za promjenu postojećih koristite `Batch Update`.

Dobro je znati:

- `Form Defaults` postoji i na popisima zapisa, a ne samo dokumenata: `Customers`, `Suppliers`, `Inventory Items` i tako dalje.
- Datum ne može biti zadana vrijednost. Novi zapisi počinju s današnjim datumom.
- `Clone` i `Copy to` prenose sadržaj izvornog dokumenta, koji tada dolazi na mjesto zadanih vrijednosti.

### Referentni brojevi

Polje `Reference` na dokumentu prima bilo kakav tekst: vaš vlastiti broj, broj čeka, broj dobavljačeva računa. Umjesto toga možete označiti `Automatic reference` i Manager će upisati broj kad kliknete `Create`.

Automatski broj je za jedan veći od najvećeg broja koji je već upotrijebljen na toj vrsti dokumenta. Da bi pronašao najveći, Manager gleda samo znamenke u svakoj postojećoj referenci, a slova i interpunkciju zanemaruje.

::: warning Prefiksi i automatski brojevi ne idu zajedno
Ako je vaš zadnji račun upisan kao „INV2018-45”, Manager ga čita kao 201845 i sljedeći je automatski broj 201846. Na svakoj vrsti dokumenta koju numerirate automatski koristite samo brojeve.
:::

Svaka vrsta dokumenta ima vlastiti niz. Izlazne račune možete numerirati automatski, a na ulazne račune i dalje upisivati brojeve samih dobavljača.

Da biste niz počeli od određenog broja, upišite taj broj na prvom dokumentu, a `Automatic reference` označavajte od drugog nadalje.

## Kopiraj na međuspremnik

Gumb `Copy to clipboard` kopira popis onako kako je prikazan, s vašim stupcima, pretragom i sortiranjem, tako da ga možete zalijepiti u proračunsku tablicu. Tako se izvozi iz Managera. Radi na svakom popisu i svakom izvještaju.

## Skupne operacije

Padajući popis `Batch Operations` nudi:

| Operacija | Što radi |
|---|---|
| `Batch Create` | Kreira mnogo zapisa iz redaka proračunske tablice |
| `Batch Update` | Mijenja mnogo postojećih zapisa iz redaka proračunske tablice |
| `Batch Recode` | Mijenja jedno polje na istu vrijednost na mnogo zapisa. Za premještanje redaka uplatnica i isplatnica na drugi konto pogledajte `Find & recode` u vodiču [Uplatnice i isplatnice](/banking/receipts-and-payments/) |
| `Batch Delete` | Briše zapise koje označite |
| `Batch View` | Prikazuje mnogo dokumenata na jednoj stranici, za ispis |

::: warning Najprije napravite sigurnosnu kopiju
Skupne operacije mijenjaju mnogo toga odjednom i ne mogu se poništiti jednim potezom. Prije velike skupne operacije napravite [sigurnosnu kopiju](/admin/backup/).
:::

### Serijsko kreiranje

Koristite ga za uvoz kupaca, dobavljača, artikala, početnih računa ili bilo čega drugog što imate u proračunskoj tablici.

1. Na kartici odaberite `Batch Operations` → `Batch Create`.
2. Kliknite `Copy to clipboard`. Time se kopiraju **zaglavlja stupaca** koja Manager očekuje.
3. Zalijepite u proračunsku tablicu. Dobivate po jedno zaglavlje za svako polje.
4. Za svaki zapis ispunite jedan redak. Stupce koji vam ne trebaju ostavite prazne.
5. Označite zaglavlja i svoje retke, kopirajte ih i zalijepite u okvir u Manageru.
6. Kliknite `Next`. Manager prikazuje što je razumio.
7. Provjerite, a zatim kliknite `Batch Create`.

Savjeti:

- Kad se stupac odnosi na drugi zapis, primjerice na kupca na računu, možete upisati **naziv ili šifru** tog zapisa.
- Niste sigurni što stupac očekuje? Ručno kreirajte jedan zapis sa svim ispunjenim poljima, zatim otvorite `Batch Update` i kopirajte ga. Taj vam je redak uzorak.
- Redak sa zaglavljima ostavite točno onakvim kakvim ga je Manager dao.
- Najprije pokušajte s tri retka.
- Datumi i brojevi trebaju biti u formatu postavljenom pod `Settings` → `Date & Number Format`.

### Serijsko ažuriranje

Isti put u oba smjera, ali polazi od postojećih podataka.

1. Odaberite `Batch Update`. Ako želite samo neke zapise, najprije suzite popis poljem `Search` ili naprednim upitom.
2. `Copy to clipboard` kopira zapise sa svim njihovim poljima, uključujući stupac s ključem koji identificira svaki zapis.
3. Zalijepite u proračunsku tablicu i promijenite što trebate. **Stupac s ključem nemojte mijenjati ni brisati**, a zadržite i sve ostale stupce, čak i one koje ne mijenjate. Retke koje ne želite mijenjati smijete izbrisati.
4. Kopirajte sve natrag, kliknite `Next`, pregledajte i kliknite `Batch Update`.

Tipične primjene: nove prodajne cijene za sve artikle; sintetički konto za mnogo kupaca; označavanje `Also acts as delivery note` na svakom prijašnjem računu.

`Batch Update` ne može dodavati zapise jer novi redak nema ključ. Za njih koristite `Batch Create`.

### Grupno ponovno kodiranje

Postavlja jedno polje na jednu vrijednost na svakom zapisu koji odaberete. Tipična primjena: premještanje transakcija s jednog konta na drugi kad spajate dva konta.

### Serijsko brisanje

Označite zapise i potvrdite. Zapisi zaštićeni [datumom zaključavanja](/accountants/lock-date/) i zapisi o kojima ovise drugi zapisi ne mogu se izbrisati.

Tipične primjene: uklanjanje bankovnog izvoda koji je uvezen dvaput ili na pogrešan račun te brisanje oglednih zapisa. Najprije upotrijebite `Search` kako bi na popisu bili samo oni retci koje namjeravate izbrisati.

### Prikaz serije

Prikazuje odabrane dokumente jedan za drugim na jednoj stranici. Ispišite stranicu da ih sve ispišete: račune za mjesec, obračunske liste jednog obračuna plaća, otpremnice za taj dan. Da biste sve dobili u jednom PDF-u, pokrenite ispis i odaberite pisač „Spremi kao PDF” na svom računalu.

::: example
Kupac je prestao plaćati. Na kartici `Sales Invoices` potražite njegovo ime, odaberite `Batch View`, označite dospjele neplaćene račune i ispišite jedan komplet kopija koji ćete poslati uz opomenu.
:::

## Kloniraj i Kopiraj u

Na zaslonu pregleda dokumenta:

- `Clone` započinje novi dokument iste vrste s istim sadržajem.
- `Copy to` iz njega započinje dokument druge vrste: iz ponude narudžbu, iz narudžbe račun, iz računa odobrenje, iz računa uplatnicu, iz bilo kojeg dokumenta ponavljajuću transakciju.

Ni jedno ni drugo ne sprema ništa dok ne kliknete `Create`, pa novi dokument najprije možete promijeniti.

Klon kopira sve osim reference. Referenca počinje prazna, ili kao `Automatic reference` ako vam je to zadana vrijednost obrasca, pa klon nikad ne ponavlja broj izvornika. Prije spremanja provjerite datum.

`Copy to` navodi samo one vrste dokumenata čija je kartica uključena. Kad se artikli kopiraju s prodajnog dokumenta na nabavni ili obrnuto, na novom dokumentu provjerite cijene i konta.

I izvještaji imaju `Clone`. Kopira postavke izvještaja, a ne njegove brojke: klonirajte izvještaj za prošlo razdoblje i promijenite datume.

## Računanje u brojčanim poljima

Brojčana polja na obrascima, kao što su `Qty`, `Unit price` i `Amount`, prihvaćaju izračun umjesto broja. Upišite `3*12.5`, `1200/12` ili `(40+25)*2` i Manager će upotrijebiti rezultat. Koristite `+`, `-`, `*`, `/` i zagrade, bez znaka jednakosti.

Zbrojevi na obrascu ažuriraju se dok tipkate. Ako izračun nije potpun ili nije valjan, polje je označeno kao pogrešno dok ga ne ispravite. Sprema se samo rezultat: kad kasnije uređujete zapis, vidite broj, a ne izračun.

## Prilozi

Na zaslonu pregleda dokumenta, kao i zapisa poput kupaca, dobavljača i artikala, možete priložiti datoteke: skenirani račun, potpisani ugovor, fotografiju računa iz trgovine.

- Da biste dodali prilog, kliknite `New Attachment` na dnu zaslona pregleda i odaberite datoteku ili je povucite na to područje.
- Kliknite naziv priloga da ga otvorite. Njegovo uklanjanje iz zapisa ne dira izvornu datoteku na vašem računalu.
- `Attachments` gore desno u poslovanju navodi svaku priloženu datoteku sa zapisom kojem pripada. Ondje je gumbom `Edit` možete preimenovati.
- Kad dokument šaljete [e-poštom](/customize/email/), uz njega možete poslati i njegove priloge.

Priložene datoteke pohranjuju se odvojeno od ostalih podataka vaše tvrtke. Kad radite [sigurnosnu kopiju](/admin/backup/), označite `Attachments`, inače će biti izostavljene.

## Mape

Neke datoteke ne pripadaju nijednoj pojedinoj transakciji: godišnja porezna prijava, ugovor o najmu, polica osiguranja. Mapa je mjesto na koje ih možete priložiti.

Uključite karticu `Folders` gumbom `Customize`, kliknite `New Folder` i u polje `Description` upišite opis, na primjer „Porezni dokumenti 2025”. Zatim otvorite mapu gumbom `View` i priložite datoteke kao na bilo kojem drugom zapisu.

Mapa nema nikakav učinak na vaša konta. Da biste o svakoj mapi zabilježili više, dodajte [prilagođeno polje](/customize/custom-fields/) smješteno na mape i prikažite ga kao stupac.
