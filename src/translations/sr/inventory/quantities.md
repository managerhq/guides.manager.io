---
title: "Količine koje Manager prati"
navTitle: "Vrste količina"
description: "Ukupna količina, Količina na stanju, Količina za isporuku, Primljena količina, Količina rezervisana i ostale. Šta svaka znači, šta je menja, i simulator na kome možete da ih isprobate."
sourceHash: "7a78d14c9cc2"
---
Većina sistema za zalihe vodi jedan broj po artiklu: koliko ga ima. Manager ih vodi nekoliko, jer pitanje „koliko imamo?“ ima više od jednog tačnog odgovora.

Pretpostavimo da ste juče kupcu fakturisali 10 stolica, a stolice su još u vašem magacinu i čekaju kurira. Koliko stolica imate? Deset ih stoji tamo. Nijedna nije vaša. Manager prikazuje obe činjenice.

## Dva pitanja

**Čije je?** Vlasništvo se menja **fakturama**. Ulazna faktura čini robu vašom. Izlazna faktura je čini kupčevom. Vlasništvo je ono što je važno za vaše knjige: vrednost zaliha u vašem bilansu stanja je vrednost onoga što je u vašem vlasništvu.

**Gde je?** Mesto se menja **prijemnicama i otpremnicama**. Prijemnica (u Manageru „Ulaz Zaliha“) stavlja robu na vašu policu. Otpremnica je skida sa nje. Ovi dokumenti ne nose nikakav novac i nikada ne dotiču vaša konta.

Razlika između ta dva pitanja daje još dva broja: robu koja je vaša, a još nije stigla, i robu na vašoj polici koja više nije vaša.

## Kolone sa količinama

Na tabu `Inventory Items` kliknite na `Edit columns` da biste ih prikazali. Pazite na nazive koje Manager prikazuje na ovom jeziku: kolona „Primljena količina“ sadrži robu koja vam je fakturisana, a još nije primljena; „Količina na stanju“ je ono što je u vašem vlasništvu, a „Ukupna količina“ ono što se fizički nalazi kod vas.

| Kolona | Značenje | Kako se izračunava |
|---|---|---|
| `Qty on hand` | Fizički se nalazi kod vas | Primljena roba minus isporučena roba |
| `Qty to receive` | Fakturisano vam je, ali roba još nije stigla | Ulazne fakture minus prijemnice |
| `Qty to deliver` | Fakturisali ste, ali robu još niste predali | Izlazne fakture minus otpremnice |
| `Qty owned` | Ono što je u vašem vlasništvu | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Obećano na porudžbinama kupaca (Manager ih zove „Predračuni“) koje još nisu fakturisane ni isporučene | Iz porudžbina kupaca |
| `Qty available` | Ono što još možete da obećate novom kupcu | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Na narudžbenicama koje još nisu fakturisane ni primljene | Iz narudžbenica |
| `Qty to be available` | Ono što ćete moći da prodate kada stigne sve što je na putu | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Nivo zaliha koji želite da održavate | Tačka ponovnog naručivanja zadata na stavci |
| `Qty to order` | Koliko treba kupiti da biste se vratili na željeni nivo | `Qty desired` − `Qty to be available`, kada je to više od nule |

Ona koju treba zapamtiti:

**Količina na stanju (u vlasništvu) = Ukupna količina (fizički kod vas) + Primljena količina (još nije stigla) − Količina za isporuku**

## Isprobajte

Evidentirajte dokumente za jednu stavku i pratite brojeve.

Primer počinje sa četiri dokumenta i četiri količine koje su najvažnije. Kliknite na ulaznu fakturu, prijemnicu, izlaznu fakturu i otpremnicu, a zatim ih isprobajte drugim redosledom: isporučite pre nego što fakturišete, ili fakturišite pre nego što roba stigne.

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

### Kako se porudžbine razdužuju

Red porudžbine, bilo da je to porudžbina kupca ili narudžbenica, prestaje da se računa kao rezervisan, odnosno naručen, čim je **ili** fakturisan **ili** isporučen, šta god se desi prvo. Od tog trenutka količina se prati u koloni `Qty to deliver` ili `Qty to receive`, ili je jednostavno više nema.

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

## Detaljan prikaz

Svaka količina je link.

| Kliknite na | Da biste videli |
|---|---|
| `Qty on hand` | Količinu na svakoj lokaciji zaliha, a zatim transakcije |
| `Qty owned` | Sve transakcije za stavku, sa kumulativnim zbirom |
| `Qty to deliver` | Koji kupci čekaju |
| `Qty to receive` | Koji dobavljači tek treba da isporuče |
| `Qty reserved` | Porudžbine kupaca |
| `Qty on order` | Narudžbenice |

## Ponovno naručivanje

Označite `Reorder point` na stavci i unesite vrednost u polje `Qty desired`. Dodajte kolonu `Qty to order` na listu. Sortirajte po njoj i imate spisak za nabavku koji već uzima u obzir robu koja je na putu i robu koja je već obećana.

## Negativna Ukupna količina

Manager dozvoljava da `Qty on hand` padne ispod nule i prikazuje je crvenom bojom. To znači da je, prema onome što ste uneli, više otišlo nego što je stiglo. Uobičajeni uzroci: prijemnica koja nije uneta, kupovina uneta posle prodaje, ili ulazna faktura bez opcije `Also acts as goods receipt`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
