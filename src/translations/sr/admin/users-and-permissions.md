---
title: "Korisnici i dozvole"
description: "U serverskom i cloud izdanju dajte svakoj osobi sopstvenu prijavu i odredite šta može da vidi i radi."
sourceHash: "51271923cc98"
---
Desktop izdanje ima jednog korisnika, koji može sve, i nema prijavljivanje. Tab `Users` vam tamo samo saopštava da je za višekorisnički pristup potrebno serversko ili cloud izdanje.

U **serverskom i cloud izdanju** svaka osoba ima svoje korisničko ime i lozinku, a vi odlučujete šta ko sme da vidi.

## Dve uloge

| Uloga | Može |
|---|---|
| `Administrator` | Da vidi svako preduzeće. Da dodaje i uklanja preduzeća. Da dodaje, menja i uklanja korisnike |
| `Restricted user` | Ovo je ograničeni korisnik, iako Manager ulogu na ekranu naziva isto kao i podešavanje dozvola („Korisnička prava“). Može da vidi samo preduzeća koja mu dodelite, a u svakom od njih samo ono što dozvolite |

Neka administratora bude malo.

Korisnik s korisničkim imenom „administrator“ je ugrađen. On uvek postoji i uvek je administrator. Ostali administratori, koje sami dodate, imaju ista ovlašćenja.

::: warning Administratori vide svako preduzeće
Ako na jednom serveru ili cloud nalogu vodite knjige više klijenata koji nemaju veze jedni s drugima, ne postavljajte zaposlene kod klijenta za administratore: videli bi vaše ostale klijente. Osobi koja je zadužena za preduzeće dajte ulogu ograničenog korisnika, `Restricted user`, dodelite joj samo to preduzeće i dajte joj za njega `Full access`.
:::

## Dodavanje korisnika

1. Kliknite na `Users` na gornjoj traci.
2. Kliknite na dugme `New User`.

| Polje | Šta se unosi |
|---|---|
| `Name` | Ime osobe |
| `Email address` | Potrebna je za resetovanje lozinke e-poštom |
| `Username` | Ono što osoba kuca pri prijavljivanju. Čuva se malim slovima |
| `Password` | Prva lozinka te osobe (polje se na ekranu zove „Šifra“). Može da je promeni |
| `Role` | `Administrator` ili `Restricted user` |
| `Businesses` | Za ograničenog korisnika: koja preduzeća može da otvori |
| `Enforce multi-factor authentication` | Pri prijavljivanju zahteva kôd iz aplikacije za autentifikaciju |

3. Kliknite na dugme `Create`.

Ograničeni korisnik kojem je dodeljeno preduzeće može da ga otvori, ali u njemu ne vidi ništa dok mu ne postavite dozvole.

Korisnik ne mora da bude jedna osoba. Tim koji deli zaduženja može da deli i prijavu, ali vam `History` tada ne može reći ko je od njih napravio izmenu.

## Postavljanje dozvola

Na ekranu `Users` kliknite na preduzeće ispod imena korisnika. Ili, unutar preduzeća, idite na `Settings` → `User Permissions`.

Izaberite vrednost u polju `Access type`:

| Vrsta pristupa | Daje |
|---|---|
| `Full access` | Sve u tom preduzeću, uključujući `Backup`, `History`, `Rename` i `Customize` |
| `Custom access` | Samo ono što označite |

Uz `Custom access` označavate pojedinačne **tabove**, pojedinačne **izveštaje** i pojedinačna **podešavanja**. Za svaki tab birate nivo:

| Nivo | Korisnik može |
|---|---|
| `View` | Da gleda |
| `View, Create` | Da gleda i dodaje |
| `View, Create, Update` | Da gleda, dodaje i menja |
| `View, Create, Update, Delete` | Sve na tom tabu |

Ako date pristup tabu `Bank and Cash Accounts`, možete i da ograničite korisnika na određene račune.

### Ko može da postavlja dozvole

Administratori i svaki ograničeni korisnik koji za to preduzeće ima `Full access`. Takav korisnik u potpunosti upravlja preduzećem, uključujući dozvole ostalih njegovih korisnika, u `Settings` → `User Permissions`: klikne na `New User Permissions` i u polje `Username` upiše tačno korisničko ime te osobe. Ono što ne može jeste da kreira korisnike ili da im dodeljuje preduzeća. To može samo administrator.

Dozvole se čuvaju unutar preduzeća, uz korisničko ime. Možete da ih pripremite pre nego što je korisniku dodeljeno preduzeće. Počinju da važe kada mu ga administrator dodeli.

Korisnik koji ima `Custom access` ne može da otvori `User Permissions`. Ako korisnik s punim pristupom promeni sopstveni pristup u `Custom access`, ne može da ga vrati. To mora da uradi administrator.

### Primeri

| Osoba | Dozvole |
|---|---|
| Prodajni asistent koji izdaje fakture | `Customers`: Pregled, Kreiraj, Ažuriraj Podatke. `Sales Invoices` i `Sales Quotes`: Pregled, Kreiraj, Ažuriraj Podatke. Ništa drugo |
| Magacioner | `Inventory Items`: Pregled. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Pregled, Kreiraj |
| Rukovodilac proizvodnje | `Inventory Items`: Pregled. `Production Orders`: Pregled, Kreiraj |
| Referent naplate koji prati dospela potraživanja | `Customers` i `Sales Invoices`: Pregled. `Receipts`: Pregled, Kreiraj. `Credit Notes` i `Late Payment Fees`: Pregled, Kreiraj, Ažuriraj Podatke. Izveštaj o starosnoj strukturi potraživanja. Bez pristupa ekranu `Summary` |
| Osoba koja vodi kadrovsku evidenciju | Samo `Employees` |
| Knjigovođa | Većina tabova s nivoom Pregled, Kreiraj, Ažuriraj Podatke, Izbrisati. Izveštaji. Bez `Settings` → `Lock Date` |
| Vaš računovođa | `Full access` |
| Vlasnik koji želi samo da gleda | `Summary` i izveštaji: Pregled |

Nivo `View, Create` bez prava `Update` odgovara zapisima koji posle unosa ne bi smeli da se menjaju, kao što su uplate: osoba može da doda uplatu, ali mora da zamoli nekog drugog da je ispravi. Osetljivi tabovi, kao što su `Capital Accounts` i `Payslips`, mogu da ostanu samo vlasnicima.

Osoba koja nema pristup nekom tabu taj tab i ne vidi. Osoba bez pristupa ekranu `Summary` i izveštajima ne može da vidi vašu dobit.

## Provera šta korisnik vidi

Na ekranu `Users` dugme `Impersonate` prijavljuje vas kao tog korisnika, pa možete da vidite tačno ono što vidi on. Odjavite se da biste se vratili na svoj nalog.

## Prijavljivanje

Korisnici odlaze na adresu vašeg servera ili cloud naloga, unose korisničko ime, kliknu na dugme `Next`, zatim unose lozinku i kliknu na dugme `Login`.

### Višefaktorska autentifikacija

Kada je označena opcija `Enforce multi-factor authentication`, korisniku se pri sledećem prijavljivanju prikazuje QR kôd. On ga skenira aplikacijom za autentifikaciju na telefonu. Od tada je za prijavljivanje potreban i šestocifreni kôd iz aplikacije.

Uključite je bar za administratore.

### Lozinke

- Korisnici sami menjaju svoju lozinku klikom na svoje ime na gornjoj traci.
- Administrator može svakome da postavi novu lozinku na ekranu `Users`.
- U serverskom izdanju na ekranu za prijavljivanje pojavljuje se link `Forgot password?` ako je server podešen da šalje e-poštu. Pogledajte [Serversko izdanje](/admin/server-edition/).

## Kada neko ode

Izbrišite njegovog korisnika na ekranu `Users` ili mu promenite lozinku. Ono što je uneo ostaje, a `History` i dalje prikazuje njegovo ime uz te unose.

## Ko je šta uradio

`History`, gore desno u svakom preduzeću, beleži svako kreiranje, izmenu i brisanje, s imenom korisnika i vremenom. Pogledajte [Istorija, ažuriranja i održavanje](/admin/history-and-updates/).

## Vaš logotip na ekranu za prijavljivanje

Na ekranu `Users` dugme sa slikom pored dugmeta `New User` omogućava vam da otpremite logotip koji se prikazuje na stranici za prijavljivanje. Datoteka mora da bude PNG manji od 1 MB.

Postoji jedan logotip za prijavljivanje za celu instalaciju. Vidi ga svaki korisnik svakog preduzeća, pa računovodstvena agencija koja hostuje svoje klijente može tu da prikaže sopstveni logotip. On nema nikakve veze s logotipom koji se štampa na dokumentima preduzeća, a koji se postavlja u `Settings` → `Business Details`.

## Kupci koji gledaju sopstvene fakture

To je druga funkcija: portal za kupce. Pogledajte [Kupci](/sales/customers/).
