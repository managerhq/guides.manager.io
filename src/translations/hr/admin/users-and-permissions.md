---
title: "Korisnici i dozvole"
description: "Na poslužiteljskom izdanju i izdanju u oblaku svakoj osobi dajte vlastitu prijavu i odredite što smije vidjeti i raditi."
sourceHash: "51271923cc98"
---
Izdanje za stolna računala ima jednog korisnika, koji može sve, i nema prijave. Kartica `Users` ondje vas samo obavještava da je za rad više korisnika potrebno poslužiteljsko izdanje ili izdanje u oblaku.

Na **poslužiteljskom izdanju i izdanju u oblaku** svaka osoba ima vlastito korisničko ime i lozinku, a vi odlučujete što tko smije vidjeti.

## Dvije uloge

| Uloga | Može |
|---|---|
| `Administrator` | Vidjeti svako poslovanje. Dodavati i uklanjati poslovanja. Dodavati, mijenjati i uklanjati korisnike |
| `Restricted user` | Vidjeti samo poslovanja koja mu dodijelite, a unutar svakoga samo ono što dopustite |

Neka administratora bude malo.

Korisnik s korisničkim imenom „administrator” ugrađen je. Uvijek postoji i uvijek je administrator. Ostali administratori, koje dodajete sami, imaju iste ovlasti.

::: warning Administratori vide svako poslovanje
Ako na jednom poslužitelju ili računu u oblaku vodite knjige više nepovezanih klijenata, nemojte osoblje klijenta postavljati za administratore: vidjeli bi vaše druge klijente. Osobi odgovornoj za poslovanje dodijelite ulogu `Restricted user`, dodijelite joj samo to poslovanje i dajte joj `Full access` tom poslovanju.
:::

## Dodavanje korisnika

1. Kliknite `Users` na gornjoj traci.
2. Kliknite `New User`.

| Polje | Što upisati |
|---|---|
| `Name` | Ime osobe |
| `Email address` | Potrebna je za ponovno postavljanje lozinke e-poštom |
| `Username` | Ono što osoba upisuje pri prijavi. Sprema se malim slovima |
| `Password` | Prva lozinka. Korisnik je može promijeniti |
| `Role` | `Administrator` ili `Restricted user` |
| `Businesses` | Za korisnika s ograničenim pristupom: koja poslovanja može otvoriti |
| `Enforce multi-factor authentication` | Pri prijavi traži kôd iz aplikacije za autentifikaciju |

3. Kliknite `Create`.

Korisnik s ograničenim pristupom (na zaslonu se ta uloga zove „Korisnik nema pravo pristupa”) kojem je dodijeljeno poslovanje može ga otvoriti, ali u njemu ne vidi ništa dok mu ne postavite dozvole.

Korisnik ne mora biti jedna osoba. Tim koji dijeli zaduženja može dijeliti i prijavu, ali `History` vam tada ne može reći tko je od njih napravio promjenu.

## Postavljanje dozvola

Na zaslonu `Users` kliknite poslovanje ispod imena korisnika. Ili, unutar poslovanja, idite na `Settings` → `User Permissions`.

Odaberite `Access type`:

| Vrsta pristupa | Daje |
|---|---|
| `Full access` | Sve u tom poslovanju, uključujući `Backup`, `History`, `Rename` i `Customize` |
| `Custom access` | Samo ono što označite |

Uz `Custom access` označujete pojedine **kartice**, pojedine **izvještaje** i pojedine **postavke**. Za svaku karticu birate razinu:

| Razina | Korisnik može |
|---|---|
| `View` | Gledati |
| `View, Create` | Gledati i dodavati |
| `View, Create, Update` | Gledati, dodavati i mijenjati |
| `View, Create, Update, Delete` | Sve na toj kartici |

Ako date pristup kartici `Bank and Cash Accounts`, korisnika možete ograničiti i na određene račune.

### Tko može postavljati dozvole

Administratori i svaki korisnik s ograničenim pristupom koji za to poslovanje ima `Full access`. Takav korisnik u cijelosti upravlja poslovanjem, uključujući dozvole ostalih korisnika, u `Settings` → `User Permissions`: klikne `New User Permissions` i točno upiše podatak `Username` te osobe. Ne može, međutim, stvarati korisnike ni dodjeljivati im poslovanja. To može samo administrator.

Dozvole se spremaju unutar poslovanja, uz korisničko ime. Možete ih pripremiti i prije nego što je korisniku poslovanje dodijeljeno. Počinju vrijediti kada ga administrator dodijeli.

Korisnik koji ima `Custom access` ne može otvoriti `User Permissions`. Ako korisnik s potpunim pristupom vlastiti pristup promijeni u `Custom access`, ne može ga sam vratiti. To mora učiniti administrator.

### Primjeri

| Osoba | Dozvole |
|---|---|
| Prodajni referent koji izdaje račune | `Customers`: Pregled, Kreiraj, Ažuriraj. `Sales Invoices` i `Sales Quotes`: Pregled, Kreiraj, Ažuriraj. Ništa drugo |
| Skladišni radnik | `Inventory Items`: Pregled. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Pregled, Kreiraj |
| Voditelj proizvodnje | `Inventory Items`: Pregled. `Production Orders`: Pregled, Kreiraj |
| Referent naplate koji prati dospjela potraživanja | `Customers` i `Sales Invoices`: Pregled. `Receipts`: Pregled, Kreiraj. `Credit Notes` i `Late Payment Fees`: Pregled, Kreiraj, Ažuriraj. Izvještaj o starosnoj strukturi potraživanja. Bez pristupa zaslonu `Summary` |
| Osoba koja vodi evidenciju o zaposlenicima | Samo `Employees` |
| Knjigovođa | Većina kartica uz Pregled, Kreiraj, Ažuriraj, Izbriši. Izvještaji. Bez `Settings` → `Lock Date` |
| Vaš računovođa | `Full access` |
| Vlasnik koji želi samo gledati | `Summary` i izvještaji: Pregled |

`View, Create` bez razine `Update` prikladno je za zapise koji se nakon unosa ne bi smjeli mijenjati, primjerice uplatnice: osoba može dodati uplatnicu, ali za ispravak mora zamoliti nekoga drugoga. Osjetljive kartice, kao što su `Capital Accounts` i `Payslips`, mogu ostati samo vlasnicima.

Osoba koja nema pristup nekoj kartici tu karticu i ne vidi. Osoba bez pristupa zaslonu `Summary` i izvještajima ne može vidjeti vašu dobit.

## Provjera onoga što korisnik vidi

Na zaslonu `Users` gumb `Impersonate` prijavljuje vas kao tog korisnika, pa vidite točno ono što vidi on. Odjavite se da biste se vratili na vlastiti račun.

## Prijava

Korisnici odlaze na adresu vašeg poslužitelja ili računa u oblaku, upisuju korisničko ime, klikaju `Next`, zatim upisuju lozinku i klikaju `Login`.

### Višefaktorska autentifikacija

Ako je označeno `Enforce multi-factor authentication`, korisniku se pri sljedećoj prijavi prikazuje QR kôd. Skenira ga aplikacijom za autentifikaciju na svojem telefonu. Otad je za prijavu potreban i šesteroznamenkasti kôd iz aplikacije.

Uključite je barem za administratore.

### Lozinke

- Korisnici mijenjaju vlastitu lozinku klikom na svoje ime na gornjoj traci.
- Administrator može na zaslonu `Users` postaviti novu lozinku bilo kome.
- Na poslužiteljskom izdanju na zaslonu za prijavu pojavljuje se poveznica `Forgot password?` ako je poslužitelj podešen za slanje e-pošte. Pogledajte [Poslužiteljsko izdanje](/admin/server-edition/).

## Kada netko ode

Izbrišite njegov korisnički račun na zaslonu `Users` ili mu promijenite lozinku. Ono što je unio ostaje, a `History` uz to i dalje prikazuje njegovo ime.

## Tko je što učinio

`History`, gore desno u svakom poslovanju, bilježi svaki unos, promjenu i brisanje, s imenom korisnika i vremenom. Pogledajte [Povijest, ažuriranja i održavanje](/admin/history-and-updates/).

## Vaš logotip na zaslonu za prijavu

Na zaslonu `Users` gumb sa slikom pokraj gumba `New User` omogućuje učitavanje logotipa koji se prikazuje na stranici za prijavu. Datoteka mora biti PNG manji od 1 MB.

Za cijelu instalaciju postoji jedan logotip za prijavu. Vidi ga svaki korisnik svakog poslovanja, pa računovodstveni ured koji svojim klijentima pruža pristup može ondje prikazati vlastiti logotip. On nema nikakve veze s logotipom ispisanim na dokumentima poslovanja, koji se postavlja u `Settings` → `Business Details`.

## Kupci koji gledaju vlastite račune

To je druga funkcija: portal za kupce. Pogledajte [Kupci](/sales/customers/).
