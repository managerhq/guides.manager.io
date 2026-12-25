---
title: "Količine koje Manager prati"
navTitle: "Vrste količina"
description: "Količina na raspolaganju, Količina na zalihama, Količina za dostavu, Količina za primku, Količina rezervirana i ostale. Što koja znači, što je mijenja i simulator na kojem to možete isprobati."
sourceHash: "7a78d14c9cc2"
---
Većina sustava za zalihe vodi jedan broj po artiklu: koliko ga ima. Manager ih vodi nekoliko, jer pitanje „koliko imamo?” ima više od jednog točnog odgovora.

Zamislite da ste jučer kupcu fakturirali 10 stolica, a stolice su još u vašem skladištu i čekaju dostavnu službu. Koliko stolica imate? Deset ih ondje stoji. Nijedna nije vaša. Manager prikazuje obje činjenice.

## Dva pitanja

**Čije je?** Vlasništvo se mijenja **računima**. Ulaznim računom roba postaje vaša. Izlaznim računom postaje kupčeva. Vlasništvo je ono što je važno za vaša konta: vrijednost zaliha u bilanci vrijednost je onoga što je u vašem vlasništvu.

**Gdje je?** Mjesto se mijenja **primkama i otpremnicama**. Primka stavlja robu na vašu policu. Otpremnica je s nje skida. Ti dokumenti ne nose novac i nikada ne diraju vaša konta.

Razlika između ta dva pitanja daje još dva broja: robu koja je vaša, a nije stigla, i robu koja je na vašoj polici, a više nije vaša.

## Stupci s količinama

Na kartici `Inventory Items` kliknite `Edit columns` da biste ih prikazali.

| Stupac | Značenje | Kako se izračunava |
|---|---|---|
| `Qty on hand` | Fizički se nalazi kod vas | Primljena roba umanjena za otpremljenu robu |
| `Qty to receive` | Dobili ste račun, ali roba nije stigla | Ulazni računi umanjeni za primke |
| `Qty to deliver` | Izdali ste račun, ali robu niste predali | Izlazni računi umanjeni za otpremnice |
| `Qty owned` | Ono što je u vašem vlasništvu | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Obećano u narudžbama kupaca koje još nisu fakturirane ni otpremljene | Iz narudžbi kupaca |
| `Qty available` | Ono što još možete obećati novom kupcu | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | U narudžbama dobavljačima koje još nisu fakturirane ni zaprimljene | Iz narudžbi dobavljačima |
| `Qty to be available` | Ono što ćete moći prodati kada stigne sve što je na putu | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Razina zaliha koju želite održavati | Točka ponovne narudžbe upisana na artiklu |
| `Qty to order` | Koliko treba kupiti da biste se vratili na željenu razinu | `Qty desired` − `Qty to be available`, kada je to više od nule |

Ono što treba zapamtiti:

**Količina na zalihama = Količina na raspolaganju + Količina za primku − Količina za dostavu**

## Isprobajte

Unosite dokumente za jedan artikl i pratite brojeve.

Primjer počinje s četiri dokumenta i četiri količine koje su najvažnije. Kliknite ulazni račun, primku, izlazni račun i otpremnicu, a zatim ih isprobajte drugim redoslijedom: otpremite prije nego što fakturirate ili fakturirajte prije nego što roba stigne.

Kada vam to bude jasno, gumbom „+ Dodaj” na vrhu primjera uvedite račune koji robu pomiču u jednom koraku, zatim narudžbe pa ponovno naručivanje.

<div data-widget="inventory-qty"></div>

## Što koji dokument mijenja

`q` je količina u retku. Crtica znači da nema promjene.

| Dokument | Na zalihama | Na raspolaganju | Za primku | Za dostavu | Rezervirano | Na narudžbi |
|---|---|---|---|---|---|---|
| Narudžba dobavljaču | – | – | – | – | – | +q |
| Ulazni račun | +q | – | +q | – | – | −q ako je povezan s narudžbom |
| Ulazni račun s oznakom `Also acts as goods receipt` | +q | +q | – | – | – | −q ako je povezan |
| Primka | – | +q | −q | – | – | −q ako je povezana i još nije fakturirano |
| Knjižna nota dobavljaču (povrat dobavljaču) | −q | – | −q | – | – | – |
| Knjižna nota dobavljaču s oznakom `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Narudžba kupca | – | – | – | – | +q | – |
| Izlazni račun | −q | – | – | +q | −q ako je povezan s narudžbom | – |
| Izlazni račun s oznakom `Also acts as delivery note` | −q | −q | – | – | −q ako je povezan | – |
| Otpremnica | – | −q | – | −q | −q ako je povezana i još nije fakturirano | – |
| Odobrenje (povrat od kupca) | +q | – | – | −q | – | – |
| Odobrenje s oznakom `Also acts as delivery note` | +q | +q | – | – | – | – |
| Uplatnica s artiklom u retku (prodaja za gotovinu) | −q | −q | – | – | – | – |
| Isplatnica ili potraživanje za troškove s artiklom (kupnja za gotovinu) | +q | +q | – | – | – | – |
| Otpis trgovačke robe | −q | −q | – | – | – | – |
| Međuskladišnica | – | −q u jednom skladištu, +q u drugom | – | – | – | – |
| Radni nalog | Gotov artikl +, materijali − | Isto | – | – | – | – |

Prodaja i kupnja za gotovinu pomiču robu odmah: nema faze „za dostavu” kada kupac izađe s robom.

### Kako se narudžbe oslobađaju

Redak narudžbe prestaje se računati kao rezerviran, odnosno kao naručen, čim je **ili** fakturiran **ili** otpremljen, ovisno o tome što se dogodi prije. Otada se količina prati u stupcu `Qty to deliver` ili `Qty to receive`, ili je jednostavno više nema.

Da bi to radilo, račun ili otpremnica moraju biti povezani s narudžbom. Povezani su kada ih izradite iz narudžbe gumbom `Copy to` ili kada narudžbu odaberete na njihovu obrascu.

## Potvrdni okvir koji odlučuje o svemu

Na izlaznom računu: `Also acts as delivery note`.
Na ulaznom računu: `Also acts as goods receipt`.

| | Okvir označen | Okvir nije označen |
|---|---|---|
| Izlazni račun | Roba odmah izlazi iz stupca `Qty on hand` | Roba ostaje na raspolaganju i prikazuje se u stupcu `Qty to deliver` dok ne unesete otpremnicu |
| Ulazni račun | Roba se odmah dodaje u stupac `Qty on hand` | Roba se prikazuje u stupcu `Qty to receive` dok ne unesete primku |

To je izbor na svakom pojedinom dokumentu, a ne postavka tvrtke ili artikla. Manager ne gleda jesu li kartice `Delivery Notes` i `Goods Receipts` uključene.

::: warning Najčešća pogreška sa zalihama
Ako okvir nikada ne označite i nikada ne unosite otpremnice ni primke, stupac `Qty on hand` ostaje na početnoj vrijednosti, dok stupci `Qty to deliver` i `Qty to receive` rastu bez ograničenja. Stupac `Qty owned` i dalje je točan.

Odlučite kako radite, a zatim to namjestite u postavci `Form Defaults`:

- **Roba se kreće s računom:** označite oba okvira u postavci `Form Defaults` za izlazne i ulazne račune.
- **Roba se kreće zasebno:** okvire ostavite neoznačene i koristite kartice `Delivery Notes` i `Goods Receipts`.
:::

## Razrađeni primjer

Prodajete stolice. Na zalihama nema ničega.

| Korak | Dokument | Na raspolaganju | Za primku | Za dostavu | Na zalihama | Rezervirano | Na narudžbi |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Narudžba dobavljaču za 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Ulazni račun za 20, povezan s narudžbom | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Primka za 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Narudžba kupca za 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Izlazni račun za 8, povezan s narudžbom | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Otpremnica za 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Nakon 4. koraka `Qty available` iznosi 12: dvadeset na polici, osam obećano. Nakon 5. koraka i dalje iznosi 12: dvadeset na polici, osam pripada kupcu.

## Pregled detalja

Svaka je količina poveznica.

| Kliknite | Da biste vidjeli |
|---|---|
| `Qty on hand` | Količinu u svakom skladištu, a zatim transakcije |
| `Qty owned` | Svaku transakciju artikla, s tekućim zbrojem |
| `Qty to deliver` | Koji kupci čekaju |
| `Qty to receive` | Koji dobavljači još trebaju isporučiti |
| `Qty reserved` | Narudžbe kupaca |
| `Qty on order` | Narudžbe dobavljačima |

## Ponovno naručivanje

Na artiklu označite `Reorder point` i upišite vrijednost u polje `Qty desired`. Dodajte na popis stupac `Qty to order`. Poredajte popis po njemu i imate popis za nabavu koji već uzima u obzir zalihe koje su na putu i zalihe koje su već obećane.

## Negativna Količina na raspolaganju

Manager dopušta da stupac `Qty on hand` padne ispod nule i prikazuje ga crveno. To znači da je, prema onome što ste unijeli, otišlo više nego što je stiglo. Uobičajeni uzroci: primka koja nije unesena, kupnja unesena nakon prodaje ili ulazni račun bez oznake `Also acts as goods receipt`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
