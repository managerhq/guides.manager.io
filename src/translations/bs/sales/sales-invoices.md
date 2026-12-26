---
title: "Prodajne fakture"
description: "Kreirajte fakturu, upoznajte svaku opciju na obrascu i naučite čitati statuse faktura."
sourceHash: "dc61139d94e2"
---
Prodajna faktura, koju Manager na ekranu zove „Prodajni račun“, govori kupcu koliko vam duguje i do kada. U vašim knjigama ona na datum izdavanja radi dvije stvari: evidentira prihod i evidentira da vam kupac duguje.

::: note Plaćeno na licu mjesta? Ne treba vam faktura
Faktura je za kupca koji plaća kasnije. Ako kupac plati u trenutku prodaje, umjesto toga evidentirajte priznanicu i u njenom redu odaberite svoj konto prodaje ili artikal: pogledajte [Gotovinska prodaja](/banking/receipts-and-payments/#a-cash-sale). Izuzetak je prodaja s porezom po odbitku, koja mora biti faktura čak i ako je plaćena odmah.
:::

Kartice `Customers` i `Sales Invoices` uključite pomoću opcije `Customize`.

## Kreiranje fakture

Otvorite `Sales Invoices` i kliknite na `New Sales Invoice`.

### Gornji dio obrasca

| Polje | Šta unijeti |
|---|---|
| `Issue date` | Datum fakture. Prihod se računa od tog datuma |
| `Due date` | `Immediate`, `Net` uz broj dana nakon datuma izdavanja, ili `By` uz fiksni datum |
| `Reference` | Broj fakture. Označite `Automatic reference` i Manager će uzeti prvi broj nakon najvećeg do sada korištenog. Iz postojećih referenci čitaju se samo cifre, pa uz automatsko numerisanje izbjegavajte prefikse kao što je INV-: pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kome fakturišete. Popunjavaju se njegovi uslovi plaćanja i adresa za fakturisanje |
| `Sales Quote`, `Sales Order` | Neobavezne veze s ponudom ili narudžbom iz koje je ova faktura nastala. Prikazuju se nakon što odaberete kupca |
| `Billing address` | Iz podataka o kupcu. Možete je promijeniti za ovu fakturu |
| `Exchange rate` | Samo za kupce u stranoj valuti |
| `Description` | Neobavezan naslov za cijelu fakturu |

### Redovi

| Kolona | Šta unijeti |
|---|---|
| `Item` | Artikal na zalihi, stavka izvan inventara ili set. Odabirom se popunjavaju opis, cijena, konto i šifra poreza |
| `Account` | Konto prihoda za taj red. Popunjava se ako ste odabrali artikal |
| `Description` | Šta zaračunavate |
| `Qty` | Količina |
| `Unit price` | Cijena za jedan komad |
| `Discount` | Prikazuje se ako uključite kolonu za popust. Procenat ili iznos |
| `Tax Code` | Prikazuje se čim imate šifre poreza |
| `Project`, `Division` | Prikazuju se ako ih koristite |

Ukupno za red = `Qty` × `Unit price` − `Discount`. Za dodatne redove kliknite na `Add line`.

Popust unesen u kolonu `Discount` ne knjiži se na zaseban konto. On smanjuje red, pa se evidentira manji prihod, potpuno isto kao da ste upisali nižu cijenu. Ako odobrene popuste želite vidjeti kao zaseban iznos u svojim knjigama, umjesto toga dodajte poseban red: odaberite konto kao što je „Odobreni popusti“, opišite popust i unesite ga kao negativnu vrijednost u polje `Unit price`.

Artikli vam nisu neophodni. Za jednostavno poslovanje upišite opis, odaberite svoj konto prodaje i unesite cijenu. Artikli štede kucanje kada iste stvari prodajete više puta: pogledajte [Stavke izvan inventara](#non-inventory-items) u nastavku.

### Opcije

Ispod redova nalazi se lista polja za potvrdu. Svako od njih uključuje jednu mogućnost za ovu fakturu.

| Opcija | Čemu služi |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikazuje te kolone |
| `Amounts are tax inclusive` | Cijene koje ste upisali već sadrže porez. Ako nije označeno, porez se dodaje na cijenu |
| `Rounding` | Zaokružuje ukupan iznos fakture. Razlika ide na konto `Rounding expense` |
| `Withholding tax` | Za kupce koji pri plaćanju moraju odbiti porez. Pogledajte [Porez po odbitku](/tax/withholding-tax/) |
| `Early payment discount` | Nudi popust ako se plati u roku od određenog broja dana |
| `Late payment fees` | Zaračunava mjesečni procenat ako se plati sa zakašnjenjem. Pogledajte [Naknade za kašnjenje i popusti za rano plaćanje](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Kod faktura u stranoj valuti ispisuje ukupan iznos i u vašoj valuti |
| `Custom title` | Zamjenjuje riječ „Račun“ na vrhu, na primjer s „Porezna faktura“ |
| `Custom theme` | Koristi drugačiji izgled. Pogledajte [Teme i podnožja](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Izostavlja ih s odštampane fakture |
| `Show item images`, `Show tax amount column` | Dodaje ih na odštampanu fakturu |
| `Also acts as delivery note` | Za fakture s artiklima na zalihi: roba ovom fakturom izlazi s vaše zalihe. Pogledajte [Količine koje Manager prati](/inventory/quantities/) |
| `Footers` | Tekst na dnu, na primjer podaci o banci |
| `Closed invoice` | Na postojećim fakturama. Sakriva fakturu s lista na kojima birate fakturu |

Kliknite na `Create`. Vidjet ćete gotovu fakturu.

::: tip Podesite jednom
Ako na svakoj fakturi označavate iste opcije, postavite ih kao zadane. Na listi `Sales Invoices` kliknite na `Form Defaults`, popunite obrazac onako kako nova faktura treba početi i kliknite na `Update`. Obično se tako postavljaju automatsko numerisanje, uslovi plaćanja i podnožja. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).
:::

## Polazak od postojećeg dokumenta

Fakturu rijetko morate kucati od početka.

| Polazna tačka | Kako |
|---|---|
| Ranija faktura za istu stvar | Otvorite je i kliknite na `Clone` |
| Ponuda, narudžba ili dostavnica | Otvorite je, pa `Copy to` → `New Sales Invoice`. Pogledajte [Ponude i narudžbe](/sales/quotes-and-orders/) |
| Račun nabavke za robu koju prodajete dalje | Otvorite ga, pa `Copy to` → `New Sales Invoice`. Redovi se prenose s vašim prodajnim cijenama. Odaberite kupca |
| Naplativo vrijeme i troškovi | Iz kolone `Uninvoiced` u kartici `Customers`. Pogledajte [Naplativo vrijeme i troškovi](/sales/billable-time/) |

::: tip Ažuriranje stare cijene
Klonirana ili kopirana faktura nosi cijene dokumenta iz kojeg je nastala. Ako ste u međuvremenu promijenili cijenu artikla, ispraznite polje `Item` u redu i ponovo odaberite isti artikal. Manager upisuje trenutnu cijenu artikla, ali i njegov uobičajeni opis, količinu i šifru poreza, pa ih nakon toga provjerite. Ovo radi na svakom obrascu koji ima artikle.
:::

## Slanje fakture

Na ekranu za pregled fakture:

- `Print` štampa fakturu.
- `PDF` preuzima fakturu.
- `Email` šalje fakturu kao PDF prilog, nakon što podesite [email](/customize/email/).

## Kako faktura utiče na vaše knjige

Faktura na 1,000 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Potraživanja (kupac) | 1,100.00 | |
| Prodaja | | 1,000.00 |
| Obaveza za porez | | 100.00 |

Ako redovi sadrže artikle na zalihi, trošak te robe prelazi s konta `Inventory on hand` na konto `Inventory - cost` na isti datum. Pogledajte [Obračun troška zaliha](/inventory/costing/).

## Statusi

Kolona `Status` pokazuje u kojem je stanju svaka faktura.

| Status | Značenje |
|---|---|
| `Coming due` | Neplaćena, a datum dospijeća još nije prošao |
| `Overdue` | Neplaćena, a datum dospijeća je prošao |
| `Paid in full` | Nema više ništa za platiti |
| `Overpaid` | Po fakturi je primljeno više od njenog ukupnog iznosa |

Kolona `Balance due` prikazuje koliko je još neplaćeno. Kliknite na iznos da vidite uplate i odobrenja raspoređene na fakturu. Kolone `Days to Due Date` i `Days overdue` pomažu vam da sortirate po hitnosti.

Evidentiranje naplate obrađeno je u vodiču [Naplata](/sales/getting-paid/).

## Izmjena ili poništavanje fakture

- **Greška, prije nego što je kupac po fakturi postupio:** otvorite fakturu preko `Edit` i ispravite je.
- **Kupac je već ima:** ostavite fakturu i izdajte [knjižno odobrenje](/sales/credit-notes/), tako da vaša i njegova evidencija prikazuju iste dokumente.
- **Kreirana greškom:** `Edit`, zatim `Delete`. Faktura po kojoj postoji uplata ne može se izbrisati dok se ta uplata ne izmijeni.

Ako je datum fakture u zaključanom periodu, pogledajte [Datum zaključavanja](/accountants/lock-date/).

## Stavke izvan inventara

Ako iste usluge fakturišete više puta, kreirajte ih jednom u `Settings` → `Non-inventory Items`. Svaka ima naziv, zadani opis, prodajnu cijenu, konto prihoda i šifru poreza. Odabirom stavke u redu popunjava se sve navedeno.

Stavka izvan inventara nema količinu na zalihi ni trošak. Za robu koju držite na zalihi koristite [artikle na zalihi](/inventory/basics/).

## Fakture koje se ponavljaju

Za kupca kojem svakog mjeseca fakturišete isti iznos postavite periodičnu prodajnu fakturu u `Settings` → `Recurring Transactions`, ili otvorite postojeću fakturu i upotrijebite `Copy to` → `New Recurring Sales Invoice`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Korisni izvještaji

| Izvještaj | Prikazuje |
|---|---|
| `Aged Receivables` | Neplaćene fakture po starosti |
| `Sales Invoice Totals by Customer` | Kome ste u periodu najviše prodali |
| `Sales Invoice Totals by Item` | Čega ste najviše prodali |
| `Sales Invoice Totals by Custom Field` | Prodaju grupisanu po vašem vlastitom polju, na primjer po prodavaču |

Ova tri izvještaja sa zbirovima računaju samo prodajne fakture. Prodaja evidentirana kao priznanica bez fakture nije u njima, pa njihovi zbirovi mogu biti manji od vaših konta prodaje.

`Sales Invoice Totals by Custom Field` može grupisati po dodatnom polju na fakturi, u redu fakture, kod kupca, kod artikla na zalihi ili kod stavke izvan inventara. To pokriva većinu pitanja: prodaja po prodavaču (polje na fakturi), po državi (polje kod kupca), po brendu (polje kod artikla). Prodaje kod kojih je polje prazno izostavljaju se iz izvještaja. Pogledajte [Dodatna polja](/customize/custom-fields/).
