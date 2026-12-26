---
title: "Izlazne fakture"
description: "Kreirajte fakturu, upoznajte svaku opciju na obrascu i naučite da čitate statuse faktura."
sourceHash: "dc61139d94e2"
---
Izlazna faktura govori kupcu koliko vam duguje i do kada treba da plati. U vašim knjigama ona na datum izdavanja radi dve stvari: evidentira prihod i evidentira da vam kupac duguje.

::: note Plaćeno na licu mesta? Ne treba vam faktura
Faktura je za kupca koji plaća kasnije. Ako kupac plati u trenutku prodaje, umesto fakture evidentirajte uplatu i u njenom redu izaberite svoj konto prodaje ili artikal: pogledajte [Gotovinska prodaja](/banking/receipts-and-payments/#a-cash-sale). Izuzetak je prodaja sa porezom po odbitku, koja mora da bude faktura čak i ako je plaćena odmah.
:::

Uključite tabove `Customers` i `Sales Invoices` pomoću opcije `Customize`.

## Kreiranje fakture

Otvorite tab `Sales Invoices` i kliknite na `New Sales Invoice`.

### Gornji deo obrasca

| Polje | Šta se unosi |
|---|---|
| `Issue date` | Datum fakture. Prihod se računa od tog datuma |
| `Due date` | `Immediate`, `Net` određeni broj dana posle datuma izdavanja ili `By` određeni datum |
| `Reference` | Broj fakture. Označite `Automatic reference` i Manager će upotrebiti prvi broj posle najvećeg već upotrebljenog. Iz postojećih brojeva čitaju se samo cifre, pa uz automatsko numerisanje izbegavajte prefikse kao što je INV-: pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Kome fakturišete. Popunjavaju se njegovi uslovi plaćanja i adresa za dostavu računa |
| `Sales Quote`, `Sales Order` | Neobavezne veze sa ponudom ili porudžbinom kupca (na ekranu „Predračun“) iz koje je ova faktura nastala. Prikazuju se kada izaberete kupca |
| `Billing address` | Iz podataka o kupcu. Možete je promeniti za ovu fakturu |
| `Exchange rate` | Samo za kupce u stranoj valuti |
| `Description` | Neobavezan naslov za celu fakturu |

### Redovi

| Kolona | Šta se unosi |
|---|---|
| `Item` | Stavka zaliha, artikal van zaliha ili komplet. Izborom artikla popunjavaju se opis, cena, konto i poreska šifra |
| `Account` | Konto prihoda za taj red. Popunjen je ako ste izabrali artikal |
| `Description` | Šta naplaćujete |
| `Qty` | Količina |
| `Unit price` | Cena za jedan komad |
| `Discount` | Prikazuje se ako uključite kolonu za popust. Procenat ili iznos |
| `Tax Code` | Prikazuje se kada imate poreske šifre |
| `Project`, `Division` | Prikazuju se ako ih koristite |

Zbir reda = `Qty` × `Unit price` − `Discount`. Za nove redove kliknite na `Add line`.

Popust unet u kolonu `Discount` ne knjiži se na zaseban konto. On umanjuje red, pa se evidentira manji prihod, potpuno isto kao da ste ukucali nižu cenu. Ako želite da odobrene popuste vidite kao poseban iznos u svojim kontima, umesto toga dodajte zaseban red: izaberite konto kao što je „Odobreni popusti“, opišite popust i unesite ga kao negativnu vrednost u polje `Unit price`.

Artikli vam nisu neophodni. U jednostavnom poslovanju ukucajte opis, izaberite svoj konto prodaje i unesite cenu. Artikli štede kucanje kada stalno prodajete iste stvari: pogledajte [Artikli van zaliha](#non-inventory-items) u nastavku.

### Opcije

Ispod redova nalazi se spisak polja za potvrdu. Svako uključuje jednu mogućnost za ovu fakturu.

| Opcija | Čemu služi |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Prikazuje te kolone |
| `Amounts are tax inclusive` | Cene koje ste ukucali već sadrže porez. Ako nije označeno, porez se dodaje na cenu |
| `Rounding` | Zaokružuje ukupan iznos fakture. Razlika ide na konto `Rounding expense` |
| `Withholding tax` | Za kupce koji moraju da odbiju porez kada vam plaćaju. Pogledajte [Porez po odbitku](/tax/withholding-tax/) |
| `Early payment discount` | Nudi popust ako se plati u roku od određenog broja dana |
| `Late payment fees` | Zaračunava mesečni procenat ako se plati sa zakašnjenjem. Pogledajte [Naknade za kašnjenje i popusti za rano plaćanje](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Kod faktura u stranoj valuti štampa ukupan iznos i u vašoj valuti |
| `Custom title` | Zamenjuje reč „Faktura“ na vrhu, na primer rečima „Poreska faktura“ |
| `Custom theme` | Koristi drugačiji izgled. Pogledajte [Teme i podnožja](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Izostavlja ih sa odštampane fakture |
| `Show item images`, `Show tax amount column` | Dodaje ih na odštampanu fakturu |
| `Also acts as delivery note` | Za fakture sa stavkama zaliha: roba ovom fakturom izlazi iz vaših zaliha. Pogledajte [Količine koje Manager prati](/inventory/quantities/) |
| `Footers` | Tekst na dnu, na primer podaci o računu u banci |
| `Closed invoice` | Na postojećim fakturama. Sakriva fakturu sa spiskova na kojima birate fakturu |

Kliknite na `Create`. Videćete gotovu fakturu.

::: tip Podesite jednom
Ako na svakoj fakturi označavate iste opcije, postavite ih kao podrazumevane. Na spisku `Sales Invoices` kliknite na `Form Defaults`, popunite obrazac onako kako nova faktura treba da počne i kliknite na `Update`. Obično se tako podešavaju automatsko numerisanje, uslovi plaćanja i podnožja. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).
:::

## Polazak od postojećeg dokumenta

Fakturu retko morate da kucate od početka.

| Polazna tačka | Kako |
|---|---|
| Ranija faktura za istu stvar | Otvorite je i kliknite na `Clone` |
| Ponuda, porudžbina ili otpremnica | Otvorite je, pa `Copy to` → `New Sales Invoice`. Pogledajte [Ponude i porudžbine](/sales/quotes-and-orders/) |
| Ulazna faktura za robu koju prodajete dalje | Otvorite je, pa `Copy to` → `New Sales Invoice`. Redovi se prenose po vašim prodajnim cenama. Izaberite kupca |
| Naplativo vreme i troškovi | Iz kolone `Uninvoiced` na tabu `Customers`. Pogledajte [Naplativo vreme i troškovi](/sales/billable-time/) |

::: tip Ažurirajte staru cenu
Klonirana ili kopirana faktura nosi cene dokumenta iz kog je nastala. Ako ste u međuvremenu promenili cenu artikla, ispraznite polje `Item` u redu i ponovo izaberite isti artikal. Manager upisuje trenutnu cenu artikla, zajedno sa njegovim uobičajenim opisom, količinom i poreskom šifrom, pa ih posle toga proverite. To radi na svakom obrascu koji ima artikle.
:::

## Slanje

Na ekranu za pregled fakture:

- `Print` je štampa.
- `PDF` je preuzima.
- `Email` je šalje kao PDF prilog, kada je [e-pošta](/customize/email/) podešena.

## Kako faktura utiče na vaša konta

Faktura na 1,000 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Računi Potraživanja (kupac) | 1,100.00 | |
| Prodaja - učinaka | | 1,000.00 |
| Porez za plaćanje | | 100.00 |

Ako redovi sadrže stavke zaliha, nabavna vrednost te robe prelazi istog datuma sa konta `Inventory on hand` na konto `Inventory - cost`. Pogledajte [Obračun troškova zaliha](/inventory/costing/).

## Statusi

Kolona `Status` pokazuje u kom je stanju svaka faktura.

| Status | Značenje |
|---|---|
| `Coming due` | Neplaćena, a rok plaćanja još nije prošao |
| `Overdue` | Neplaćena, a rok plaćanja je prošao |
| `Paid in full` | Nema više šta da se plati |
| `Overpaid` | Po fakturi je primljeno više od njenog ukupnog iznosa. Naziv na ekranu znači „preplaćeno“; nije reč o pretplati |

`Balance due` pokazuje koliko je još neplaćeno. Kliknite na taj iznos da vidite uplate i odobrenja raspoređene na fakturu. Kolone `Days to Due Date` i `Days overdue` pomažu da fakture sortirate po hitnosti.

Evidentiranje uplate opisano je u vodiču [Naplata](/sales/getting-paid/).

## Izmena ili poništavanje fakture

- **Greška, pre nego što je kupac postupio po fakturi:** otvorite fakturu preko opcije `Edit` i ispravite je.
- **Kupac ju je već dobio:** ostavite fakturu i izdajte [knjižno odobrenje](/sales/credit-notes/), kako bi vaša i njegova evidencija prikazivale iste dokumente.
- **Kreirana greškom:** `Edit`, zatim `Delete`. Faktura po kojoj postoji uplata ne može se izbrisati dok se uplata ne izmeni.

Ako je datum fakture u zaključanom periodu, pogledajte [Datum zatvaranja](/accountants/lock-date/).

## Artikli van zaliha

Ako stalno fakturišete iste usluge, kreirajte ih jednom u delu `Settings` → `Non-inventory Items`. Svaki ima naziv, podrazumevani opis, prodajnu cenu, konto prihoda i poresku šifru. Izborom artikla u redu popunjava se sve to.

Artikal van zaliha nema količinu na zalihama ni nabavnu vrednost. Za robu koju držite na zalihama koristite [stavke zaliha](/inventory/basics/).

## Fakture koje se ponavljaju

Za kupca kome svakog meseca fakturišete isti iznos podesite ponavljajuću izlaznu fakturu u delu `Settings` → `Recurring Transactions` ili otvorite postojeću fakturu i upotrebite `Copy to` → `New Recurring Sales Invoice`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Korisni izveštaji

| Izveštaj | Prikazuje |
|---|---|
| `Aged Receivables` | Neplaćene fakture po starosti |
| `Sales Invoice Totals by Customer` | Kome ste u periodu najviše prodali |
| `Sales Invoice Totals by Item` | Čega ste najviše prodali |
| `Sales Invoice Totals by Custom Field` | Prodaju grupisanu po vašem sopstvenom polju, na primer po prodavcu |

Ova tri izveštaja sa zbirovima računaju samo izlazne fakture. Prodaja evidentirana kao uplata bez fakture nije u njima, pa njihovi zbirovi mogu biti manji od vaših konta prodaje.

Izveštaj `Sales Invoice Totals by Custom Field` može da grupiše po prilagođenom polju na fakturi, u redu fakture, kod kupca, kod stavke zaliha ili kod artikla van zaliha. To pokriva većinu pitanja: prodaja po prodavcu (polje na fakturi), po zemlji (polje kod kupca), po brendu (polje kod artikla). Prodaje kod kojih je polje prazno izostavljaju se iz izveštaja. Pogledajte [Prilagođena polja](/customize/custom-fields/).
