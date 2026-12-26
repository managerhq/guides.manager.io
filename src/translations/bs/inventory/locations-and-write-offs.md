---
title: "Lokacije, prijenosi i otpisi"
description: "Pratite zalihe na više mjesta, premještajte ih s jednog na drugo i evidentirajte zalihe koje su izgubljene, oštećene ili utrošene."
sourceHash: "83c1ffe0bb75"
---
## Lokacije zaliha

Ako zalihe držite na više mjesta, na primjer u skladištu i prodavnici, u dva skladišta ili u kombiju, Manager može pratiti količinu na stanju na svakom od njih.

### Postavljanje lokacija

Idite na `Settings` → `Inventory Locations`. Uvijek postoji jedna ugrađena lokacija, zadana, koju možete preimenovati. Kliknite `New Inventory Location` da dodate druge. Svaka ima polje `Name` i neobavezno polje `Code`.

Kada dodate prve lokacije, sve što već imate nalazi se na zadanoj lokaciji. Prebrojte šta je gdje, a zatim to premjestite pomoću [prijenosa zaliha](#inventory-transfers).

Kada prestanete koristiti neku lokaciju, uredite je i označite `Inactive`. Ona nestaje s lista, a njena historija ostaje.

### Korištenje lokacija

Čim imate više od jedne lokacije, dokumenti koji fizički pomjeraju robu pitaju gdje:

| Dokument | Polje |
|---|---|
| Primka robe | `To` |
| Dostavnica | `From` |
| Prodajna faktura s opcijom `Also acts as delivery note` | `Inventory Location` |
| Račun nabavke s opcijom `Also acts as goods receipt` | `Inventory Location` |
| Priznanica, isplata ili zahtjev za nadoknadu troškova s artiklom na zalihi | `Inventory Location` |
| Otpis zaliha, nalog za proizvodnju | `Inventory Location` |

Ako polje ostavite prazno, koristi se zadana lokacija.

### Pregled količina po lokaciji

- Kliknite iznos u koloni `Qty on hand` nekog artikla na kartici `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lokacije se odnose samo na kolonu `Qty on hand`. Vlasništvo i trošak prate se za artikal kao cjelinu: prosječan trošak je isti gdje god se artikal nalazio.

## Prijenosi zaliha

Prijenos premješta zalihe s jedne lokacije na drugu. On ne mijenja koliko zaliha imate u vlasništvu ni koliko one vrijede i ne utiče na vaša konta.

Uključite karticu `Inventory Transfers` pomoću dugmeta `Customize`. Kliknite `New Inventory Transfer`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Kada je roba premještena |
| `Reference` | Neobavezno |
| `From` | Lokaciju s koje je roba otišla |
| `To` | Lokaciju na koju je roba stigla |
| Redovi | `Item`, `Qty` |

Kolona `Qty on hand` se smanjuje na jednoj lokaciji, a povećava na drugoj. Ukupna količina se ne mijenja.

Prijenos premješta sve što se fizički nalazi na lokaciji, bez obzira na to da li je još u vašem vlasništvu ili ste to već fakturisali kupcu.

## Otpisi zaliha

Otpis uklanja zalihe kojih više nema iz nekog drugog razloga, a ne zbog prodaje:

- oštećena roba, roba kojoj je istekao rok ili ukradena roba,
- manjak utvrđen popisom zaliha,
- roba koju je utrošila sama firma ili koja je podijeljena kao uzorci.

Uključite karticu `Inventory Write-offs`. Kliknite `New Write-off`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Kada se gubitak desio ili kada je utvrđen |
| `Reference` | Neobavezno |
| `Inventory Location` | Gdje su zalihe bile |
| `Description` | Zašto |
| Redovi | `Inventory Item`, `Qty` |
| `Account` | Konto rashoda na koji ide trošak. Za uobičajene gubitke ostavite zadani |
| `Tax Code` | Ako vaši porezni propisi traže porez na robu uzetu za vlastite potrebe |
| `Project`, `Division` | Ako ih koristite |

### Šta otpis radi

`Qty on hand` i `Qty owned` se smanjuju. Trošak artikala, po njihovom jediničnom trošku na taj datum, izlazi s konta `Inventory on hand`.

Otpis 3 komada s jediničnim troškom 6.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Otpisi zaliha | 18.00 | |
| Lager | | 18.00 |

### Izbor drugog konta

| Situacija | Konto |
|---|---|
| Podijeljeni uzorci | Konto rashoda za marketing |
| Roba utrošena u kancelariji | Odgovarajući konto rashoda |
| Zalihe pretvorene u opremu firme | `Fixed assets, at cost`, zatim sredstvo |
| Roba koju je uzeo vlasnik | `Capital Accounts` (konta kapitala) → vlasnik, kao povlačenje vlasnika |

## Zalihe koje pronađete: knjiženje viška

Ponekad imate više nego što pokazuje vaša evidencija: popis utvrdi višak komada, dobavljač je isporučio više nego što je fakturisao, ili se roba koju ste otpisali ponovo pojavi. Ne postoji kartica za knjiženje viška. Koristite unos u dnevnik.

1. `Journal Entries` → `New Journal Entry`.
2. Označite `Column` → `Item` i `Column` → `Qty`.
3. U prvom redu odaberite artikal na zalihi. Konto postaje `Inventory on hand`. Unesite pronađenu količinu u polje `Qty`, a vrijednost tih komada u polje `Debit`.
4. U drugom redu isti iznos knjižite na potražnu stranu konta koji koristite za korekcije zaliha. Obično se bira konto na koji idu vaši otpisi, tako da se viškovi i manjkovi iz popisa prebijaju na jednom mjestu.

Manager vam ne izračunava vrijednost. Birate je vi:

| Situacija | Vrijednost koju treba koristiti |
|---|---|
| Višak komada utvrđen popisom | Količina × trenutni `Average cost` artikla. Prosjek ostaje isti |
| Ranije otpisana roba koja se ponovo pojavila | Iznos prvobitnog otpisa, tako da se on tačno stornira |
| Artikal koji dugo nije kupovan | Količina × trenutna cijena dobavljača, ako to dopuštaju vaša računovodstvena pravila |

Knjiženje viška od 2 lampe po prosječnom trošku 196.06:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Lager (Stolna lampa, Kol 2) | 392.12 | |
| Otpisi zaliha | | 392.12 |

Jednim unosom u dnevnik može se proknjižiti višak za više artikala: dodajte po jedan dugovni red za svaki i jedan potražni red za ukupan iznos.

## Popis zaliha

Redovno popisujte zalihe: najmanje na kraju godine.

1. Dodajte kolonu `Qty on hand` na listu `Inventory Items` i kliknite `Copy to clipboard` da je zalijepite u tabelarni program kao popisnu listu.
2. Prebrojte.
3. Za svaki artikal kod kojeg je prebrojano stanje **manje** od iznosa u Manageru, unesite otpis za razliku.
4. Za svaki artikal kod kojeg je prebrojano stanje **veće**, najprije utvrdite zašto. Obično nije unesena neka kupovina ili primka robe, ili je neka prodaja unesena dvaput. To ispravite. Ako ne nađete uzrok, proknjižite višak. Pogledajte [Zalihe koje pronađete: knjiženje viška](#stock-you-find-writing-on).
5. Pokrenite `Inventory Cost Correction`.

Da biste odjednom unijeli mnogo redova otpisa, koristite `Batch Create`. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).
