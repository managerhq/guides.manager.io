---
title: "Ponude dobavljača, narudžbenice i prijemnice"
navTitle: "Narudžbenice i prijemnice"
description: "Tražite cene od dobavljača, naručujte i evidentirajte prijem robe odvojeno od fakture."
sourceHash: "5aa6aea78fda"
---
Ova tri dokumenta prate ulaznu fakturu. Nijedan od njih ne utiče na vaša konta. Ponude dobavljača Manager na ekranu naziva „Zahtev Dobavljačima“, a prijemnice „Ulaz Zaliha“.

| Dokument | Šta kaže | Utiče na konta | Utiče na količine zaliha |
|---|---|---|---|
| Ponuda dobavljača | „Koliko bi ovo koštalo?“ ili „Ovo je dobavljač ponudio“ | Ne | Ne |
| Narudžbenica | „Ovo naručujemo“ | Ne | `Qty on order` |
| Ulazna faktura | „Dugujemo dobavljaču“ | Da | Da |
| Prijemnica | „Roba je stigla“ | Ne | Da |

Koristite samo ono što vam treba. Preduzeću koje kupuje u maloprodaji i odmah plaća nije potreban nijedan od njih.

## Lanac dokumenata

Svaki dokument možete kopirati u sledeći pomoću opcije `Copy to`:

1. Ponuda dobavljača → `New Purchase Order`
2. Narudžbenica → `New Goods Receipt` kada roba stigne
3. Narudžbenica → `New Purchase Invoice` kada stigne faktura

Novi dokument je povezan sa onim iz kog je nastao.

`Copy to` prelazi i iz prodaje u nabavku. Ako robu kupujete tek kada je kupac naruči, otvorite ponudu kupcu, porudžbinu kupca (u Manageru „Predračun“) ili izlaznu fakturu i upotrebite `Copy to` → `New Purchase Order`. Stavke se prenose, a vi birate dobavljača. Kada stavke potiču od više dobavljača, kopirajte po jednom za svakog i obrišite stavke koje se na njega ne odnose.

## Ponude dobavljača

Uključite `Purchase Quotes`. Koristite ih da evidentirate ponude dobavljača ili da pošaljete zahtev.

Označite `Request for quotation` da dobijete dokument u kome je navedeno šta želite, bez cena, i koji šaljete dobavljačima.

Kada dobavljač odgovori, ili izmenite zahtev, skinite oznaku sa `Request for quotation` i upišite njegove cene, ili ostavite zahtev kakav jeste i unesite njegovu ponudu kao drugu ponudu dobavljača. Drugi način čuva evidenciju o oba dokumenta.

| Status | Kada |
|---|---|
| `Active` | Otvorena |
| `Accepted` | Iz nje je kreirana narudžbenica ili ulazna faktura |
| `Cancelled` | Označili ste `Cancelled` |

## Narudžbenice

Uključite `Purchase Orders`. Kliknite na `New Purchase Order`, unesite dobavljača i stavke, pa je pošaljite dobavljaču dugmetom `Email`, `PDF` ili `Print`.

| Kolona | Značenje |
|---|---|
| `Order Amount` | Vrednost narudžbenice |
| `Invoice Amount` | Zbir ulaznih faktura povezanih sa njom |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ili `Invoiced` |
| `Qty on order` | Za stavke zaliha: ono što još nije ni fakturisano ni primljeno |
| `Status` | `Pending`, `Completed` ili `Cancelled` |

Narudžbenica za stavke zaliha povećava `Qty on order` za te stavke, pa znate da roba stiže i nećete greškom naručiti ponovo.

`Status` vam govori da li narudžbenica još traži pažnju:

- `Pending` dok bilo koja stavka zaliha na njoj nije ni fakturisana ni primljena.
- `Completed` kada je svaka stavka zaliha na njoj ili fakturisana ili primljena, šta god se desi prvo.
- `Cancelled` ako ste označili `Cancelled`.

Bilo koje od ta dva je dovoljno, jer od tog trenutka Manager prati robu za dobavljača, a ne za narudžbenicu. Roba koja je fakturisana, a još nije primljena, vidi se u koloni `Qty to receive`. Roba koja je primljena, a još nije fakturisana, vidi se u koloni `Qty awaiting invoice`. Obe su kolone na tabovima `Suppliers` i `Inventory Items`. Narudžbenica sa statusom `Completed` zato još može da čeka robu ili fakturu, i to treba tražiti tamo. Razloge za ovo pogledajte u odeljku [Zašto radi ovako](/inventory/quantities/#why-it-works-this-way).

Narudžbenica bez stavki zaliha ima status `Completed` kada zbir povezanih faktura dostigne `Order Amount`. Ako narudžbenica ima i stavke zaliha i druge redove, `Status` prati samo stavke zaliha, pa proverite i `Invoice Status`.

Stavke narudžbenice mogu da nose `Project`. Tab [Projekti](/accountants/divisions-and-projects/) prikazuje nefakturisane narudžbenice kao preuzete obaveze.

Označite `Cancelled` na narudžbenici koja neće biti izvršena.

## Prijemnice

Prijemnica evidentira da je roba fizički stigla. Sadrži količine, bez cena.

### Da li su mi potrebne prijemnice?

| Vaša situacija | Koristiti prijemnice? |
|---|---|
| Ne držite zalihe | Ne |
| Roba i faktura stižu zajedno ili približno u isto vreme | Ne. Označite `Also acts as goods receipt` na ulaznim fakturama |
| Roba stiže pre ili posle fakture i treba da znate šta još nije stiglo | Da |
| Imate više lokacija i treba da evidentirate gde je roba smeštena | Da |

::: warning Ako kupujete stavke zaliha, izaberite jedno od ta dva
Ulazna faktura za stavke zaliha čini robu vašom u Manageru, ali je ne stavlja na vašu policu. Roba čeka u koloni `Qty to receive` (naziv na ekranu kaže „primljena“, ali to je količina koja tek treba da se primi) dok se ne unese prijemnica ili dok se na fakturi ne označi `Also acts as goods receipt`.

Ako ne želite prijemnice, označite `Also acts as goods receipt` u `Form Defaults` za ulazne fakture.
:::

### Kreiranje prijemnice

Uključite `Goods Receipts`. Kopirajte iz narudžbenice ili fakture, ili kliknite na `New Goods Receipt`.

| Polje | Šta se unosi |
|---|---|
| `Date` | Kada je roba stigla |
| `Reference` | Vaš broj ili broj dobavljačeve otpremnice |
| `From` | Dobavljač |
| `To` | Lokacija zaliha na koju je roba smeštena |
| Veze sa narudžbenicom i fakturom | Narudžbenica i ulazna faktura |
| Stavke | `Item`, `Qty` |

Prijemnica povećava `Qty on hand`. Ako je dobavljač robu već fakturisao, smanjuje `Qty to receive`. Ako nije, povećava `Qty awaiting invoice`, koja se ponovo smanjuje kada unesete ulaznu fakturu. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Nepotpune isporuke

Dobavljač pošalje 80 od 100 naručenih komada.

1. Prijemnica na 80. `Qty on hand` se povećava za 80, a `Qty awaiting invoice` prikazuje 80 dok se ne unese faktura.
2. Ako fakturiše svih 100, `Qty to receive` prikazuje 20 dok ne stigne ostatak.
3. Ako fakturiše samo 80, narudžbenica prikazuje `Partially Invoiced`, a `Qty on order` prikazuje 20.
