---
title: "Setovi i nalozi za proizvodnju"
description: "Prodajte više artikala kao jedan paket i pretvorite materijal u gotove proizvode."
sourceHash: "874ed90b192b"
---
Dvije funkcije služe za artikle koji se sastoje od drugih artikala. Razlikuju se u jednom: **set** nikada sam nije na zalihi, a **nalog za proizvodnju** pravi novi artikal koji jeste.

| | Set inventara | Nalog za proizvodnju |
|---|---|---|
| Šta je | Paket koji se prodaje kao jedan red | Zapis o tome da je nešto proizvedeno |
| Ima vlastitu količinu na zalihi | Ne | Da: gotov proizvod |
| Kada sastavni dijelovi izlaze sa zaliha | U trenutku prodaje | U trenutku proizvodnje |
| Pogodno za | Poklon-setove, početne pakete, pakete koji se sastavljaju pri prodaji | Proizvodnju, sastavljanje za zalihu, prepakivanje |

## Setovi inventara

### Pravljenje seta

Idite na `Settings` → `Inventory Kits` i kliknite `New Inventory Kit`.

| Polje | Šta unijeti |
|---|---|
| `Item code`, `Item name` | Kako se set prikazuje na dokumentima |
| `Unit Name` | Neobavezno |
| `Bill of materials` | Artikle na zalihi koji čine jedan set i količinu svakog od njih |
| Polja `Autofill` | Zadani opis, prodajnu cijenu i šifru poreza |
| `Custom income account` | Ako prodaja setova treba ići na neki drugi konto, a ne na `Inventory - sales` |

### Prodaja seta

Odaberite set u polju `Item` na prodajnoj fakturi, narudžbi ili ponudi. Kupac vidi jedan red s jednom cijenom.

U pozadini se količina svakog sastavnog dijela smanjuje za njegovu količinu po setu pomnoženu s brojem prodatih setova, a trošak svakog sastavnog dijela ide u trošak prodaje.

::: example
„Početni set za kafu“ sadrži 1 mlin i 2 vrećice kafe u zrnu, a prodaje se za 90. Prodate 3 seta.

- Prihod: 270.
- Zalihe: mlinova 3 manje, vrećica kafe 6 manje.
- Trošak prodaje: 3 × jedinični trošak mlina + 6 × jedinični trošak kafe.
:::

Nema koraka sastavljanja i za sam set nema šta da se broji.

## Nalozi za proizvodnju

Nalog za proizvodnju kaže: „na ovaj datum utrošili smo ove materijale i napravili ovoliko komada onog artikla“.

### Priprema

1. Napravite artikle na zalihi za materijale i za gotov proizvod.
2. Uključite karticu `Production Orders` pomoću dugmeta `Customize`.

### Evidentiranje proizvodnje

Kliknite `New Production Order`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Kada je proizvodnja završena |
| `Reference` | Neobavezno |
| `Inventory Location` | Gdje se odvijala. Materijali se uzimaju s ove lokacije, a gotovi proizvodi se na nju stavljaju |
| `Description` | Neobavezno |
| `Finished item`, `Qty` | Šta ste proizveli i koliko komada |
| `Bill of materials` | Svaki materijal i **ukupnu** količinu utrošenu za cijelu seriju, ne po komadu |
| `Add non-inventory cost into production` | Označite da biste dodali troškove koji nisu materijal. Svaki red ima polja `Account` i `Amount` |

### Šta nalog radi

- Količina svakog materijala se smanjuje.
- Količina gotovog proizvoda se povećava.
- Trošak materijala, po njihovim jediničnim troškovima na taj datum, plus svi troškovi koje ste dodali, postaje trošak gotovih proizvoda.

::: example
Napravite 100 tegli džema od 40 kg voća (jedinični trošak 2.00), 30 kg šećera (jedinični trošak 1.00) i 100 tegli (jedinični trošak 0.50). Dodate 60 za rad.

| | Kol | Jedinični trošak | Trošak |
|---|--:|--:|--:|
| Voće | 40 | 2.00 | 80.00 |
| Šećer | 30 | 1.00 | 30.00 |
| Tegle | 100 | 0.50 | 50.00 |
| Rad (dodani trošak) | | | 60.00 |
| **100 tegli džema** | | | **220.00** |

Svaka tegla džema košta 2.20.
:::

### Dodavanje rada i opštih troškova

`Add non-inventory cost into production` prenosi iznos s nekog drugog konta u trošak gotovih proizvoda. U primjeru se 60 knjiži na potražnu stranu konta koji odaberete, obično vašeg konta rashoda za plate, i postaje dio konta `Inventory on hand`. Taj trošak plata tada u bilans uspjeha dolazi kao trošak prodaje kada se džem proda, a ne kao plate u trenutku kada su isplaćene.

### Nakon toga pokrenite ispravku troškova zaliha

Trošak gotovog proizvoda zavisi od jediničnih troškova njegovih materijala, a jedinični trošak samog gotovog proizvoda određuje `Inventory Cost Correction`. Pokrenite je nakon unosa naloga za proizvodnju. Ona rješava i lance, u kojima je proizvod jednog naloga za proizvodnju materijal drugog. Pogledajte [Obračun troška zaliha](/inventory/costing/).

### Popravke i poboljšanja artikla na zalihi

Nalog za proizvodnju može i dodati trošak artiklu koji već imate, a da ga ne napravi više. Unesite artikal u polje `Finished item` i u polje `Qty` upišite 0. Utrošene dijelove navedite u polju `Bill of materials`, a rad dodajte pomoću opcije `Add non-inventory cost into production`.

Dijelovi izlaze sa zaliha. Njihov trošak i rad dodaju se vrijednosti gotovog proizvoda. Njegova količina ostaje ista, pa mu prosječan trošak raste.

::: example
Prodavac automobila svaki automobil za prodaju vodi kao artikal na zalihi, a tako vodi i rezervne dijelove. Prije prodaje polovnog automobila radionica montira dvije nove gume sa zaliha i utroši 80 za rad. Nalog za proizvodnju ima automobil kao gotov proizvod s količinom 0, dvije gume u polju „Trošak materijala“ i 80 dodanog troška. Gume izlaze sa zaliha, a trošak automobila raste za trošak guma plus 80. Kada se automobil proda, cijeli taj trošak postaje trošak prodaje.
:::

### Šta treba znati

- Proizvodnja se evidentira u jednom koraku. Nema zasebne faze „proizvodnje u toku“: nalog za proizvodnju unesite kada je roba gotova.
- Ako se stvarno utrošeni materijali razlikuju od recepture, unesite ono što je stvarno utrošeno.
- Za prepakivanje, na primjer da vreću od 25 kg podijelite u vrećice od 1 kg, koristite nalog za proizvodnju: materijal je 1 vreća, a gotov proizvod je 25 vrećica.

## Šta da koristim?

- Gotove proizvode držite na polici i želite znati koliko ih je: nalog za proizvodnju.
- Paket sastavljate tek kada bude naručen: set.
