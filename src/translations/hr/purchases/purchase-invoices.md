---
title: "Ulazni računi"
description: "Unesite račune koje vam šalju dobavljači kako bi se trošak računao na pravi datum i kako biste znali koliko dugujete."
sourceHash: "508da6b0f6c5"
---
Ulazni račun je račun dobavljača koji ćete platiti kasnije. Ne izrađujete ga vi, nego dobavljač. U Manager ga unosite da bi vaše knjige pokazivale trošak i dug.

::: note Plaćeno odmah na mjestu? Ne treba vam ulazni račun
Ako platite u trenutku kupnje, nema duga koji treba evidentirati. Umjesto računa unesite isplatnicu i u njezinu retku odaberite konto troška ili artikl: pogledajte [Odabir konta](/banking/receipts-and-payments/#choosing-the-account). Iznimka je kupnja s porezom po odbitku, koja mora biti račun čak i ako je plaćena odmah.
:::

Kartice `Suppliers` i `Purchase Invoices` uključite pomoću opcije `Customize`.

## Unos ulaznog računa

Otvorite karticu `Purchase Invoices` i kliknite `New Purchase Invoice`.

| Polje | Što unijeti |
|---|---|
| `Issue date` | Datum otisnut na računu dobavljača |
| `Due date` | `Immediate`, `Net` s brojem dana ili `By` s datumom |
| `Reference` | Broj računa dobavljača |
| `Supplier` | Od koga je račun |
| `Purchase Quote`, `Purchase Order` | Neobavezne poveznice |
| `Description` | Nije obavezno |

Retci:

| Stupac | Što unijeti |
|---|---|
| `Item` | Artikl ili stavka izvan inventara, ako ih koristite. Stavke izvan inventara vrijede i za nabavu: za nešto što redovito kupujete zadajte takvoj stavci konto nabave i cijenu u `Settings` → `Non-inventory Items`, pa će se njezinim odabirom redak sam ispuniti |
| `Account` | Što ste kupili: konto troškova ili imovina, na primjer `Fixed assets, at cost` |
| `Description` | Neobavezne pojedinosti |
| `Qty`, `Unit price` | Količina i cijena po komadu |
| `Discount` | Ako je stupac za popust uključen |
| `Tax Code` | Porez na retku, ako ga možete odbiti |
| `Project`, `Division` | Ako ih koristite |

Opcije ispod redaka:

| Opcija | Čemu služi |
|---|---|
| `Amounts are tax inclusive` | Cijene koje ste upisali sadrže porez |
| `Freight-in` | Dodaje prijevoz i slične troškove trošku nabave artikala na računu. Pogledajte [Obračun troška zaliha](/inventory/costing/). Ako prijevoz fakturira netko drugi, a ne dobavljač robe, pogledajte [Prijevoz koji fakturira netko drugi](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ako pri plaćanju ovom dobavljaču morate obustaviti porez |
| `Also acts as goods receipt` | Za artikle: roba je stigla zajedno s ovim računom. Pogledajte [Količine koje Manager prati](/inventory/quantities/) |
| `Closed invoice` | Skriva račun s popisa na kojima birate račun |

Kliknite `Create`.

::: warning Brojevi dobavljača ili vlastiti, ne oboje
Polje `Reference` može sadržavati broj računa dobavljača, a možete i označiti `Automatic reference` i prepustiti Manageru da numerira račune. Automatsko numeriranje uzima najveći dosad upotrijebljeni broj i dodaje jedan, pa će zbog jednog jedinog dobavljačeva broja računa poput 884213 sljedeći automatski broj biti 884214. Odaberite jedan način i držite ga se.
:::

Za račun sličan nekom koji ste već unijeli otvorite raniji račun i kliknite `Clone`. Ako ste izdali narudžbu dobavljaču, otvorite je i upotrijebite `Copy to` → `New Purchase Invoice`. Pogledajte [Ponude za kupnju, narudžbe i primke](/purchases/purchase-orders/).

::: tip Priložite izvornik
Nakon spremanja na zaslonu za pregled priložite sken ili fotografiju računa dobavljača. Uvijek ćete ga moći pronaći, a vaš računovođa moći će ga vidjeti bez pitanja.
:::

## Kako utječe na vaša konta

Račun za popravke od 500 uvećan za 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Popravak i održavanje | 500.00 | |
| Obveze za porez na dodanu vrijednost | 50.00 | |
| Obveze prema dobavljačima (dobavljač) | | 550.00 |

Porez koji ste platili smanjuje ono što dugujete poreznoj upravi i zato se knjiži na dugovnu stranu konta `Tax payable`.

Ako je na retku artikl, iznos ide na konto `Inventory on hand`, a ne u trošak. Troškom postaje kad se roba proda.

## Što odabrati kao konto

| Račun je za | Konto |
|---|---|
| Tekući trošak: najam, struja, telefon, popravci | Konto troškova |
| Robu za daljnju prodaju koju vodite kao zalihe | Na retku odaberite artikl |
| Opremu, vozila, namještaj | `Fixed assets, at cost`, a zatim sredstvo. Sredstvo prvo izradite na kartici `Fixed Assets` |
| Nešto što ćete prefakturirati kupcu | `Billable expenses`, a zatim kupac. Pogledajte [Naplativo vrijeme i troškovi](/sales/billable-time/) |
| Trošak koji pokriva buduće mjesece, na primjer godišnje osiguranje | Konto imovine „Unaprijed plaćeni troškovi”, koji se iz mjeseca u mjesec prenosi u trošak [temeljnicom](/accountants/journal-entries/) |

## Statusi

Isti su kao kod izlaznih računa, samo s vaše strane:

| Status | Značenje |
|---|---|
| `Coming due` | Neplaćen, još nije dospio |
| `Overdue` | Neplaćen, datum dospijeća je prošao |
| `Paid in full` | Nema više ništa za platiti |
| `Overpaid` | Platili ste više od ukupnog iznosa računa |

Plaćanje je opisano u vodiču [Plaćanje dobavljačima](/purchases/paying-suppliers/).

### Račun sa statusom Preplaćeno

Status `Overpaid` na računu znači da je s njim povezano više nego što iznosi njegov ukupni iznos. Kliknite iznos u stupcu `Balance due` tog računa da biste vidjeli sve transakcije koje su na njega primijenjene. Uzrok je obično jedan od ovih:

| Uzrok | Rješenje |
|---|---|
| U isplatnicu je upisan pogrešan iznos | Uredite isplatnicu |
| Isplatnica je povezana s pogrešnim računom | Uredite isplatnicu i odaberite pravi račun |
| Zaista ste platili previše | Uredite isplatnicu i podijelite je u dva retka: jedan na ukupni iznos računa, s odabranim računom, i drugi na višak, s poljem `Invoice` ostavljenim na `Automatic`. Višak odlazi na ostale neplaćene račune tog dobavljača, počevši od najstarijeg datuma dospijeća, ili čeka kao pretplata za sljedeći račun |
| Knjižna nota dobavljaču stigla je nakon što je račun plaćen | Zatražite povrat novca i uplatnicu povežite s računom, ili uredite knjižnu notu i ispraznite njezino polje `Purchase Invoice` kako bi se odobreni iznos sačuvao za sljedeći račun |

Recite dobavljaču što želite: povrat novca ili da pretplata ostane na vašem računu kod njega.

## Kad se vaš ukupni iznos od dobavljačeva razlikuje za jedan cent

Manager popust i porez izračunava redak po redak i svaki redak zaokružuje. Neki dobavljači prvo zbroje retke, a zatim popust ili porez primijene jednom. Ta se dva načina mogu razlikovati za cent ili dva.

::: example
Dva retka od 11.55 i 24.59 s popustom od 3%.

- Redak po redak: 11.20 + 23.85 = **35.05**
- Na ukupni iznos: 36.14 × 0.97 = 35.0558, zaokruženo na **35.06**
:::

Vaš račun mora odgovarati dobavljačevu, inače se njegov izvod i vaš konto `Accounts payable` nikad neće slagati. U tom slučaju nemojte koristiti postotni popust. Umjesto toga:

- u polje `Unit price` upišite cijene s popustom i jednoj od njih dodajte cent koji nedostaje, ili
- stupac `Discount` prebacite na `Exact amount` i unesite popuste čiji je zbroj jednak dobavljačevu iznosu.

Nije važno na koji redak dodate cent.

Ako razlika potječe od poreza, označite `Amounts are tax inclusive` i unesite cijene s porezom s računa dobavljača.

## Računi koji se ponavljaju

Najam, pretplate i leasing mogu se postaviti kao ponavljajući ulazni računi u `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Brz unos velikog broja računa

Opcija `Batch Create` na kartici `Purchase Invoices` omogućuje vam da zalijepite retke iz proračunske tablice. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).
