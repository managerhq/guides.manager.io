---
title: "Uporabniki in pravice"
description: "V strežniški in oblačni izdaji dajte vsaki osebi njeno prijavo in določite, kaj lahko vidi in počne."
sourceHash: "51271923cc98"
---
Namizna izdaja ima enega uporabnika, ki lahko počne vse, in nima prijave. Zavihek `Users` vam tam le pove, da je za večuporabniški dostop potrebna strežniška ali oblačna izdaja.

V **strežniški in oblačni izdaji** ima vsaka oseba svoje uporabniško ime in geslo, vi pa določite, kaj lahko kdo vidi.

## Dve vlogi

| Vloga | Lahko |
|---|---|
| `Administrator` | Vidi vsa podjetja. Dodaja in odstranjuje podjetja. Dodaja, spreminja in odstranjuje uporabnike |
| `Restricted user` | Vidi samo podjetja, ki mu jih dodelite, in v vsakem samo to, kar dovolite |

Število administratorjev naj bo majhno.

Uporabnik z uporabniškim imenom »administrator« je vgrajen. Vedno obstaja in je vedno administrator. Drugi administratorji, ki jih dodate sami, imajo enaka pooblastila.

::: warning Administratorji vidijo vsa podjetja
Če na enem strežniku ali v enem oblačnem računu vodite poslovne knjige več nepovezanih strank, zaposlenih pri stranki ne določite za administratorje: videli bi vaše druge stranke. Osebi, ki je odgovorna za podjetje, dodelite vlogo `Restricted user`, dodelite ji samo to podjetje in ji zanj dajte `Full access`.
:::

## Dodajanje uporabnika

1. V zgornji vrstici kliknite `Users`.
2. Kliknite `New User`.

| Polje | Kaj vnesti |
|---|---|
| `Name` | Ime osebe |
| `Email address` | Potreben za ponastavitev gesla po elektronski pošti |
| `Username` | Kar oseba vpiše ob prijavi. Shrani se z malimi črkami |
| `Password` | Njeno prvo geslo. Lahko ga spremeni |
| `Role` | `Administrator` ali `Restricted user` |
| `Businesses` | Za uporabnika z omejenim dostopom: katera podjetja lahko odpre |
| `Enforce multi-factor authentication` | Ob prijavi zahteva kodo iz aplikacije za preverjanje pristnosti |

3. Kliknite `Create`.

Uporabnik z omejenim dostopom, ki mu je bilo dodeljeno podjetje, ga lahko odpre, vendar v njem ne vidi ničesar, dokler mu ne nastavite pravic.

Uporabnik ni nujno ena oseba. Ekipa, ki si deli naloge, si lahko deli prijavo, vendar vam `History` potem ne more povedati, kdo od njih je naredil spremembo.

## Nastavitev pravic

Na zaslonu `Users` kliknite podjetje pod imenom uporabnika. Lahko pa v podjetju odprete `Settings` → `User Permissions`.

Izberite možnost v polju `Access type`:

| Vrsta dostopa | Omogoča |
|---|---|
| `Full access` | Vse v tem podjetju, vključno z ukazi `Backup`, `History`, `Rename` in `Customize` |
| `Custom access` | Samo to, kar označite |

Pri možnosti `Custom access` označite posamezne **zavihke**, posamezna **poročila** in posamezne **nastavitve**. Za vsak zavihek izberete raven:

| Raven | Uporabnik lahko |
|---|---|
| `View` | Gleda |
| `View, Create` | Gleda in dodaja |
| `View, Create, Update` | Gleda, dodaja in spreminja |
| `View, Create, Update, Delete` | Vse na tem zavihku |

Če omogočite dostop do zavihka `Bank and Cash Accounts`, lahko uporabnika omejite tudi na določene račune.

### Kdo lahko nastavlja pravice

Administratorji in vsak uporabnik z omejenim dostopom, ki ima za podjetje `Full access`. Tak uporabnik upravlja podjetje v celoti, tudi pravice njegovih drugih uporabnikov, pod `Settings` → `User Permissions`: klikne `New User Permissions` in v polje `Username` natančno vpiše uporabniško ime osebe. Ne more pa ustvarjati uporabnikov ali jim dodeljevati podjetij. To lahko stori samo administrator.

Pravice so shranjene v podjetju, vezane na uporabniško ime. Pripravite jih lahko, še preden je uporabniku podjetje dodeljeno. Veljati začnejo, ko mu ga administrator dodeli.

Uporabnik z možnostjo `Custom access` ne more odpreti zaslona `User Permissions`. Če uporabnik z neomejenim dostopom svoj dostop spremeni v `Custom access`, ga ne more spremeniti nazaj. To mora storiti administrator.

### Primeri

| Oseba | Pravice |
|---|---|
| Prodajni referent, ki izdaja račune | `Customers`: ogled, ustvarjanje, posodabljanje. `Sales Invoices` in `Sales Quotes`: ogled, ustvarjanje, posodabljanje. Nič drugega |
| Skladiščnik | `Inventory Items`: ogled. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: ogled, ustvarjanje |
| Vodja proizvodnje | `Inventory Items`: ogled. `Production Orders`: ogled, ustvarjanje |
| Referent za izterjavo, ki skrbi za plačila | `Customers` in `Sales Invoices`: ogled. `Receipts`: ogled, ustvarjanje. `Credit Notes` in `Late Payment Fees`: ogled, ustvarjanje, posodabljanje. Poročilo o terjatvah po zapadlosti. Brez zavihka `Summary` |
| Oseba, ki skrbi za kadrovske evidence | Samo `Employees` |
| Knjigovodja | Večina zavihkov z ogledom, ustvarjanjem, posodabljanjem in brisanjem. Poročila. Brez `Settings` → `Lock Date` |
| Vaš računovodja | `Full access` |
| Lastnik, ki želi samo gledati | `Summary` in poročila: ogled |

Raven `View, Create` brez pravice `Update` je primerna za zapise, ki se po vnosu ne smejo spreminjati, na primer prejeme: oseba lahko zapis doda, za popravek pa mora prositi koga drugega. Občutljive zavihke, kot sta `Capital Accounts` in `Payslips`, lahko prepustite lastnikom.

Oseba, ki nima dostopa do zavihka, tega zavihka ne vidi. Oseba brez dostopa do zavihka `Summary` in poročil ne more videti vašega dobička.

## Preverite, kaj uporabnik vidi

Na zaslonu `Users` vas gumb `Impersonate` prijavi kot tega uporabnika, da vidite natanko to, kar vidi on. Odjavite se, da se vrnete v svoj račun.

## Prijava

Uporabniki odprejo naslov vašega strežnika ali oblačnega računa, vnesejo uporabniško ime, kliknejo `Next`, nato vnesejo geslo in kliknejo `Login`.

### Večfaktorska avtentikacija

Če je označena možnost `Enforce multi-factor authentication`, se uporabniku ob naslednji prijavi prikaže koda QR. Skenira jo z aplikacijo za preverjanje pristnosti na svojem telefonu. Odtlej je za prijavo potrebna tudi šestmestna koda iz aplikacije.

Vklopite jo vsaj za administratorje.

### Gesla

- Uporabniki svoje geslo spremenijo tako, da v zgornji vrstici kliknejo svoje ime.
- Administrator lahko na zaslonu `Users` komur koli nastavi novo geslo.
- V strežniški izdaji se na prijavnem zaslonu prikaže povezava `Forgot password?`, če je strežnik nastavljen za pošiljanje elektronske pošte. Glejte [Strežniška izdaja](/admin/server-edition/).

## Ko nekdo odide

Na zaslonu `Users` izbrišite njegovega uporabnika ali mu spremenite geslo. Kar je vnesel, ostane, `History` pa ob tem še vedno kaže njegovo ime.

## Kdo je kaj naredil

`History`, zgoraj desno v vsakem podjetju, zabeleži vsako ustvarjanje, spremembo in brisanje z imenom uporabnika in časom. Glejte [Zgodovina, posodobitve in vzdrževanje](/admin/history-and-updates/).

## Vaš logotip na prijavnem zaslonu

Na zaslonu `Users` lahko z gumbom s sliko poleg gumba `New User` naložite logotip, ki je prikazan na prijavni strani. Datoteka mora biti PNG, manjši od 1 MB.

Za celotno namestitev je en sam prijavni logotip. Vidi ga vsak uporabnik vsakega podjetja, zato lahko računovodski servis, ki gosti svoje stranke, tam prikaže svoj logotip. Nima nobene zveze z logotipom, natisnjenim na dokumentih podjetja, ki se nastavi pod `Settings` → `Business Details`.

## Stranke, ki gledajo svoje račune

To je druga funkcija: portal za stranke. Glejte [Stranke](/sales/customers/).
