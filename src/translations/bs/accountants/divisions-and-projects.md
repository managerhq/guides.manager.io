---
title: "Divizije i projekti"
description: "Dva načina da vidite dobit jednog dijela firme. Divizije za trajne dijelove kao što su poslovnice, projekti za poslove koji imaju početak i kraj."
sourceHash: "bb71ad9292a0"
---
I jedne knjige mogu odgovoriti na pitanje „kako posluje poslovnica u Sydneyju?“ ili „jesmo li zaradili na renoviranju za Smitha?“. Manager za to ima dva alata.

| | Divizije | Projekti |
|---|---|---|
| Za | Trajne dijelove firme: poslovnice, odjele, fondove, linije proizvoda | Poslove koji imaju početak i kraj: ugovor o gradnji, događaj, angažman za klijenta |
| Prati | Prihode, rashode, a također imovinu i obaveze | Samo prihode i rashode |
| Postavlja se pod | `Settings` → `Divisions` | Kartica `Projects` |
| Daje vam | Bilans uspjeha i bilans stanja po diviziji, jedan pored drugog | Iznos dobiti po projektu |

Možete koristiti oboje istovremeno.

## Divizije

### Kreiranje

`Settings` → `Divisions` → `New Division`. Unesite `Name` i, po želji, `Code`.

Kada se divizija zatvori, uredite je i označite `Inactive`. Više se ne nudi u novim transakcijama, a ostaje u izvještajima za ranije periode.

### Označavanje transakcija

Čim postoji neka divizija (na ekranu se zove „Podjela“), polje `Division` pojavljuje se na dvije vrste mjesta.

**U redovima transakcija**, kada je konto u redu konto prihoda ili rashoda, konto bilansa stanja koji ste sami kreirali ili `Retained earnings`. Diviziju birate za taj red.

**Na zapisima**, za ono što u cjelini pripada jednoj diviziji. Diviziju postavite jednom na zapisu i svaka njegova transakcija je slijedi:

- bankovni i gotovinski računi
- kupci i dobavljači
- zaposlenici
- stalna sredstva i nematerijalna imovina
- artikli na zalihi
- konta kapitala i posebni računi
- platioci zahtjeva za nadoknadu troškova

Zapis bez divizije pripada firmi kao cjelini. Njegov saldo pojavljuje se u izvještajima za cijelu firmu, a ne u koloni neke divizije.

Da biste jedan trošak podijelili između divizija, unesite ga u više redova, po jedan za svaku diviziju, svaki s njenim dijelom iznosa.

::: tip Dodavanje divizija postojećem poslovanju
Ne morate počinjati ispočetka. Kreirajte divizije, zatim uredite svaki bankovni račun, kupca, dobavljača, sredstvo i drugi zapis i odaberite njegovu diviziju. Njihove ranije transakcije je slijede.
:::

### Kada divizije posluju međusobno

Ako bankovni račun jedne divizije plati rashod druge divizije, prva divizija je drugoj pozajmila novac. Manager svaku diviziju drži u ravnoteži tako što razliku knjiži na konto koji se zove `Interdivisional loan`. On se prikazuje u bilansu stanja divizije, a na nivou cijele firme svodi se na nulu.

### Izvještavanje po divizijama

U izvještajima `Profit and Loss Statement`, `Balance Sheet` i `Trial Balance` svaka kolona može se postaviti na jednu diviziju. Dodajte po jednu kolonu za svaku diviziju da ih uporedite jednu pored druge, a u još jednoj koloni ostavite polje `Division` praznim da prikažete cijelu firmu. Pogledajte [Finansijski izvještaji](/reports/financial-statements/).

Kolona divizije sadrži samo ono što je označeno tom divizijom. Neoznačeni prihodi i rashodi pojavljuju se samo u koloni za cijelu firmu, pa zbir kolona divizija ne mora biti jednak toj koloni.

`Reports` → `Division Exception Report` pronalazi ono što ste zaboravili označiti. Za odabrani period prikazuje konta prihoda i rashoda koja imaju iznose bez divizije. Kliknite iznos da vidite transakcije i svaku otvorite pomoću `Edit` da dodate diviziju. Izvještaj vam može reći samo da divizija nedostaje, a ne i da je odabrana ona prava.

## Projekti

### Kreiranje

Uključite karticu `Projects` pomoću `Customize`. Kliknite `New Project` i unesite `Name`.

### Označavanje transakcija

Polje `Project` pojavljuje se u redovima priznanica, isplata, prodajnih faktura i računa nabavke, knjižnih odobrenja i terećenja, unosa u dnevnik, zahtjeva za nadoknadu troškova, platnih lista, otpisa zaliha i narudžbenica. Nudi se kada je red prihod ili rashod. Redovi koji samo prenose novac između konta bilansa stanja, kao što je plaćanje fakture, ne označavaju se. Prihod ili rashod već je označen na fakturi, a označavanjem plaćanja računao bi se dva puta.

Nemojte zbog projekta dodavati konta u kontni plan. Projekti se završavaju, a konta zauvijek ostaju u vašim izvještajima.

### Čitanje kartice Projekti

| Kolona | Značenje |
|---|---|
| `Income` | Prihodi označeni tim projektom |
| `Expenses` | Rashodi označeni tim projektom |
| `Profit` | Prihodi umanjeni za rashode. Kliknite je za izvještaj o dobiti projekta |
| `Purchase Orders` | Narudžbenice za projekat koje još nisu fakturisane: troškovi na koje ste se obavezali |
| `Revised profit` | Dobit umanjena za te preuzete obaveze |

Kada je projekat završen, označite na njemu `Inactive`. Nestaje iz lista i zadržava svoju historiju.

## Šta da koristim?

- Ako biste za to ikada htjeli **bilans stanja**, ili će postojati koliko i sama firma: diviziju.
- Ako se završava, a želite samo znati da li je donijelo zaradu: projekat.
- Ako želite samo nešto obilježiti, na primjer koji je prodavač ostvario prodaju, koristite umjesto toga [dodatno polje](/customize/custom-fields/).
