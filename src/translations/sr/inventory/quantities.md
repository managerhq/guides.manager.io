---
title: "Količine koje Manager prati"
navTitle: "Vrste količina"
description: "Ukupna količina, Količina na stanju, Količina za isporuku, Količina za Fakturisanje, Primljena količina, Količina rezervisana i ostale. Šta svaka znači, šta je menja, i simulator na kome možete da ih isprobate."
sourceHash: "41f0388ef16c"
---
Većina sistema za zalihe vodi jedan broj po artiklu: koliko ga ima. Manager ih vodi nekoliko, jer pitanje „koliko imamo?“ ima više od jednog tačnog odgovora.

Pretpostavimo da ste juče kupcu fakturisali 10 stolica, a stolice su još u vašem magacinu i čekaju kurira. Koliko stolica imate? Deset ih stoji tamo. Nijedna nije vaša. Manager prikazuje obe činjenice.

## Dva pitanja

**Čije je?** Vlasništvo se menja **fakturama**. Ulazna faktura čini robu vašom. Izlazna faktura je čini kupčevom. Vlasništvo je ono što je važno za vaše knjige: vrednost zaliha u vašem bilansu stanja je vrednost onoga što je u vašem vlasništvu.

**Gde je?** Mesto se menja **prijemnicama i otpremnicama**. Prijemnica (u Manageru „Ulaz Zaliha“) stavlja robu na vašu policu. Otpremnica je skida sa nje. Ovi dokumenti ne nose nikakav novac i nikada ne dotiču vaša konta.

Razlika između ta dva pitanja daje još dva broja: robu koja je vaša, a još nije stigla, i robu na vašoj polici koja više nije vaša.

Razlika može da ide i u drugom smeru, kada se roba kreće pre fakture: roba na vašoj polici koja još nije vaša, i roba koja je otišla, a još je vaša. To daje još dva broja.

## Kolone sa količinama

Na tabu `Inventory Items` kliknite na `Edit columns` da biste ih prikazali. Pazite na nazive koje Manager prikazuje na ovom jeziku: kolona „Primljena količina“ sadrži robu koja vam je fakturisana, a još nije primljena; „Količina na stanju“ je ono što je u vašem vlasništvu, a „Ukupna količina“ ono što se fizički nalazi kod vas.

| Kolona | Značenje | Kako se izračunava |
|---|---|---|
| `Qty on hand` | Fizički se nalazi kod vas | Primljena roba minus isporučena roba |
| `Qty to receive` | Fakturisano vam je, ali roba još nije stigla | Ulazne fakture minus prijemnice |
| `Qty awaiting invoice` | Roba je stigla, ali vam je dobavljač još nije fakturisao | Prijemnice minus ulazne fakture |
| `Qty to deliver` | Fakturisali ste, ali robu još niste predali | Izlazne fakture minus otpremnice |
| `Qty to invoice` | Robu ste predali, ali je još niste fakturisali | Otpremnice minus izlazne fakture |
| `Qty owned` | Ono što je u vašem vlasništvu | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Obećano na porudžbinama kupaca (Manager ih zove „Predračuni“) koje još nisu fakturisane ni isporučene | Iz porudžbina kupaca |
| `Qty available` | Ono što još možete da obećate novom kupcu | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Na narudžbenicama koje još nisu fakturisane ni primljene | Iz narudžbenica |
| `Qty to be available` | Ono što ćete moći da prodate kada stigne sve što je na putu | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Nivo zaliha koji želite da održavate | Tačka ponovnog naručivanja zadata na stavci |
| `Qty to order` | Koliko treba kupiti da biste se vratili na željeni nivo | `Qty desired` − `Qty to be available`, kada je to više od nule |

`Qty to deliver` i `Qty to invoice` su dve strane jednog salda, koji se vodi za svakog kupca: izlazne fakture minus otpremnice. Kada je kupcu fakturisano više nego što ste isporučili, razlika je `Qty to deliver`. Kada ste isporučili više nego što ste fakturisali, razlika je `Qty to invoice`. Kupac nikada nema obe za istu stavku.

`Qty to receive` i `Qty awaiting invoice` rade na isti način za svakog dobavljača.

Pošto se saldo vodi za svakog kupca i svakog dobavljača, jedan ne poništava drugi. Ako jednom kupcu dugujete 10 stolica, a drugom ste isporučili 4 stolice bez fakture, stavka prikazuje `Qty to deliver` 10 i `Qty to invoice` 4.

Ona koju treba zapamtiti, kada faktura uvek dolazi prva:

**Količina na stanju (u vlasništvu) = Ukupna količina (fizički kod vas) + Primljena količina (još nije stigla) − Količina za isporuku**

Potpuna verzija, za slučaj kada se roba kreće i pre fakture:

**Količina na stanju (u vlasništvu) = Ukupna količina (fizički kod vas) + Primljena količina (još nije stigla) − Qty awaiting invoice (stiglo, a još nije fakturisano) − Količina za isporuku + Količina za Fakturisanje**

## Isprobajte

Evidentirajte dokumente za jednu stavku i pratite brojeve.

Primer počinje sa četiri dokumenta i četiri količine koje su najvažnije. Kliknite na ulaznu fakturu, prijemnicu, izlaznu fakturu i otpremnicu, a zatim ih isprobajte drugim redosledom: isporučite pre nego što fakturišete, ili primite robu pre nego što vam je dobavljač fakturiše. `Qty to invoice` i `Qty awaiting invoice` pojavljuju se u primeru prvi put kada vam zatrebaju.

Kada vam to bude jasno, pomoću dugmeta „+ Dodaj“ na vrhu primera uvedite fakture koje pomeraju zalihe u jednom koraku, zatim porudžbine, a zatim ponovno naručivanje.

<div data-widget="inventory-qty"></div>

## Šta svaki dokument menja

`q` je količina u redu. Crtica znači da nema promene.

| Dokument | Na stanju (u vlasništvu) | Ukupna (kod vas) | Primljena (još nije stigla) | Za isporuku | Rezervisana | Naručena |
|---|---|---|---|---|---|---|
| Narudžbenica | – | – | – | – | – | +q |
| Ulazna faktura | +q | – | +q | – | – | −q ako je povezana sa narudžbenicom |
| Ulazna faktura sa opcijom `Also acts as goods receipt` | +q | +q | – | – | – | −q ako je povezana |
| Prijemnica | – | +q | −q | – | – | −q ako je povezana, a još nije fakturisano |
| Knjižno zaduženje (povraćaj dobavljaču) | −q | – | −q | – | – | – |
| Knjižno zaduženje sa opcijom `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Porudžbina kupca | – | – | – | – | +q | – |
| Izlazna faktura | −q | – | – | +q | −q ako je povezana sa porudžbinom kupca | – |
| Izlazna faktura sa opcijom `Also acts as delivery note` | −q | −q | – | – | −q ako je povezana | – |
| Otpremnica | – | −q | – | −q | −q ako je povezana, a još nije fakturisano | – |
| Knjižno odobrenje (povraćaj od kupca) | +q | – | – | −q | – | – |
| Knjižno odobrenje sa opcijom `Also acts as delivery note` | +q | +q | – | – | – | – |
| Uplata sa stavkom u redu (prodaja za gotovinu) | −q | −q | – | – | – | – |
| Isplata ili potraživanje troškova sa stavkom (kupovina za gotovinu) | +q | +q | – | – | – | – |
| Otpis zaliha | −q | −q | – | – | – | – |
| Prenos zaliha (u Manageru „Dislokacija Zaliha“) | – | −q na jednoj lokaciji, +q na drugoj | – | – | – | – |
| Nalog za proizvodnju | Gotov proizvod +, materijali − | Isto | – | – | – | – |

Prodaja i kupovina za gotovinu pomeraju robu odmah: nema faze „za isporuku“ kada kupac izađe sa robom.

### Kada se roba kreće pre fakture

Gornja tabela pretpostavlja da faktura dolazi prva. Kada se prvo kreće roba, menja se druga količina iz para:

| Dokument | Šta se menja |
|---|---|
| Otpremnica za robu koja još nije fakturisana | `Qty to invoice` +q, a `Qty to deliver` se ne menja |
| Izlazna faktura za robu koja je već isporučena | `Qty to invoice` −q, a `Qty to deliver` se ne menja |
| Prijemnica za robu koja još nije fakturisana | `Qty awaiting invoice` +q, a `Qty to receive` se ne menja |
| Ulazna faktura za robu koja je već primljena | `Qty awaiting invoice` −q, a `Qty to receive` se ne menja |

Količina u vlasništvu i količina fizički kod vas menjaju se kao u gornjoj tabeli.

Manager uparuje fakture i kretanja po kupcu i stavci, odnosno po dobavljaču i stavci, a ne dokument po dokument. Izlazna faktura ne mora da navede otpremnicu, i nijedna od njih ne mora da bude povezana sa porudžbinom kupca.

Jedan dokument može da uradi ponešto od oba. Ako je kupcu fakturisano 6 stolica koje su još kod vas, a vi isporučite 10, `Qty to deliver` opada za 6, a `Qty to invoice` raste za 4.

### Kako se porudžbine razdužuju

Red porudžbine, bilo da je to porudžbina kupca ili narudžbenica, prestaje da se računa kao rezervisan, odnosno naručen, čim je **ili** fakturisan **ili** isporučen, šta god se desi prvo. Od tog trenutka količina se prati za kupca ili dobavljača, a ne za porudžbinu, ili je jednostavno više nema:

| Šta se desilo prvo | Kuda količina odlazi |
|---|---|
| Izlazna faktura | `Qty to deliver`, dok ne isporučite |
| Otpremnica | `Qty to invoice`, dok ne fakturišete |
| Ulazna faktura | `Qty to receive`, dok roba ne stigne |
| Prijemnica | `Qty awaiting invoice`, dok vam dobavljač ne fakturiše |

Zato je bilo koje od ta dva dovoljno da se porudžbina završi. Koja god polovina tek treba da usledi, postoji količina koja vas na nju stalno podseća.

Da bi ovo radilo, faktura ili otpremnica mora da bude povezana sa porudžbinom. Povezana je kada je kreirate iz porudžbine pomoću opcije `Copy to`, ili kada porudžbinu izaberete na njenom obrascu.

## Polje za potvrdu koje odlučuje o svemu

Na izlaznoj fakturi: `Also acts as delivery note`.
Na ulaznoj fakturi: `Also acts as goods receipt`.

| | Polje označeno | Polje nije označeno |
|---|---|---|
| Izlazna faktura | Roba odmah izlazi iz kolone `Qty on hand` | Roba ostaje kod vas i prikazuje se u koloni `Qty to deliver` dok ne unesete otpremnicu |
| Ulazna faktura | Roba se odmah dodaje u kolonu `Qty on hand` | Roba se prikazuje u koloni `Qty to receive` dok ne unesete prijemnicu |

Ovo je izbor na svakom dokumentu, a ne podešavanje za preduzeće ili za stavku. Manager ne gleda da li su tabovi `Delivery Notes` ili `Goods Receipts` uključeni.

::: warning Najčešća greška sa zalihama
Ako nikada ne označite polje i nikada ne unosite otpremnice ni prijemnice, `Qty on hand` ostaje tamo gde je bila na početku, dok `Qty to deliver` i `Qty to receive` rastu bez ograničenja. `Qty owned` je i dalje tačna.

Odlučite kako radite, a zatim to podesite u `Form Defaults`:

- **Roba se kreće zajedno sa fakturom:** označite oba polja u `Form Defaults` za izlazne fakture i ulazne fakture.
- **Roba se kreće odvojeno:** ostavite polja neoznačena i koristite tabove `Delivery Notes` i `Goods Receipts`.
:::

## Razrađen primer

Prodajete stolice. Na zalihama nema ničega.

| Korak | Dokument | Ukupna (kod vas) | Primljena (još nije stigla) | Za isporuku | Na stanju (u vlasništvu) | Rezervisana | Naručena |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Narudžbenica za 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Ulazna faktura za 20, povezana sa narudžbenicom | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Prijemnica za 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Porudžbina kupca za 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Izlazna faktura za 8, povezana sa porudžbinom kupca | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Otpremnica za 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Posle koraka 4, `Qty available` je 12: dvadeset na polici, osam obećano. Posle koraka 5 i dalje je 12: dvadeset na polici, osam pripada kupcu.

Ista prodaja kada roba prvo izađe. Koraci od 1 do 4 su kao gore.

| Korak | Dokument | Ukupna (kod vas) | Za isporuku | Za fakturisanje | Na stanju (u vlasništvu) | Rezervisana |
|---|---|--:|--:|--:|--:|--:|
| 4 | Porudžbina kupca za 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Otpremnica za 8, povezana sa porudžbinom kupca | 12 | 0 | 8 | 20 | 0 |
| 6 | Izlazna faktura za 8 | 12 | 0 | 0 | 12 | 0 |

Posle koraka 5 stolice su otišle, porudžbina više ništa ne rezerviše, a u vašem vlasništvu je i dalje 20: onih osam u koloni `Qty to invoice` su vaše dok ih ne fakturišete.

## Detaljan prikaz

Svaka količina je link.

| Kliknite na | Da biste videli |
|---|---|
| `Qty on hand` | Količinu na svakoj lokaciji zaliha, a zatim transakcije |
| `Qty owned` | Sve transakcije za stavku, sa kumulativnim zbirom |
| `Qty to deliver` | Koji kupci čekaju |
| `Qty to invoice` | Koji kupci imaju robu koju niste fakturisali |
| `Qty to receive` | Koji dobavljači tek treba da isporuče |
| `Qty awaiting invoice` | Koji dobavljači tek treba da vam fakturišu |
| `Qty reserved` | Porudžbine kupaca |
| `Qty on order` | Narudžbenice |

## Ponovno naručivanje

Označite `Reorder point` na stavci i unesite vrednost u polje `Qty desired`. Dodajte kolonu `Qty to order` na listu. Sortirajte po njoj i imate spisak za nabavku koji već uzima u obzir robu koja je na putu i robu koja je već obećana.

## Zašto radi ovako

Za tri izbora u načinu na koji Manager broji vredi znati razloge.

### Porudžbini je dovoljno jedno od dva

Može da izgleda da bi porudžbina trebalo da ostane otvorena dok ne bude i fakturisana i isporučena. Manager je pušta posle prvog od ta dva, iz ovih razloga:

- **Ne koriste svi oba dokumenta.** Ako označite `Also acts as delivery note`, ili isporuke uopšte ne pratite, pravilo koje bi čekalo oba ostavilo bi svaku porudžbinu zauvek otvorenu.
- **Samo jedan dokument mora da bude povezan sa porudžbinom.** Druga polovina se pronalazi po kupcu i stavci, pa se računa čak i ako niko na njoj nije izabrao porudžbinu.
- **Ništa se ne gubi.** Polovina koja tek treba da usledi nije zaboravljena, nego je premeštena: u `Qty to deliver` ili `Qty to invoice` kod prodaje, u `Qty to receive` ili `Qty awaiting invoice` kod nabavke. Ti brojevi ostaju dok se ne unese drugi dokument.

Porudžbina dakle odgovara na jedno pitanje: ima li na njoj nečega po čemu još niko nije ništa preduzeo? Šta vi još dugujete kupcu, ili kupac još duguje vama, pitanje je o kupcu, i Manager na njega odgovara tamo.

### Fakture i isporuke se uparuju po stavci, a ne jedna po jedna

Deset stolica iste vrste je međusobno zamenljivo. Ako ste kupcu isporučili 10 u tri vožnje, a fakturišete ih jednom na kraju meseca, nije važno koji red fakture pokriva koju vožnju: 10 isporučenih i 10 fakturisanih ne ostavlja ništa otvoreno.

Zato izlazna faktura ne mora da navede svoje otpremnice, i zato zbirno fakturisanje mnogo malih isporuka radi bez dodatnih koraka.

### Svaki kupac i svaki dobavljač broji se zasebno

Roba koju dugujete jednom kupcu nije pokrivena robom koju ste isporučili nekom drugom. Kada bi se to dvoje sabralo, 10 stolica koje još dugujete jednom kupcu i 10 isporučenih drugom bez fakture prikazalo bi se kao da nema šta da se uradi, a treba uraditi dve stvari. Isto važi i za dobavljače.

## Negativna Ukupna količina

Manager dozvoljava da `Qty on hand` padne ispod nule i prikazuje je crvenom bojom. To znači da je, prema onome što ste uneli, više otišlo nego što je stiglo. Uobičajeni uzroci: prijemnica koja nije uneta, kupovina uneta posle prodaje, ili ulazna faktura bez opcije `Also acts as goods receipt`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
