---
title: "Kontrolni računi"
description: "Stavke bilansa stanja koje zbrajaju vaše kupce, dobavljače, bankovne račune i druge pomoćne knjige, i kako ih razdvojiti."
sourceHash: "9ddcd3f29660"
---
Kontrolni račun je jedna stavka u bilansu stanja koja predstavlja mnogo pojedinačnih salda.

::: owner
Konto `Accounts receivable` u vašem bilansu stanja kaže da vam kupci ukupno duguju 12,400. Ne kaže ko. To kaže kartica `Customers`: svaki kupac ima svoj saldo, a salda zajedno daju 12,400. Stavka u bilansu stanja je kontrolni račun. Lista kupaca koja stoji iza nje zove se pomoćna knjiga.
:::

## Kontrolni računi koje Manager kreira

| Pomoćna knjiga (kartica) | Zadani kontrolni račun | Gdje se nalazi |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Imovina |
| `Customers` | `Accounts receivable` | Imovina |
| `Suppliers` | `Accounts payable` | Obaveze |
| `Inventory Items` | `Inventory on hand` | Imovina |
| `Fixed Assets` | `Fixed assets, at cost` i `Fixed assets, accumulated depreciation` | Imovina |
| `Intangible Assets` | `Intangible assets, at cost` i `Intangible assets, accumulated amortization` | Imovina |
| `Investments` | `Investments` | Imovina |
| `Employees` | `Employee clearing account` | Obaveze |
| `Capital Accounts` (konta kapitala) | `Capital Accounts` | Kapital |
| `Special Accounts` | `Special Accounts` | Imovina |

Svaki se pojavljuje kada na njegovoj kartici dodate prvi zapis.

## Korištenje kontrolnog računa u transakciji

Kada u nekom redu odaberete kontrolni račun, Manager pita na koji analitički konto mislite:

- `Accounts receivable` traži polje `Customer` i, po želji, `Invoice`.
- `Accounts payable` traži polje `Supplier` i, po želji, `Invoice`.
- `Fixed assets, at cost` traži polje `Fixed asset`.
- `Capital Accounts` traži konto kapitala.
- `Employee clearing account` traži polje `Employee`.

Ako analitički konto ostavite praznim, Manager ne može znati čiji saldo treba promijeniti i knjiži iznos na konto `Suspense` (prolazni konto).

## Zašto biste mogli htjeti više od jednog

Po zadanim postavkama dobijate jednu stavku po pomoćnoj knjizi. Ponekad to nije dovoljno:

| Situacija | Vlastiti kontrolni računi koje treba kreirati |
|---|---|
| Kreditna kartica je dug, a ne imovina | Kontrolni račun obaveza „Kreditne kartice“ za bankovne račune |
| Želite da svaka banka bude prikazana u zasebnom redu | Po jedan kontrolni račun za svaku banku |
| Zajmovi povezanim licima i od njih, vođeni kao posebni računi | „Dati zajmovi“ pod imovinom i „Primljeni zajmovi“ pod obavezama |
| Vozila i mašine prikazani odvojeno | „Vozila, po nabavnoj vrijednosti“, „Mašine, po nabavnoj vrijednosti“ i odgovarajući računi akumulirane amortizacije |
| Sirovine i gotovi proizvodi prikazani odvojeno | Dva kontrolna računa za zalihe |
| Potraživanja od kupaca i ostala potraživanja | Dva kontrolna računa za kupce |
| Obaveze za plate i zajmovi zaposlenima | Dva kontrolna računa za zaposlenike |

## Kreiranje vlastitog kontrolnog računa

1. Idite na `Settings` → `Control Accounts`.
2. Odaberite vrstu pomoćne knjige za koju je namijenjen.
3. Kliknite `New Control Account`.
4. Unesite `Name`, po želji `Code`, i odaberite `Group` u bilansu stanja kojoj pripada. Kliknite `Create`.

## Dodjeljivanje zapisa kontrolnom računu

Čim za neku pomoćnu knjigu postoji barem jedan vlastiti kontrolni račun, svaki zapis u toj pomoćnoj knjizi ima u svom obrascu polje `Control account`.

1. Otvorite zapis pomoću `Edit`: bankovni račun, kupca, stalno sredstvo i tako dalje.
2. Odaberite kontrolni račun u polju `Control account`.
3. Kliknite `Update`.

Ako polje ostavite praznim, zapis ostaje na zadanom kontrolnom računu. Stalna sredstva imaju dva polja, jedno za nabavnu vrijednost i jedno za akumuliranu amortizaciju.

Sve transakcije tog zapisa, prošle i buduće, odmah prelaze na novi kontrolni račun. Ako nijedan zapis više ne koristi zadani kontrolni račun, on nestaje iz kontnog plana. I dalje je zadani: novi zapis s praznim poljem `Control account` vraća ga nazad.

::: example Stalna sredstva po kategorijama
Jedna firma želi zemljište i zgrade, motorna vozila i namještaj u zasebnim redovima, svaki sa svojom akumuliranom amortizacijom.

1. Pod `Settings` → `Control Accounts` kreirajte tri kontrolna računa za stalna sredstva po nabavnoj vrijednosti: „Zemljište i zgrade“, „Motorna vozila“ i „Namještaj“.
2. Kreirajte još tri za akumuliranu amortizaciju: „Zemljište i zgrade, akumulirana amortizacija“ i isto za druga dva.
3. Stavite svih šest u istu grupu bilansa stanja, tako da svaki red nabavne vrijednosti stoji uz svoj red amortizacije.
4. Uredite svako sredstvo na kartici `Fixed Assets` i odaberite njegova dva kontrolna računa.
:::

::: example Kreditna kartica
1. `Settings` → `Control Accounts`, vrsta bankovni računi, `New Control Account`, naziv „Kreditne kartice“, grupa `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, naziv „Company Visa“, `Control account` „Kreditne kartice“.
3. Kupovine karticom evidentirajte kao isplate s računa „Company Visa“. Otplatu kartice evidentirajte kao prijenos između računa s vašeg bankovnog računa na „Company Visa“.

Saldo kartice sada se pojavljuje pod obavezama.
:::

## Kada vam više nije potreban

Otvorite kontrolni račun pomoću `Edit` i označite `Inactive`. Sakriven je iz lista za odabir i zadržava svoju historiju. Neaktivnim se mogu učiniti samo kontrolni računi koje ste sami kreirali, a ne ugrađeni.
