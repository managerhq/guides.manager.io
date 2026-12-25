---
title: "Problemi sa zalihama i kako ih rešiti"
navTitle: "Problemi sa zalihama"
description: "Negativne količine, nabavna vrednost prodate robe jednaka nuli, saldo na kontu Negativno raščišćavanje zaliha i količine koje se nikad ne smanjuju."
sourceHash: "2d39c5898243"
---
Većina problema sa zalihama potiče od jednog od tri uzroka: dokumenata unetih pogrešnim redosledom, polja za potvrdu „takođe služi kao“ ili neažurnih jediničnih troškova. Na ovoj stranici su navedeni simptomi i rešenje za svaki od njih.

## Ukupna količina se nikad ne smanjuje (ili se nikad ne povećava)

**Simptom.** Prodajete već mesecima, a `Qty on hand` (ono što je fizički kod vas) se ne menja. `Qty to deliver` je velika.

**Uzrok.** Na vašim izlaznim fakturama nije označeno `Also acts as delivery note`, a ne unosite ni otpremnice. Isto to na strani nabavke: `Qty to receive` (količina koja tek treba da se primi, iako naziv na ekranu kaže „primljena“) je velika jer na ulaznim fakturama nije označeno `Also acts as goods receipt`.

**Rešenje.**

1. Za ubuduće, označite to polje u `Form Defaults` na tabovima `Sales Invoices` i `Purchase Invoices`.
2. Za postojeće fakture, upotrebite `Batch Update` na tim tabovima da biste polje označili na svima odjednom. Pogledajte [Liste i alati za grupnu obradu](/customize/lists-and-bulk-tools/).

Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Nabavna vrednost prodate robe je nula, ili dobit izgleda prevelika

**Simptom.** `Inventory - cost` je nula ili daleko premali. `Inventory Profit Margin` prikazuje maržu blizu 100%.

**Uzrok.** Stavke nemaju jedinični trošak, ili jedinični troškovi nisu ažurni.

**Rešenje.** Pokrenite `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, zatim `Apply Changes`. Pogledajte [Obračun troškova zaliha](/inventory/costing/).

## Količina na stanju ili Ukupna količina je negativna

**Simptom.** Neka količina je ispod nule i prikazana je crvenom bojom.

**Uzrok.** Prema vašoj evidenciji prodali ste ili isporučili više nego što ste ikada kupili ili primili. Manager to dozvoljava, jer se u praksi prodaja često unese pre kupovine. Uobičajeni razlozi:

| Razlog | Rešenje |
|---|---|
| Kupovina još nije uneta | Unesite je |
| Kupovina ima datum posle prodaje | Ispravite datum |
| Kupovina je uneta na drugu stavku | Izmenite kupovinu i izaberite pravu stavku |
| Prodaja je uneta dvaput | Obrišite duplikat |
| Imali ste zalihe pre nego što ste počeli da koristite Manager | Unesite početno stanje za stavku |
| Jedinice mere se ne slažu: kupljeno u kutijama, prodato na komad | Dosledno koristite jednu jedinicu mere, ili preračunajte nalogom za proizvodnju |

Kliknite na količinu da biste videli transakcije po redosledu datuma i našli gde je prvi put postala negativna.

::: note Prodaja za gotovinu robe koju još nemate
Uplata uvek odmah skida robu sa police. Ako naplatite nešto čega nema na zalihama, stavka odlazi u minus, a u koloni `Qty to deliver` se ne pojavljuje ništa što bi vas podsetilo da kupac još čeka. Vodite sami belešku o tome šta dugujete. Ili evidentirajte prodaju kao izlaznu fakturu bez opcije `Also acts as delivery note` i uplatu po toj fakturi: roba se tada prikazuje u koloni `Qty to deliver` dok je ne predate.
:::

## Saldo na kontu Negativno raščišćavanje zaliha

**Simptom.** Konto pod nazivom `Negative inventory clearing` prikazuje saldo na tabu `Summary`.

**Šta je to.** Kada je količina stavke u vašem vlasništvu nula ili negativna, na polici nema ničega što bi konto `Inventory on hand` mogao da vrednuje. Svaki iznos nabavne vrednosti koji je još vezan za tu stavku prikazuje se umesto toga na kontu `Negative inventory clearing`, tako da `Inventory on hand` uvek prikazuje samo vrednost zaliha koje su zaista u vašem vlasništvu.

Saldo na tom kontu znači: ove stavke imaju količinu nula ili manju, a njihova nabavna vrednost nije izravnata.

**Rešenje.**

1. Kliknite na saldo. Manager prikazuje stavke o kojima se radi.
2. Otklonite uzrok: obično je to kupovina koja nedostaje ili je uneta sa kasnijim datumom, kao u tabeli iznad.
3. Kliknite na `Recalculate` da biste pokrenuli `Inventory Cost Correction`.

Kada stavka ponovo ima zalihe i njeni troškovi se ponovo izračunaju, saldo se sam zatvara.

Ako ostane mali iznos za stavku koju više ne držite na zalihama, na istom ekranu postoji dugme `New Journal Entry`. Ono priprema knjiženje koje izabrane salde prenosi na `Inventory - cost`.

## Ukupna cena na tabu Stavke Zaliha se ne slaže sa bilansom stanja

**Proverite.**

- `Negative inventory clearing`: iznosi na tom kontu nisu u `Inventory on hand`.
- Prilagođeni kontrolni računi: stavke dodeljene drugom kontrolnom računu nalaze se u drugom redu bilansa stanja.
- Datumi: tab prikazuje današnje stanje; vaš bilans stanja može da bude na neki drugi datum.

`Reports` → `Inventory Value Summary` usaglašava početnu vrednost, promene i krajnju vrednost za svaku stavku.

## Prosečna cena stavke izgleda pogrešno

Kliknite na iznos u koloni `Total cost` ili `Qty owned` kod stavke da biste dobili spisak svih transakcija sa iznosima.

| Šta vidite | Značenje |
|---|---|
| Kupovinu sa količinom, a bez iznosa, ili sa iznosom, a bez količine | Red je pogrešno unet. Izmenite dokument |
| Kupovinu u stranoj valuti sa neobičnom vrednošću | Devizni kurs na toj fakturi je pogrešan |
| Ulaznu fakturu sa cenama koje uključuju porez, a bez poreske šifre | Porez je uključen u nabavnu vrednost |
| Prodaje obračunate po veoma različitim jediničnim troškovima na bliske datume | Jedinični troškovi su uneti ručno, ili je korekcija odavno trebalo da bude pokrenuta. Pokrenite `Inventory Cost Correction` |

## Stara kupovina je izmenjena, a nabavna vrednost prodate robe se nije promenila

Jedinični troškovi se ažuriraju samo kada pokrenete `Inventory Cost Correction`. Pokrenite je.

Ako je period zaključan, jedinični troškovi u njemu neće biti promenjeni. Pogledajte [Datum zatvaranja](/accountants/lock-date/).

## Ne mogu da obrišem stavku zaliha

Koristi se na najmanje jednom dokumentu. Manager prikazuje spisak tih dokumenata. Umesto toga označite `Inactive` na stavci: ona nestaje sa lista, a njena istorija ostaje.
