---
title: "Ponude za kupovinu, narudžbenice i primke"
navTitle: "Narudžbenice i primke"
description: "Tražite cijene od dobavljača, naručujte i evidentirajte prijem robe odvojeno od računa."
sourceHash: "5aa6aea78fda"
---
Ova tri dokumenta prate račun nabavke. Nijedan od njih ne utiče na vaša konta.

| Dokument | Govori | Utiče na konta | Utiče na količine zaliha |
|---|---|---|---|
| Ponuda za kupovinu | „Koliko bi ovo koštalo?“ ili „Ovo je dobavljač ponudio“ | Ne | Ne |
| Narudžbenica | „Ovo naručujemo“ | Ne | `Qty on order` |
| Račun nabavke | „Dugujemo dobavljaču“ | Da | Da |
| Primka | „Roba je stigla“ | Ne | Da |

Koristite samo ono što vam treba. Firmi koja kupuje u maloprodaji i odmah plaća ne treba nijedan od njih.

## Lanac

Svaki dokument možete kopirati u sljedeći pomoću `Copy to`:

1. Ponuda za kupovinu → `New Purchase Order`
2. Narudžbenica → `New Goods Receipt` kada roba stigne
3. Narudžbenica → `New Purchase Invoice` kada stigne račun

Novi dokument je povezan s onim iz kojeg je nastao.

`Copy to` vodi i iz prodaje u nabavku. Ako robu kupujete tek kada je kupac naruči, otvorite prodajnu ponudu, prodajnu narudžbu ili prodajnu fakturu i koristite `Copy to` → `New Purchase Order`. Redovi se prenose, a vi birate dobavljača. Kada redovi dolaze od više dobavljača, kopirajte po jednom za svakog i obrišite redove koji se na njega ne odnose.

## Ponude za kupovinu

Uključite `Purchase Quotes`. Koristite ih da evidentirate ponude dobavljača ili da pošaljete upit.

Označite `Request for quotation` da dobijete dokument u kojem je navedeno šta želite, bez cijena, i koji šaljete dobavljačima.

Kada dobavljač odgovori, ili uredite upit, skinite oznaku s `Request for quotation` i upišite njegove cijene, ili ostavite upit kakav jeste i unesite njegovu ponudu kao drugu ponudu za kupovinu. Na drugi način ostaje vam evidencija o oba dokumenta.

| Stanje | Kada |
|---|---|
| `Active` | Otvorena |
| `Accepted` | Iz nje je izrađena narudžbenica ili račun nabavke |
| `Cancelled` | Označili ste `Cancelled` |

## Narudžbenice

Uključite `Purchase Orders`. Kliknite `New Purchase Order`, unesite dobavljača i redove, pa je pošaljite dobavljaču pomoću `Email`, `PDF` ili `Print`.

| Kolona | Značenje |
|---|---|
| `Order Amount` | Vrijednost narudžbe |
| `Invoice Amount` | Zbir računa nabavke koji su s njom povezani |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ili `Invoiced` |
| `Qty on order` | Za artikle zaliha: ono što još nije ni fakturisano ni primljeno |
| `Status` | `Pending`, `Completed` ili `Cancelled` |

Narudžbenica za artikle zaliha povećava `Qty on order` za te artikle, pa vidite da zalihe stižu prije nego što greškom naručite ponovo.

Kolona `Status` govori vam da li narudžbenica još traži pažnju:

- `Pending` dok ijedan artikal zaliha na njoj nije ni fakturisan ni primljen.
- `Completed` čim je svaki artikal zaliha na njoj ili fakturisan ili primljen, šta god bude prije.
- `Cancelled` ako ste označili `Cancelled`.

Dovoljno je jedno od to dvoje, jer od tada Manager robu prati za dobavljača, a ne za narudžbenicu. Roba koja je fakturisana, a još nije primljena prikazuje se u koloni `Qty to receive`. Roba koja je primljena, a još nije fakturisana prikazuje se u koloni `Qty awaiting invoice`. Obje su kolone na karticama `Suppliers` i `Inventory Items`. Zato narudžbenica sa statusom `Completed` još može čekati robu ili račun, i to treba tražiti tamo. Razloge za ovo pogledajte u [Zašto radi ovako](/inventory/quantities/#why-it-works-this-way).

Narudžbenica bez artikala zaliha ima status `Completed` čim zbir povezanih računa dostigne `Order Amount`. Ako narudžbenica ima i artikle zaliha i druge redove, `Status` prati samo artikle zaliha, pa provjerite i `Invoice Status`.

Redovi narudžbenice mogu imati `Project`. Kartica [Projekti](/accountants/divisions-and-projects/) prikazuje nefakturisane narudžbenice kao preuzete troškove.

Na narudžbi koja neće biti izvršena označite `Cancelled`.

## Primke

Primka evidentira da je roba fizički stigla. Sadrži količine, bez cijena.

### Trebaju li mi primke?

| Vaša situacija | Koristiti primke? |
|---|---|
| Ne držite zalihe | Ne |
| Roba i račun stižu zajedno ili gotovo zajedno | Ne. Na računima nabavke označite `Also acts as goods receipt` |
| Roba stiže prije ili poslije računa, a trebate znati šta još nije stiglo | Da |
| Imate više lokacija i trebate evidentirati gdje je roba otišla | Da |

::: warning Ako kupujete artikle zaliha, izaberite jedno od to dvoje
Račun nabavke za artikle zaliha čini robu vašom u Manager, ali je ne stavlja na vašu policu. Roba čeka u koloni `Qty to receive` dok se ne unese primka ili dok se na računu ne označi `Also acts as goods receipt`.

Ako ne želite primke, označite `Also acts as goods receipt` u `Form Defaults` za račune nabavke.
:::

### Izrada primke

Uključite `Goods Receipts`. Kopirajte iz narudžbenice ili računa nabavke, ili kliknite `New Goods Receipt`.

| Polje | Šta unijeti |
|---|---|
| `Date` | Kada je roba stigla |
| `Reference` | Vaš broj ili broj dostavnice dobavljača |
| `From` | Dobavljač |
| `To` | Lokacija inventara na koju je roba smještena |
| Veze s narudžbom i računom | Narudžbenica i račun nabavke |
| Redovi | `Item`, `Qty` |

Primka povećava `Qty on hand`. Ako je dobavljač robu već fakturisao, smanjuje `Qty to receive`. Ako nije, povećava `Qty awaiting invoice`, koja se ponovo smanjuje kada unesete račun nabavke. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Nepotpune isporuke

Dobavljač pošalje 80 od 100 naručenih komada.

1. Primka na 80. `Qty on hand` je veća za 80, a `Qty awaiting invoice` pokazuje 80 dok se ne unese račun.
2. Ako fakturiše svih 100, `Qty to receive` pokazuje 20 dok ostatak ne stigne.
3. Ako fakturiše samo 80, narudžbenica pokazuje `Partially Invoiced`, a `Qty on order` pokazuje 20.
