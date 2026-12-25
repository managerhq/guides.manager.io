---
title: "Lokacije, prenosi i otpisi"
description: "Pratite zalihe na više mesta, premeštajte ih između njih i evidentirajte zalihe koje su izgubljene, oštećene ili utrošene."
sourceHash: "83c1ffe0bb75"
---
## Lokacije zaliha

Ako zalihe držite na više mesta, na primer u magacinu i u prodavnici, ili u dva magacina, ili u kombiju, Manager može da prati količinu koja se fizički nalazi na svakom od njih.

### Podesite lokacije

Idite na `Settings` → `Inventory Locations`. Uvek postoji jedna ugrađena lokacija, podrazumevana, koju možete da preimenujete. Kliknite na `New Inventory Location` da biste dodali druge. Svaka ima polje `Name` i neobavezno polje `Code`.

Kada dodate prve lokacije, sve što već imate nalazi se na podrazumevanoj lokaciji. Prebrojte šta je gde, a zatim to premestite pomoću [prenosa zaliha](#inventory-transfers).

Kada prestanete da koristite neku lokaciju, otvorite je za izmenu i označite `Inactive`. Ona nestaje sa lista, a njena istorija ostaje.

### Koristite ih

Čim imate više od jedne lokacije, dokumenti koji fizički pomeraju robu pitaju gde:

| Dokument | Polje |
|---|---|
| Prijemnica (u Manageru „Ulaz Zaliha“) | `To` |
| Otpremnica | `From` |
| Izlazna faktura sa opcijom `Also acts as delivery note` | `Inventory Location` |
| Ulazna faktura sa opcijom `Also acts as goods receipt` | `Inventory Location` |
| Uplata, isplata ili potraživanje troškova sa stavkom zaliha | `Inventory Location` |
| Otpis zaliha, nalog za proizvodnju | `Inventory Location` |

Ako polje ostavite prazno, koristi se podrazumevana lokacija.

### Pogledajte količine po lokacijama

- Kliknite na iznos u koloni `Qty on hand` kod stavke na tabu `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Lokacije se odnose samo na kolonu `Qty on hand`. Vlasništvo i nabavna vrednost prate se za stavku kao celinu: prosečna cena je ista gde god da se stavka nalazi.

## Prenosi zaliha

Prenos premešta zalihe sa jedne lokacije na drugu. Manager ga na ekranu naziva „Dislokacija Zaliha“. On ne menja ni koliko je robe u vašem vlasništvu ni koliko ona vredi, i ne dotiče vaša konta.

Uključite tab `Inventory Transfers` pomoću opcije `Customize`. Kliknite na `New Inventory Transfer`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Kada je roba premeštena |
| `Reference` | Nije obavezno |
| `From` | Lokacija sa koje je roba otišla |
| `To` | Lokacija na koju je roba stigla |
| Redovi | `Item`, `Qty` |

`Qty on hand` se smanjuje na jednoj lokaciji, a povećava na drugoj. Zbir ostaje isti.

Prenos premešta sve što se fizički nalazi na lokaciji, bez obzira na to da li je roba još vaša ili ste je već fakturisali kupcu.

## Otpisi zaliha

Otpis uklanja zalihe kojih više nema iz nekog drugog razloga, a ne zbog prodaje:

- oštećena roba, roba kojoj je istekao rok ili ukradena roba,
- manjak utvrđen popisom,
- roba koju je utrošilo samo preduzeće ili koja je podeljena kao uzorci.

Uključite tab `Inventory Write-offs`. Kliknite na `New Write-off`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Kada je gubitak nastao ili kada je utvrđen |
| `Reference` | Nije obavezno |
| `Inventory Location` | Gde su se zalihe nalazile |
| `Description` | Razlog |
| Redovi | `Inventory Item`, `Qty` |
| `Account` | Konto troškova na koji ide nabavna vrednost. Za uobičajene gubitke ostavite podrazumevani |
| `Tax Code` | Ako vaši poreski propisi zahtevaju obračun poreza na robu uzetu za sopstvene potrebe |
| `Project`, `Division` | Ako ih koristite |

### Šta otpis radi

`Qty on hand` (fizički kod vas) i `Qty owned` (u vašem vlasništvu) se smanjuju. Nabavna vrednost stavki, po njihovom jediničnom trošku na taj datum, izlazi sa konta `Inventory on hand`.

Otpis 3 komada sa jediničnim troškom 6.00:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Otpis Zaliha | 18.00 | |
| Zalihe na stanju | | 18.00 |

### Izbor drugog konta

| Situacija | Konto |
|---|---|
| Podeljeni uzorci | Konto troškova marketinga |
| Roba utrošena u kancelariji | Odgovarajući konto troškova |
| Zalihe pretvorene u opremu preduzeća | `Fixed assets, at cost`, zatim sredstvo |
| Roba koju je uzeo vlasnik | `Capital Accounts` → vlasnik, kao lično podizanje |

## Pronađene zalihe: knjiženje viška

Ponekad imate više nego što pokazuje vaša evidencija: popis utvrdi višak komada, dobavljač je isporučio više nego što je fakturisao, ili se roba koju ste otpisali ponovo pojavi. Ne postoji tab za knjiženje viška. Upotrebite nalog za knjiženje.

1. `Journal Entries` → `New Journal Entry`.
2. Označite `Column` → `Item` i `Column` → `Qty`.
3. U prvom redu izaberite stavku zaliha. Konto postaje `Inventory on hand`. U polje `Qty` unesite pronađenu količinu, a u polje `Debit` vrednost tih komada.
4. U drugom redu knjižite isti iznos na potražnu stranu konta koji koristite za korekcije zaliha. Uobičajen izbor je konto na koji idu vaši otpisi, tako da se viškovi i manjkovi sa popisa prebijaju na jednom mestu.

Manager ne izračunava vrednost umesto vas. Birate je sami:

| Situacija | Vrednost koju treba upotrebiti |
|---|---|
| Višak komada utvrđen popisom | Količina × trenutna vrednost u koloni `Average cost` za tu stavku. Prosek ostaje isti |
| Ranije otpisana roba koja se ponovo pojavila | Iznos prvobitnog otpisa, tako da se on tačno stornira |
| Stavka koja dugo nije kupovana | Količina × aktuelna cena dobavljača, ako vaši računovodstveni propisi to dozvoljavaju |

Knjiženje viška od 2 lampe po prosečnoj ceni 196.06:

| Konto | Duguje | Potražuje |
|---|--:|--:|
| Zalihe na stanju (Stona lampa, Kol. 2) | 392.12 | |
| Otpis Zaliha | | 392.12 |

Jednim knjiženjem može da se evidentira višak više stavki: dodajte po jedan dugovni red za svaku i jedan potražni red za ukupan iznos.

## Popisi zaliha

Redovno popisujte zalihe: najmanje na kraju godine.

1. Dodajte kolonu `Qty on hand` na listu `Inventory Items` i kliknite na `Copy to clipboard` da biste je nalepili u program za tabelarne proračune kao popisnu listu.
2. Prebrojte.
3. Za svaku stavku kod koje je prebrojana količina **manja** od one u Manageru, unesite otpis za razliku.
4. Za svaku stavku kod koje je prebrojana količina **veća**, prvo utvrdite zašto. Obično neka kupovina ili prijemnica nije uneta, ili je neka prodaja uneta dvaput. Ispravite to. Ako ne nađete uzrok, proknjižite višak. Pogledajte [Pronađene zalihe: knjiženje viška](#stock-you-find-writing-on).
5. Pokrenite `Inventory Cost Correction`.

Da biste uneli mnogo redova otpisa odjednom, koristite `Batch Create`. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).
