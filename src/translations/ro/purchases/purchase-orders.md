---
title: "Oferte de achiziție, comenzi și recipise de bunuri"
navTitle: "Comenzi și recipise de bunuri"
description: "Cereți prețuri furnizorilor, plasați comenzi și înregistrați sosirea bunurilor separat de factură."
sourceHash: "5aa6aea78fda"
---
Aceste trei documente însoțesc factura de achiziții. Niciunul dintre ele nu vă afectează conturile.

| Document | Spune | Afectează conturile | Afectează cantitățile din stoc |
|---|---|---|---|
| Ofertă de achiziție | „Cât ar costa asta?” sau „Iată ce a oferit furnizorul” | Nu | Nu |
| Comandă de achiziție | „Comandăm acest lucru” | Nu | `Qty on order` |
| Factură de achiziții | „Îi datorăm furnizorului” | Da | Da |
| Recipisă de bunuri | „Bunurile au sosit” | Nu | Da |

Folosiți doar ce vă trebuie. O afacere care cumpără direct de la tejghea nu are nevoie de niciunul.

## Lanțul

Fiecare poate fi copiat în următorul cu `Copy to`:

1. Ofertă de achiziție → `New Purchase Order`
2. Comandă de achiziție → `New Goods Receipt` când sosesc bunurile
3. Comandă de achiziție → `New Purchase Invoice` când sosește factura

Documentul nou este legat de cel din care provine.

`Copy to` face trecerea și de la vânzări la achiziții. Dacă cumpărați bunuri numai după ce un client le-a comandat, deschideți oferta de preț, comanda de vânzare sau factura de vânzare și folosiți `Copy to` → `New Purchase Order`. Liniile sunt preluate, iar dumneavoastră alegeți furnizorul. Când liniile provin de la mai mulți furnizori, copiați o dată pentru fiecare și ștergeți liniile care nu se aplică.

## Oferte de achiziție

Activați `Purchase Quotes`. Folosiți-le ca să înregistrați ofertele furnizorilor sau ca să trimiteți o cerere.

Bifați `Request for quotation` ca să obțineți un document care enumeră ce doriți, fără prețuri, pe care să îl trimiteți furnizorilor.

Când furnizorul răspunde, fie editați cererea, debifați `Request for quotation` și completați prețurile lui, fie lăsați cererea așa cum este și introduceți oferta lui ca a doua ofertă de achiziție. A doua cale păstrează o evidență a amândurora.

| Stare | Când |
|---|---|
| `Active` | Deschisă |
| `Accepted` | Din ea a fost creată o comandă de achiziție sau o factură de achiziții |
| `Cancelled` | Ați bifat `Cancelled` |

## Comenzi de achiziție

Activați `Purchase Orders`. Faceți clic pe `New Purchase Order`, introduceți furnizorul și liniile și trimiteți comanda furnizorului cu `Email`, `PDF` sau `Print`.

| Coloană | Semnificație |
|---|---|
| `Order Amount` | Valoarea comenzii |
| `Invoice Amount` | Totalul facturilor de achiziții legate de ea |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` sau `Invoiced` |
| `Qty on order` | Pentru articolele de stoc: ce nu a fost încă nici facturat, nici recepționat |
| `Status` | `Pending`, `Completed` sau `Cancelled` |

O comandă de achiziție pentru articole de stoc mărește `Qty on order` pentru acele articole, ceea ce vă spune că urmează să sosească stoc, înainte să comandați din nou din greșeală.

`Status` vă spune dacă comanda mai are nevoie de atenție:

- `Pending` cât timp vreun articol de stoc de pe ea nu a fost nici facturat, nici recepționat.
- `Completed` de îndată ce fiecare articol de stoc de pe ea a fost fie facturat, fie recepționat, oricare dintre ele are loc mai întâi.
- `Cancelled` dacă ați bifat `Cancelled`.

Oricare dintre ele este de ajuns, pentru că din acel moment Manager urmărește bunurile pentru furnizor, nu pentru comandă. Bunurile facturate, dar încă nerecepționate apar în `Qty to receive`. Bunurile recepționate, dar încă nefacturate apar în `Qty awaiting invoice`. Amândouă sunt coloane în taburile `Suppliers` și `Inventory Items`. Așadar, o comandă cu starea `Completed` poate avea încă bunuri sau o factură care urmează să sosească, iar acolo trebuie să le căutați. Pentru motivele din spatele acestei alegeri, vedeți [De ce funcționează așa](/inventory/quantities/#why-it-works-this-way).

O comandă fără articole de stoc are starea `Completed` de îndată ce facturile legate de ea însumează `Order Amount`. Dacă o comandă are atât articole de stoc, cât și alte linii, `Status` ține seama numai de articolele de stoc, așa că verificați și `Invoice Status`.

Liniile unei comenzi de achiziție pot avea un `Project`. Tabul [Proiecte](/accountants/divisions-and-projects/) arată comenzile de achiziție nefacturate drept costuri angajate.

Bifați `Cancelled` pe o comandă care nu va fi onorată.

## Recipise de bunuri

O recipisă de bunuri înregistrează faptul că bunurile au sosit fizic. Are cantități, dar nu are prețuri.

### Am nevoie de recipise de bunuri?

| Situația dumneavoastră | Folosiți recipise de bunuri? |
|---|---|
| Nu țineți stoc | Nu |
| Bunurile și factura sosesc împreună sau aproape împreună | Nu. Bifați `Also acts as goods receipt` pe facturile de achiziții |
| Bunurile sosesc înainte sau după factură și trebuie să știți ce nu a sosit | Da |
| Aveți mai multe locații și trebuie să înregistrați unde au ajuns bunurile | Da |

::: warning Dacă cumpărați articole de stoc, alegeți una dintre cele două
O factură de achiziții pentru articole de stoc face ca bunurile să fie ale dumneavoastră în Manager, dar nu le pune pe raft. Ele așteaptă în `Qty to receive` până când se introduce o recipisă de bunuri sau până când pe factură este bifat `Also acts as goods receipt`.

Dacă nu vreți recipise de bunuri, bifați `Also acts as goods receipt` în `Form Defaults` pentru facturile de achiziții.
:::

### Crearea unei recipise de bunuri

Activați `Goods Receipts`. Copiați din comanda de achiziție sau din factură, sau faceți clic pe `New Goods Receipt`.

| Câmp | Ce introduceți |
|---|---|
| `Date` | Când au sosit bunurile |
| `Reference` | Numărul dumneavoastră sau numărul avizului de însoțire al furnizorului |
| `From` | Furnizorul |
| `To` | Locația de stoc în care au intrat bunurile |
| Legături către comandă și factură | Comanda de achiziție și factura de achiziții |
| Linii | `Item`, `Qty` |

Ea mărește `Qty on hand`. Dacă furnizorul a facturat deja bunurile, reduce `Qty to receive`. Dacă nu, mărește `Qty awaiting invoice`, care scade din nou când introduceți factura de achiziții. Vedeți [Cantitățile pe care le urmărește Manager](/inventory/quantities/).

## Livrări incomplete

Furnizorul trimite 80 din cele 100 comandate.

1. Recipisă de bunuri pentru 80. `Qty on hand` crește cu 80, iar `Qty awaiting invoice` arată 80 până când se introduce factura.
2. Dacă facturează toate cele 100, `Qty to receive` arată 20 până sosește restul.
3. Dacă facturează numai 80, comanda arată `Partially Invoiced`, iar `Qty on order` arată 20.
