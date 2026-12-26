---
title: "Izlazni računi"
description: "Izradite račun, upoznajte svaku mogućnost na obrascu i naučite čitati statuse računa."
sourceHash: "dc61139d94e2"
---
Izlazni račun govori kupcu koliko vam duguje i do kada. U vašim knjigama s datumom izdavanja čini dvije stvari: evidentira prihod i evidentira da vam kupac duguje.

::: note Plaćeno odmah na mjestu? Ne treba vam račun
Račun je za kupca koji plaća kasnije. Ako kupac plati u trenutku prodaje, umjesto računa evidentirajte uplatnicu i u njezinu retku odaberite svoj konto prodaje ili artikl: pogledajte [Gotovinska prodaja](/banking/receipts-and-payments/#a-cash-sale). Iznimka je prodaja s porezom po odbitku, koja mora biti račun čak i ako je plaćena odmah.
:::

Uključite `Customers` i `Sales Invoices` klikom na `Customize`.

## Izrada računa

Otvorite `Sales Invoices` i kliknite `New Sales Invoice`.

### Gornji dio obrasca

| Polje | Što unijeti |
|---|---|
| `Issue date` | Datum računa. Prihod se računa od tog datuma |
| `Due date` | `Immediate`, `Net` uz broj dana nakon datuma izdavanja ili `By` uz određeni datum |
| `Reference` | Broj računa. Označite `Automatic reference` i Manager će upotrijebiti prvi broj nakon najvećeg već iskorištenog. Iz postojećih brojeva čitaju se samo znamenke, pa uz automatsko numeriranje izbjegavajte prefikse poput INV-: pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kome izdajete račun. Popunjavaju se njegovi uvjeti plaćanja i adresa računa |
| `Sales Quote`, `Sales Order` | Neobavezne veze na ponudu ili narudžbu iz koje je račun nastao. Prikazuju se nakon što odaberete kupca |
| `Billing address` | Iz podataka o kupcu. Možete je promijeniti za ovaj račun |
| `Exchange rate` | Samo za kupce u stranoj valuti |
| `Description` | Neobavezni naslov za cijeli račun |

### Retci

| Stupac | Što unijeti |
|---|---|
| `Item` | Artikl, stavka izvan inventara ili komplet. Odabirom se popunjavaju opis, cijena, konto i porezna stopa |
| `Account` | Konto prihoda za redak. Popunjen je ako ste odabrali artikl |
| `Description` | Što naplaćujete |
| `Qty` | Količina |
| `Unit price` | Cijena za jedan komad |
| `Discount` | Prikazuje se ako uključite stupac popusta. Postotak ili iznos |
| `Tax Code` | Prikazuje se kada imate porezne stope |
| `Project`, `Division` | Prikazuju se ako ih koristite |

Ukupni iznos retka = `Qty` × `Unit price` − `Discount`. Za dodatne retke kliknite `Add line`.

Popust unesen u stupac `Discount` ne knjiži se na zaseban konto. On umanjuje iznos retka, pa se evidentira manji prihod, upravo kao da ste upisali nižu cijenu. Ako odobrene popuste želite vidjeti kao iznos u svojem knjigovodstvu, dodajte umjesto toga zaseban redak: odaberite konto kao što je „Odobreni popusti”, opišite popust i unesite ga kao negativnu vrijednost u polje `Unit price`.

Artikli vam nisu nužni. U jednostavnom poslovanju upišite opis, odaberite svoj konto prodaje i unesite cijenu. Artikli štede tipkanje kada iste stvari prodajete više puta: pogledajte [Stavke izvan inventara](#non-inventory-items) u nastavku.

### Mogućnosti

Ispod redaka nalazi se popis potvrdnih okvira. Svaki uključuje jednu značajku za ovaj račun.

| Mogućnost | Čemu služi |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikazuje te stupce |
| `Amounts are tax inclusive` | Cijene koje ste upisali već sadrže porez. Ako nije označeno, porez se dodaje na cijenu |
| `Rounding` | Zaokružuje ukupni iznos računa. Razlika ide na konto `Rounding expense` |
| `Withholding tax` | Za kupce koji pri plaćanju moraju obustaviti porez. Pogledajte [Porez po odbitku](/tax/withholding-tax/) |
| `Early payment discount` | Nudi popust ako se račun plati u određenom broju dana |
| `Late payment fees` | Zaračunava mjesečni postotak ako se račun plati sa zakašnjenjem. Pogledajte [Naknade za zakašnjelo plaćanje i popusti za rano plaćanje](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Na računima u stranoj valuti ispisuje ukupni iznos i u vašoj valuti |
| `Custom title` | Zamjenjuje riječ „Račun” na vrhu, na primjer s „Porezni račun” |
| `Custom theme` | Koristi drukčiji izgled. Pogledajte [Teme i podnožja](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Izostavlja ih s ispisanog računa |
| `Show item images`, `Show tax amount column` | Dodaje ih na ispisani račun |
| `Also acts as delivery note` | Za račune s artiklima: roba ovim računom izlazi s vaše zalihe. Pogledajte [Količine koje Manager prati](/inventory/quantities/) |
| `Footers` | Tekst na dnu, primjerice podaci o bankovnom računu |
| `Closed invoice` | Na postojećim računima. Skriva račun s popisa na kojima birate račun |

Kliknite `Create`. Prikazuje se gotov račun.

::: tip Postavite jednom
Ako na svakom računu označavate iste mogućnosti, postavite ih kao zadane. Na popisu `Sales Invoices` kliknite `Form Defaults`, ispunite obrazac onako kako novi račun treba počinjati i kliknite `Update`. Obično se tako postavljaju automatsko numeriranje, uvjeti plaćanja i podnožja. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).
:::

## Polazak od postojećeg dokumenta

Račun rijetko trebate unositi od početka.

| Polazište | Kako |
|---|---|
| Raniji račun za istu stvar | Otvorite ga i kliknite `Clone` |
| Ponuda, narudžba ili otpremnica | Otvorite je, `Copy to` → `New Sales Invoice`. Pogledajte [Ponude i narudžbe](/sales/quotes-and-orders/) |
| Ulazni račun za robu koju preprodajete | Otvorite ga, `Copy to` → `New Sales Invoice`. Retci se prenose po vašim prodajnim cijenama. Odaberite kupca |
| Naplativo vrijeme i troškovi | Iz stupca `Uninvoiced` na kartici `Customers`. Pogledajte [Naplativo vrijeme i troškovi](/sales/billable-time/) |

::: tip Ažuriranje stare cijene
Klonirani ili kopirani račun nosi cijene dokumenta iz kojeg je nastao. Ako ste u međuvremenu promijenili cijenu artikla, ispraznite polje `Item` u stavci i ponovno odaberite isti artikl. Manager upisuje trenutačnu cijenu artikla, ali i njegov uobičajeni opis, količinu i poreznu stopu, pa ih nakon toga provjerite. To vrijedi na svakom obrascu koji ima artikle.
:::

## Slanje računa

Na zaslonu pregleda računa:

- `Print` ga ispisuje.
- `PDF` ga preuzima.
- `Email` ga šalje kao PDF privitak, nakon što postavite [e-poštu](/customize/email/).

## Što račun čini u vašem knjigovodstvu

Račun na 1,000 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja od kupaca (kupac) | 1,100.00 | |
| Prodaja | | 1,000.00 |
| Obveze za porez na dodanu vrijednost | | 100.00 |

Ako retci sadrže artikle, trošak te robe istog se datuma prenosi s konta `Inventory on hand` na konto `Inventory - cost`. Pogledajte [Obračun troška zaliha](/inventory/costing/).

## Statusi

Stupac `Status` govori vam u kojem je stanju svaki račun.

| Status | Značenje |
|---|---|
| `Coming due` | Neplaćen, a datum dospijeća još nije prošao |
| `Overdue` | Neplaćen, a datum dospijeća je prošao |
| `Paid in full` | Ništa više nije ostalo za platiti |
| `Overpaid` | Po računu je primljeno više od njegova ukupnog iznosa |

`Balance due` prikazuje koliko je još neplaćeno. Kliknite ga da biste vidjeli uplate i odobrenja primijenjene na račun. `Days to Due Date` i `Days overdue` pomažu vam sortirati po hitnosti.

Evidentiranje uplate opisano je u vodiču [Naplata računa](/sales/getting-paid/).

## Izmjena ili poništavanje računa

- **Pogreška, prije nego što je kupac po računu postupio:** kliknite `Edit` i ispravite račun.
- **Kupac ga već ima:** ostavite račun i izdajte [odobrenje](/sales/credit-notes/), kako bi vaša i njegova evidencija prikazivale iste dokumente.
- **Izrađen greškom:** `Edit`, zatim `Delete`. Račun po kojem postoji uplata ne može se izbrisati dok se uplata ne izmijeni.

Ako račun nosi datum u zaključanom razdoblju, pogledajte [Datum zaključavanja](/accountants/lock-date/).

## Stavke izvan inventara

Ako iste usluge fakturirate više puta, izradite ih jednom u `Settings` → `Non-inventory Items`. Svaka ima naziv, zadani opis, prodajnu cijenu, konto prihoda i poreznu stopu. Odabirom stavke u retku računa sve se to popunjava.

Stavka izvan inventara nema količinu na zalihi ni trošak. Za robu koju držite na zalihi koristite [artikle](/inventory/basics/).

## Računi koji se ponavljaju

Za kupca kojem svaki mjesec fakturirate isti iznos postavite ponavljajući izlazni račun u `Settings` → `Recurring Transactions` ili otvorite postojeći račun i upotrijebite `Copy to` → `New Recurring Sales Invoice`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Korisni izvještaji

| Izvještaj | Prikazuje |
|---|---|
| `Aged Receivables` | Neplaćene račune prema starosti |
| `Sales Invoice Totals by Customer` | Kome ste u razdoblju najviše prodali |
| `Sales Invoice Totals by Item` | Čega ste najviše prodali |
| `Sales Invoice Totals by Custom Field` | Prodaju grupiranu po vašem vlastitom polju, primjerice po prodavaču |

Ta tri izvještaja sa zbrojevima uzimaju u obzir samo izlazne račune. Prodaja evidentirana kao uplatnica bez računa nije u njima, pa njihovi zbrojevi mogu biti manji od vaših konta prodaje.

`Sales Invoice Totals by Custom Field` može grupirati po prilagođenom polju na računu, u stavci računa, kod kupca, na artiklu ili na stavci izvan inventara. To pokriva većinu pitanja: prodaja po prodavaču (polje na računu), po državi (polje kod kupca), po robnoj marki (polje na artiklu). Prodaja kod koje je polje prazno izostavlja se iz izvještaja. Pogledajte [Prilagođena polja](/customize/custom-fields/).
