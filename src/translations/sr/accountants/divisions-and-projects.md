---
title: "Ogranci i projekti"
description: "Dva načina da vidite dobit jednog dela poslovanja. Ogranci za trajne delove kao što su poslovnice, projekti za poslove koji imaju početak i kraj."
sourceHash: "bb71ad9292a0"
---
I jedne knjige mogu da odgovore na pitanja „kako posluje poslovnica u Sidneju?“ ili „jesmo li zaradili na renoviranju kod Smitovih?“. Manager za to ima dva alata.

| | Ogranci | Projekti |
|---|---|---|
| Namena | Trajni delovi poslovanja: poslovnice, sektori, fondovi, linije proizvoda | Poslovi sa početkom i krajem: ugovor o gradnji, događaj, angažman za klijenta |
| Prati | Prihode, troškove, a uz to i imovinu i obaveze | Samo prihode i troškove |
| Podešava se u | `Settings` → `Divisions` | Tab `Projects` |
| Daje vam | Bilans uspeha i bilans stanja po ogranku, jedan pored drugog | Iznos dobiti po projektu |

Možete koristiti oba istovremeno.

## Ogranci

### Napravite ih

`Settings` → `Divisions` → `New Division`. Unesite `Name` i, po želji, `Code`.

Kada se ogranak zatvori, uredite ga i označite `Inactive`. Više se ne nudi u novim transakcijama, a ostaje u izveštajima za ranije periode.

### Označite transakcije

Čim postoji bar jedan ogranak, polje `Division` pojavljuje se na dve vrste mesta.

**Na stavkama transakcija**, kada je konto na stavci konto prihoda ili troškova, konto bilansa stanja koji ste sami otvorili ili `Retained earnings`. Ogranak birate za tu stavku.

**Na zapisima**, za ono što u celini pripada jednom ogranku. Ogranak podesite jednom na zapisu i svaka njegova transakcija ga prati:

- bankarski i gotovinski računi
- kupci i dobavljači
- zaposleni
- stalna i nematerijalna imovina
- stavke zaliha
- računi kapitala i posebni računi
- platioci potraživanja troškova

Zapis bez ogranka pripada preduzeću kao celini. Njegov saldo se pojavljuje u izveštajima za celo preduzeće, a ne u koloni nekog ogranka.

Da biste jedan trošak podelili između ogranaka, unesite ga u više stavki, po jednu za svaki ogranak, svaku sa njenim delom iznosa.

::: tip Dodavanje ogranaka postojećem preduzeću
Ne morate da počinjete iznova. Napravite ogranke, a zatim uredite svaki bankarski račun, kupca, dobavljača, sredstvo i drugi zapis i izaberite njegov ogranak. Njihove ranije transakcije će ga pratiti.
:::

### Kada ogranci posluju međusobno

Ako bankarski račun jednog ogranka plati trošak drugog ogranka, prvi ogranak je drugom pozajmio novac. Manager svaki ogranak održava u ravnoteži tako što razliku knjiži na konto koji se zove `Interdivisional loan`. On se prikazuje u bilansu stanja ogranka, a na nivou celog preduzeća svodi se na nulu.

### Izveštaji po ogranku

U izveštajima `Profit and Loss Statement`, `Balance Sheet` i `Trial Balance` svaka kolona može se podesiti na jedan ogranak. Dodajte po kolonu za svaki ogranak da biste ih uporedili jedan pored drugog, a u još jednoj koloni ostavite polje `Division` prazno da biste prikazali celo preduzeće. Pogledajte [Finansijski izveštaji](/reports/financial-statements/).

Kolona ogranka sadrži samo ono što je označeno tim ogrankom. Neoznačeni prihodi i troškovi pojavljuju se samo u koloni celog preduzeća, pa zbir kolona ogranaka ne mora biti jednak toj koloni.

`Reports` → `Division Exception Report` pronalazi ono što ste zaboravili da označite. Za izabrani period prikazuje konta prihoda i troškova koja imaju iznose bez ogranka. Kliknite na iznos da biste videli transakcije i svaku otvorite dugmetom `Edit` da biste dodali ogranak. Izveštaj može da vam kaže samo da ogranak nedostaje, a ne i da je izabrani ogranak pravi.

## Projekti

### Napravite ih

Uključite tab `Projects` pomoću opcije `Customize`. Kliknite na `New Project` i unesite `Name`.

### Označite transakcije

Polje `Project` pojavljuje se na stavkama uplata, isplata, izlaznih i ulaznih faktura, knjižnih odobrenja i zaduženja, naloga za knjiženje, potraživanja troškova, platnih lista, otpisa zaliha i narudžbenica. Nudi se kada je stavka prihod ili trošak. Stavke koje samo prenose novac između konta bilansa stanja, kao što je plaćanje fakture, ne označavaju se. Prihod ili trošak je već označen na fakturi, pa bi se označavanjem i plaćanja računao dvaput.

Ne dodajte konta u kontni okvir zbog projekta. Projekti se završavaju, a konta zauvek ostaju u vašim izveštajima.

### Kako čitati tab Projekti

| Kolona | Značenje |
|---|---|
| `Income` | Prihodi označeni projektom |
| `Expenses` | Troškovi označeni projektom |
| `Profit` | Prihodi umanjeni za troškove. Kliknite na iznos da biste dobili izveštaj o dobiti projekta |
| `Purchase Orders` | Narudžbenice za projekat koje još nisu fakturisane: troškovi na koje ste se obavezali |
| `Revised profit` | Dobit umanjena za te preuzete obaveze |

Kada se projekat završi, označite na njemu `Inactive`. Nestaje iz lista, a istoriju zadržava.

## Šta da koristim?

- Ako biste ikada poželeli **bilans stanja** za to, ili će postojati dokle god postoji i preduzeće: ogranak.
- Ako se završava, a zanima vas samo da li je doneo zaradu: projekat.
- Ako samo želite nešto da obeležite, na primer koji je prodavac ostvario prodaju, upotrebite umesto toga [prilagođeno polje](/customize/custom-fields/).
