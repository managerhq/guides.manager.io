---
title: "Liste i skupni alati"
description: "Birajte kolone, zadajte podrazumijevane vrijednosti za nove zapise, izvozite u tabelu te kreirajte, mijenjajte ili brišite mnogo zapisa odjednom."
sourceHash: "38eaa623057d"
---
Četiri mala dugmeta dolje desno na svakoj listi obavljaju mnogo posla: `Edit columns`, `Form Defaults`, `Batch Operations` i `Copy to clipboard`.

## Uredi kolone

Svaka lista može prikazati mnogo više kolona nego što ih prikazuje na početku.

1. Kliknite na `Edit columns`.
2. Označite kolone koje želite prikazati. Prevucite ih da im promijenite redoslijed.
3. Kliknite na `Update`.

Dodatna polja nude se kao kolone. Nudi se i kolona `Timestamp`, koja pokazuje kada je svaki zapis posljednji put promijenjen.

Izbor se pamti za tu karticu.

## Pretraga

Polje `Search` sakriva redove koji ne sadrže ono što ukucate. Pretražuje tekst svake prikazane kolone: nazive, reference, opise, iznose. Red ispod liste govori vam koliko je redova sakriveno i sadrži link za poništavanje pretrage.

Kako se traži podudaranje:

- Ukucajte nekoliko riječi da suzite rezultat. Red mora sadržavati sve njih, bilo kojim redoslijedom: i „bob ware“ i „ware bob“ pronalaze „Bob's Hardware“.
- Podudaraju se i dijelovi riječi, a velika i mala slova ne prave razliku.
- Brojevi i datumi porede se kao tekst. „55“ pronalazi fakturu 55, ali i saldo od 1,550.00.
- Navodnici nemaju posebno značenje. Izostavite ih.
- Pretražuje se cijela lista, a ne samo stranica na kojoj se nalazite.
- Pretražuju se samo prikazane kolone. Da biste tražili po nečemu drugom, prvo dodajte tu kolonu pomoću `Edit columns`.
- Zbirovi kolona na dnu mijenjaju se u zbir pronađenih redova.

::: example
Kupac pita za nešto što je kupio početkom 2015. Na kartici `Sales Invoices` potražite zajedno njegovo ime i „2015“ da vidite samo te fakture.
:::

## Sortiranje

Kliknite na zaglavlje kolone da sortirate listu po toj koloni. Kliknite ponovo da obrnete redoslijed.

Sortiranje i pretraga rade zajedno: prvo sortirajte pa pretražite, ili obrnuto, i oboje ostaje na snazi. `Copy to clipboard` i skupne operacije koriste listu onako kako ste je suzili.

## Kretanje kroz zapise

Kada zapis otvorite iz liste pomoću `View`, strelice gore desno na ekranu za pregled vode vas na prvi, prethodni, sljedeći i posljednji zapis te liste, bez vraćanja na nju. Između strelica vidite gdje se nalazite, na primjer 5 / 51.

Strelice prate listu onakvu kakva je bila kada ste je napustili, uključujući pretragu i redoslijed sortiranja. Na kartici `Sales Invoices` potražite kupca, otvorite prvu fakturu i prolazite samo kroz fakture tog kupca.

Za preciznije filtere koristite [napredni upit](/reports/custom-reports/).

## Zadane vrijednosti obrasca

`Form Defaults` određuje s čim počinje novi zapis na toj kartici. Kliknite na to dugme, popunite obrazac onako kako novi zapis treba izgledati i kliknite na `Update`. `Reset` briše zadane vrijednosti.

Najkorisnije zadane vrijednosti:

| Kartica | Zadana vrijednost |
|---|---|
| `Sales Invoices` | Označeno `Automatic reference`; vaš uobičajeni rok u polju `Due date`; podnožje s podacima za plaćanje; `Also acts as delivery note` ako ne koristite dostavnice (u Manageru „Bilješke isporuke“) |
| `Purchase Invoices` | `Also acts as goods receipt` ako ne koristite primke (u Manageru „Primke Robe“) |
| `Sales Quotes` | `Automatic reference`; broj dana u polju `Valid for` |
| `Receipts` (priznanice), `Payments` (isplate) | Vaš glavni bankovni račun |
| Bilo koji dokument | `Custom theme`; vrijednosti dodatnih polja |

Zadane vrijednosti utiču samo na nove zapise. Da biste promijenili postojeće, koristite `Batch Update`.

Šta treba znati:

- `Form Defaults` postoji i na listama zapisa, a ne samo dokumenata: `Customers`, `Suppliers`, `Inventory Items` i tako dalje.
- Datum ne može biti zadana vrijednost. Novi zapisi počinju s današnjim datumom.
- `Clone` i `Copy to` prenose sadržaj izvornog dokumenta, koji tada zauzima mjesto zadanih vrijednosti.

### Referentni brojevi

Polje `Reference` na dokumentu prima bilo kakav tekst: vaš vlastiti broj, broj čeka, broj računa dobavljača. Umjesto toga označite `Automatic reference` i Manager će upisati broj kada kliknete na `Create`.

Automatski broj je za jedan veći od najvećeg broja već upotrijebljenog na toj vrsti dokumenta. Da bi našao najveći, Manager gleda samo cifre u svakoj postojećoj referenci, a slova i interpunkciju zanemaruje.

::: warning Prefiksi i automatski brojevi ne idu zajedno
Ako je vaša posljednja faktura ukucana kao „INV2018-45“, Manager to čita kao 201845, pa je sljedeći automatski broj 201846. Na svakoj vrsti dokumenta koju numerišete automatski koristite obične brojeve.
:::

Svaka vrsta dokumenta ima vlastiti niz. Prodajne fakture možete numerisati automatski, a na računima nabavke i dalje kucati brojeve koje su dodijelili dobavljači.

Da biste niz započeli od određenog broja, ukucajte taj broj na prvom dokumentu, a `Automatic reference` označavajte od drugog nadalje.

## Kopiraj na klipbord

`Copy to clipboard` kopira listu onako kako je prikazana, s vašim kolonama, pretragom i sortiranjem, tako da je možete zalijepiti u tabelu. Tako se izvozi iz Managera. Radi na svakoj listi i svakom izvještaju.

## Skupne operacije

Padajuća lista `Batch Operations` nudi:

| Operacija | Šta radi |
|---|---|
| `Batch Create` | Kreira mnogo zapisa iz redova tabele |
| `Batch Update` | Mijenja mnogo postojećih zapisa iz redova tabele |
| `Batch Recode` | Mijenja jedno polje na istu vrijednost na mnogo zapisa. Za premještanje redova priznanica i isplata na drugi konto pogledajte `Find & recode` u vodiču [Priznanice i isplate](/banking/receipts-and-payments/) |
| `Batch Delete` | Briše zapise koje označite |
| `Batch View` | Prikazuje mnogo dokumenata na jednoj stranici, za štampanje |

::: warning Prvo napravite sigurnosnu kopiju
Skupne operacije mijenjaju mnogo toga odjednom i ne mogu se poništiti jednim potezom. Prije velike skupne operacije napravite [sigurnosnu kopiju](/admin/backup/).
:::

### Napravi seriju

Koristite je za uvoz kupaca, dobavljača, artikala na zalihi, početnih faktura ili bilo čega drugog što imate u tabeli.

1. Na kartici odaberite `Batch Operations` → `Batch Create`.
2. Kliknite na `Copy to clipboard`. Time se kopiraju **zaglavlja kolona** koja Manager očekuje.
3. Zalijepite u tabelu. Dobijate po jedno zaglavlje za svako polje.
4. Popunite po jedan red za svaki zapis. Kolone koje vam ne trebaju ostavite prazne.
5. Označite zaglavlja i svoje redove, kopirajte ih i zalijepite u polje u Manageru.
6. Kliknite na `Next`. Manager prikazuje šta je razumio.
7. Provjerite, a zatim kliknite na `Batch Create`.

Savjeti:

- Tamo gdje se kolona odnosi na drugi zapis, na primjer na kupca na fakturi, možete ukucati **naziv ili šifru** tog zapisa.
- Niste sigurni šta kolona očekuje? Ručno kreirajte jedan zapis sa svim popunjenim poljima, zatim otvorite `Batch Update` i kopirajte ga. Taj red je vaš uzorak.
- Red sa zaglavljima ostavite tačno onakav kakav vam je dao Manager.
- Prvo probajte s tri reda.
- Datumi i brojevi trebaju biti u formatu podešenom pod `Settings` → `Date & Number Format`.

### Ažuriraj seriju

Isti put tamo i nazad, ali polazeći od postojećih podataka.

1. Odaberite `Batch Update`. Ako želite samo neke zapise, prvo suzite listu pomoću `Search` ili naprednog upita.
2. `Copy to clipboard` kopira zapise sa svim njihovim poljima, uključujući kolonu s ključem koji identifikuje svaki zapis.
3. Zalijepite u tabelu i promijenite šta trebate. **Ne mijenjajte i ne brišite kolonu s ključem** i zadržite sve ostale kolone, čak i one koje ne mijenjate. Redove koje ne želite mijenjati možete izbrisati.
4. Kopirajte sve nazad, `Next`, pregledajte, `Batch Update`.

Tipične primjene: nove prodajne cijene za sve artikle; kontrolni račun za mnogo kupaca; označavanje `Also acts as delivery note` na svim ranijim fakturama.

`Batch Update` ne može dodavati zapise, jer novi red nema ključ. Za njih koristite `Batch Create`.

### Grupno ponovno kodiranje

Postavlja jedno polje na jednu vrijednost na svim zapisima koje odaberete. Tipična primjena: premještanje transakcija s jednog konta na drugi kada spajate dva konta.

### Izbriši seriju

Označite zapise i potvrdite. Zapisi zaštićeni [datumom zaključavanja](/accountants/lock-date/) i zapisi o kojima zavise drugi zapisi ne mogu se izbrisati.

Tipične primjene: uklanjanje bankovnog izvoda koji je uvezen dva puta ili na pogrešan račun te čišćenje oglednih zapisa. Prvo upotrijebite `Search`, tako da na listi budu samo redovi koje zaista želite izbrisati.

### Prikaz serije

Prikazuje odabrane dokumente jedan za drugim na jednoj stranici. Odštampajte stranicu da ih odštampate sve: fakture za mjesec, platne liste jednog obračuna plata, dostavnice za taj dan. Da sve dobijete kao jedan PDF, pokrenite štampanje i odaberite štampač „Sačuvaj kao PDF“ na svom računaru.

::: example
Kupac je prestao plaćati. Na kartici `Sales Invoices` potražite njegovo ime, odaberite `Batch View`, označite dospjele neplaćene fakture i odštampajte jedan komplet kopija da ga pošaljete uz opomenu.
:::

## Kloniraj i Kopiraj u

Na ekranu za pregled dokumenta:

- `Clone` započinje novi dokument iste vrste s istim sadržajem.
- `Copy to` iz njega započinje dokument druge vrste: iz ponude narudžbu, iz narudžbe fakturu, iz fakture knjižno odobrenje, iz fakture priznanicu, iz bilo kojeg dokumenta ponavljajuću transakciju.

Ni jedno ni drugo ne čuva ništa dok ne kliknete na `Create`, pa novi dokument prije toga možete izmijeniti.

Klon kopira sve osim reference. Referenca počinje prazna, ili kao `Automatic reference` ako vam je to zadana vrijednost obrasca, tako da klon nikada ne ponavlja broj izvornog dokumenta. Prije čuvanja provjerite datum.

`Copy to` navodi samo vrste dokumenata čija je kartica uključena. Kada se artikli kopiraju s prodajnog dokumenta na nabavni ili obrnuto, provjerite cijene i konta na novom dokumentu.

I izvještaji imaju `Clone`. On kopira postavke izvještaja, a ne njegove brojke: klonirajte izvještaj za prošli period i promijenite datume.

## Računanje u brojčanim poljima

Brojčana polja na obrascima, kao što su `Qty`, `Unit price` i `Amount`, prihvataju računsku operaciju umjesto broja. Ukucajte `3*12.5`, `1200/12` ili `(40+25)*2` i Manager će upotrijebiti rezultat. Koristite `+`, `-`, `*`, `/` i zagrade, bez znaka jednakosti.

Zbirovi na obrascu ažuriraju se dok kucate. Ako računska operacija nije potpuna ili nije ispravna, polje je označeno kao greška dok je ne ispravite. Čuva se samo rezultat: kada kasnije uređujete zapis, vidite broj, a ne računsku operaciju.

## Prilozi

Na ekranu za pregled dokumenta, kao i zapisa poput kupaca, dobavljača i artikala na zalihi, možete priložiti datoteke: skeniran račun dobavljača, potpisan ugovor, fotografiju priznanice.

- Da dodate prilog, kliknite na `New Attachment` na dnu ekrana za pregled i odaberite datoteku, ili prevucite datoteku na to područje.
- Kliknite na naziv priloga da ga otvorite. Njegovo uklanjanje iz zapisa ne dira izvornu datoteku na vašem računaru.
- `Attachments` gore desno u poslovanju navodi svaku priloženu datoteku sa zapisom kojem pripada. Tamo pomoću `Edit` možete promijeniti naziv priloga.
- Kada dokument šaljete [emailom](/customize/email/), uz njega možete poslati i njegove priloge.

Priložene datoteke čuvaju se odvojeno od ostalih podataka vašeg poslovanja. Kada pravite [sigurnosnu kopiju](/admin/backup/), označite `Attachments`, inače će biti izostavljene.

## Fascikle

Neke datoteke ne pripadaju nijednoj pojedinačnoj transakciji: godišnja porezna prijava, ugovor o zakupu, polica osiguranja. Fascikla je mjesto gdje ih možete priložiti.

Uključite karticu `Folders` pomoću `Customize`, kliknite na `New Folder` i u polje `Description` unesite opis, na primjer „Porezni dokumenti za 2025.“. Zatim otvorite fasciklu pomoću `View` i priložite datoteke kao na bilo kojem drugom zapisu.

Fascikla nema nikakvog uticaja na vaša konta. Da biste o svakoj fascikli zabilježili više podataka, dodajte [dodatno polje](/customize/custom-fields/) postavljeno na fascikle i prikažite ga kao kolonu.
