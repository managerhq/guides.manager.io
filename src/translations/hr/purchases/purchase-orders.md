---
title: "Ponude za kupnju, narudžbe i primke"
navTitle: "Narudžbe i primke"
description: "Zatražite cijene od dobavljača, naručite robu i evidentirajte njezin dolazak odvojeno od računa."
sourceHash: "5aa6aea78fda"
---
Ova tri dokumenta prate ulazni račun. Nijedan od njih ne utječe na vaša konta.

| Dokument | Kaže | Utječe na konta | Utječe na količine zaliha |
|---|---|---|---|
| Ponuda za kupnju | „Koliko bi ovo stajalo?” ili „Ovo je dobavljač ponudio” | Ne | Ne |
| Narudžba dobavljaču | „Ovo naručujemo” | Ne | `Qty on order` |
| Ulazni račun | „Dugujemo dobavljaču” | Da | Da |
| Primka | „Roba je stigla” | Ne | Da |

Koristite samo ono što vam treba. Tvrtki koja kupuje u trgovini i plaća odmah ne treba nijedan od njih.

## Lanac

Svaki se dokument može kopirati u sljedeći pomoću opcije `Copy to`:

1. Ponuda za kupnju → `New Purchase Order`
2. Narudžba dobavljaču → `New Goods Receipt` kad roba stigne
3. Narudžba dobavljaču → `New Purchase Invoice` kad stigne račun

Novi dokument povezan je s onim iz kojeg je nastao.

Opcija `Copy to` vodi i iz prodaje u nabavu. Ako robu kupujete tek kad je kupac naruči, otvorite ponudu, narudžbu kupca ili izlazni račun i upotrijebite `Copy to` → `New Purchase Order`. Retci se prenose, a vi odabirete dobavljača. Kad retci dolaze od više dobavljača, kopirajte jednom za svakog i izbrišite retke koji se na njega ne odnose.

## Ponude za kupnju

Uključite karticu `Purchase Quotes`. Koristite ih za evidentiranje ponuda dobavljača ili za slanje upita.

Označite `Request for quotation` da biste dobili dokument u kojem je navedeno što želite, bez cijena, i koji možete poslati dobavljačima.

Kad dobavljač odgovori, uredite upit, uklonite oznaku s polja `Request for quotation` i upišite njegove cijene, ili ostavite upit kakav jest, a njegovu ponudu unesite kao drugu ponudu za kupnju. Na drugi način ostaje trag o jednom i drugom.

| Status | Kada |
|---|---|
| `Active` | Otvorena |
| `Accepted` | Iz nje je izrađena narudžba dobavljaču ili ulazni račun |
| `Cancelled` | Označili ste `Cancelled` |

## Narudžbe dobavljačima

Uključite karticu `Purchase Orders`. Kliknite `New Purchase Order`, unesite dobavljača i retke te narudžbu pošaljite dobavljaču pomoću opcija `Email`, `PDF` ili `Print`.

| Stupac | Značenje |
|---|---|
| `Order Amount` | Vrijednost narudžbe |
| `Invoice Amount` | Zbroj ulaznih računa povezanih s njom |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ili `Invoiced` |
| `Qty on order` | Za artikle: ono što još nije ni fakturirano ni zaprimljeno |
| `Status` | `Pending`, `Completed` ili `Cancelled` |

Narudžba dobavljaču za artikle povećava `Qty on order` tih artikala, pa znate da zalihe stižu i nećete zabunom naručiti ponovno.

`Status` pokazuje treba li narudžbi još posvetiti pozornost:

- `Pending` dok ijedan artikl na njoj nije ni fakturiran ni zaprimljen.
- `Completed` čim je svaki artikl na njoj ili fakturiran ili zaprimljen, ovisno o tome što se dogodi prije.
- `Cancelled` ako ste označili `Cancelled`.

Dovoljno je jedno od toga dvoga jer Manager otada robu prati za dobavljača, a ne za narudžbu. Roba koja je fakturirana, a još nije zaprimljena vidi se u stupcu `Qty to receive`. Roba koja je zaprimljena, a još nije fakturirana vidi se u stupcu `Qty awaiting invoice`. Oba su stupca na karticama `Suppliers` i `Inventory Items`. Narudžba sa statusom `Completed` zato još može čekati robu ili račun, i to treba tražiti ondje. Razloge za to potražite u odjeljku [Zašto to radi ovako](/inventory/quantities/#why-it-works-this-way).

Narudžba bez artikala dobiva status `Completed` kada zbroj povezanih računa dosegne `Order Amount`. Ako narudžba ima i artikle i druge retke, `Status` prati samo artikle, pa provjerite i `Invoice Status`.

Retci narudžbe dobavljaču mogu imati polje `Project`. Kartica [Projekti](/accountants/divisions-and-projects/) prikazuje nefakturirane narudžbe dobavljačima kao preuzete obveze.

Na narudžbi koja neće biti izvršena označite `Cancelled`.

## Primke

Primka bilježi da je roba fizički stigla. Sadrži količine, a ne cijene.

### Trebaju li mi primke?

| Vaša situacija | Koristiti primke? |
|---|---|
| Nemate zaliha | Ne |
| Roba i račun stižu zajedno ili gotovo zajedno | Ne. Na ulaznim računima označite `Also acts as goods receipt` |
| Roba stiže prije ili poslije računa, a vi morate znati što još nije stiglo | Da |
| Imate više skladišta i morate evidentirati kamo je roba otišla | Da |

::: warning Ako kupujete artikle, odaberite jedno od toga dvoga
Ulaznim računom za artikle roba u Manageru postaje vaša, ali se time ne stavlja na vašu policu. Ona čeka u stupcu `Qty to receive` dok se ne unese primka ili dok se na računu ne označi `Also acts as goods receipt`.

Ako ne želite primke, označite `Also acts as goods receipt` u `Form Defaults` za ulazne račune.
:::

### Izrada primke

Uključite karticu `Goods Receipts`. Kopirajte iz narudžbe dobavljaču ili ulaznog računa, ili kliknite `New Goods Receipt`.

| Polje | Što unijeti |
|---|---|
| `Date` | Kad je roba stigla |
| `Reference` | Vaš broj ili broj dobavljačeve otpremnice |
| `From` | Dobavljač |
| `To` | Robno skladište u koje je roba otišla |
| Poveznice na narudžbu i račun | Narudžba dobavljaču i ulazni račun |
| Retci | `Item`, `Qty` |

Primka povećava `Qty on hand`. Ako je dobavljač robu već fakturirao, smanjuje `Qty to receive`. Ako nije, povećava `Qty awaiting invoice`, koja se ponovno smanjuje kada unesete ulazni račun. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

## Nepotpune isporuke

Dobavljač pošalje 80 od 100 naručenih komada.

1. Primka na 80 komada. `Qty on hand` veća je za 80, a `Qty awaiting invoice` pokazuje 80 dok se ne unese račun.
2. Ako fakturira svih 100, `Qty to receive` pokazuje 20 dok ne stigne ostatak.
3. Ako fakturira samo 80, narudžba pokazuje `Partially Invoiced`, a `Qty on order` pokazuje 20.
