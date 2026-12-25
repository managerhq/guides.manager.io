---
title: "Sintetička konta"
description: "Stavke bilance koje zbrajaju vaše kupce, dobavljače, bankovne račune i druge analitičke evidencije te kako ih podijeliti."
sourceHash: "9ddcd3f29660"
---
Sintetički konto jedna je stavka u bilanci koja predstavlja mnogo pojedinačnih salda. Manager ga na nekim zaslonima naziva i „kontrolni račun”.

::: owner
Konto `Accounts receivable` u vašoj bilanci kaže da vam kupci ukupno duguju 12,400. Ne kaže tko. To kaže kartica `Customers`: svaki kupac ima svoj saldo, a salda zajedno daju 12,400. Stavka u bilanci je sintetički konto. Popis kupaca iza nje zove se analitička evidencija.
:::

## Sintetička konta koja kreira Manager

| Analitička evidencija (kartica) | Zadani sintetički konto | Gdje se nalazi |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Imovina |
| `Customers` | `Accounts receivable` | Imovina |
| `Suppliers` | `Accounts payable` | Obveze |
| `Inventory Items` | `Inventory on hand` | Imovina |
| `Fixed Assets` | `Fixed assets, at cost` i `Fixed assets, accumulated depreciation` | Imovina |
| `Intangible Assets` | `Intangible assets, at cost` i `Intangible assets, accumulated amortization` | Imovina |
| `Investments` | `Investments` | Imovina |
| `Employees` | `Employee clearing account` | Obveze |
| `Capital Accounts` | `Capital Accounts` | Kapital |
| `Special Accounts` | `Special Accounts` | Imovina |

Svaki se pojavi kad na njegovoj kartici dodate prvi zapis.

## Sintetički konto u transakciji

Kad u retku odaberete sintetički konto, Manager pita na koji potkonto mislite:

- Konto `Accounts receivable` traži polje `Customer`, a po želji i polje `Invoice`.
- Konto `Accounts payable` traži polje `Supplier`, a po želji i polje `Invoice`.
- Konto `Fixed assets, at cost` traži polje `Fixed asset`.
- Konto `Capital Accounts` traži kapitalni račun.
- Konto `Employee clearing account` traži polje `Employee`.

Ako potkonto ostavite praznim, Manager ne može znati čiji saldo treba promijeniti pa iznos knjiži na konto `Suspense`.

## Zašto biste ih htjeli više

Zadano dobivate jednu stavku po analitičkoj evidenciji. Katkad to nije dovoljno:

| Situacija | Vlastita sintetička konta koja treba kreirati |
|---|---|
| Kreditna kartica je dug, a ne imovina | Sintetički konto obveza „Kreditne kartice” za bankovne račune |
| Želite svaku banku prikazati u zasebnoj stavci | Po jedan sintetički konto za svaku banku |
| Zajmovi dani povezanim osobama i primljeni od njih, vođeni kao analitička konta | „Potraživanja za zajmove” u imovini i „Obveze za zajmove” u obvezama |
| Vozila i strojevi prikazani odvojeno | „Vozila, po trošku nabave”, „Strojevi, po trošku nabave” i pripadajuća konta akumulirane amortizacije |
| Sirovine i gotovi proizvodi prikazani odvojeno | Dva sintetička konta zaliha |
| Potraživanja od kupaca i ostala potraživanja | Dva sintetička konta kupaca |
| Obveze za plaće i zajmovi zaposlenicima | Dva sintetička konta zaposlenika |

## Kreiranje vlastitog sintetičkog konta

1. Idite na `Settings` → `Control Accounts`.
2. Odaberite vrstu analitičke evidencije za koju je namijenjen.
3. Kliknite `New Control Account`.
4. Unesite `Name`, po želji i `Code`, te odaberite `Group` u bilanci kojoj pripada. Kliknite `Create`.

## Dodjeljivanje zapisa

Čim za neku analitičku evidenciju postoji barem jedan vlastiti sintetički konto, svaki zapis u toj evidenciji ima na svom obrascu polje `Control account`.

1. Otvorite zapis gumbom `Edit`: bankovni račun, kupca, osnovno sredstvo i tako dalje.
2. U polju `Control account` odaberite sintetički konto.
3. Kliknite `Update`.

Ako polje ostavite praznim, zapis ostaje na zadanom sintetičkom kontu. Osnovna sredstva imaju dva polja, jedno za trošak nabave i jedno za akumuliranu amortizaciju.

Sve transakcije tog zapisa, prošle i buduće, odmah prelaze na novi sintetički konto. Ako zadani sintetički konto više ne koristi nijedan zapis, on nestaje iz kontnog plana. I dalje je zadani: novi zapis s praznim poljem `Control account` vraća ga.

::: example Osnovna sredstva po kategorijama
Tvrtka želi zemljište i zgrade, motorna vozila i namještaj u zasebnim stavkama, svaku s vlastitom akumuliranom amortizacijom.

1. Pod `Settings` → `Control Accounts` kreirajte tri sintetička konta za osnovna sredstva po trošku nabave: „Zemljište i zgrade”, „Motorna vozila” i „Namještaj”.
2. Kreirajte još tri za akumuliranu amortizaciju: „Zemljište i zgrade, akumulirana amortizacija” i isto tako za preostala dva.
3. Svih šest stavite u istu grupu bilance, tako da svaka stavka troška nabave stoji uz svoju stavku amortizacije.
4. Uredite svako sredstvo na kartici `Fixed Assets` i odaberite njegova dva sintetička konta.
:::

::: example Kreditna kartica
1. `Settings` → `Control Accounts`, vrsta bankovni računi, `New Control Account`, naziv „Kreditne kartice”, grupa `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, naziv „Company Visa”, `Control account` „Kreditne kartice”.
3. Kupnje karticom evidentirajte kao isplatnice s računa „Company Visa”. Podmirenje kartice evidentirajte kao prebacivanje novčanih sredstava s vašeg bankovnog računa na „Company Visa”.

Saldo kartice sada se prikazuje među obvezama.
:::

## Kad vam neki više ne treba

Otvorite sintetički konto gumbom `Edit` i označite `Inactive`. Skriva se iz popisa za odabir, a povijest mu ostaje. Neaktivnima se mogu učiniti samo sintetička konta koja ste sami kreirali, a ne ugrađena.
