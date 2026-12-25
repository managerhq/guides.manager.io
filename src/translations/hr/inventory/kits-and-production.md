---
title: "Kompleti i radni nalozi"
description: "Prodajte više artikala kao jedan komplet i pretvorite materijal u gotove proizvode."
sourceHash: "874ed90b192b"
---
Za artikle koji se sastoje od drugih artikala postoje dvije mogućnosti. Razlikuju se u jednome: **komplet** (Manager ga naziva „Inventar - komplet”) sam nikada nije na zalihama, a **radni nalog** stvara novi artikl koji jest.

| | Komplet | Radni nalog |
|---|---|---|
| Što je | Skup artikala koji se prodaje kao jedan redak | Zapis o tome da je nešto proizvedeno |
| Ima vlastitu količinu na zalihama | Ne | Da: gotov artikl |
| Kada sastavni dijelovi izlaze sa zaliha | U trenutku prodaje | U trenutku proizvodnje |
| Za što je dobar | Poklon-pakete, početne pakete, komplete koji se slažu pri prodaji | Proizvodnju, sastavljanje za zalihu, prepakiravanje |

## Kompleti

### Otvaranje kompleta

Otvorite `Settings` → `Inventory Kits` i kliknite `New Inventory Kit`.

| Polje | Što upisati |
|---|---|
| `Item code`, `Item name` | Kako se komplet prikazuje na dokumentima |
| `Unit Name` | Neobavezno |
| `Bill of materials` | Artikle koji čine jedan komplet i količinu svakoga od njih |
| Polja `Autofill` | Zadani opis, prodajnu cijenu i poreznu stopu |
| `Custom income account` | Ako prodaja kompleta treba ići na neki drugi konto, a ne na `Inventory - sales` |

### Prodaja kompleta

Odaberite komplet u polju `Item` na izlaznom računu, narudžbi ili ponudi. Kupac vidi jedan redak s jednom cijenom.

U pozadini se količina svakog sastavnog dijela smanjuje za njegovu količinu po kompletu pomnoženu s brojem prodanih kompleta, a trošak svakog sastavnog dijela ide u trošak prodaje.

::: example
„Početni komplet za kavu” sadrži 1 mlinac i 2 vrećice kave u zrnu, a prodaje se za 90. Prodate 3 kompleta.

- Prihod: 270.
- Zalihe: mlinaca 3 manje, vrećica kave 6 manje.
- Trošak prodaje: 3 × jedinični trošak mlinca + 6 × jedinični trošak kave.
:::

Nema koraka sastavljanja, a sam komplet ne treba brojiti.

## Radni nalozi

Radni nalog kaže: „na ovaj datum utrošili smo ove materijale i proizveli ovoliko komada onog artikla”.

### Priprema

1. Otvorite artikle za materijale i za gotov proizvod.
2. Uključite karticu `Production Orders` pomoću gumba `Customize`.

### Evidentiranje proizvodnje

Kliknite `New Production Order`.

| Polje | Što upisati |
|---|---|
| `Date` | Kada je proizvodnja dovršena |
| `Reference` | Neobavezno |
| `Inventory Location` | Gdje se odvijala. Materijal se uzima iz ovog skladišta, a gotovi proizvodi stavljaju se u njega |
| `Description` | Neobavezno |
| `Finished item`, `Qty` | Što ste proizveli i koliko komada |
| `Bill of materials` | Svaki materijal i **ukupnu** količinu utrošenu za cijelu seriju, a ne po komadu |
| `Add non-inventory cost into production` | Označite da biste dodali troškove koji nisu materijal. Svaki redak ima polja `Account` i `Amount` |

### Što radni nalog čini

- Količina svakog materijala se smanjuje.
- Količina gotovog artikla se povećava.
- Trošak materijala, po jediničnim troškovima na taj datum, uvećan za troškove koje ste dodali, postaje trošak gotovih proizvoda.

::: example
Proizvedete 100 staklenki pekmeza od 40 kg voća (jedinični trošak 2.00), 30 kg šećera (jedinični trošak 1.00) i 100 staklenki (jedinični trošak 0.50). Dodate 60 za rad.

| | Količina | Jedinični trošak | Trošak |
|---|--:|--:|--:|
| Voće | 40 | 2.00 | 80.00 |
| Šećer | 30 | 1.00 | 30.00 |
| Staklenke | 100 | 0.50 | 50.00 |
| Rad (dodani trošak) | | | 60.00 |
| **100 staklenki pekmeza** | | | **220.00** |

Svaka staklenka pekmeza stoji 2.20.
:::

### Dodavanje rada i općih troškova

Opcija `Add non-inventory cost into production` prenosi iznos s nekog drugog konta u trošak gotovih proizvoda. U primjeru se 60 knjiži u korist konta koji odaberete, obično konta troška plaća, i postaje dio konta `Inventory on hand`. Taj trošak plaća zatim dolazi u račun dobiti i gubitka kao trošak prodaje kada se pekmez proda, a ne kao plaće kada su isplaćene.

### Nakon toga pokrenite Ispravak troškova zaliha

Trošak gotovog artikla ovisi o jediničnim troškovima njegovih materijala, a jedinični trošak samoga gotovog artikla određuje `Inventory Cost Correction`. Pokrenite ga nakon unosa radnih naloga. Ispravak rješava i lance, u kojima je proizvod jednog radnog naloga materijal drugoga. Pogledajte [Obračun troška zaliha](/inventory/costing/).

### Popravci i dorade artikla na zalihama

Radni nalog može i dodati trošak artiklu koji već imate, a da ga pritom ne proizvedete više. Upišite taj artikl u polje `Finished item`, a u polje `Qty` upišite 0. Utrošene dijelove navedite u polju `Bill of materials`, a rad dodajte opcijom `Add non-inventory cost into production`.

Dijelovi izlaze sa zaliha. Njihov trošak i rad dodaju se vrijednosti gotovog artikla. Njegova količina ostaje ista, pa mu prosječni trošak raste.

::: example
Trgovac automobilima svaki automobil za prodaju vodi kao artikl na zalihama, a tako vodi i rezervne dijelove. Prije prodaje rabljenog automobila radionica na njega montira dvije nove gume sa zaliha i utroši 80 za rad. Radni nalog ima automobil kao gotov artikl s količinom 0, dvije gume u popisu materijala i 80 dodanog troška. Gume izlaze sa zaliha, a trošak automobila raste za trošak guma uvećan za 80. Kada se automobil proda, cijeli taj trošak postaje trošak prodaje.
:::

### Što treba znati

- Proizvodnja se evidentira u jednom koraku. Nema zasebne faze „proizvodnje u tijeku”: radni nalog unesite kada su proizvodi gotovi.
- Ako se stvarno utrošeni materijal razlikuje od recepture, upišite ono što je stvarno utrošeno.
- Za prepakiravanje, primjerice kada vreću od 25 kg dijelite u vrećice od 1 kg, upotrijebite radni nalog: materijal je 1 vreća, a gotov artikl 25 vrećica.

## Što da koristim?

- Gotove proizvode držite na polici i želite znati koliko ih je: radni nalog.
- Komplet slažete tek kada je naručen: komplet.
