---
title: "Prodajne ponude i prodajne narudžbe"
navTitle: "Ponude i narudžbe"
description: "Pošaljite ponudu, pretvorite je u narudžbu, a zatim u fakturu. Čemu služi svaki dokument i šta znači njegov status."
sourceHash: "a3e31f9e1ec4"
---
Ponude i narudžbe dolaze prije fakture. Nijedna od njih ne utiče na vaše knjige: one bilježe namjere, a ne prodaje.

| Dokument | Šta kaže | Utiče na knjige | Utiče na količine na zalihi |
|---|---|---|---|
| Prodajna ponuda | „Ovoliko bi koštalo“ | Ne | Ne |
| Prodajna narudžba (na ekranu „Narudžbenica“) | „Kupac je pristao da kupi“ | Ne | Rezerviše zalihu |
| Prodajna faktura | „Kupac nam duguje“ | Da | Da |
| Dostavnica | „Roba je predata“ | Ne | Da |

Koristite samo one koji vam trebaju. Mnoge firme idu pravo na fakturu.

## Lanac dokumenata

Svaki dokument može se pretvoriti u sljedeći pomoću opcije `Copy to` na ekranu za pregled. Manager kopira kupca i redove i povezuje novi dokument sa starim.

1. Kreirajte ponudu. Pošaljite je.
2. Kupac prihvata: otvorite ponudu, pa `Copy to` → `New Sales Order`.
3. Spremni ste za fakturisanje: otvorite narudžbu, pa `Copy to` → `New Sales Invoice`.
4. Otpremate robu: otvorite fakturu ili narudžbu, pa `Copy to` → `New Delivery Note`.

Datumi i referentni brojevi se ne kopiraju, pa svaki dokument dobija svoje. Korake možete i preskakati: ponuda se može kopirati direktno u fakturu.

## Prodajne ponude

Uključite karticu `Sales Quotes`. Kliknite na `New Sales Quote`.

Obrazac je sličan fakturi, uz ove razlike:

| Polje | Značenje |
|---|---|
| `Valid for` … `Days` | Koliko dugo ponuda važi. Nakon toga ponuda se prikazuje kao istekla |
| `Cancelled` | Označite da obilježite ponudu koju je kupac odbio ili koju ste vi povukli |
| `Hide total amount` | Za ponude koje navode cijene po jedinici bez ukupnog zbira |

Primjene izvan obične ponude cijene:

- **Ponuda za nekoga ko još nije kupac.** Ostavite polje `Customer` prazno, a naziv i adresu upišite u polje `Billing address`. Ispisuju se na uobičajenom mjestu. Ako iz ponude nastane posao, tada kreirajte kupca. Dok to ne uradite, naziv se ne prenosi kada ponudu kopirate u narudžbu ili fakturu.
- **Izbor između više opcija.** Svaku opciju navedite u zasebnom redu i označite `Hide total amount`, tako da ponuda ne sabira alternative od kojih će kupac odabrati samo jednu.
- **Predračun, prijedlog ili cjenovnik.** Označite `Custom title` i upišite naziv koji dokument treba nositi.
- **Ažurirane cijene za ponovljenu narudžbu.** Otvorite raniju fakturu, pa `Copy to` → `New Sales Quote`.

### Status ponude

Status određuje Manager. Vi ga ne postavljate.

| Status | Kada |
|---|---|
| `Active` | Ponuda je otvorena i još važi |
| `Accepted` | Iz nje je kreirana prodajna narudžba ili prodajna faktura |
| `Expired` | Rok važenja je prošao, a nema ni narudžbe ni fakture |
| `Cancelled` | Označili ste `Cancelled` |

Ponuda dobija status `Accepted` samo preko veze s narudžbom ili fakturom. Tu vezu kreira `Copy to`. Ako narudžbu ili fakturu unosite sami, odaberite ponudu u njenom polju `Sales Quote`.

Ponude sa statusom `Active` i `Expired` su one koje čekaju odluku. Neka lista odražava stvarno stanje: kada kupac kaže ne, označite `Cancelled` umjesto da ponudu izbrišete, tako da sačuvate evidenciju o tome šta ste ponudili.

## Prodajne narudžbe

Uključite karticu `Sales Orders`. Kliknite na `New Sales Order` ili kopirajte iz ponude.

Prodajna narudžba bilježi da se kupac obavezao. Najkorisnija je kada između narudžbe i fakture prođe neko vrijeme: robu treba proizvesti ili nabaviti, ili se isporučuje u fazama.

### Kolone narudžbi

| Kolona | Značenje |
|---|---|
| `Order Amount` | Vrijednost narudžbe |
| `Invoice Amount` | Zbir faktura povezanih s njom |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ili `Invoiced` |
| `Delivery Status` | Za narudžbe s artiklima na zalihi: `Pending` dok se sve ne fakturiše ili ne isporuči, zatim `Delivered` |

Narudžba je završena kada ima statuse `Invoiced` i `Delivered`. Statusi narudžbe ne govore ništa o plaćanju: ono se prati na fakturi.

Na narudžbi koja se neće realizovati označite `Cancelled`.

### Narudžbe i zaliha

Prodajna narudžba za artikle na zalihi rezerviše te artikle. `Qty reserved` za artikal raste, a `Qty available` (količina slobodna za prodaju) pada, pa vidite da je zaliha na polici već obećana. Kada po narudžbi fakturišete ili isporučite, rezervacija se oslobađa. Pogledajte [Količine koje Manager prati](/inventory/quantities/).

### Fakturisanje dijela narudžbe

Kopirajte narudžbu u fakturu i uklonite ili smanjite redove koje još ne fakturišete. Narudžba prikazuje `Partially Invoiced`. Kasnije ponovite isto za ostatak. Svaka faktura mora zadržati vezu s narudžbom: polje `Sales Order` na fakturi.

`Invoice Status` poredi iznose, a ne redove. Narudžba ima status `Invoiced` čim zbir povezanih faktura dostigne najmanje `Order Amount`. Ako na kraju fakturišete manje nego što je stajalo u narudžbi, na primjer nakon promjene cijene, narudžba ostaje `Partially Invoiced` dok je ne uredite tako da se iznosi poklope. Faktura koja je unesena od početka i nije povezana s narudžbom uopšte se ne računa.

### Isporuka u fazama

Kopirajte narudžbu u dostavnicu za ono što otpremate sada. Kasnije svaku dostavnicu kopirajte u fakturu ili na kraju fakturišite narudžbu u cjelini.

## Savjeti

- Dajte ponudama, narudžbama i fakturama vlastite nizove brojeva. Uključite `Automatic reference` u `Form Defaults` u svakoj kartici.
- Ponuda koju želite izmijeniti: upotrijebite `Clone`, izmijenite kopiju, a na originalu označite `Cancelled`.
- Ponude i narudžbe mogu se ponavljati. Pogledajte [Ponavljajuće transakcije](/customize/recurring-transactions/).
