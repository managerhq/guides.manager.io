---
title: "Kompleti i nalozi za proizvodnju"
description: "Prodajte više artikala kao jedan paket i pretvorite materijal u gotove proizvode."
sourceHash: "874ed90b192b"
---
Dve funkcije služe za artikle koji se sastoje od drugih artikala. Razlikuju se u jednom: **komplet** sam nikada nije na zalihama, a **nalog za proizvodnju** pravi novi artikal koji jeste. Komplete Manager na ekranu naziva „Kompletiranje Zaliha 3u1“.

| | Komplet zaliha | Nalog za proizvodnju |
|---|---|---|
| Šta je | Paket koji se prodaje kao jedan red | Evidencija o tome da je nešto napravljeno |
| Ima sopstvenu količinu na zalihama | Ne | Da: gotov proizvod |
| Kada komponente izlaze sa zaliha | U trenutku prodaje | U trenutku proizvodnje |
| Za šta je dobar | Poklon-setove, početne pakete, pakete koji se sklapaju pri prodaji | Proizvodnju, sklapanje za zalihe, prepakivanje |

## Kompleti zaliha

### Kreirajte komplet

Idite na `Settings` → `Inventory Kits`, kliknite na `New Inventory Kit`.

| Polje | Šta se unosi |
|---|---|
| `Item code`, `Item name` | Kako se komplet prikazuje na dokumentima |
| `Unit Name` | Nije obavezno |
| `Bill of materials` | Stavke zaliha u jednom kompletu i količina svake od njih |
| Polja `Autofill` | Podrazumevani opis, prodajna cena i poreska šifra |
| `Custom income account` | Ako prodaja kompleta treba da ide na neki drugi konto, a ne na `Inventory - sales` |

### Prodajte komplet

Izaberite komplet u polju `Item` na izlaznoj fakturi, porudžbini kupca (u Manageru „Predračun“) ili ponudi. Kupac vidi jedan red sa jednom cenom.

U pozadini se količina svake komponente smanjuje za njenu količinu po kompletu pomnoženu brojem prodatih kompleta, a nabavna vrednost svake komponente prelazi u nabavnu vrednost prodate robe.

::: example
„Početni komplet za kafu“ sadrži 1 mlin i 2 kese zrna kafe, a prodaje se za 90. Prodate 3 kompleta.

- Prihod: 270.
- Zalihe: mlinova 3 manje, kesa zrna kafe 6 manje.
- Nabavna vrednost prodate robe: 3 × jedinični trošak mlina + 6 × jedinični trošak zrna kafe.
:::

Nema koraka sklapanja i za sam komplet nema šta da se broji.

## Nalozi za proizvodnju

Nalog za proizvodnju kaže: „na ovaj datum utrošili smo ove materijale i napravili ovoliko komada onog artikla“.

### Podešavanje

1. Kreirajte stavke zaliha za materijale i za gotov proizvod.
2. Uključite tab `Production Orders` pomoću opcije `Customize`.

### Evidentirajte proizvodnju

Kliknite na `New Production Order`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Kada je proizvodnja završena |
| `Reference` | Nije obavezno |
| `Inventory Location` | Gde se proizvodnja odvijala. Materijali se uzimaju sa ove lokacije, a gotovi proizvodi se stavljaju na nju |
| `Description` | Nije obavezno |
| `Finished item`, `Qty` | Šta ste napravili i koliko |
| `Bill of materials` | Svaki materijal i **ukupna** količina utrošena za celu seriju, a ne po komadu |
| `Add non-inventory cost into production` | Označite da biste dodali troškove koji nisu materijal. Svaki red ima `Account` i `Amount` |

### Šta nalog radi

- Količina svakog materijala se smanjuje.
- Količina gotovog proizvoda se povećava.
- Vrednost materijala, po njihovim jediničnim troškovima na taj datum, plus svi troškovi koje ste dodali, postaje cena koštanja gotovih proizvoda.

::: example
Napravite 100 tegli džema od 40 kg voća (jedinični trošak 2.00), 30 kg šećera (jedinični trošak 1.00) i 100 tegli (jedinični trošak 0.50). Dodate 60 za rad.

| | Kol. | Jedinični trošak | Trošak |
|---|--:|--:|--:|
| Voće | 40 | 2.00 | 80.00 |
| Šećer | 30 | 1.00 | 30.00 |
| Tegle | 100 | 0.50 | 50.00 |
| Rad (dodati trošak) | | | 60.00 |
| **100 tegli džema** | | | **220.00** |

Svaka tegla džema košta 2.20.
:::

### Dodavanje rada i opštih troškova

`Add non-inventory cost into production` prenosi iznos sa nekog drugog konta u cenu koštanja gotovih proizvoda. U primeru se 60 knjiži na potražnu stranu konta koji izaberete, obično vašeg konta troškova zarada, i postaje deo konta `Inventory on hand`. Taj trošak zarada tada stiže u bilans uspeha kao nabavna vrednost prodate robe kada se džem proda, a ne kao zarade kada su isplaćene.

### Posle toga pokrenite alat Корекција трошкова залиха

Cena koštanja gotovog proizvoda zavisi od jediničnih troškova njegovih materijala, a jedinični trošak samog gotovog proizvoda određuje `Inventory Cost Correction`. Pokrenite je posle unosa naloga za proizvodnju. Ona obrađuje i lance, kada je proizvod jednog naloga za proizvodnju materijal drugog. Pogledajte [Obračun troškova zaliha](/inventory/costing/).

### Popravke i poboljšanja artikla na zalihama

Nalog za proizvodnju može i da doda trošak artiklu koji već imate, a da ga ne napravi više. Unesite taj artikal u polje `Finished item`, a u polje `Qty` upišite 0. Upotrebljene delove navedite u polju `Bill of materials`, a rad dodajte pomoću opcije `Add non-inventory cost into production`.

Delovi izlaze sa zaliha. Njihova nabavna vrednost i rad dodaju se vrednosti gotovog artikla. Njegova količina ostaje ista, pa mu prosečna cena raste.

::: example
Prodavac automobila svaki automobil za prodaju vodi kao stavku zaliha, a i rezervne delove vodi kao stavke zaliha. Pre prodaje polovnog automobila radionica montira dve nove gume sa zaliha i utroši 80 na rad. Nalog za proizvodnju ima automobil kao gotov artikal sa količinom 0, dve gume u spisku materijala i 80 dodatog troška. Gume izlaze sa zaliha, a nabavna vrednost automobila raste za vrednost guma plus 80. Kada se automobil proda, ceo taj iznos postaje nabavna vrednost prodate robe.
:::

### Šta treba znati

- Proizvodnja se evidentira u jednom koraku. Nema zasebne faze „proizvodnje u toku“: unesite nalog za proizvodnju kada su proizvodi gotovi.
- Ako se stvarno utrošeni materijali razlikuju od recepture, unesite ono što je stvarno utrošeno.
- Za prepakivanje, na primer da biste džak od 25 kg podelili u kese od 1 kg, koristite nalog za proizvodnju: materijal je 1 džak, a gotov proizvod 25 kesa.

## Šta da koristim?

- Gotove proizvode držite na polici i želite da znate koliko ih ima: nalog za proizvodnju.
- Paket sastavljate tek kada ga neko naruči: komplet.
