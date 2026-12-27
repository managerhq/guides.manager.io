---
title: "Ponude kupcima i porudžbine kupaca"
navTitle: "Ponude i porudžbine"
description: "Pošaljite ponudu, pretvorite je u porudžbinu, a zatim u fakturu. Čemu služi svaki dokument i šta znači njegov status."
sourceHash: "543675053929"
---
Ponude i porudžbine dolaze pre fakture. Nijedna ne utiče na vaša konta: one beleže namere, a ne prodaje. Porudžbinu kupca Manager na ekranu zove „Predračun“.

| Dokument | Šta kaže | Utiče na konta | Utiče na količine zaliha |
|---|---|---|---|
| Ponuda kupcu | „Ovoliko bi koštalo“ | Ne | Ne |
| Porudžbina kupca | „Kupac je pristao da kupi“ | Ne | Rezerviše zalihe |
| Izlazna faktura | „Kupac nam duguje“ | Da | Da |
| Otpremnica | „Roba je predata“ | Ne | Da |

Koristite samo one koji su vam potrebni. Mnoga preduzeća idu pravo na fakturu.

## Lanac dokumenata

Svaki dokument može da se pretvori u sledeći preko opcije `Copy to` na ekranu za pregled. Manager kopira kupca i redove i povezuje novi dokument sa starim.

1. Kreirajte ponudu. Pošaljite je.
2. Kupac prihvata: otvorite ponudu, `Copy to` → `New Sales Order`.
3. Spremni ste da fakturišete: otvorite porudžbinu, `Copy to` → `New Sales Invoice`.
4. Isporučujete: otvorite fakturu ili porudžbinu, `Copy to` → `New Delivery Note`.

Datumi i brojevi dokumenata se ne kopiraju, pa svaki dokument dobija svoje. Korake možete i da preskočite: ponuda može da se kopira pravo u fakturu.

## Ponude kupcima

Uključite tab `Sales Quotes`. Kliknite na `New Sales Quote`.

Obrazac je sličan fakturi, uz ove razlike:

| Polje | Značenje |
|---|---|
| `Valid for` … `Days` | Koliko dugo ponuda važi. Posle toga ponuda se prikazuje kao istekla |
| `Cancelled` | Označite da obeležite ponudu koju je kupac odbio ili koju ste vi povukli |
| `Hide total amount` | Za ponude koje navode cene po jedinici bez ukupnog zbira |

Primene mimo obične ponude cene:

- **Ponuda za nekoga ko još nije kupac.** Ostavite polje `Customer` prazno, a naziv i adresu ukucajte u polje `Billing address`. Štampaju se na uobičajenom mestu. Ako iz ponude nastane posao, tada kreirajte kupca. Dok to ne uradite, naziv se ne prenosi kada ponudu kopirate u porudžbinu ili fakturu.
- **Izbor između više opcija.** Navedite svaku opciju u posebnom redu i označite `Hide total amount`, da ponuda ne bi sabirala alternative od kojih će kupac izabrati samo jednu.
- **Profaktura, predlog ili cenovnik.** Označite `Custom title` i ukucajte naziv koji dokument treba da nosi.
- **Ažurirane cene za ponovljenu porudžbinu.** Otvorite raniju fakturu, pa `Copy to` → `New Sales Quote`.

### Status ponude

Status određuje Manager. Vi ga ne postavljate.

| Status | Kada |
|---|---|
| `Active` | Ponuda je otvorena i još važi |
| `Accepted` | Iz nje je kreirana porudžbina kupca ili izlazna faktura |
| `Expired` | Rok važenja je prošao bez porudžbine ili fakture |
| `Cancelled` | Označili ste `Cancelled` |

Ponuda dobija status `Accepted` samo preko veze sa porudžbinom ili fakturom. `Copy to` kreira tu vezu. Ako porudžbinu ili fakturu kucate sami, izaberite ponudu u njenom polju `Sales Quote`.

Ponude sa statusom `Active` i `Expired` jesu one koje čekaju odluku. Neka spisak odražava stvarno stanje: kada kupac kaže ne, označite `Cancelled` umesto da ponudu brišete, pa ćete sačuvati evidenciju o tome šta ste ponudili.

## Porudžbine kupaca

Uključite tab `Sales Orders`. Kliknite na `New Sales Order` ili kopirajte iz ponude.

Porudžbina kupca beleži da se kupac obavezao. Najkorisnija je kada između porudžbine i fakture prođe neko vreme: robu tek treba proizvesti ili nabaviti, ili se isporučuje u fazama.

### Kolone porudžbina

| Kolona | Značenje |
|---|---|
| `Order Amount` | Vrednost porudžbine |
| `Invoice Amount` | Zbir faktura povezanih sa njom |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ili `Invoiced` |
| `Qty reserved` | Za stavke zaliha: ono što još nije ni fakturisano ni isporučeno |
| `Status` | `Pending`, `Completed` ili `Cancelled` |

`Status` vam govori da li porudžbina još traži pažnju:

- `Pending` dok bilo koja stavka zaliha na njoj nije ni fakturisana ni isporučena.
- `Completed` kada je svaka stavka zaliha na njoj ili fakturisana ili isporučena, šta god se desi prvo.
- `Cancelled` ako ste označili `Cancelled`.

Bilo koje od ta dva je dovoljno, jer od tog trenutka Manager prati robu za kupca, a ne za porudžbinu. Roba koja je fakturisana, a još nije isporučena, vidi se u koloni `Qty to deliver`. Roba koja je isporučena, a još nije fakturisana, vidi se u koloni `Qty to invoice`. Obe su kolone na tabovima `Customers` i `Inventory Items`. Porudžbina sa statusom `Completed` zato još može da čeka isporuku ili fakturu, i to treba tražiti tamo. Razloge za ovo pogledajte u odeljku [Zašto radi ovako](/inventory/quantities/#why-it-works-this-way).

Porudžbina bez stavki zaliha ima status `Completed` kada zbir povezanih faktura dostigne `Order Amount`. Ako porudžbina ima i stavke zaliha i druge redove, `Status` prati samo stavke zaliha, pa proverite i `Invoice Status`.

Statusi porudžbine ne govore ništa o plaćanju: ono se prati na fakturi.

Označite `Cancelled` na porudžbini koja se neće realizovati.

### Porudžbine i zalihe

Porudžbina kupca za stavke zaliha rezerviše te stavke. `Qty reserved` za artikal raste, a `Qty available` opada, pa vidite da je roba na polici već obećana. Kada po porudžbini fakturišete ili isporučite, rezervacija se oslobađa, a roba prelazi u `Qty to deliver` ili `Qty to invoice`. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

### Fakturisanje dela porudžbine

Kopirajte porudžbinu u fakturu i uklonite ili smanjite redove koje još ne fakturišete. Porudžbina pokazuje `Partially Invoiced`. Ostatak kasnije fakturišite na isti način. Svaka faktura mora da zadrži vezu sa porudžbinom: polje `Sales Order` na fakturi.

`Invoice Status` poredi iznose, a ne redove. Porudžbina ima status `Invoiced` čim zbir povezanih faktura dostigne najmanje `Order Amount`. Ako na kraju fakturišete manje nego što je u porudžbini pisalo, na primer posle promene cene, porudžbina ostaje `Partially Invoiced` dok je ne izmenite da se iznosi slože. Faktura otkucana od početka i nepovezana sa porudžbinom uopšte se ne računa.

### Isporuka u fazama

Kopirajte porudžbinu u otpremnicu za ono što sada isporučujete. Kasnije kopirajte svaku otpremnicu u fakturu ili na kraju fakturišite porudžbinu u celini. Do tada se ono što ste isporučili vidi u koloni `Qty to invoice` kod kupca.

## Saveti

- Dajte ponudama, porudžbinama i fakturama zasebne nizove brojeva. Uključite `Automatic reference` u delu `Form Defaults` na svakom tabu.
- Ponuda koju želite da izmenite: upotrebite `Clone`, izmenite kopiju, a na originalu označite `Cancelled`.
- Ponude i porudžbine mogu da se ponavljaju. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).
