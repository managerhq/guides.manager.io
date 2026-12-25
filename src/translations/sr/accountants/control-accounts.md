---
title: "Kontrolni računi"
description: "Stavke bilansa stanja koje sabiraju vaše kupce, dobavljače, bankarske račune i druge pomoćne knjige, i kako da ih podelite."
sourceHash: "9ddcd3f29660"
---
Kontrolni račun je jedan red u bilansu stanja koji predstavlja mnogo pojedinačnih salda.

::: owner
Račun `Accounts receivable` u vašem bilansu stanja kaže da vam kupci ukupno duguju 12,400. Ne kaže ko. To kaže tab `Customers`: svaki kupac ima svoj saldo, a zbir tih salda je 12,400. Red u bilansu stanja je kontrolni račun. Lista kupaca koja stoji iza njega zove se pomoćna knjiga.
:::

## Kontrolni računi koje Manager otvara

| Pomoćna knjiga (tab) | Podrazumevani kontrolni račun | Gde se nalazi |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Imovina |
| `Customers` | `Accounts receivable` | Imovina |
| `Suppliers` | `Accounts payable` | Obaveze |
| `Inventory Items` | `Inventory on hand` | Imovina |
| `Fixed Assets` | `Fixed assets, at cost` i `Fixed assets, accumulated depreciation` | Imovina |
| `Intangible Assets` | `Intangible assets, at cost` i `Intangible assets, accumulated amortization` | Imovina |
| `Investments` | `Investments` | Imovina |
| `Employees` | `Employee clearing account` | Obaveze |
| `Capital Accounts` | `Capital Accounts` | Kapital |
| `Special Accounts` | `Special Accounts` | Imovina |

Svaki se pojavljuje kada na njegovom tabu dodate prvi zapis.

## Upotreba kontrolnog računa u transakciji

Kada na stavci izaberete kontrolni račun, Manager pita na koji analitički konto mislite:

- `Accounts receivable` traži polje `Customer` i, po želji, polje `Invoice`.
- `Accounts payable` traži polje `Supplier` i, po želji, polje `Invoice`.
- `Fixed assets, at cost` traži polje `Fixed asset`.
- `Capital Accounts` traži račun kapitala.
- `Employee clearing account` traži polje `Employee`.

Ako analitički konto ostavite prazan, Manager ne može da zna čiji saldo da promeni, pa iznos knjiži na konto `Suspense`.

## Zašto bi vam trebalo više od jednog

Podrazumevano dobijate jedan red po pomoćnoj knjizi. To ponekad nije dovoljno:

| Situacija | Sopstveni kontrolni računi koje treba otvoriti |
|---|---|
| Kreditna kartica je dug, a ne imovina | Kontrolni račun „Kreditne kartice“ u obavezama, za bankarske račune |
| Želite da svaka banka bude prikazana u svom redu | Jedan kontrolni račun po banci |
| Zajmovi dati povezanim licima i primljeni od njih, vođeni kao posebni računi | „Potraživanja po zajmovima“ u imovini i „Obaveze po zajmovima“ u obavezama |
| Vozila i mašine prikazani odvojeno | „Vozila, po trošku“, „Mašine, po trošku“ i odgovarajući računi akumulirane amortizacije |
| Sirovine i gotovi proizvodi prikazani odvojeno | Dva kontrolna računa za zalihe |
| Potraživanja iz prodaje i ostala potraživanja | Dva kontrolna računa za kupce |
| Obaveze za zarade i zajmovi zaposlenima | Dva kontrolna računa za zaposlene |

## Otvorite sopstveni kontrolni račun

1. Idite na `Settings` → `Control Accounts`.
2. Izaberite vrstu pomoćne knjige za koju je namenjen.
3. Kliknite na `New Control Account`.
4. Unesite `Name`, po želji i `Code`, i u polju `Group` izaberite grupu bilansa stanja kojoj pripada. Kliknite na `Create`.

## Dodelite mu zapise

Čim za neku pomoćnu knjigu postoji bar jedan sopstveni kontrolni račun, svaki zapis u toj pomoćnoj knjizi ima na svom obrascu polje `Control account`.

1. Otvorite zapis dugmetom `Edit`: bankarski račun, kupca, stalno sredstvo i tako dalje.
2. Izaberite kontrolni račun u polju `Control account`.
3. Kliknite na `Update`.

Ako polje ostavite prazno, zapis ostaje na podrazumevanom kontrolnom računu. Stalna imovina ima dva polja, jedno za nabavnu vrednost i jedno za akumuliranu amortizaciju.

Sve transakcije tog zapisa, prošle i buduće, odmah prelaze na novi kontrolni račun. Ako podrazumevani kontrolni račun više ne koristi nijedan zapis, on nestaje iz kontnog okvira. I dalje je podrazumevani: novi zapis sa praznim poljem `Control account` ponovo ga vraća.

::: example Stalna imovina po kategorijama
Preduzeće želi da zemljište i zgrade, motorna vozila i nameštaj budu u odvojenim redovima, svaki sa svojom akumuliranom amortizacijom.

1. Pod `Settings` → `Control Accounts` otvorite tri kontrolna računa za stalnu imovinu po trošku: „Zemljište i zgrade“, „Motorna vozila“ i „Nameštaj“.
2. Otvorite još tri za akumuliranu amortizaciju: „Zemljište i zgrade, akumulirana amortizacija“ i isto tako za preostala dva.
3. Svih šest stavite u istu grupu bilansa stanja, tako da svaki red nabavne vrednosti stoji uz svoj red amortizacije.
4. Na tabu `Fixed Assets` uredite svako sredstvo i izaberite njegova dva kontrolna računa.
:::

::: example Kreditna kartica
1. `Settings` → `Control Accounts`, vrsta bankarski računi, `New Control Account`, naziv „Kreditne kartice“, grupa `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, naziv „Visa preduzeća“, `Control account` „Kreditne kartice“.
3. Kupovine karticom evidentirajte kao isplate sa računa „Visa preduzeća“. Otplatu kartice evidentirajte kao interni transfer sa vašeg bankarskog računa na račun „Visa preduzeća“.

Saldo kartice se sada prikazuje u obavezama.
:::

## Kada vam više nije potreban

Otvorite kontrolni račun dugmetom `Edit` i označite `Inactive`. Sakriven je iz lista za izbor, a istoriju zadržava. Neaktivnim se mogu učiniti samo kontrolni računi koje ste sami otvorili, ne i ugrađeni.
