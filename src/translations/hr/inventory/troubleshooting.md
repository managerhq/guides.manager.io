---
title: "Problemi sa zalihama i kako ih riješiti"
navTitle: "Problemi sa zalihama"
description: "Negativne količine, trošak prodaje jednak nuli, saldo na kontu Negativno čišćenje zaliha i količine koje se nikada ne smanjuju."
sourceHash: "2d39c5898243"
---
Većina problema sa zalihama ima jedan od tri uzroka: dokumente unesene pogrešnim redoslijedom, potvrdni okvir „također djeluje kao” ili zastarjele jedinične troškove. Na ovoj su stranici navedeni simptomi i rješenje za svaki od njih.

## Količina na raspolaganju nikada se ne smanjuje (ili se nikada ne povećava)

**Simptom.** Prodajete već mjesecima, a stupac `Qty on hand` nije se promijenio. Stupac `Qty to deliver` pokazuje velik iznos.

**Uzrok.** Na vašim izlaznim računima nije označeno `Also acts as delivery note`, a otpremnice ne unosite. Isto vrijedi i na strani nabave: stupac `Qty to receive` pokazuje velik iznos jer na ulaznim računima nije označeno `Also acts as goods receipt`.

**Rješenje.**

1. Za ubuduće, označite okvir u postavci `Form Defaults` na karticama `Sales Invoices` i `Purchase Invoices`.
2. Za postojeće račune upotrijebite `Batch Update` na tim karticama da biste okvir odjednom označili na svima. Pogledajte [Popisi i skupni alati](/customize/lists-and-bulk-tools/).

Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Trošak prodaje je nula ili dobit izgleda previsoka

**Simptom.** Konto `Inventory - cost` iznosi nula ili je daleko prenizak. Izvještaj `Inventory Profit Margin` prikazuje maržu blizu 100%.

**Uzrok.** Artikli nemaju jedinični trošak ili su jedinični troškovi zastarjeli.

**Rješenje.** Pokrenite `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, a zatim `Apply Changes`. Pogledajte [Obračun troška zaliha](/inventory/costing/).

## Količina na zalihama ili Količina na raspolaganju je negativna

**Simptom.** Neka je količina ispod nule i prikazana crveno.

**Uzrok.** Prema vašoj evidenciji prodali ste ili otpremili više nego što ste ikada kupili ili zaprimili. Manager to dopušta jer se u stvarnosti prodaja često unese prije kupnje. Uobičajeni razlozi:

| Razlog | Rješenje |
|---|---|
| Kupnja još nije unesena | Unesite je |
| Kupnja ima datum nakon prodaje | Ispravite datum |
| Kupnja je unesena pod drugim artiklom | Uredite kupnju i odaberite pravi artikl |
| Prodaja je unesena dvaput | Izbrišite duplikat |
| Zalihe su postojale prije nego što ste počeli koristiti Manager | Unesite početno stanje za artikl |
| Mjerne jedinice se ne podudaraju: kupljeno u kutijama, prodano po komadu | Dosljedno koristite jednu jedinicu ili preračunajte radnim nalogom |

Kliknite količinu da biste vidjeli transakcije redom po datumima i pronašli gdje je prvi put postala negativna.

::: note Prodaja za gotovinu robe koju još nemate
Uplatnica robu uvijek odmah skida s police. Ako naplatite nešto čega nema na zalihama, artikl odlazi u minus, a u stupcu `Qty to deliver` ne pojavljuje se ništa što bi vas podsjetilo da kupac još čeka. Sami vodite bilješku o tome što dugujete. Ili prodaju evidentirajte izlaznim računom bez oznake `Also acts as delivery note` i uplatnicom po tom računu: roba se tada prikazuje u stupcu `Qty to deliver` dok je ne predate.
:::

## Saldo na kontu Negativno čišćenje zaliha

**Simptom.** Konto pod nazivom `Negative inventory clearing` pokazuje saldo na kartici `Summary`.

**Što je to.** Kada je količina artikla u vašem vlasništvu nula ili negativna, na polici nema ničega što bi konto `Inventory on hand` mogao vrednovati. Iznos troška koji je još vezan uz artikl prikazuje se umjesto toga na kontu `Negative inventory clearing`, tako da `Inventory on hand` uvijek prikazuje samo vrijednost zaliha koje su stvarno u vašem vlasništvu.

Saldo na tom kontu znači: ovi artikli imaju količinu nula ili manju, a njihovi troškovi nisu poravnani.

**Rješenje.**

1. Kliknite saldo. Manager ispisuje artikle o kojima je riječ.
2. Otklonite uzrok: obično je to kupnja koja nedostaje ili kasni, kao u gornjoj tablici.
3. Kliknite `Recalculate` da biste pokrenuli `Inventory Cost Correction`.

Kada artikl ponovno ima zalihe i njegovi su troškovi preračunati, saldo se sam zatvara.

Ako za artikl koji više ne držite na zalihama ostane mali iznos, na istom se zaslonu nalazi gumb `New Journal Entry`. On priprema temeljnicu koja odabrana salda prenosi na konto `Inventory - cost`.

## Ukupni trošak na kartici Artikli ne slaže se s bilancom

**Provjerite.**

- `Negative inventory clearing`: iznosi na tom kontu nisu na kontu `Inventory on hand`.
- Vlastita sintetička konta: artikli dodijeljeni drugom sintetičkom kontu nalaze se u drugom retku bilance.
- Datumi: kartica prikazuje današnje stanje, a vaša bilanca može biti za neki drugi datum.

`Reports` → `Inventory Value Summary` usklađuje početnu vrijednost, promjene i završnu vrijednost za svaki artikl.

## Prosječni trošak artikla izgleda pogrešno

Kliknite iznos u stupcu `Total cost` ili `Qty owned` kod artikla da biste ispisali svaku transakciju s njezinim iznosom.

| Što vidite | Značenje |
|---|---|
| Kupnju s količinom, a bez iznosa, ili s iznosom, a bez količine | Redak je pogrešno unesen. Uredite dokument |
| Kupnju u stranoj valuti s neobičnom vrijednošću | Tečaj na tom računu je pogrešan |
| Ulazni račun s cijenama koje uključuju porez, a bez porezne stope | Porez je uključen u trošak |
| Prodaje vrednovane po vrlo različitim jediničnim troškovima na bliske datume | Jedinični troškovi upisani su ručno ili ispravak predugo nije pokrenut. Pokrenite `Inventory Cost Correction` |

## Promijenio sam staru kupnju, a trošak prodaje ostao je isti

Jedinični troškovi ažuriraju se samo kada pokrenete `Inventory Cost Correction`. Pokrenite ga.

Ako je razdoblje zaključano, jedinični troškovi u njemu neće se promijeniti. Pogledajte [Datum zaključavanja](/accountants/lock-date/).

## Ne mogu izbrisati artikl

Artikl se koristi na najmanje jednom dokumentu. Manager ih ispisuje. Umjesto brisanja na artiklu označite `Inactive`: on nestaje s popisa, a njegova povijest ostaje.
