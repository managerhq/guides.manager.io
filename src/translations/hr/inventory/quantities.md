---
title: "Količine koje Manager prati"
navTitle: "Vrste količina"
description: "Količina na raspolaganju, Količina na zalihama, Količina za dostavu, Količina za fakturiranje, Količina za primku, Količina rezervirana i ostale. Što koja znači, što je mijenja i simulator na kojem to možete isprobati."
sourceHash: "41f0388ef16c"
---
Većina sustava za zalihe vodi jedan broj po artiklu: koliko ga ima. Manager ih vodi nekoliko, jer pitanje „koliko imamo?” ima više od jednog točnog odgovora.

Zamislite da ste jučer kupcu fakturirali 10 stolica, a stolice su još u vašem skladištu i čekaju dostavnu službu. Koliko stolica imate? Deset ih ondje stoji. Nijedna nije vaša. Manager prikazuje obje činjenice.

## Dva pitanja

**Čije je?** Vlasništvo se mijenja **računima**. Ulaznim računom roba postaje vaša. Izlaznim računom postaje kupčeva. Vlasništvo je ono što je važno za vaša konta: vrijednost zaliha u bilanci vrijednost je onoga što je u vašem vlasništvu.

**Gdje je?** Mjesto se mijenja **primkama i otpremnicama**. Primka stavlja robu na vašu policu. Otpremnica je s nje skida. Ti dokumenti ne nose novac i nikada ne diraju vaša konta.

Razlika između ta dva pitanja daje još dva broja: robu koja je vaša, a nije stigla, i robu koja je na vašoj polici, a više nije vaša.

Razlika može ići i u drugom smjeru, kada se roba pomakne prije računa: roba koja je na vašoj polici, a još nije vaša, i roba koja je otišla, a još je vaša. To daje još dva broja.

## Stupci s količinama

Na kartici `Inventory Items` kliknite `Edit columns` da biste ih prikazali.

| Stupac | Značenje | Kako se izračunava |
|---|---|---|
| `Qty on hand` | Fizički se nalazi kod vas | Primljena roba umanjena za otpremljenu robu |
| `Qty to receive` | Dobili ste račun, ali roba nije stigla | Ulazni računi umanjeni za primke |
| `Qty awaiting invoice` | Roba je stigla, ali vam dobavljač nije izdao račun | Primke umanjene za ulazne račune |
| `Qty to deliver` | Izdali ste račun, ali robu niste predali | Izlazni računi umanjeni za otpremnice |
| `Qty to invoice` | Robu ste predali, ali niste izdali račun | Otpremnice umanjene za izlazne račune |
| `Qty owned` | Ono što je u vašem vlasništvu | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Obećano u narudžbama kupaca koje još nisu fakturirane ni otpremljene | Iz narudžbi kupaca |
| `Qty available` | Ono što još možete obećati novom kupcu | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | U narudžbama dobavljačima koje još nisu fakturirane ni zaprimljene | Iz narudžbi dobavljačima |
| `Qty to be available` | Ono što ćete moći prodati kada stigne sve što je na putu | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Razina zaliha koju želite održavati | Točka ponovne narudžbe upisana na artiklu |
| `Qty to order` | Koliko treba kupiti da biste se vratili na željenu razinu | `Qty desired` − `Qty to be available`, kada je to više od nule |

`Qty to deliver` i `Qty to invoice` dvije su strane jednog salda koji se vodi za svakog kupca: izlazni računi umanjeni za otpremnice. Kada je kupcu fakturirano više nego što ste otpremili, razlika je `Qty to deliver`. Kada ste otpremili više nego što ste fakturirali, razlika je `Qty to invoice`. Kupac za isti artikl nikada nema oboje.

`Qty to receive` i `Qty awaiting invoice` rade jednako za svakog dobavljača.

Budući da se saldo vodi za svakog kupca i svakog dobavljača, jedan ne poništava drugi. Ako jednom kupcu dugujete 10 stolica, a drugome ste otpremili 4 stolice bez računa, artikl prikazuje `Qty to deliver` 10 i `Qty to invoice` 4.

Ono što treba zapamtiti kada račun uvijek dolazi prvi:

**Količina na zalihama = Količina na raspolaganju + Količina za primku − Količina za dostavu**

Puna verzija, za slučaj kada se roba kreće i prije računa:

**Količina na zalihama = Količina na raspolaganju + Količina za primku − Količina koja čeka račun − Količina za dostavu + Količina za fakturiranje**

## Isprobajte

Unosite dokumente za jedan artikl i pratite brojeve.

Primjer počinje s četiri dokumenta i četiri količine koje su najvažnije. Kliknite ulazni račun, primku, izlazni račun i otpremnicu, a zatim ih isprobajte drugim redoslijedom: otpremite prije nego što fakturirate ili zaprimite robu prije nego što vam dobavljač izda račun. `Qty to invoice` i `Qty awaiting invoice` pojavljuju se u primjeru kada vam prvi put zatrebaju.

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

### Kada se roba kreće prije računa

Gornja tablica pretpostavlja da račun dolazi prvi. Kada se prva pomakne roba, mijenja se druga količina iz para:

| Dokument | Što se mijenja |
|---|---|
| Otpremnica za robu koja još nije fakturirana | `Qty to invoice` +q, a `Qty to deliver` se ne mijenja |
| Izlazni račun za robu koja je već otpremljena | `Qty to invoice` −q, a `Qty to deliver` se ne mijenja |
| Primka za robu koja još nije fakturirana | `Qty awaiting invoice` +q, a `Qty to receive` se ne mijenja |
| Ulazni račun za robu koja je već zaprimljena | `Qty awaiting invoice` −q, a `Qty to receive` se ne mijenja |

Količine na zalihama i na raspolaganju mijenjaju se kao u gornjoj tablici.

Manager račune i kretanja robe uparuje po kupcu i artiklu, odnosno po dobavljaču i artiklu, a ne dokument po dokument. Na izlaznom računu ne mora biti navedena otpremnica, a nijedno od njih ne mora biti povezano s narudžbom kupca.

Jedan dokument može učiniti dio jednoga i dio drugoga. Ako je kupcu fakturirano 6 stolica koje su još kod vas, a vi otpremite 10, `Qty to deliver` pada za 6, a `Qty to invoice` raste za 4.

### Kako se narudžbe oslobađaju

Redak narudžbe prestaje se računati kao rezerviran, odnosno kao naručen, čim je **ili** fakturiran **ili** otpremljen, ovisno o tome što se dogodi prije. Otada se količina prati za kupca ili dobavljača, a ne za narudžbu, ili je jednostavno više nema:

| Što se dogodilo prvo | Kamo količina odlazi |
|---|---|
| Izlazni račun | `Qty to deliver`, dok ne otpremite robu |
| Otpremnica | `Qty to invoice`, dok ne izdate račun |
| Ulazni račun | `Qty to receive`, dok roba ne stigne |
| Primka | `Qty awaiting invoice`, dok vam dobavljač ne izda račun |

Zato je za zaključenje narudžbe dovoljno bilo koje od toga dvoga. Koja god polovica tek treba doći, postoji količina koja vas na nju stalno podsjeća.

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

Ista prodaja kada roba izlazi prva. Koraci od 1 do 4 isti su kao gore.

| Korak | Dokument | Na raspolaganju | Za dostavu | Za fakturiranje | Na zalihama | Rezervirano |
|---|---|--:|--:|--:|--:|--:|
| 4 | Narudžba kupca za 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Otpremnica za 8, povezana s narudžbom | 12 | 0 | 8 | 20 | 0 |
| 6 | Izlazni račun za 8 | 12 | 0 | 0 | 12 | 0 |

Nakon 5. koraka stolice su otišle, narudžba više ništa ne rezervira, a vi i dalje imate 20 u vlasništvu: osam stolica u stupcu `Qty to invoice` vaše je dok ih ne fakturirate.

## Pregled detalja

Svaka je količina poveznica.

| Kliknite | Da biste vidjeli |
|---|---|
| `Qty on hand` | Količinu u svakom skladištu, a zatim transakcije |
| `Qty owned` | Svaku transakciju artikla, s tekućim zbrojem |
| `Qty to deliver` | Koji kupci čekaju |
| `Qty to invoice` | Koji kupci imaju robu koju niste fakturirali |
| `Qty to receive` | Koji dobavljači još trebaju isporučiti |
| `Qty awaiting invoice` | Koji dobavljači vam još trebaju izdati račun |
| `Qty reserved` | Narudžbe kupaca |
| `Qty on order` | Narudžbe dobavljačima |

## Ponovno naručivanje

Na artiklu označite `Reorder point` i upišite vrijednost u polje `Qty desired`. Dodajte na popis stupac `Qty to order`. Poredajte popis po njemu i imate popis za nabavu koji već uzima u obzir zalihe koje su na putu i zalihe koje su već obećane.

## Zašto to radi ovako

Kod triju izbora u načinu na koji Manager broji vrijedi znati razloge.

### Narudžbi je dovoljno jedno od dvoga

Može se činiti da bi narudžba trebala ostati otvorena dok nije i fakturirana i otpremljena. Manager je otpušta nakon prvoga od toga dvoga, iz ovih razloga:

- **Ne koriste svi oba dokumenta.** Ako označite `Also acts as delivery note` ili isporuke uopće ne pratite, pravilo koje bi čekalo oboje ostavilo bi svaku narudžbu zauvijek otvorenom.
- **S narudžbom mora biti povezan samo jedan dokument.** Druga polovica pronalazi se po kupcu i artiklu, pa se računa čak i ako na njoj nitko nije odabrao narudžbu.
- **Ništa se ne gubi.** Polovica koja tek treba doći nije zaboravljena, nego premještena: u `Qty to deliver` ili `Qty to invoice` kod prodaje, u `Qty to receive` ili `Qty awaiting invoice` kod kupnje. Te brojke ostaju dok se ne unese drugi dokument.

Narudžba dakle odgovara na jedno pitanje: ima li na njoj nečega po čemu još nitko nije ništa poduzeo? Što vi još dugujete kupcu ili što kupac još duguje vama pitanje je o kupcu, i Manager na njega ondje i odgovara.

### Računi i isporuke uparuju se po artiklu, a ne jedan po jedan

Deset stolica iste vrste međusobno je zamjenjivo. Ako ste kupcu u tri vožnje otpremili 10 stolica i fakturirate ih jednom na kraju mjeseca, nije važno koji redak računa pokriva koju vožnju: 10 otpremljenih i 10 fakturiranih ne ostavlja ništa otvoreno.

Zato na izlaznom računu ne moraju biti navedene njegove otpremnice i zato zbirno fakturiranje mnogih malih isporuka radi bez dodatnih koraka.

### Svaki kupac i svaki dobavljač broji se zasebno

Roba koju dugujete jednom kupcu nije pokrivena robom koju ste otpremili nekom drugom. Kada bi se to dvoje zbrajalo, 10 stolica koje još dugujete jednom kupcu i 10 otpremljenih drugome bez računa prikazalo bi se kao da nema posla, a posla su dva. Isto vrijedi za dobavljače.

## Negativna Količina na raspolaganju

Manager dopušta da stupac `Qty on hand` padne ispod nule i prikazuje ga crveno. To znači da je, prema onome što ste unijeli, otišlo više nego što je stiglo. Uobičajeni uzroci: primka koja nije unesena, kupnja unesena nakon prodaje ili ulazni račun bez oznake `Also acts as goods receipt`. Pogledajte [Problemi sa zalihama](/inventory/troubleshooting/).
