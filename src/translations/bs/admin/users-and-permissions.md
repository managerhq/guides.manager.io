---
title: "Korisnici i dozvole"
description: "U serverskom i cloud izdanju dajte svakoj osobi vlastitu prijavu i odredite šta može vidjeti i raditi."
sourceHash: "51271923cc98"
---
Desktop izdanje ima jednog korisnika, koji može sve, i nema prijave. Kartica `Users` tamo vas samo obavještava da je za rad više korisnika potrebno serversko ili cloud izdanje.

U **serverskom i cloud izdanju** svaka osoba ima vlastito korisničko ime i lozinku, a vi određujete šta ko smije vidjeti.

## Dvije uloge

| Uloga | Može |
|---|---|
| `Administrator` | Vidjeti svako poslovanje. Dodavati i uklanjati poslovanja. Dodavati, mijenjati i uklanjati korisnike |
| `Restricted user` | Vidjeti samo poslovanja koja mu dodijelite, a unutar svakog samo ono što dozvolite |

Neka administratora bude što manje.

Korisnik s korisničkim imenom „administrator“ je ugrađen. On uvijek postoji i uvijek je administrator. Ostali administratori, koje sami dodate, imaju ista ovlaštenja.

::: warning Administratori vide svako poslovanje
Ako na jednom serveru ili cloud računu vodite knjige više nepovezanih klijenata, nemojte zaposlenike klijenta postavljati za administratore: vidjeli bi i vaše ostale klijente. Osobi zaduženoj za poslovanje dajte ulogu `Restricted user`, dodijelite joj samo to poslovanje i dajte joj za njega `Full access`.
:::

## Dodajte korisnika

1. Kliknite na `Users` na gornjoj traci.
2. Kliknite na `New User`.

| Polje | Šta unijeti |
|---|---|
| `Name` | Ime osobe |
| `Email address` | Potrebna je za resetovanje lozinke putem emaila |
| `Username` | Ono što osoba upisuje pri prijavi. Čuva se malim slovima |
| `Password` | Prva lozinka korisnika. Korisnik je može promijeniti |
| `Role` | `Administrator` ili `Restricted user` |
| `Businesses` | Za ograničenog korisnika: koja poslovanja može otvoriti |
| `Enforce multi-factor authentication` | Pri prijavi zahtijeva kôd iz aplikacije za autentifikaciju |

3. Kliknite na `Create`.

Ograničeni korisnik kojem je dodijeljeno poslovanje može ga otvoriti, ali unutra ne vidi ništa dok mu ne postavite dozvole.

Korisnik ne mora biti jedna osoba. Tim koji dijeli zaduženja može dijeliti i prijavu, ali vam `History` tada ne može reći ko je od njih napravio promjenu.

## Postavite dozvole

Na ekranu `Users` kliknite na poslovanje ispod imena korisnika. Ili, unutar poslovanja, idite na `Settings` → `User Permissions`.

Odaberite `Access type`:

| Vrsta pristupa | Daje |
|---|---|
| `Full access` | Sve u tom poslovanju, uključujući `Backup`, `History`, `Rename` i `Customize` |
| `Custom access` | Samo ono što označite |

Uz `Custom access` označavate pojedinačne **kartice**, pojedinačne **izvještaje** i pojedinačne **postavke**. Za svaku karticu birate nivo:

| Nivo | Korisnik može |
|---|---|
| `View` | Gledati |
| `View, Create` | Gledati i dodavati |
| `View, Create, Update` | Gledati, dodavati i mijenjati |
| `View, Create, Update, Delete` | Sve na toj kartici |

Ako date pristup kartici `Bank and Cash Accounts`, korisnika možete ograničiti i na određene račune.

### Ko može postavljati dozvole

Administratori i svaki ograničeni korisnik koji za to poslovanje ima `Full access`. Takav korisnik u potpunosti upravlja poslovanjem, uključujući dozvole ostalih korisnika tog poslovanja, pod `Settings` → `User Permissions`: klikne na `New User Permissions` i u polje `Username` tačno upiše korisničko ime osobe. Ono što ne može jeste izrađivati korisnike niti im dodjeljivati poslovanja. To može samo administrator.

Dozvole se čuvaju unutar poslovanja, uz korisničko ime. Možete ih pripremiti i prije nego što je korisniku dodijeljeno poslovanje. Počinju važiti kada mu ga administrator dodijeli.

Korisnik s vrstom pristupa `Custom access` ne može otvoriti `User Permissions`. Ako korisnik s potpunim pristupom promijeni vlastiti pristup u `Custom access`, ne može ga vratiti. To mora uraditi administrator.

### Primjeri

| Osoba | Dozvole |
|---|---|
| Prodajni referent koji izdaje fakture | `Customers`: Pregledaj, Izradi, Ažuriraj. `Sales Invoices` i `Sales Quotes`: Pregledaj, Izradi, Ažuriraj. Ništa drugo |
| Skladištar | `Inventory Items`: Pregledaj. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Pregledaj, Izradi |
| Rukovodilac proizvodnje | `Inventory Items`: Pregledaj. `Production Orders`: Pregledaj, Izradi |
| Referent naplate koji prati uplate | `Customers` i `Sales Invoices`: Pregledaj. `Receipts` (priznanice): Pregledaj, Izradi. `Credit Notes` i `Late Payment Fees`: Pregledaj, Izradi, Ažuriraj. Izvještaj o starosnoj strukturi potraživanja. Bez `Summary` |
| Osoba koja vodi evidenciju zaposlenih | Samo `Employees` |
| Knjigovođa | Većina kartica s nivoom Pregledaj, Izradi, Ažuriraj, Izbriši. Izvještaji. Bez `Settings` → `Lock Date` |
| Vaš računovođa | `Full access` |
| Vlasnik koji želi samo gledati | `Summary` i izvještaji: Pregledaj |

`View, Create` bez `Update` odgovara zapisima koji se nakon unosa ne bi smjeli mijenjati, kao što su priznanice: osoba može dodati priznanicu, ali za ispravku mora zamoliti nekog drugog. Osjetljive kartice, kao što su `Capital Accounts` (konta kapitala) i `Payslips`, mogu se ostaviti vlasnicima.

Osoba koja nema pristup kartici tu karticu i ne vidi. Osoba bez pristupa kartici `Summary` i izvještajima ne može vidjeti vašu dobit.

## Provjerite šta korisnik vidi

Na ekranu `Users` dugme `Impersonate` prijavljuje vas kao tog korisnika, pa možete vidjeti tačno ono što vidi on. Odjavite se da biste se vratili na vlastiti račun.

## Prijava

Korisnici odlaze na adresu vašeg servera ili cloud računa, upisuju korisničko ime, klikaju na `Next`, zatim upisuju lozinku i klikaju na `Login`.

### Višefaktorska autentifikacija

Kada je označeno `Enforce multi-factor authentication`, korisniku se pri sljedećoj prijavi prikazuje QR kôd. Korisnik ga skenira aplikacijom za autentifikaciju na telefonu. Od tada je za prijavu potreban i šestocifreni kôd iz aplikacije.

Uključite je barem za administratore.

### Lozinke

- Korisnici mijenjaju vlastitu lozinku klikom na svoje ime na gornjoj traci.
- Administrator može svakome postaviti novu lozinku na ekranu `Users`.
- U serverskom izdanju na ekranu za prijavu pojavljuje se link `Forgot password?` ako je server podešen za slanje emailova. Pogledajte [Serversko izdanje](/admin/server-edition/).

## Kada neko ode

Izbrišite tog korisnika na ekranu `Users` ili mu promijenite lozinku. Ono što je unio ostaje, a `History` i dalje uz to prikazuje njegovo ime.

## Ko je šta uradio

`History`, gore desno u svakom poslovanju, bilježi svaku izradu, promjenu i brisanje, s imenom korisnika i vremenom. Pogledajte [Historija, ažuriranja i održavanje](/admin/history-and-updates/).

## Vaš logo na ekranu za prijavu

Na ekranu `Users` dugme sa slikom pored `New User` omogućava vam da otpremite logo koji se prikazuje na stranici za prijavu. Datoteka mora biti PNG manji od 1 MB.

Za cijelu instalaciju postoji jedan logo za prijavu. Vidi ga svaki korisnik svakog poslovanja, pa računovodstvena agencija koja hostuje svoje klijente tu može prikazati vlastiti logo. On nema nikakve veze s logom koji se ispisuje na dokumentima poslovanja, a koji se postavlja pod `Settings` → `Business Details`.

## Kupci koji gledaju vlastite fakture

To je druga funkcija: portal za kupce. Pogledajte [Kupci](/sales/customers/).
