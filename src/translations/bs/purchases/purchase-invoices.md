---
title: "Računi nabavke"
description: "Unesite račune koje vam šalju dobavljači, kako bi trošak bio uračunat na pravi datum i kako biste znali koliko dugujete."
sourceHash: "508da6b0f6c5"
---
Račun nabavke je račun dobavljača koji ćete platiti kasnije. Ne izrađujete ga vi, nego dobavljač. Unosite ga u Manager kako bi vaše knjige pokazivale trošak i dug.

::: note Plaćeno na licu mjesta? Ne treba vam račun nabavke
Ako platite u trenutku kupovine, nema duga koji bi trebalo evidentirati. Umjesto toga unesite isplatu i u njenom redu odaberite konto rashoda ili artikal: pogledajte [Izbor konta](/banking/receipts-and-payments/#choosing-the-account). Izuzetak je kupovina s porezom po odbitku, koja mora biti račun nabavke čak i ako je plaćena odmah.
:::

Uključite `Suppliers` i `Purchase Invoices` preko opcije `Customize`.

## Unos računa nabavke

Otvorite `Purchase Invoices` i kliknite `New Purchase Invoice`.

| Polje | Šta unijeti |
|---|---|
| `Issue date` | Datum odštampan na računu dobavljača |
| `Due date` | `Immediate`, `Net` uz broj dana ili `By` uz datum |
| `Reference` | Broj računa dobavljača |
| `Supplier` | Od koga je račun |
| `Purchase Quote`, `Purchase Order` | Veze koje nisu obavezne |
| `Description` | Nije obavezno |

Redovi:

| Kolona | Šta unijeti |
|---|---|
| `Item` | Artikal zaliha ili stavka izvan inventara, ako ih koristite. Stavke izvan inventara služe i za nabavku: za nešto što redovno kupujete dodijelite stavci konto nabavke i cijenu pod `Settings` → `Non-inventory Items`, pa se njenim izborom red sam popuni |
| `Account` | Šta je kupljeno: konto rashoda ili imovina kao što je `Fixed assets, at cost` |
| `Description` | Pojedinosti, nije obavezno |
| `Qty`, `Unit price` | Količina i cijena po komadu |
| `Discount` | Ako je kolona za popust uključena |
| `Tax Code` | Porez u tom redu, ako ga možete odbiti |
| `Project`, `Division` | Ako ih koristite |

Opcije ispod redova:

| Opcija | Čemu služi |
|---|---|
| `Amounts are tax inclusive` | Cijene koje ste unijeli sadrže porez |
| `Freight-in` | Dodaje prevoz i slične troškove na trošak artikala zaliha na računu. Pogledajte [Obračun troška zaliha](/inventory/costing/). Ako prevoz fakturiše neko drugi, a ne dobavljač robe, pogledajte [Prevoz koji fakturiše neko drugi](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ako pri plaćanju ovom dobavljaču morate obustaviti porez |
| `Also acts as goods receipt` | Za artikle zaliha: roba je stigla s ovim računom. Pogledajte [Količine koje Manager prati](/inventory/quantities/) |
| `Closed invoice` | Sakriva račun iz lista u kojima se bira račun |

Kliknite `Create`.

::: warning Brojevi dobavljača ili vaši, ne oboje
`Reference` može sadržavati broj računa dobavljača, ili možete označiti `Automatic reference` i pustiti da Manager numeriše račune. Automatsko numerisanje uzima najveći već korišteni broj i dodaje jedan, pa nakon samo jednog broja računa dobavljača kao što je 884213 sljedeći automatski broj postaje 884214. Izaberite jedan način i držite ga se.
:::

Za račun sličan onom koji ste već unosili otvorite raniji račun i kliknite `Clone`. Ako ste izdali narudžbenicu, otvorite je i koristite `Copy to` → `New Purchase Invoice`. Pogledajte [Ponude za kupovinu, narudžbenice i primke](/purchases/purchase-orders/).

::: tip Priložite original
Nakon snimanja, na ekranu za pregled priložite skeniran ili fotografisan račun dobavljača. Uvijek ćete ga moći pronaći, a vaš računovođa ga može vidjeti bez pitanja.
:::

## Šta se njime knjiži na vašim kontima

Račun na 500 za popravke plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Popravke i održavanja | 500.00 | |
| Obaveza za porez | 50.00 | |
| Obaveze (dobavljač) | | 550.00 |

Porez koji ste platili smanjuje ono što dugujete poreznoj upravi, i zato se knjiži na dugovnu stranu konta `Tax payable`.

Ako red sadrži artikal zaliha, iznos ide na `Inventory on hand` umjesto na trošak. Postaje trošak kada se roba proda.

## Šta izabrati kao konto

| Račun je za | Konto |
|---|---|
| Tekući trošak: zakup, struja, telefon, popravke | Konto rashoda |
| Robu za daljnju prodaju koju vodite kao zalihe | Izaberite artikal zaliha u redu |
| Opremu, vozila, namještaj | `Fixed assets, at cost`, a zatim sredstvo. Sredstvo prvo izradite na kartici `Fixed Assets` |
| Nešto što ćete prefakturisati kupcu | `Billable expenses`, a zatim kupac. Pogledajte [Naplativo vrijeme i troškovi](/sales/billable-time/) |
| Trošak koji pokriva buduće mjesece, kao što je godišnje osiguranje | Konto imovine „Unaprijed plaćeni troškovi“, koji se iz mjeseca u mjesec prenosi na trošak [unosom u dnevnik](/accountants/journal-entries/) |

## Stanja

Ista su kao kod prodajnih faktura, samo s vaše strane:

| Stanje | Značenje |
|---|---|
| `Coming due` | Neplaćen, još nije dospio |
| `Overdue` | Neplaćen, rok dospijeća je prošao |
| `Paid in full` | Nema više šta da se plati |
| `Overpaid` | Platili ste više od ukupnog iznosa računa |

Plaćanje je opisano u vodiču [Plaćanje dobavljačima](/purchases/paying-suppliers/).

### Račun koji pokazuje „Pretplaćen“

`Overpaid` na računu znači da je na njega raspoređeno više od njegovog ukupnog iznosa. Kliknite na iznos u koloni `Balance due` tog računa da vidite sve transakcije koje su na njega raspoređene. Uzrok je obično jedan od ovih:

| Uzrok | Rješenje |
|---|---|
| Isplata je unesena s pogrešnim iznosom | Uredite isplatu |
| Isplata je raspoređena na pogrešan račun | Uredite isplatu i izaberite pravi račun |
| Zaista ste platili previše | Uredite isplatu i podijelite je u dva reda: jedan na ukupan iznos računa s izabranim računom, drugi na višak, u kojem `Invoice` ostaje na `Automatic`. Višak ide na ostale neplaćene račune dobavljača, prvo na one s najstarijim datumom dospijeća, ili čeka kao preplata za sljedeći račun |
| Knjižno terećenje je stiglo nakon što je račun plaćen | Ili tražite povrat novca i evidentirajte priznanicu na taj račun, ili uredite knjižno terećenje i ispraznite u njemu polje `Purchase Invoice`, kako bi preplata čekala sljedeći račun |

Recite dobavljaču šta želite: povrat novca ili da preplata ostane na vašem računu kod njega.

## Kada se vaš ukupan iznos razlikuje od dobavljačevog za jedan cent

Manager računa popust i porez red po red i zaokružuje svaki red. Neki dobavljači prvo saberu redove, pa zatim jednom obračunaju popust ili porez. Ta dva načina mogu se razlikovati za cent ili dva.

::: example
Dva reda od 11.55 i 24.59 s popustom od 3%.

- Red po red: 11.20 + 23.85 = **35.05**
- Na ukupan iznos: 36.14 × 0.97 = 35.0558, zaokruženo na **35.06**
:::

Vaš račun mora odgovarati dobavljačevom, inače se njegov izvod i vaš konto `Accounts payable` nikada neće slagati. U ovom slučaju nemojte koristiti popust u procentu. Umjesto toga:

- unesite cijene s popustom u polje `Unit price` i jednoj od njih dodajte cent koji nedostaje, ili
- prebacite kolonu `Discount` na `Exact amount` i unesite popuste koji zajedno daju dobavljačev iznos.

Nije važno kojem redu ćete dodati cent.

Ako razlika potiče od poreza, označite `Amounts are tax inclusive` i unesite cijene s porezom s računa dobavljača.

## Računi koji se ponavljaju

Zakup, pretplate i lizing možete postaviti kao ponavljajuće račune nabavke pod `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Brz unos velikog broja računa

`Batch Create` na kartici `Purchase Invoices` omogućava vam da zalijepite redove iz tabelarnog dokumenta. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).
