---
title: "Oferte de preț și comenzi de vânzare"
navTitle: "Oferte și comenzi"
description: "Trimiteți o ofertă, transformați-o în comandă și apoi în factură. La ce servește fiecare document și ce înseamnă starea lui."
sourceHash: "543675053929"
---
Ofertele și comenzile vin înaintea facturii. Niciuna nu vă afectează conturile: ele consemnează intenții, nu vânzări.

| Document | Ce spune | Afectează conturile | Afectează cantitățile din stoc |
|---|---|---|---|
| Ofertă de preț | „Atât ar costa” | Nu | Nu |
| Comandă de vânzare | „Clientul a acceptat să cumpere” | Nu | Rezervă stoc |
| Factură de vânzare | „Clientul ne datorează” | Da | Da |
| Notă de livrare | „Bunurile au fost predate” | Nu | Da |

Folosiți-le doar pe cele de care aveți nevoie. Multe firme trec direct la factură.

## Lanțul

Fiecare document poate fi transformat în următorul cu `Copy to` din ecranul lui de vizualizare. Manager copiază clientul și liniile și leagă documentul nou de cel vechi.

1. Creați o ofertă. Trimiteți-o.
2. Clientul acceptă: deschideți oferta, apoi `Copy to` → `New Sales Order`.
3. Sunteți gata să facturați: deschideți comanda, apoi `Copy to` → `New Sales Invoice`.
4. Expediați: deschideți factura sau comanda, apoi `Copy to` → `New Delivery Note`.

Datele și numerele de referință nu se copiază, așa că fiecare document le primește pe ale lui. Puteți și sări peste pași: o ofertă poate fi copiată direct într-o factură.

## Oferte de preț

Activați `Sales Quotes`. Faceți clic pe `New Sales Quote`.

Formularul seamănă cu cel al unei facturi, cu următoarele diferențe:

| Câmp | Semnificație |
|---|---|
| `Valid for` … `Days` | Cât timp rămâne valabilă oferta. După aceea oferta apare ca expirată |
| `Cancelled` | Bifați pentru a marca o ofertă pe care clientul a refuzat-o sau pe care ați retras-o |
| `Hide total amount` | Pentru oferte care prezintă prețuri unitare fără un total general |

Alte întrebuințări, dincolo de o simplă ofertă de preț:

- **O ofertă pentru cineva care nu este încă client.** Lăsați `Customer` necompletat și scrieți numele și adresa la `Billing address`. Ele se tipăresc în locul obișnuit. Dacă oferta se transformă în afacere, creați clientul atunci. Până nu faceți asta, numele nu este preluat când copiați oferta într-o comandă sau într-o factură.
- **Mai multe variante la alegere.** Treceți fiecare variantă pe linia ei și bifați `Hide total amount`, pentru ca oferta să nu adune alternative din care clientul va alege doar una.
- **O factură proformă, o propunere sau o listă de prețuri.** Bifați `Custom title` și scrieți numele pe care trebuie să îl poarte documentul.
- **Prețuri actualizate pentru o comandă repetată.** Deschideți factura anterioară, apoi `Copy to` → `New Sales Quote`.

### Starea ofertei

Manager stabilește singur starea. Nu o setați dumneavoastră.

| Stare | Când |
|---|---|
| `Active` | Oferta este deschisă și în perioada de valabilitate |
| `Accepted` | Din ea a fost creată o comandă de vânzare sau o factură de vânzare |
| `Expired` | Perioada de valabilitate a trecut fără nicio comandă sau factură |
| `Cancelled` | Ați bifat `Cancelled` |

O ofertă capătă starea `Accepted` numai prin legătura ei cu o comandă sau cu o factură. `Copy to` creează legătura. Dacă scrieți singur comanda sau factura, alegeți oferta în câmpul `Sales Quote` al acesteia.

Ofertele cu starea `Active` și `Expired` sunt cele care așteaptă o decizie. Păstrați lista corectă: când un client spune nu, bifați `Cancelled` în loc să ștergeți oferta, ca să vă rămână evidența a ceea ce ați oferit.

## Comenzi de vânzare

Activați `Sales Orders`. Faceți clic pe `New Sales Order` sau copiați dintr-o ofertă.

O comandă de vânzare consemnează faptul că clientul s-a angajat. Este cea mai utilă atunci când între comandă și factură trece un timp: bunuri care trebuie fabricate sau cumpărate ori livrare în etape.

### Coloanele comenzilor

| Coloană | Semnificație |
|---|---|
| `Order Amount` | Valoarea comenzii |
| `Invoice Amount` | Totalul facturilor legate de ea |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` sau `Invoiced` |
| `Qty reserved` | Pentru articolele de stoc: ce nu a fost încă nici facturat, nici livrat |
| `Status` | `Pending`, `Completed` sau `Cancelled` |

`Status` vă spune dacă comanda mai are nevoie de atenție:

- `Pending` cât timp vreun articol de stoc de pe ea nu a fost nici facturat, nici livrat.
- `Completed` de îndată ce fiecare articol de stoc de pe ea a fost fie facturat, fie livrat, oricare dintre ele are loc mai întâi.
- `Cancelled` dacă ați bifat `Cancelled`.

Oricare dintre ele este de ajuns, pentru că din acel moment Manager urmărește bunurile pentru client, nu pentru comandă. Bunurile facturate, dar încă nelivrate apar în `Qty to deliver`. Bunurile livrate, dar încă nefacturate apar în `Qty to invoice` (cantitatea de facturat). Amândouă sunt coloane în taburile `Customers` și `Inventory Items`. Așadar, o comandă cu starea `Completed` poate avea încă o livrare sau o factură care urmează, iar acolo trebuie să o căutați. Pentru motivele din spatele acestei alegeri, vedeți [De ce funcționează așa](/inventory/quantities/#why-it-works-this-way).

O comandă fără articole de stoc are starea `Completed` de îndată ce facturile legate de ea însumează `Order Amount`. Dacă o comandă are atât articole de stoc, cât și alte linii, `Status` ține seama numai de articolele de stoc, așa că verificați și `Invoice Status`.

Stările comenzii nu spun nimic despre plată: aceasta se urmărește pe factură.

Bifați `Cancelled` pe o comandă care nu va mai fi dusă la capăt.

### Comenzile și stocul

O comandă de vânzare pentru articole de stoc le rezervă. `Qty reserved` a articolului crește, iar `Qty available` scade, astfel încât vedeți că stocul de pe raft este deja promis. Când facturați sau livrați pe baza comenzii, rezervarea se eliberează, iar bunurile trec în `Qty to deliver` sau `Qty to invoice`. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

### Facturarea unei părți dintr-o comandă

Copiați comanda într-o factură și eliminați sau reduceți liniile pe care nu le facturați încă. Comanda arată `Partially Invoiced`. Repetați mai târziu pentru rest. Fiecare factură trebuie să își păstreze legătura cu comanda: câmpul `Sales Order` de pe factură.

`Invoice Status` compară sume, nu linii. Comanda are starea `Invoiced` de îndată ce facturile legate de ea însumează cel puțin `Order Amount`. Dacă ajungeți să facturați mai puțin decât prevedea comanda, de exemplu după o schimbare de preț, comanda rămâne `Partially Invoiced` până când o editați ca să corespundă. O factură scrisă de la zero și nelegată de comandă nu este luată deloc în calcul.

### Livrarea în etape

Copiați comanda într-o notă de livrare pentru ceea ce expediați acum. Mai târziu copiați fiecare notă de livrare într-o factură sau facturați la sfârșit comanda în întregime. Până atunci, ceea ce ați livrat apare în `Qty to invoice` a clientului.

## Sfaturi

- Dați ofertelor, comenzilor și facturilor serii de numere proprii. Activați `Automatic reference` în `Form Defaults` din fiecare tab.
- O ofertă pe care vreți să o revizuiți: folosiți `Clone`, modificați copia și bifați `Cancelled` pe original.
- Ofertele și comenzile pot fi recurente. Vedeți [Tranzacții recurente](/customize/recurring-transactions/).
