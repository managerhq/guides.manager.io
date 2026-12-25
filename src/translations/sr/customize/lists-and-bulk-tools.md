---
title: "Liste i alati za grupnu obradu"
description: "Izaberite kolone, zadajte podrazumevane vrednosti za nove zapise, izvezite podatke u tabelu i kreirajte, menjajte ili brišite mnogo zapisa odjednom."
sourceHash: "38eaa623057d"
---
Četiri mala dugmeta u donjem desnom uglu svake liste obavljaju veliki posao: `Edit columns`, `Form Defaults`, `Batch Operations` i `Copy to clipboard`.

## Izmeni kolone

Svaka lista može da prikaže mnogo više kolona nego što ih prikazuje na početku.

1. Kliknite na `Edit columns`.
2. Označite kolone koje želite da vidite. Prevucite ih da biste im promenili redosled.
3. Kliknite na `Update`.

Prilagođena polja se nude kao kolone. Nudi se i kolona `Timestamp`, koja pokazuje kada je svaki zapis poslednji put izmenjen.

Izbor se čuva za taj tab.

## Pretraga

Polje `Search` sakriva redove koji ne sadrže ono što otkucate. Pretražuje tekst svih prikazanih kolona: nazive, referentne brojeve, opise, iznose. Red ispod liste govori vam koliko je redova sakriveno i sadrži link za poništavanje pretrage.

Kako se traži poklapanje:

- Otkucajte više reči da biste suzili rezultat. Red mora da sadrži sve reči, bilo kojim redosledom: i „bob ware“ i „ware bob“ pronalaze „Bob's Hardware“.
- Pronalaze se i delovi reči, a velika i mala slova se ne razlikuju.
- Brojevi i datumi se porede kao tekst. „55“ pronalazi fakturu 55, ali i saldo od 1,550.00.
- Navodnici nemaju posebno značenje. Izostavite ih.
- Pretražuje se cela lista, a ne samo stranica na kojoj se nalazite.
- Pretražuju se samo prikazane kolone. Da biste tražili po nečem drugom, najpre dodajte tu kolonu pomoću `Edit columns`.
- Zbirovi kolona na dnu menjaju se u zbir pronađenih redova.

::: example
Kupac pita za nešto što je kupio početkom 2015. godine. Na tabu `Sales Invoices` potražite zajedno njegovo ime i „2015“ da biste videli samo te fakture.
:::

## Sortiranje

Kliknite na zaglavlje kolone da biste listu sortirali po toj koloni. Kliknite ponovo da biste obrnuli redosled.

Sortiranje i pretraga rade zajedno: prvo sortirajte pa pretražite, ili obrnuto, i oboje ostaje na snazi. `Copy to clipboard` i grupne operacije koriste listu onako kako ste je suzili.

## Kretanje kroz zapise

Kada zapis otvorite iz liste pomoću `View`, strelice u gornjem desnom uglu ekrana za pregled vode vas na prvi, prethodni, sledeći i poslednji zapis te liste, bez vraćanja na nju. Između strelica vidite gde se nalazite, na primer 5 / 51.

Strelice prate listu onakvu kakva je bila kada ste je napustili, uključujući pretragu i redosled sortiranja. Potražite kupca na tabu `Sales Invoices`, otvorite prvu fakturu i krećite se samo kroz fakture tog kupca.

Za preciznije filtere koristite [napredni upit](/reports/custom-reports/).

## Zadane Postavke Obrazaca

`Form Defaults` određuje čime počinje novi zapis na tom tabu. Kliknite na to dugme, popunite obrazac onako kako novi zapis treba da izgleda i kliknite na `Update`. `Reset` briše podrazumevane vrednosti.

Najkorisnije podrazumevane vrednosti:

| Tab | Podrazumevana vrednost |
|---|---|
| `Sales Invoices` | Označena opcija `Automatic reference`; vaš uobičajeni rok u polju `Due date`; podnožje sa podacima za plaćanje; `Also acts as delivery note` ako ne koristite otpremnice |
| `Purchase Invoices` | `Also acts as goods receipt` ako ne koristite prijemnice |
| `Sales Quotes` | `Automatic reference`; broj dana u polju `Valid for` |
| `Receipts`, `Payments` | Vaš glavni bankarski račun |
| Bilo koji dokument | `Custom theme`; vrednosti prilagođenih polja |

Podrazumevane vrednosti utiču samo na nove zapise. Da biste izmenili postojeće, koristite `Batch Update`.

Šta treba znati:

- `Form Defaults` postoji i na listama zapisa, a ne samo dokumenata: `Customers`, `Suppliers`, `Inventory Items` i tako dalje.
- Datum ne može biti podrazumevana vrednost. Novi zapisi počinju sa današnjim datumom.
- `Clone` i `Copy to` prenose sadržaj izvornog dokumenta, koji tada zamenjuje podrazumevane vrednosti.

### Referentni brojevi

Polje `Reference` na dokumentu prima bilo kakav tekst: vaš broj, broj čeka, broj fakture dobavljača. Ako umesto toga označite `Automatic reference`, Manager upisuje broj kada kliknete na `Create`.

Automatski broj je za jedan veći od najvećeg broja koji je već upotrebljen na toj vrsti dokumenta. Da bi pronašao najveći, Manager u svakoj postojećoj referenci gleda samo cifre, a slova i interpunkciju zanemaruje.

::: warning Prefiksi i automatski brojevi ne idu zajedno
Ako je vaša poslednja faktura uneta kao „INV2018-45“, Manager to čita kao 201845, pa je sledeći automatski broj 201846. Na svakoj vrsti dokumenta koju numerišete automatski koristite obične brojeve.
:::

Svaka vrsta dokumenta ima svoj niz brojeva. Izlazne fakture možete numerisati automatski, a na ulazne fakture i dalje upisivati brojeve samih dobavljača.

Da biste niz započeli od određenog broja, upišite taj broj na prvi dokument, a `Automatic reference` označavajte od drugog dokumenta nadalje.

## Kopiraj u klipbord

`Copy to clipboard` kopira listu onako kako je prikazana, sa vašim kolonama, pretragom i sortiranjem, tako da je možete nalepiti u tabelu. Tako se izvoze podaci iz Managera. Radi na svakoj listi i u svakom izveštaju.

## Grupne operacije

Padajuća lista `Batch Operations` nudi:

| Operacija | Šta radi |
|---|---|
| `Batch Create` | Kreira mnogo zapisa iz redova tabele |
| `Batch Update` | Menja mnogo postojećih zapisa iz redova tabele |
| `Batch Recode` | Menja jedno polje na istu vrednost u mnogo zapisa. Za prebacivanje redova uplata i isplata na drugi konto pogledajte `Find & recode` u vodiču [Uplate i isplate](/banking/receipts-and-payments/) |
| `Batch Delete` | Briše zapise koje označite |
| `Batch View` | Prikazuje mnogo dokumenata na jednoj stranici, radi štampanja |

::: warning Najpre napravite rezervnu kopiju
Grupne operacije menjaju mnogo toga odjednom i ne mogu se poništiti jednim potezom. Pre velike grupne operacije napravite [rezervnu kopiju](/admin/backup/).
:::

### Kreiraj seriju

Koristite je za uvoz kupaca, dobavljača, stavki zaliha, početnih faktura ili bilo čega drugog što imate u tabeli.

1. Na tabu izaberite `Batch Operations` → `Batch Create`.
2. Kliknite na `Copy to clipboard`. Tako se kopiraju **zaglavlja kolona** koja Manager očekuje.
3. Nalepite ih u tabelu. Dobijate po jedno zaglavlje za svako polje.
4. Popunite po jedan red za svaki zapis. Kolone koje vam ne trebaju ostavite prazne.
5. Označite zaglavlja i svoje redove, kopirajte ih i nalepite u polje u Manageru.
6. Kliknite na `Next`. Manager prikazuje šta je razumeo.
7. Proverite, pa kliknite na `Batch Create`.

Saveti:

- Tamo gde se kolona odnosi na drugi zapis, na primer na kupca na fakturi, možete uneti **naziv ili šifru** tog zapisa.
- Niste sigurni šta kolona očekuje? Kreirajte ručno jedan zapis u kome je sve popunjeno, zatim otvorite `Batch Update` i kopirajte ga. Taj red vam je uzor.
- Red sa zaglavljima ostavite tačno onakav kakav vam je Manager dao.
- Probajte najpre sa tri reda.
- Datumi i brojevi treba da budu u formatu podešenom pod `Settings` → `Date & Number Format`.

### Ažuriraj seriju

Isti postupak u oba smera, ali se polazi od postojećih podataka.

1. Izaberite `Batch Update`. Ako želite samo neke zapise, najpre suzite listu pomoću `Search` ili naprednog upita.
2. `Copy to clipboard` kopira zapise sa svim njihovim poljima, uključujući kolonu sa ključem koji identifikuje svaki zapis.
3. Nalepite ih u tabelu i izmenite šta treba. **Kolonu sa ključem nemojte menjati ni brisati**, a zadržite i sve ostale kolone, čak i one koje ne menjate. Redove koje ne želite da menjate možete obrisati.
4. Kopirajte sve nazad, zatim `Next`, pregledajte, pa `Batch Update`.

Tipične primene: nove prodajne cene za sve artikle; kontrolni račun za mnogo kupaca; označavanje opcije `Also acts as delivery note` na svim ranijim fakturama.

`Batch Update` ne može da dodaje zapise, jer novi red nema ključ. Za njih koristite `Batch Create`.

### Grupno Kodiranje

Postavlja jedno polje na jednu vrednost u svakom zapisu koji izaberete. Tipična primena: prebacivanje transakcija sa jednog konta na drugi kada spajate dva konta.

### Izbriši seriju

Označite zapise i potvrdite. Zapisi zaštićeni [datumom zatvaranja](/accountants/lock-date/) i zapisi od kojih zavise drugi zapisi ne mogu se obrisati.

Tipične primene: uklanjanje bankarskog izvoda koji je uvezen dvaput ili na pogrešan račun i čišćenje probnih zapisa. Najpre upotrebite `Search`, tako da na listi budu samo redovi koje nameravate da obrišete.

### Grupni Prikaz

Prikazuje izabrane dokumente jedan za drugim na jednoj stranici. Odštampajte stranicu da biste odštampali sve: fakture za jedan mesec, platne liste jednog obračuna zarada, otpremnice tog dana. Da biste sve dobili u jednom PDF-u, pokrenite štampanje i izaberite na računaru štampač „Sačuvaj kao PDF“.

::: example
Kupac je prestao da plaća. Na tabu `Sales Invoices` potražite njegovo ime, izaberite `Batch View`, označite dospele neplaćene fakture i odštampajte komplet kopija koji ćete poslati uz opomenu.
:::

## Kopirajte i Kopirajte u

Na ekranu za pregled dokumenta:

- `Clone` započinje novi dokument iste vrste sa istim sadržajem.
- `Copy to` započinje od njega dokument druge vrste: od ponude porudžbinu, od porudžbine fakturu, od fakture knjižno odobrenje, od fakture uplatu, od bilo kog dokumenta ponavljajuću transakciju.

Nijedno od njih ništa ne čuva dok ne kliknete na `Create`, pa novi dokument najpre možete izmeniti.

Kopija dobijena kloniranjem sadrži sve osim reference. Referenca je na početku prazna, ili je označena `Automatic reference` ako vam je to podrazumevana vrednost obrasca, tako da kopija nikada ne ponavlja broj originala. Pre čuvanja proverite datum.

`Copy to` navodi samo vrste dokumenata čiji je tab uključen. Kada se stavke kopiraju iz prodajnog dokumenta u nabavni ili obrnuto, proverite cene i konta na novom dokumentu.

I izveštaji imaju `Clone`. Kopiraju se podešavanja izveštaja, a ne njegovi iznosi: klonirajte izveštaj za prethodni period i promenite datume.

## Računanje u brojčanim poljima

Brojčana polja na obrascima, kao što su `Qty`, `Unit price` i `Amount`, prihvataju računsku operaciju umesto broja. Otkucajte `3*12.5`, `1200/12` ili `(40+25)*2` i Manager će upotrebiti rezultat. Koristite `+`, `-`, `*`, `/` i zagrade, bez znaka jednakosti.

Zbirovi na obrascu ažuriraju se dok kucate. Ako računska operacija nije potpuna ili nije ispravna, polje je označeno kao greška dok je ne ispravite. Čuva se samo rezultat: kada kasnije budete menjali zapis, videćete broj, a ne računsku operaciju.

## Prilozi

Na ekranu za pregled dokumenta, kao i zapisa kao što su kupci, dobavljači i stavke zaliha, možete priložiti datoteke: skeniran račun, potpisan ugovor, fotografiju priznanice.

- Da biste dodali prilog, kliknite na `New Attachment` na dnu ekrana za pregled i izaberite datoteku ili je prevucite na tu površinu.
- Kliknite na naziv priloga da biste ga otvorili. Uklanjanje priloga iz zapisa ne utiče na izvornu datoteku na vašem računaru.
- `Attachments` u gornjem desnom uglu preduzeća navodi svaku priloženu datoteku zajedno sa zapisom kome pripada. Tamo je možete preimenovati pomoću `Edit`.
- Kada dokument [šaljete e-poštom](/customize/email/), uz njega možete poslati i njegove priloge.

Priložene datoteke čuvaju se odvojeno od ostalih podataka vašeg preduzeća. Kada pravite [rezervnu kopiju](/admin/backup/), označite `Attachments`, inače će biti izostavljeni.

## Fascikle

Neke datoteke ne pripadaju nijednoj pojedinačnoj transakciji: godišnja poreska prijava, ugovor o zakupu, polisa osiguranja. Fascikla je mesto na koje ih možete priložiti.

Uključite tab `Folders` pomoću opcije `Customize`, kliknite na `New Folder` i upišite `Description`, na primer „Poreska dokumenta 2025“. Zatim otvorite fasciklu pomoću `View` i priložite datoteke kao i u svakom drugom zapisu.

Fascikla ne utiče na vaša konta. Da biste o svakoj fascikli zabeležili više podataka, dodajte [prilagođeno polje](/customize/custom-fields/) postavljeno na fascikle i prikažite ga kao kolonu.
