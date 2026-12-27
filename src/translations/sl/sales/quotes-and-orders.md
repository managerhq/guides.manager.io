---
title: "Prodajne ponudbe in naročila"
navTitle: "Ponudbe in naročila"
description: "Pošljite ponudbo, jo spremenite v naročilo in nato v račun. Čemu je namenjen posamezen dokument in kaj pomeni njegov status."
sourceHash: "543675053929"
---
Ponudbe in naročila pridejo pred računom. Ne ene ne druga ne vplivajo na vaše konte: beležijo namere, ne prodaje.

| Dokument | Sporoča | Vpliva na konte | Vpliva na količine zalog |
|---|---|---|---|
| Prodajna ponudba | »Toliko bi stalo« | Ne | Ne |
| Naročilo | »Stranka se je strinjala z nakupom« | Ne | Rezervira zalogo |
| Izdani račun | »Stranka nam dolguje« | Da | Da |
| Dostavnica | »Blago je bilo izročeno« | Ne | Da |

Uporabljajte samo tiste, ki jih potrebujete. Veliko podjetij začne kar z računom.

## Veriga

Vsak dokument lahko spremenite v naslednjega z ukazom `Copy to` na njegovem zaslonu za ogled. Manager prekopira stranko in vrstice ter novi dokument poveže s starim.

1. Ustvarite ponudbo. Pošljite jo.
2. Stranka ponudbo sprejme: odprite ponudbo, `Copy to` → `New Sales Order`.
3. Pripravljeni ste na zaračunavanje: odprite naročilo, `Copy to` → `New Sales Invoice`.
4. Blago odpremite: odprite račun ali naročilo, `Copy to` → `New Delivery Note`.

Datumi in številke dokumentov se ne kopirajo, zato vsak dokument dobi svoje. Korake lahko tudi preskočite: ponudbo lahko kopirate naravnost v račun.

## Prodajne ponudbe

Vklopite zavihek `Sales Quotes`. Kliknite `New Sales Quote`.

Obrazec je podoben računu, s temi razlikami:

| Polje | Pomen |
|---|---|
| `Valid for` … `Days` | Kako dolgo ponudba velja. Po tem času je ponudba prikazana kot pretečena |
| `Cancelled` | Označite pri ponudbi, ki jo je stranka zavrnila ali ste jo umaknili |
| `Hide total amount` | Za ponudbe, ki navajajo cene na enoto brez skupnega zneska |

Uporaba, ki presega navadno cenovno ponudbo:

- **Ponudba za nekoga, ki še ni stranka.** Polje `Customer` pustite prazno ter naziv in naslov vtipkajte v polje `Billing address`. Izpišeta se na običajnem mestu. Če iz ponudbe nastane posel, stranko ustvarite takrat. Dokler tega ne storite, se naziv ne prenese, ko ponudbo kopirate v naročilo ali račun.
- **Izbira med možnostmi.** Vsako možnost navedite v svoji vrstici in označite `Hide total amount`, da ponudba ne sešteva različic, med katerimi bo stranka izbrala samo eno.
- **Predračun, predlog ali cenik.** Označite `Custom title` in vtipkajte naziv, ki naj ga dokument nosi.
- **Posodobljene cene za ponovno naročilo.** Odprite prejšnji račun in izberite `Copy to` → `New Sales Quote`.

### Status ponudbe

Status določi Manager. Sami ga ne nastavljate.

| Status | Kdaj |
|---|---|
| `Active` | Ponudba je odprta in še velja |
| `Accepted` | Iz nje je bilo ustvarjeno naročilo ali izdani račun |
| `Expired` | Rok veljavnosti je potekel brez naročila ali računa |
| `Cancelled` | Označili ste `Cancelled` |

Ponudba dobi status `Accepted` samo prek povezave z naročilom ali računom. Povezavo ustvari ukaz `Copy to`. Če naročilo ali račun vtipkate sami, ponudbo izberite v njegovem polju `Sales Quote`.

Ponudbe s statusom `Active` in `Expired` so tiste, ki čakajo na odločitev. Seznam naj kaže resnično stanje: ko stranka reče ne, označite `Cancelled`, namesto da bi ponudbo zbrisali, tako da ohranite zapis o tem, kaj ste ponudili.

## Naročila

Vklopite zavihek `Sales Orders`. Kliknite `New Sales Order` ali kopirajte iz ponudbe.

Naročilo beleži, da se je stranka zavezala k nakupu. Najbolj koristno je, kadar med naročilom in računom mine nekaj časa: blago je treba izdelati ali nabaviti ali pa se dostavlja po delih.

### Stolpci naročil

| Stolpec | Pomen |
|---|---|
| `Order Amount` | Vrednost naročila |
| `Invoice Amount` | Skupni znesek računov, povezanih z naročilom |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` ali `Invoiced` |
| `Qty reserved` | Za artikle na zalogi: kar še ni niti zaračunano niti dostavljeno |
| `Status` | `Pending`, `Completed` ali `Cancelled` |

`Status` vam pove, ali naročilo še potrebuje pozornost:

- `Pending`, dokler kateri koli artikel na zalogi na njem ni niti zaračunan niti dostavljen.
- `Completed`, ko je vsak artikel na zalogi na njem bodisi zaračunan bodisi dostavljen, kar se zgodi prej.
- `Cancelled`, če ste označili `Cancelled`.

Eno od obojega je dovolj, ker Manager od takrat blago spremlja za stranko, ne za naročilo. Blago, ki je zaračunano, a še ne dostavljeno, je prikazano v stolpcu `Qty to deliver`. Blago, ki je dostavljeno, a še ne zaračunano, je prikazano v stolpcu `Qty to invoice`. Oba stolpca sta na zavihkih `Customers` in `Inventory Items`. Naročilo s statusom `Completed` ima torej lahko še dostavo ali račun, ki mora šele priti, in to poiščete tam. Razloge za to najdete v razdelku [Zakaj deluje tako](/inventory/quantities/#why-it-works-this-way).

Naročilo brez artiklov na zalogi dobi status `Completed`, ko povezani računi skupaj dosežejo `Order Amount`. Če ima naročilo artikle na zalogi in tudi druge vrstice, `Status` upošteva samo artikle na zalogi, zato preverite tudi `Invoice Status`.

Statusi naročila ne povedo ničesar o plačilu: to se spremlja na računu.

Pri naročilu, ki ne bo izvedeno, označite `Cancelled`.

### Naročila in zaloga

Naročilo za artikle na zalogi te artikle rezervira. `Qty reserved` artikla se poveča, `Qty available` pa zmanjša, tako da vidite, da je zaloga na polici že obljubljena. Ko po naročilu izdate račun ali dostavite blago, se rezervacija sprosti, blago pa se premakne v `Qty to deliver` ali `Qty to invoice`. Glejte [Količine, ki jih spremlja Manager](/inventory/quantities/).

### Zaračunavanje dela naročila

Naročilo kopirajte v račun in odstranite ali zmanjšajte vrstice, ki jih še ne zaračunavate. Naročilo pokaže status `Partially Invoiced`. Pozneje ponovite za preostanek. Vsak račun mora ohraniti povezavo z naročilom: polje `Sales Order` na računu.

`Invoice Status` primerja zneske, ne vrstic. Naročilo dobi status `Invoiced`, ko povezani računi skupaj dosežejo vsaj `Order Amount`. Če na koncu zaračunate manj, kot je bilo v naročilu, na primer po spremembi cene, naročilo ohrani status `Partially Invoiced`, dokler ga ne uredite, da se ujema. Račun, ki ste ga vnesli od začetka in ga niste povezali z naročilom, se sploh ne upošteva.

### Dostava po delih

Naročilo kopirajte v dostavnico za tisto, kar odpremljate zdaj. Pozneje vsako dostavnico kopirajte v račun ali pa na koncu zaračunajte naročilo v celoti. Do takrat je to, kar ste dostavili, prikazano v stolpcu `Qty to invoice` pri stranki.

## Nasveti

- Ponudbam, naročilom in računom dajte ločena zaporedja številk. Na vsakem zavihku v `Form Defaults` vklopite `Automatic reference`.
- Ponudba, ki jo želite popraviti: kliknite `Clone`, spremenite kopijo in na izvirniku označite `Cancelled`.
- Ponudbe in naročila se lahko ponavljajo. Glejte [Ponavljajoče se transakcije](/customize/recurring-transactions/).
