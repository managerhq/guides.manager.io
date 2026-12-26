---
title: "Ulazne fakture"
description: "Unesite fakture koje vam šalju dobavljači, da bi trošak bio uračunat na pravi datum i da biste znali koliko dugujete."
sourceHash: "508da6b0f6c5"
---
Ulazna faktura je faktura dobavljača koju ćete platiti kasnije. Ne kreirate je vi, nego dobavljač. U Manager je unosite da bi vaše knjige prikazale trošak i dug.

::: note Plaćeno na licu mesta? Ne treba vam ulazna faktura
Ako platite u trenutku kupovine, nema duga koji treba evidentirati. Umesto fakture unesite isplatu i u njenom redu izaberite konto troškova ili artikal: pogledajte [Izbor konta](/banking/receipts-and-payments/#choosing-the-account). Izuzetak je kupovina sa porezom po odbitku, koja mora da bude faktura čak i ako je plaćena odmah.
:::

Uključite `Suppliers` i `Purchase Invoices` pomoću opcije `Customize`.

## Unos ulazne fakture

Otvorite `Purchase Invoices` i kliknite na `New Purchase Invoice`.

| Polje | Šta se unosi |
|---|---|
| `Issue date` | Datum odštampan na fakturi dobavljača |
| `Due date` | `Immediate`, `Net` uz broj dana ili `By` uz datum |
| `Reference` | Broj fakture dobavljača |
| `Supplier` | Od koga je faktura |
| `Purchase Quote`, `Purchase Order` | Veze sa tim dokumentima, nisu obavezne |
| `Description` | Nije obavezno |

Stavke:

| Kolona | Šta se unosi |
|---|---|
| `Item` | Stavka zaliha ili artikal/usluga van zaliha, ako ih koristite. Artikli/usluge van zaliha služe i za nabavku: nečemu što redovno kupujete dodelite konto nabavke i cenu u `Settings` → `Non-inventory Items`, pa se stavka popuni čim ga izaberete |
| `Account` | Šta je kupljeno: konto troškova ili imovina, kao što je `Fixed assets, at cost` |
| `Description` | Pojedinosti, nisu obavezne |
| `Qty`, `Unit price` | Količina i cena po jedinici |
| `Discount` | Ako je kolona za popust uključena |
| `Tax Code` | Porez na stavku, ako možete da ga odbijete |
| `Project`, `Division` | Ako ih koristite |

Opcije ispod stavki:

| Opcija | Šta radi |
|---|---|
| `Amounts are tax inclusive` | Cene koje ste uneli sadrže porez |
| `Freight-in` | Dodaje prevoz i slične troškove na nabavnu vrednost stavki zaliha na fakturi. Pogledajte [Obračun troškova zaliha](/inventory/costing/). Ako prevoz fakturiše neko drugi, a ne dobavljač robe, pogledajte [Prevoz koji fakturiše neko drugi](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Ako pri plaćanju ovom dobavljaču morate da obustavite porez |
| `Also acts as goods receipt` | Za stavke zaliha: roba je stigla zajedno sa ovom fakturom. Pogledajte [Količine koje Manager prati](/inventory/quantities/) |
| `Closed invoice` | Sakriva fakturu iz lista u kojima birate fakturu |

Kliknite na `Create`.

::: warning Brojevi dobavljača ili vaši, ne oba
Polje `Reference` može da sadrži broj fakture dobavljača, ili možete da označite `Automatic reference` i prepustite Manageru da numeriše fakture. Automatsko numerisanje uzima najveći već upotrebljeni broj i dodaje jedan, pa posle samo jedne fakture sa brojem dobavljača kao što je 884213 sledeći automatski broj postaje 884214. Izaberite jedan način i držite ga se.
:::

Za fakturu sličnu nekoj koju ste već unosili, otvorite raniju fakturu i kliknite na `Clone`. Ako ste izdali narudžbenicu, otvorite je i upotrebite `Copy to` → `New Purchase Invoice`. Pogledajte [Ponude dobavljača, narudžbenice i prijemnice](/purchases/purchase-orders/).

::: tip Priložite original
Posle čuvanja, na ekranu za pregled priložite skeniranu fakturu dobavljača ili njenu fotografiju. Uvek ćete moći da je nađete, a vaš računovođa je može videti a da vas ne pita.
:::

## Šta ona radi na vašim kontima

Faktura za popravke od 500 plus 10% poreza:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Popravke i održavanje | 500.00 | |
| Porez za plaćanje | 50.00 | |
| Računi Obaveza (dobavljač) | | 550.00 |

Porez koji ste platili smanjuje ono što dugujete poreskoj upravi, i zato se knjiži na dugovnu stranu konta `Tax payable`.

Ako stavka sadrži stavku zaliha, iznos ide na `Inventory on hand` umesto na trošak. Trošak postaje kada se roba proda.

## Šta izabrati kao konto

| Faktura je za | Konto |
|---|---|
| Tekući trošak: zakup, struja, telefon, popravke | Konto troškova |
| Robu za dalju prodaju koju vodite kao zalihe | Izaberite stavku zaliha u stavci fakture |
| Opremu, vozila, nameštaj | `Fixed assets, at cost`, zatim sredstvo. Sredstvo prvo kreirajte na tabu `Fixed Assets` |
| Nešto što ćete prefakturisati kupcu | `Billable expenses`, zatim kupac. Pogledajte [Naplativo vreme i troškovi](/sales/billable-time/) |
| Trošak koji pokriva buduće mesece, kao što je godišnje osiguranje | Konto imovine „Unapred plaćeni troškovi“, koji se iz meseca u mesec prenosi na trošak [nalogom za knjiženje](/accountants/journal-entries/) |

## Statusi

Isti su kao kod izlaznih faktura, samo iz vašeg ugla:

| Status | Značenje |
|---|---|
| `Coming due` | Neplaćena, još nije dospela |
| `Overdue` | Neplaćena, rok plaćanja je prošao |
| `Paid in full` | Nema više šta da se plati |
| `Overpaid` | Platili ste više od ukupnog iznosa fakture. Naziv na ekranu znači „preplaćeno“; nije reč o pretplati |

Plaćanje je opisano u vodiču [Plaćanje dobavljačima](/purchases/paying-suppliers/).

### Faktura sa statusom „Pretplaćeno“

Status `Overpaid` na fakturi znači da je na nju raspoređeno više od njenog ukupnog iznosa. Kliknite na `Balance due` te fakture da vidite sve transakcije koje su na nju primenjene. Uzrok je obično jedan od ovih:

| Uzrok | Rešenje |
|---|---|
| Isplata je uneta sa pogrešnim iznosom | Izmenite isplatu |
| Isplata je primenjena na pogrešnu fakturu | Izmenite isplatu i izaberite pravu fakturu |
| Zaista ste platili previše | Izmenite isplatu i podelite je na dve stavke: jednu na ukupan iznos fakture, sa izabranom fakturom, i drugu na višak, u kojoj `Invoice` ostaje na `Automatic`. Višak ide na ostale neplaćene fakture tog dobavljača, počev od one sa najstarijim rokom plaćanja, ili čeka kao preplata za sledeću fakturu |
| Knjižno zaduženje je stiglo nakon što je faktura plaćena | Ili tražite povraćaj novca i evidentirajte uplatu na tu fakturu, ili izmenite knjižno zaduženje i ispraznite u njemu polje `Purchase Invoice`, da bi iznos čekao sledeću fakturu |

Recite dobavljaču šta želite: povraćaj novca ili da iznos ostane u vašu korist kod njega.

## Kada se vaš ukupan iznos razlikuje od dobavljačevog za jedan cent

Manager obračunava popust i porez stavku po stavku i zaokružuje svaku stavku. Neki dobavljači prvo saberu stavke, pa onda jednom primene popust ili porez. Ta dva načina mogu da se razlikuju za cent ili dva.

::: example
Dve stavke od 11.55 i 24.59 sa popustom od 3%.

- Stavku po stavku: 11.20 + 23.85 = **35.05**
- Na ukupan iznos: 36.14 × 0.97 = 35.0558, zaokruženo na **35.06**
:::

Vaša faktura mora da se slaže sa dobavljačevom, inače se njegov izvod otvorenih stavki i vaš konto `Accounts payable` nikada neće slagati. U ovom slučaju nemojte koristiti popust u procentima. Umesto toga:

- unesite cene sa popustom u polje `Unit price` i jednoj od njih dodajte cent koji nedostaje, ili
- prebacite kolonu `Discount` na `Exact amount` i unesite popuste čiji zbir daje dobavljačev iznos.

Svejedno je na koju stavku ide taj cent.

Ako razlika potiče od poreza, označite `Amounts are tax inclusive` i unesite cene sa porezom sa fakture dobavljača.

## Fakture koje se ponavljaju

Zakup, pretplate i lizing možete podesiti kao ponavljajuće ulazne fakture u `Settings` → `Recurring Transactions`. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).

## Brz unos velikog broja faktura

`Batch Create` na tabu `Purchase Invoices` omogućava da nalepite redove iz tabele. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).
