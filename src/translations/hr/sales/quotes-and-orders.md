---
title: "Ponude i narudžbe kupaca"
navTitle: "Ponude i narudžbe"
description: "Pošaljite ponudu, pretvorite je u narudžbu, a zatim u račun. Čemu služi koji dokument i što znači njegov status."
sourceHash: "543675053929"
---
Ponude i narudžbe dolaze prije računa. Ni jedne ni druge ne utječu na vaše knjigovodstvo: bilježe namjere, a ne prodaju.

| Dokument | Kaže | Utječe na knjigovodstvo | Utječe na količine zaliha |
|---|---|---|---|
| Ponuda | „Ovoliko bi to stajalo” | Ne | Ne |
| Narudžba kupca | „Kupac je pristao kupiti” | Ne | Rezervira zalihu |
| Izlazni račun | „Kupac nam duguje” | Da | Da |
| Otpremnica | „Roba je predana” | Ne | Da |

Koristite samo one koji vam trebaju. Mnoge tvrtke odmah izdaju račun.

## Lanac dokumenata

Svaki se dokument može pretvoriti u sljedeći naredbom `Copy to` na zaslonu njegova pregleda. Manager kopira kupca i retke te povezuje novi dokument sa starim.

1. Izradite ponudu. Pošaljite je.
2. Kupac prihvaća: otvorite ponudu, `Copy to` → `New Sales Order`.
3. Spremni ste za fakturiranje: otvorite narudžbu, `Copy to` → `New Sales Invoice`.
4. Isporučujete: otvorite račun ili narudžbu, `Copy to` → `New Delivery Note`.

Datumi i brojevi dokumenata ne kopiraju se, pa svaki dokument dobiva vlastite. Korake možete i preskakati: ponuda se može kopirati izravno u račun.

## Ponude

Uključite `Sales Quotes`. Kliknite `New Sales Quote`.

Obrazac je nalik računu, uz ove razlike:

| Polje | Značenje |
|---|---|
| `Valid for` … `Days` | Koliko dugo ponuda vrijedi. Nakon toga ponuda se prikazuje kao istekla |
| `Cancelled` | Označite kako biste obilježili ponudu koju je kupac odbio ili ste je vi povukli |
| `Hide total amount` | Za ponude koje navode jedinične cijene bez ukupnog zbroja |

Primjene izvan obične ponude cijene:

- **Ponuda za nekoga tko još nije kupac.** Ostavite polje `Customer` prazno, a naziv i adresu upišite u `Billing address`. Ispisuju se na uobičajenom mjestu. Ako iz ponude nastane posao, tada izradite kupca. Dok to ne učinite, naziv se ne prenosi kada ponudu kopirate u narudžbu ili račun.
- **Izbor među opcijama.** Navedite svaku opciju u zasebnoj stavci i označite `Hide total amount`, kako ponuda ne bi zbrajala alternative od kojih će kupac odabrati samo jednu.
- **Predračun, prijedlog ili cjenik.** Označite `Custom title` i upišite naziv koji dokument treba nositi.
- **Ažurirane cijene za ponovljenu narudžbu.** Otvorite raniji račun pa `Copy to` → `New Sales Quote`.

### Status ponude

Status određuje Manager. Ne postavljate ga vi.

| Status | Kada |
|---|---|
| `Active` | Ponuda je otvorena i još vrijedi |
| `Accepted` | Iz nje je izrađena narudžba kupca ili izlazni račun |
| `Expired` | Rok valjanosti je prošao bez narudžbe ili računa |
| `Cancelled` | Označili ste `Cancelled` |

Ponuda dobiva status `Accepted` samo putem veze s narudžbom ili računom. Vezu stvara `Copy to`. Ako narudžbu ili račun unosite sami, odaberite ponudu u polju `Sales Quote` tog dokumenta.

Ponude sa statusom `Active` i `Expired` one su koje čekaju odluku. Neka popis odražava stvarno stanje: kada kupac kaže ne, označite `Cancelled` umjesto da ponudu izbrišete, tako da sačuvate zapis o onome što ste ponudili.

## Narudžbe kupaca

Uključite `Sales Orders`. Kliknite `New Sales Order` ili kopirajte iz ponude.

Narudžba kupca bilježi da se kupac obvezao. Najkorisnija je kada između narudžbe i računa prođe neko vrijeme: robu treba proizvesti ili nabaviti, ili se isporučuje u dijelovima.

### Stupci narudžbe

| Stupac | Značenje |
|---|---|
| `Order Amount` | Vrijednost narudžbe |
| `Invoice Amount` | Zbroj računa povezanih s njom |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ili `Invoiced` |
| `Qty reserved` | Za artikle: ono što još nije ni fakturirano ni isporučeno |
| `Status` | `Pending`, `Completed` ili `Cancelled` |

`Status` pokazuje treba li narudžbi još posvetiti pozornost:

- `Pending` dok ijedan artikl na njoj nije ni fakturiran ni isporučen.
- `Completed` čim je svaki artikl na njoj ili fakturiran ili isporučen, ovisno o tome što se dogodi prije.
- `Cancelled` ako ste označili `Cancelled`.

Dovoljno je jedno od toga dvoga jer Manager otada robu prati za kupca, a ne za narudžbu. Roba koja je fakturirana, a još nije isporučena vidi se u stupcu `Qty to deliver`. Roba koja je isporučena, a još nije fakturirana vidi se u stupcu `Qty to invoice`. Oba su stupca na karticama `Customers` i `Inventory Items`. Narudžba sa statusom `Completed` zato još može čekati isporuku ili račun, i to treba tražiti ondje. Razloge za to potražite u odjeljku [Zašto to radi ovako](/inventory/quantities/#why-it-works-this-way).

Narudžba bez artikala dobiva status `Completed` kada zbroj povezanih računa dosegne `Order Amount`. Ako narudžba ima i artikle i druge retke, `Status` prati samo artikle, pa provjerite i `Invoice Status`.

Statusi narudžbe ne govore ništa o plaćanju: ono se prati na računu.

Na narudžbi koja se neće realizirati označite `Cancelled`.

### Narudžbe i zalihe

Narudžba kupca za artikle rezervira te artikle. `Qty reserved` za artikl raste, a `Qty available` pada, pa vidite da je zaliha na polici već obećana. Kada po narudžbi izdate račun ili isporučite robu, rezervacija se oslobađa, a roba prelazi u stupac `Qty to deliver` ili `Qty to invoice`. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

### Fakturiranje dijela narudžbe

Kopirajte narudžbu u račun i uklonite ili smanjite retke koje još ne fakturirate. Narudžba prikazuje `Partially Invoiced`. Kasnije ponovite postupak za ostatak. Svaki račun mora zadržati vezu s narudžbom: polje `Sales Order` na računu.

`Invoice Status` uspoređuje iznose, a ne retke. Narudžba dobiva status `Invoiced` kada zbroj povezanih računa dosegne najmanje `Order Amount`. Ako na kraju fakturirate manje nego što je u narudžbi stajalo, primjerice nakon promjene cijene, narudžba ostaje `Partially Invoiced` dok je ne uredite tako da se iznosi podudaraju. Račun unesen od početka i nepovezan s narudžbom uopće se ne računa.

### Isporuka u dijelovima

Kopirajte narudžbu u otpremnicu za ono što sada isporučujete. Kasnije kopirajte svaku otpremnicu u račun ili na kraju fakturirajte narudžbu u cijelosti. Dotad se ono što ste isporučili vidi u stupcu `Qty to invoice` kod kupca.

## Savjeti

- Ponudama, narudžbama i računima dajte vlastite nizove brojeva. Uključite `Automatic reference` u `Form Defaults` na svakoj kartici.
- Ponuda koju želite izmijeniti: kliknite `Clone`, izmijenite kopiju, a na izvornoj ponudi označite `Cancelled`.
- Ponude i narudžbe mogu se ponavljati. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).
