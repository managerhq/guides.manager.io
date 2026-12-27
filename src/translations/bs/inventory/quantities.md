---
title: "Količine koje Manager prati"
navTitle: "Vrste količina"
description: "Dostupne količine, Količina u vlasništvu, Količina za dostavu, Količina za fakturisanje, Količina za primanje, Količina rezervisana i ostale. Šta svaka znači, šta je mijenja i simulator u kojem ih možete isprobati."
sourceHash: "41f0388ef16c"
---
Većina sistema za zalihe vodi jedan broj po artiklu: koliko ga ima. Manager ih vodi nekoliko, jer pitanje „koliko imamo?“ ima više od jednog tačnog odgovora.

Recimo da ste jučer kupcu fakturisali 10 stolica, a stolice još stoje u vašem skladištu i čekaju kurira. Koliko stolica imate? Deset ih stoji tamo. Nijedna nije vaša. Manager prikazuje obje činjenice.

## Dva pitanja

**Čije je?** Vlasništvo se mijenja **fakturama**. Račun nabavke čini robu vašom. Prodajna faktura je čini kupčevom. Vlasništvo je ono što je važno za vaše knjige: vrijednost zaliha u vašem bilansu stanja je vrijednost onoga što je u vašem vlasništvu.

**Gdje je?** Mjesto se mijenja **primkama robe i dostavnicama**. Primka robe stavlja robu na vašu policu. Dostavnica je s nje skida. Ti dokumenti ne nose nikakav novčani iznos i nikada ne utiču na vaša konta.

Razmak između ta dva pitanja daje još dva broja: robu koja je vaša, a još nije stigla, i robu na vašoj polici koja više nije vaša.

Razmak može ići i u drugom smjeru, kada se roba kreće prije fakture: roba na vašoj polici koja još nije vaša, i roba koja je otišla, a još je vaša. To daje još dva broja.

## Kolone s količinama

Na kartici `Inventory Items` kliknite `Edit columns` da ih prikažete.

| Kolona | Značenje | Kako se računa |
|---|---|---|
| `Qty on hand` (fizički na stanju) | Fizički se nalazi kod vas | Primljena roba minus isporučena roba |
| `Qty to receive` | Fakturisano vam je, ali roba još nije stigla | Računi nabavke minus primke robe |
| `Qty awaiting invoice` | Roba je stigla, ali vam je dobavljač još nije fakturisao | Primke robe minus računi nabavke |
| `Qty to deliver` | Fakturisali ste, ali robu još niste predali | Prodajne fakture minus dostavnice |
| `Qty to invoice` | Robu ste predali, ali je još niste fakturisali | Dostavnice minus prodajne fakture |
| `Qty owned` | Ono što pripada vama | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Obećano na prodajnim narudžbama koje još nisu fakturisane ni isporučene | Iz prodajnih narudžbi |
| `Qty available` (slobodno za prodaju) | Ono što još možete obećati novom kupcu. Manager ovu kolonu i kolonu fizičkog stanja zove gotovo isto: „Dostupna količina“ i „Dostupne količine“ | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Na narudžbenicama dobavljačima koje još nisu fakturisane ni primljene | Iz narudžbenica dobavljačima |
| `Qty to be available` | Ono što ćete moći prodati kada stigne sve što je na putu | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Nivo zaliha koji želite održavati | Tačka ponovnog naručivanja zadana na artiklu |
| `Qty to order` | Koliko treba kupiti da se vratite na željeni nivo | `Qty desired` − `Qty to be available`, kada je to veće od nule |

Kolone `Qty to deliver` i `Qty to invoice` su dvije strane jednog salda koji se vodi za svakog kupca: prodajne fakture minus dostavnice. Kada je kupcu fakturisano više nego što ste isporučili, razlika je u koloni `Qty to deliver`. Kada ste isporučili više nego što ste fakturisali, razlika je u koloni `Qty to invoice`. Kupac nikada nema obje za isti artikal.

Kolone `Qty to receive` i `Qty awaiting invoice` rade na isti način za svakog dobavljača.

Pošto se saldo vodi za svakog kupca i svakog dobavljača, jedan ne poništava drugi. Ako jednom kupcu dugujete 10 stolica, a drugom ste isporučili 4 stolice bez fakturisanja, artikal prikazuje `Qty to deliver` 10 i `Qty to invoice` 4.

Ona koju treba zapamtiti, kada faktura uvijek dolazi prva:

**Količina u vlasništvu = Dostupne količine + Količina za primanje − Količina za dostavu**

Puna verzija, za slučaj kada se roba kreće i prije fakture:

**Količina u vlasništvu = Dostupne količine + Količina za primanje − Qty awaiting invoice − Količina za dostavu + Količina za fakturisanje**

## Isprobajte

Evidentirajte dokumente za jedan artikal i pratite brojke.

Primjer počinje s četiri dokumenta i četiri količine koje su najvažnije. Kliknite račun nabavke, primku robe, prodajnu fakturu i dostavnicu, a zatim ih isprobajte drugim redoslijedom: isporučite prije nego što fakturišete, ili primite robu prije nego što vam je dobavljač fakturiše. Kolone `Qty to invoice` i `Qty awaiting invoice` pojavljuju se u primjeru prvi put kada vam zatrebaju.

Kada vam to bude jasno, dugmetom „+ Dodaj“ na vrhu primjera uključite fakture koje robu pomjeraju u jednom koraku, zatim narudžbe, a onda i ponovno naručivanje.

<div data-widget="inventory-qty"></div>

## Šta mijenja svaki dokument

`q` je količina u redu. Crtica znači da nema promjene.

| Dokument | U vlasništvu | Na stanju | Za primanje | Za dostavu | Rezervisano | Na narudžbi |
|---|---|---|---|---|---|---|
| Narudžbenica dobavljaču | – | – | – | – | – | +q |
| Račun nabavke | +q | – | +q | – | – | −q ako je povezan s narudžbenicom |
| Račun nabavke s opcijom `Also acts as goods receipt` | +q | +q | – | – | – | −q ako je povezan |
| Primka robe | – | +q | −q | – | – | −q ako je povezana i još nije fakturisano |
| Knjižno terećenje (povrat dobavljaču) | −q | – | −q | – | – | – |
| Knjižno terećenje s opcijom `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Prodajna narudžba | – | – | – | – | +q | – |
| Prodajna faktura | −q | – | – | +q | −q ako je povezana s narudžbom | – |
| Prodajna faktura s opcijom `Also acts as delivery note` | −q | −q | – | – | −q ako je povezana | – |
| Dostavnica | – | −q | – | −q | −q ako je povezana i još nije fakturisano | – |
| Knjižno odobrenje (povrat od kupca) | +q | – | – | −q | – | – |
| Knjižno odobrenje s opcijom `Also acts as delivery note` | +q | +q | – | – | – | – |
| Priznanica s artiklom u redu (gotovinska prodaja) | −q | −q | – | – | – | – |
| Isplata ili zahtjev za nadoknadu troškova s artiklom (gotovinska kupovina) | +q | +q | – | – | – | – |
| Otpis zaliha | −q | −q | – | – | – | – |
| Prijenos zaliha | – | −q na jednoj lokaciji, +q na drugoj | – | – | – | – |
| Nalog za proizvodnju | Gotov proizvod +, materijali − | Isto | – | – | – | – |

Gotovinske prodaje i gotovinske kupovine pomjeraju robu odmah: nema faze „za dostavu“ kada kupac izađe s robom.

### Kada se roba kreće prije fakture

Gornja tabela pretpostavlja da faktura dolazi prva. Kada se prvo kreće roba, mijenja se druga količina iz para:

| Dokument | Šta se mijenja |
|---|---|
| Dostavnica za robu koja još nije fakturisana | `Qty to invoice` +q, a `Qty to deliver` se ne mijenja |
| Prodajna faktura za robu koja je već isporučena | `Qty to invoice` −q, a `Qty to deliver` se ne mijenja |
| Primka robe za robu koja još nije fakturisana | `Qty awaiting invoice` +q, a `Qty to receive` se ne mijenja |
| Račun nabavke za robu koja je već primljena | `Qty awaiting invoice` −q, a `Qty to receive` se ne mijenja |

Količine u vlasništvu i na stanju mijenjaju se kao u gornjoj tabeli.

Manager uparuje fakture i kretanja robe po kupcu i artiklu, odnosno po dobavljaču i artiklu, a ne dokument po dokument. Prodajna faktura ne mora navoditi dostavnicu, i nijedna od njih ne mora biti povezana s prodajnom narudžbom.

Jedan dokument može učiniti dio jednog i dio drugog. Ako je kupcu fakturisano 6 stolica koje su još kod vas, a vi isporučite 10, `Qty to deliver` pada za 6, a `Qty to invoice` raste za 4.

### Kako se narudžbe oslobađaju

Red narudžbe prestaje se računati kao rezervisan, odnosno kao naručen, čim je **ili** fakturisan **ili** isporučen, šta god bude prije. Od tada se količina prati za kupca ili dobavljača, a ne za narudžbu, ili je jednostavno više nema:

| Šta se desilo prvo | Kuda ide količina |
|---|---|
| Prodajna faktura | `Qty to deliver`, dok ne isporučite |
| Dostavnica | `Qty to invoice`, dok ne fakturišete |
| Račun nabavke | `Qty to receive`, dok roba ne stigne |
| Primka robe | `Qty awaiting invoice`, dok vam dobavljač ne fakturiše |

Zato je bilo koje od to dvoje dovoljno da se narudžba završi. Koja god polovina tek treba doći, postoji količina koja vas na nju stalno podsjeća.

Da bi to funkcionisalo, faktura ili dostavnica moraju biti povezane s narudžbom. Povezane su kada ih napravite pomoću dugmeta `Copy to` iz narudžbe, ili kada narudžbu odaberete na njihovom obrascu.

## Polje za potvrdu koje odlučuje o svemu

Na prodajnoj fakturi: `Also acts as delivery note`.
Na računu nabavke: `Also acts as goods receipt`.

| | Polje označeno | Polje nije označeno |
|---|---|---|
| Prodajna faktura | Roba odmah izlazi iz kolone `Qty on hand` | Roba ostaje na stanju i prikazuje se u koloni `Qty to deliver` dok ne unesete dostavnicu |
| Račun nabavke | Roba se odmah dodaje u kolonu `Qty on hand` | Roba se prikazuje u koloni `Qty to receive` dok ne unesete primku robe |

Ovo se bira na svakom dokumentu, nije postavka poslovanja ni artikla. Manager ne gleda da li su kartice `Delivery Notes` ili `Goods Receipts` uključene.

::: warning Najčešća greška sa zalihama
Ako nikada ne označite polje i nikada ne unosite dostavnice ni primke robe, kolona `Qty on hand` ostaje tamo gdje je bila na početku, dok kolone `Qty to deliver` i `Qty to receive` rastu bez ograničenja. Kolona `Qty owned` je i dalje tačna.

Odlučite kako radite, a zatim to postavite u `Form Defaults`:

- **Roba se kreće zajedno s fakturom:** označite oba polja u `Form Defaults` za prodajne fakture i račune nabavke.
- **Roba se kreće zasebno:** ostavite polja neoznačena i koristite kartice `Delivery Notes` i `Goods Receipts`.
:::

## Primjer korak po korak

Prodajete stolice. Na zalihi nema ništa.

| Korak | Dokument | Na stanju | Za primanje | Za dostavu | U vlasništvu | Rezervisano | Na narudžbi |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Narudžbenica dobavljaču za 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Račun nabavke za 20, povezan s narudžbenicom | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Primka robe za 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Prodajna narudžba za 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Prodajna faktura za 8, povezana s narudžbom | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Dostavnica za 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Nakon koraka 4, `Qty available` (slobodno za prodaju) iznosi 12: dvadeset na polici, osam obećano. Nakon koraka 5 i dalje je 12: dvadeset na polici, osam pripada kupcu.

Ista prodaja kada roba izlazi prva. Koraci 1 do 4 su kao gore.

| Korak | Dokument | Na stanju | Za dostavu | Za fakturisanje | U vlasništvu | Rezervisano |
|---|---|--:|--:|--:|--:|--:|
| 4 | Prodajna narudžba za 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Dostavnica za 8, povezana s narudžbom | 12 | 0 | 8 | 20 | 0 |
| 6 | Prodajna faktura za 8 | 12 | 0 | 0 | 12 | 0 |

Nakon koraka 5 stolice su otišle, narudžba više ništa ne rezerviše, a u vašem vlasništvu je i dalje 20: onih osam u koloni `Qty to invoice` vaše je dok ih ne fakturišete.

## Detaljan pregled

Svaka količina je link.

| Kliknite | Da vidite |
|---|---|
| `Qty on hand` | Količinu na svakoj lokaciji zaliha, a zatim transakcije |
| `Qty owned` | Svaku transakciju za artikal, s tekućim zbirom |
| `Qty to deliver` | Koji kupci čekaju |
| `Qty to invoice` | Koji kupci imaju robu koju niste fakturisali |
| `Qty to receive` | Koji dobavljači još trebaju isporučiti |
| `Qty awaiting invoice` | Koji dobavljači vam još trebaju fakturisati |
| `Qty reserved` | Prodajne narudžbe |
| `Qty on order` | Narudžbenice dobavljačima |

## Ponovno naručivanje

Označite `Reorder point` na artiklu i unesite `Qty desired`. Dodajte kolonu `Qty to order` na listu. Sortirajte po njoj i imate listu za nabavku koja već uzima u obzir zalihe na putu i zalihe koje su već obećane.

## Zašto radi ovako

Kod tri izbora u načinu na koji Manager broji vrijedi znati razloge.

### Narudžbi je dovoljno jedno od dvoga

Može se činiti da bi narudžba trebala ostati otvorena dok ne bude i fakturisana i isporučena. Manager je pušta nakon prvog od to dvoje, iz ovih razloga:

- **Ne koriste svi oba dokumenta.** Ako označite `Also acts as delivery note`, ili isporuke uopšte ne pratite, pravilo koje bi čekalo oba ostavilo bi svaku narudžbu zauvijek otvorenom.
- **Samo jedan dokument mora biti povezan s narudžbom.** Druga polovina se pronalazi po kupcu i artiklu, pa se računa čak i ako niko na njoj nije odabrao narudžbu.
- **Ništa se ne gubi.** Polovina koja tek treba doći nije zaboravljena, nego premještena: u kolonu `Qty to deliver` ili `Qty to invoice` kod prodaje, u kolonu `Qty to receive` ili `Qty awaiting invoice` kod kupovine. Te brojke ostaju dok se ne unese drugi dokument.

Narudžba, dakle, odgovara na jedno pitanje: ima li na njoj išta po čemu još niko nije ništa uradio? Šta vi još dugujete kupcu, ili šta kupac još duguje vama, pitanje je o kupcu, i Manager na njega odgovara upravo tamo.

### Fakture i isporuke se uparuju po artiklu, a ne jedna po jedna

Deset stolica iste vrste međusobno su zamjenjive. Ako ste kupcu isporučili 10 u tri vožnje i fakturišete ih jednom na kraju mjeseca, nije važno koji red fakture pokriva koju vožnju: 10 isporučenih i 10 fakturisanih ne ostavlja ništa otvoreno.

Zato prodajna faktura ne mora navoditi svoje dostavnice, i zato zbirno fakturisanje mnogo malih isporuka radi bez dodatnih koraka.

### Svaki kupac i svaki dobavljač broje se zasebno

Roba koju dugujete jednom kupcu nije pokrivena robom koju ste isporučili nekom drugom. Kada bi se to dvoje sabralo, 10 stolica koje još dugujete jednom kupcu i 10 isporučenih drugom bez fakture prikazalo bi se kao da nema šta da se radi, a treba uraditi dvije stvari. Isto vrijedi i za dobavljače.

## Negativan iznos u koloni „Dostupne količine“

Manager dopušta da kolona `Qty on hand` padne ispod nule i prikazuje je crvenom bojom. To znači da je, prema onome što ste unijeli, više otišlo nego što je stiglo. Uobičajeni uzroci: primka robe koja nije unesena, kupovina unesena nakon prodaje, ili račun nabavke bez opcije `Also acts as goods receipt`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
