---
title: "Skladišta, međuskladišnice i otpisi"
description: "Pratite zalihe na više mjesta, premještajte ih s jednog na drugo i evidentirajte zalihe koje su izgubljene, oštećene ili utrošene."
sourceHash: "83c1ffe0bb75"
---
## Robna skladišta

Ako zalihe držite na više mjesta, primjerice u skladištu i u trgovini, u dva skladišta ili u kombiju, Manager može pratiti količinu na raspolaganju na svakome od njih.

### Otvaranje skladišta

Otvorite `Settings` → `Inventory Locations`. Uvijek postoji jedno ugrađeno skladište, zadano, koje možete preimenovati. Kliknite `New Inventory Location` da biste dodali druga. Svako ima polje `Name` i neobavezno polje `Code`.

Kada dodate prva skladišta, sve što već imate nalazi se u zadanom skladištu. Prebrojite što je gdje, a zatim to premjestite [međuskladišnicama](#inventory-transfers).

Kada neko skladište prestanete koristiti, uredite ga i označite `Inactive`. Ono nestaje s popisa, a njegova povijest ostaje.

### Korištenje skladišta

Čim imate više od jednog skladišta, dokumenti koji fizički pomiču robu pitaju kamo ili odakle:

| Dokument | Polje |
|---|---|
| Primka | `To` |
| Otpremnica | `From` |
| Izlazni račun s oznakom `Also acts as delivery note` | `Inventory Location` |
| Ulazni račun s oznakom `Also acts as goods receipt` | `Inventory Location` |
| Uplatnica, isplatnica ili potraživanje za troškove s artiklom na zalihama | `Inventory Location` |
| Otpis trgovačke robe, radni nalog | `Inventory Location` |

Ako polje ostavite prazno, koristi se zadano skladište.

### Pregled količina po skladištima

- Na kartici `Inventory Items` kliknite iznos u stupcu `Qty on hand` kod artikla.
- `Reports` → `Inventory Quantity by Location`.

Skladišta se odnose samo na stupac `Qty on hand`. Vlasništvo i trošak prate se za artikl u cjelini: prosječni trošak isti je gdje god se artikl nalazio.

## Međuskladišnice

Međuskladišnica premješta zalihe iz jednog skladišta u drugo. Ne mijenja koliko je zaliha u vašem vlasništvu ni koliko vrijede i ne dira vaša konta.

Uključite karticu `Inventory Transfers` pomoću gumba `Customize`. Kliknite `New Inventory Transfer`.

| Polje | Što upisati |
|---|---|
| `Date` | Kada je roba premještena |
| `Reference` | Neobavezno |
| `From` | Skladište iz kojeg je roba otišla |
| `To` | Skladište u koje je roba došla |
| Retci | `Item`, `Qty` |

Stupac `Qty on hand` smanjuje se u jednom skladištu, a povećava u drugom. Ukupna količina ostaje ista.

Međuskladišnica premješta sve što se fizički nalazi u skladištu, bez obzira na to je li još u vašem vlasništvu ili ste to već fakturirali kupcu.

## Otpisi trgovačke robe

Otpis uklanja zalihe kojih više nema iz nekog drugog razloga, a ne zbog prodaje:

- oštećena roba, roba kojoj je istekao rok ili ukradena roba,
- manjak utvrđen inventurom,
- roba koju je utrošila sama tvrtka ili je podijeljena kao uzorci.

Uključite karticu `Inventory Write-offs`. Kliknite `New Write-off`.

| Polje | Što upisati |
|---|---|
| `Date` | Kada je gubitak nastao ili je utvrđen |
| `Reference` | Neobavezno |
| `Inventory Location` | Gdje su se zalihe nalazile |
| `Description` | Razlog |
| Retci | `Inventory Item`, `Qty` |
| `Account` | Konto rashoda na koji ide trošak. Za obične gubitke ostavite zadani |
| `Tax Code` | Ako vaši porezni propisi traže obračun poreza na robu uzetu za vlastite potrebe |
| `Project`, `Division` | Ako ih koristite |

### Što otpis čini

Stupci `Qty on hand` i `Qty owned` se smanjuju. Trošak artikala, po njihovu jediničnom trošku na taj datum, izlazi s konta `Inventory on hand`.

Otpis 3 komada s jediničnim troškom 6.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Otpis trgovačke robe | 18.00 | |
| Raspoložive zalihe | | 18.00 |

### Odabir drugog konta

| Situacija | Konto |
|---|---|
| Podijeljeni uzorci | Konto rashoda za marketing |
| Roba utrošena u uredu | Odgovarajući konto rashoda |
| Zalihe koje su postale oprema tvrtke | `Fixed assets, at cost`, zatim to sredstvo |
| Roba koju je uzeo vlasnik | `Capital Accounts` → vlasnik, kao izuzimanje |

## Pronađene zalihe: knjiženje viška

Ponekad imate više nego što pokazuje evidencija: inventura pronađe višak komada, dobavljač je isporučio više nego što je fakturirao ili se roba koju ste otpisali ponovno pojavi. Kartice za knjiženje viška nema. Upotrijebite temeljnicu.

1. `Journal Entries` → `New Journal Entry`.
2. Označite `Column` → `Item` i `Column` → `Qty`.
3. U prvom retku odaberite artikl. Konto postaje `Inventory on hand`. U polje `Qty` upišite pronađenu količinu, a u stupac `Debit` vrijednost tih komada.
4. U drugom retku isti iznos knjižite na potražnu stranu konta koji koristite za usklađenja zaliha. Obično se bira konto na koji idu vaši otpisi, tako da se viškovi i manjkovi iz inventura prebijaju na jednome mjestu.

Manager vrijednost ne izračunava umjesto vas. Određujete je sami:

| Situacija | Vrijednost koju treba upotrijebiti |
|---|---|
| Višak komada pronađen inventurom | Količina × trenutačni iznos u stupcu `Average cost` za taj artikl. Prosjek ostaje isti |
| Ranije otpisana roba koja se ponovno pojavila | Iznos izvornog otpisa, tako da se on točno stornira |
| Artikl koji dugo nije kupovan | Količina × trenutačna cijena dobavljača, ako vaši računovodstveni propisi to dopuštaju |

Knjiženje viška od 2 svjetiljke po prosječnom trošku 196.06:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Raspoložive zalihe (Stolna svjetiljka, Količina 2) | 392.12 | |
| Otpis trgovačke robe | | 392.12 |

Jednom temeljnicom možete proknjižiti višak za više artikala: dodajte po jedan dugovni redak za svaki i jedan potražni redak za ukupni iznos.

## Inventure

Zalihe redovito brojite: najmanje na kraju godine.

1. Dodajte stupac `Qty on hand` na popis `Inventory Items` i kliknite `Copy to clipboard` da biste ga zalijepili u proračunsku tablicu kao inventurnu listu.
2. Prebrojite.
3. Za svaki artikl kod kojeg je prebrojana količina **manja** od Managerove unesite otpis za razliku.
4. Za svaki artikl kod kojeg je prebrojana količina **veća** najprije utvrdite zašto. Obično nije unesena neka kupnja ili primka ili je neka prodaja unesena dvaput. To ispravite. Ako uzrok ne pronađete, proknjižite višak. Pogledajte [Pronađene zalihe: knjiženje viška](#stock-you-find-writing-on).
5. Pokrenite `Inventory Cost Correction`.

Da biste odjednom unijeli mnogo redaka otpisa, upotrijebite `Batch Create`. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).
