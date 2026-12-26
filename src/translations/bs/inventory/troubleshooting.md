---
title: "Problemi sa zalihama i kako ih riješiti"
navTitle: "Problemi sa zalihama"
description: "Negativne količine, trošak prodaje nula, saldo na kontu Negativno razduživanje zaliha i količine koje se nikad ne smanjuju."
sourceHash: "2d39c5898243"
---
Većina problema sa zalihama potiče od jednog od tri uzroka: dokumenata unesenih pogrešnim redoslijedom, polja za potvrdu „također služi kao“ ili jediničnih troškova koji nisu ažurni. Ova stranica navodi simptome i rješenje za svaki od njih.

## Kolona „Dostupne količine“ se nikad ne smanjuje (ili se nikad ne povećava)

**Simptom.** Prodajete već mjesecima, a kolona `Qty on hand` se nije promijenila. Kolona `Qty to deliver` je velika.

**Uzrok.** Na vašim prodajnim fakturama nije označeno `Also acts as delivery note`, a ne unosite ni dostavnice. Isto to na strani nabavke: `Qty to receive` je velika jer na računima nabavke nije označeno `Also acts as goods receipt`.

**Rješenje.**

1. Za ubuduće, označite polje u `Form Defaults` na karticama `Sales Invoices` i `Purchase Invoices`.
2. Za postojeće fakture, na tim karticama koristite `Batch Update` da polje označite na svima odjednom. Pogledajte [Liste i skupni alati](/customize/lists-and-bulk-tools/).

Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Trošak prodaje je nula ili dobit izgleda previsoka

**Simptom.** `Inventory - cost` je nula ili daleko prenizak. `Inventory Profit Margin` prikazuje maržu blizu 100%.

**Uzrok.** Artikli nemaju jedinični trošak ili jedinični troškovi nisu ažurni.

**Rješenje.** Pokrenite `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, zatim `Apply Changes`. Pogledajte [Obračun troška zaliha](/inventory/costing/).

## „Količina u vlasništvu“ ili „Dostupne količine“ su negativne

**Simptom.** Količina je ispod nule, prikazana crvenom bojom.

**Uzrok.** Prema vašoj evidenciji prodali ste ili isporučili više nego što ste ikada kupili ili primili. Manager to dopušta, jer se u praksi prodaja često unese prije kupovine. Uobičajeni razlozi:

| Razlog | Rješenje |
|---|---|
| Kupovina još nije unesena | Unesite je |
| Kupovina ima datum nakon prodaje | Ispravite datum |
| Kupovina je unesena pod drugim artiklom | Uredite kupovinu i odaberite pravi artikal |
| Prodaja je unesena dvaput | Izbrišite duplikat |
| Zalihe su postojale prije nego što ste počeli koristiti Manager | Unesite početno stanje za artikal |
| Jedinice mjere se ne poklapaju: kupljeno u kutijama, prodato na komad | Dosljedno koristite jednu jedinicu, ili preračunajte nalogom za proizvodnju |

Kliknite količinu da vidite transakcije hronološkim redom i nađete gdje je prvi put postala negativna.

::: note Gotovinska prodaja robe koju još nemate
Priznanica uvijek odmah skida robu s police. Ako naplatite nešto čega nema na zalihi, artikal odlazi u minus, a u koloni `Qty to deliver` ne pojavljuje se ništa što bi vas podsjetilo da kupac još čeka. Sami vodite bilješku o tome šta dugujete. Ili prodaju evidentirajte kao prodajnu fakturu bez opcije `Also acts as delivery note` i priznanicu po toj fakturi: roba se tada prikazuje u koloni `Qty to deliver` dok je ne predate.
:::

## Saldo na kontu „Negativno razduživanje zaliha“

**Simptom.** Konto pod nazivom `Negative inventory clearing` prikazuje saldo na kartici `Summary`.

**Šta je to.** Kada je količina artikla u vlasništvu nula ili negativna, na polici nema ničega što bi konto `Inventory on hand` vrednovao. Svaki iznos troška koji je još vezan za artikal prikazuje se umjesto toga na kontu `Negative inventory clearing`, tako da `Inventory on hand` uvijek prikazuje samo vrijednost zaliha koje su stvarno u vašem vlasništvu.

Saldo na tom kontu znači: ovi artikli imaju količinu nula ili manju, a njihovi troškovi nisu izravnati.

**Rješenje.**

1. Kliknite saldo. Manager navodi artikle o kojima se radi.
2. Otklonite uzrok: obično je to kupovina koja nedostaje ili kasni, kao u tabeli iznad.
3. Kliknite `Recalculate` da pokrenete `Inventory Cost Correction`.

Kada artikal ponovo bude imao zalihe i njegovi troškovi budu preračunati, saldo se sam zatvara.

Ako ostane mali iznos za artikal koji više ne držite na zalihi, na istom ekranu postoji dugme `New Journal Entry`. Ono priprema unos koji odabrana salda prenosi na konto `Inventory - cost`.

## „Ukupan trošak“ na kartici „Artikli na zalihi“ ne slaže se s bilansom stanja

**Provjerite.**

- `Negative inventory clearing`: iznosi na tom kontu nisu na kontu `Inventory on hand`.
- Prilagođeni kontrolni računi: artikli dodijeljeni drugom kontrolnom računu nalaze se u drugom redu bilansa stanja.
- Datumi: kartica prikazuje današnje stanje; vaš bilans stanja može biti na neki drugi datum.

`Reports` → `Inventory Value Summary` usklađuje početnu vrijednost, promjene i završnu vrijednost za svaki artikal.

## Prosječan trošak artikla izgleda pogrešno

Kliknite `Total cost` ili `Qty owned` artikla da izlistate svaku transakciju s njenim iznosom.

| Šta vidite | Značenje |
|---|---|
| Kupovinu s količinom, a bez iznosa, ili s iznosom, a bez količine | Red je pogrešno unesen. Uredite dokument |
| Kupovinu u stranoj valuti s neobičnom vrijednošću | Kurs na tom računu je pogrešan |
| Račun nabavke s cijenama koje uključuju porez, a bez šifre poreza | Porez je uključen u trošak |
| Prodaje s vrlo različitim jediničnim troškovima na bliske datume | Jedinični troškovi su uneseni ručno ili je odavno trebalo pokrenuti ispravku. Pokrenite `Inventory Cost Correction` |

## Promijenio sam staru kupovinu, a trošak prodaje se nije promijenio

Jedinični troškovi se ažuriraju samo kada pokrenete `Inventory Cost Correction`. Pokrenite je.

Ako je period zaključan, jedinični troškovi u njemu neće biti promijenjeni. Pogledajte [Datum zaključavanja](/accountants/lock-date/).

## Ne mogu izbrisati artikal na zalihi

Koristi se na najmanje jednom dokumentu. Manager ih navodi. Umjesto toga na artiklu označite `Inactive`: on nestaje s lista, a njegova historija ostaje.
