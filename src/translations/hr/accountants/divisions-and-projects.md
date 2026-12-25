---
title: "Odjeli i projekti"
description: "Dva načina da vidite dobit dijela tvrtke. Odjeli za trajne dijelove kao što su podružnice, projekti za poslove koji imaju početak i kraj."
sourceHash: "bb71ad9292a0"
---
I jedne knjige mogu odgovoriti na pitanja „kako posluje podružnica u Sydneyu?” ili „jesmo li zaradili na renovaciji za Smitha?”. Manager za to ima dva alata.

| | Odjeli | Projekti |
|---|---|---|
| Za | Trajne dijelove tvrtke: podružnice, odjele, fondove, linije proizvoda | Poslove koji imaju početak i kraj: ugovor o gradnji, događanje, angažman za klijenta |
| Prati | Prihode, troškove te također imovinu i obveze | Samo prihode i troškove |
| Postavlja se pod | `Settings` → `Divisions` | Kartica `Projects` |
| Daje vam | Račun dobiti i gubitka i bilancu po odjelu, jedno uz drugo | Iznos dobiti po projektu |

Možete koristiti oboje istodobno.

## Odjeli

### Kreiranje

`Settings` → `Divisions` → `New Division`. Unesite `Name` i po želji `Code`.

Kad se odjel zatvori, uredite ga i označite `Inactive`. Više se ne nudi u novim transakcijama, a u izvještajima za ranija razdoblja ostaje.

### Označavanje transakcija

Čim postoji barem jedan odjel, polje `Division` pojavljuje se na dvije vrste mjesta.

**U recima transakcija**, kad je konto u retku konto prihoda ili troškova, konto bilance koji ste sami otvorili ili `Retained earnings`. Odjel birate za taj redak.

**Na zapisima**, za ono što u cijelosti pripada jednom odjelu. Odjel postavite jednom na zapisu i svaka ga transakcija tog zapisa slijedi:

- bankovni i gotovinski računi
- kupci i dobavljači
- zaposlenici
- osnovna sredstva i nematerijalna imovina
- artikli
- kapitalni računi i analitička konta
- platitelji potraživanja za troškove

Zapis bez odjela pripada tvrtki kao cjelini. Njegov saldo prikazuje se u izvještajima za cijelu tvrtku, a ne u stupcu nekog odjela.

Da jedan trošak podijelite među odjelima, unesite ga u više redaka, po jedan za svaki odjel, svaki sa svojim dijelom iznosa.

::: tip Dodavanje odjela u postojeću tvrtku
Ne morate počinjati ispočetka. Kreirajte odjele, zatim uredite svaki bankovni račun, kupca, dobavljača, sredstvo i drugi zapis i odaberite njegov odjel. Njihove ranije transakcije to slijede.
:::

### Kad odjeli posluju jedan s drugim

Ako bankovni račun jednog odjela plati trošak drugog odjela, prvi je odjel drugome posudio novac. Manager svaki odjel drži u ravnoteži tako da razliku knjiži na konto koji se zove `Interdivisional loan`. Prikazuje se u bilanci odjela, a na razini cijele tvrtke svodi se na nulu.

### Izvještaji po odjelima

U izvještajima `Profit and Loss Statement`, `Balance Sheet` i `Trial Balance` svaki se stupac može postaviti na jedan odjel. Dodajte po jedan stupac za svaki odjel da ih usporedite jedan uz drugi, a u još jednom stupcu ostavite polje `Division` praznim da prikažete cijelu tvrtku. Pogledajte [Financijski izvještaji](/reports/financial-statements/).

Stupac odjela sadrži samo ono što je označeno tim odjelom. Neoznačeni prihodi i troškovi pojavljuju se samo u stupcu cijele tvrtke, pa zbroj stupaca odjela ne mora biti jednak tom stupcu.

`Reports` → `Division Exception Report` pronalazi ono što ste zaboravili označiti. Za odabrano razdoblje navodi konta prihoda i troškova koja imaju iznose bez odjela. Kliknite iznos da vidite transakcije i svaku otvorite gumbom `Edit` da dodate odjel. Izvještaj vam može reći samo da odjel nedostaje, a ne i da je odabrani odjel pravi.

## Projekti

### Kreiranje

Uključite karticu `Projects` pomoću `Customize`. Kliknite `New Project` i unesite `Name`.

### Označavanje transakcija

Polje `Project` pojavljuje se u recima uplatnica, isplatnica, izlaznih i ulaznih računa, odobrenja i knjižnih nota dobavljaču, temeljnica, potraživanja za troškove, obračunskih lista, otpisa trgovačke robe i narudžbi dobavljačima. Nudi se kad je redak prihod ili trošak. Reci koji samo prebacuju novac između konta bilance, primjerice plaćanje računa, ne označavaju se. Prihod ili trošak već je označen na računu, a kad biste označili i plaćanje, bio bi uračunat dvaput.

Ne dodajte u kontni plan konta za pojedini projekt. Projekti završavaju, a konta zauvijek ostaju u vašim izvještajima.

### Čitanje kartice Projekti

| Stupac | Značenje |
|---|---|
| `Income` | Prihodi označeni tim projektom |
| `Expenses` | Troškovi označeni tim projektom |
| `Profit` | Prihodi umanjeni za troškove. Kliknite ga za izvještaj o dobiti projekta |
| `Purchase Orders` | Narudžbe dobavljačima za projekt koje još nisu fakturirane: troškovi na koje ste se obvezali |
| `Revised profit` | Dobit umanjena za te preuzete obveze |

Kad je projekt završen, označite na njemu `Inactive`. Nestaje iz popisa, a povijest mu ostaje.

## Što od toga koristiti?

- Ako biste za to ikad htjeli **bilancu**, ili će postojati koliko i tvrtka: odjel.
- Ako završava, a želite samo znati je li donijelo zaradu: projekt.
- Ako samo želite nešto označiti, na primjer koji je prodavač ostvario prodaju, radije koristite [prilagođeno polje](/customize/custom-fields/).
