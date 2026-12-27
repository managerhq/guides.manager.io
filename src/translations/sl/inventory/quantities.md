---
title: "Količine, ki jih spremlja Manager"
description: "Količina na zalogi, količina v lasti, količina za dostavo, količina, za katero je potrebno izdati račun, količina za prejem, rezervirana količina in druge. Kaj katera pomeni, kaj jo spremeni, in simulator, s katerim to preizkusite."
navTitle: "Vrste količin"
sourceHash: "41f0388ef16c"
---
Večina sistemov za vodenje zalog hrani eno številko na artikel: koliko ga je. Manager jih hrani več, ker ima vprašanje »koliko jih imamo?« več kot en pošten odgovor.

Recimo, da ste stranki včeraj izdali račun za 10 stolov, stoli pa so še vedno v vašem skladišču in čakajo na kurirja. Koliko stolov imate? Deset jih stoji tam. Noben ni vaš. Manager prikaže obe dejstvi.

## Dve vprašanji

**Čigavo je?** Lastništvo se spreminja z **računi**. S prejetim (nabavnim) računom blago postane vaše. Z izdanim (prodajnim) računom postane strankino. Lastništvo je tisto, kar zanima vaše konte: vrednost zaloge v vaši bilanci stanja je vrednost tega, kar je v vaši lasti.

**Kje je?** Lokacija se spreminja z **dobavnicami in dostavnicami**. Dobavnica postavi blago na vašo polico. Dostavnica ga z nje vzame. Ti dokumenti ne vsebujejo denarnih zneskov in nikoli ne vplivajo na vaše konte.

Razkorak med vprašanjema da še dve številki: blago, ki je v vaši lasti, a še ni prispelo, in blago na vaši polici, ki ni več vaše.

Razkorak je lahko tudi obraten, kadar se blago premakne pred računom: blago na vaši polici, ki še ni vaše, in blago, ki je odšlo, a je še vedno vaše. To da še dve številki.

## Količinski stolpci

Na zavihku `Inventory Items` kliknite `Edit columns`, da jih prikažete.

| Stolpec | Pomen | Kako se izračuna |
|---|---|---|
| `Qty on hand` | Fizično pri vas | Prejeto blago minus dostavljeno blago |
| `Qty to receive` | Prejeli ste račun, blago pa še ni prispelo | Prejeti računi minus dobavnice |
| `Qty awaiting invoice` | Blago je prispelo, dobavitelj pa vam še ni izdal računa | Dobavnice minus prejeti računi |
| `Qty to deliver` | Izdali ste račun, blaga pa še niste izročili | Izdani računi minus dostavnice |
| `Qty to invoice` | Blago ste izročili, računa pa še niste izdali | Dostavnice minus izdani računi |
| `Qty owned` | Kar pripada vam | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Obljubljeno na naročilih strank, ki še niso zaračunana ali dostavljena | Iz naročil strank |
| `Qty available` | Kar bi še lahko obljubili novi stranki | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Na naročilnicah, ki še niso zaračunane ali prejete | Iz naročilnic |
| `Qty to be available` | Kar boste lahko prodali, ko bo prispelo vse, kar je na poti | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | Raven zaloge, ki jo želite vzdrževati | Točka ponovnega naročila, nastavljena pri artiklu |
| `Qty to order` | Koliko morate kupiti, da se vrnete na želeno raven | `Qty desired` − `Qty to be available`, kadar je to več kot nič |

`Qty to deliver` in `Qty to invoice` sta dve strani enega salda, ki se vodi za vsako stranko: izdani računi minus dostavnice. Kadar ste stranki zaračunali več, kot ste dostavili, je razlika `Qty to deliver`. Kadar ste dostavili več, kot ste zaračunali, je razlika `Qty to invoice`. Stranka nikoli nima obeh za isti artikel.

`Qty to receive` in `Qty awaiting invoice` delujeta enako za vsakega dobavitelja.

Ker se saldo vodi za vsako stranko in vsakega dobavitelja posebej, eden ne izniči drugega. Če eni stranki dolgujete 10 stolov, drugi pa ste jih 4 dostavili brez računa, artikel kaže `Qty to deliver` 10 in `Qty to invoice` 4.

Tista, ki si jo velja zapomniti, kadar je račun vedno prvi:

**Količina v lasti = Količina na zalogi + Količina za prejem − Količina za dostavo**

Polna različica, kadar se blago premika tudi pred računom:

**Količina v lasti = Količina na zalogi + Količina za prejem − Količina, ki čaka na račun − Količina za dostavo + Količina, za katero je potrebno izdati račun**

## Preizkusite

Zabeležite dokumente za en artikel in opazujte številke.

Primer se začne s štirimi dokumenti in štirimi količinami, ki so najpomembnejši. Kliknite prejeti račun, dobavnico, izdani račun in dostavnico, nato pa jih preizkusite v drugačnem vrstnem redu: dostavite, preden izdate račun, ali prejmite blago, preden vam dobavitelj izda račun. `Qty to invoice` in `Qty awaiting invoice` se v primeru prikažeta, ko ju prvič potrebujete.

Ko je to jasno, z gumbom »+ Dodaj« na vrhu primera vključite račune, ki zalogo premaknejo v enem koraku, nato naročila in nato ponovno naročanje.

<div data-widget="inventory-qty"></div>

## Kaj spremeni posamezni dokument

`q` je količina v vrstici. Pomišljaj pomeni, da ni spremembe. Naročilo stranke je v Managerju dokument »Naročilo«.

| Dokument | V lasti | Na zalogi | Za prejem | Za dostavo | Rezervirano | Naročeno |
|---|---|---|---|---|---|---|
| Naročilnica | – | – | – | – | – | +q |
| Prejeti račun | +q | – | +q | – | – | −q, če je povezan z naročilnico |
| Prejeti račun z možnostjo `Also acts as goods receipt` | +q | +q | – | – | – | −q, če je povezan |
| Dobavnica | – | +q | −q | – | – | −q, če je povezana in še ni zaračunano |
| Bremepis (vračilo dobavitelju) | −q | – | −q | – | – | – |
| Bremepis z možnostjo `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Naročilo stranke | – | – | – | – | +q | – |
| Izdani račun | −q | – | – | +q | −q, če je povezan z naročilom | – |
| Izdani račun z možnostjo `Also acts as delivery note` | −q | −q | – | – | −q, če je povezan | – |
| Dostavnica | – | −q | – | −q | −q, če je povezana in še ni zaračunano | – |
| Dobropis (vračilo stranke) | +q | – | – | −q | – | – |
| Dobropis z možnostjo `Also acts as delivery note` | +q | +q | – | – | – | – |
| Prejem z artiklom v vrstici (gotovinska prodaja) | −q | −q | – | – | – | – |
| Plačilo ali zahtevek za povračilo stroškov (v Managerju »plačani izdatek«) z artiklom (gotovinski nakup) | +q | +q | – | – | – | – |
| Odpis blaga | −q | −q | – | – | – | – |
| Premestitev blaga | – | −q v enem skladišču, +q v drugem | – | – | – | – |
| Proizvodnica | Končni proizvod +, material − | Enako | – | – | – | – |

Gotovinska prodaja in gotovinski nakup blago premakneta takoj: faze »za dostavo« ni, kadar stranka z blagom odide.

### Kadar se blago premakne pred računom

Zgornja tabela predpostavlja, da je račun prvi. Kadar se najprej premakne blago, se spremeni druga količina iz para:

| Dokument | Kaj se spremeni |
|---|---|
| Dostavnica za blago, ki še ni zaračunano | `Qty to invoice` +q, `Qty to deliver` pa se ne spremeni |
| Izdani račun za blago, ki je že dostavljeno | `Qty to invoice` −q, `Qty to deliver` pa se ne spremeni |
| Dobavnica za blago, ki še ni zaračunano | `Qty awaiting invoice` +q, `Qty to receive` pa se ne spremeni |
| Prejeti račun za blago, ki je že prejeto | `Qty awaiting invoice` −q, `Qty to receive` pa se ne spremeni |

Količina v lasti in količina na zalogi se spreminjata kot v zgornji tabeli.

Manager račune in premike povezuje po stranki in artiklu ali po dobavitelju in artiklu, ne dokument za dokumentom. Na izdanem računu ni treba navesti dostavnice in nobenega od njiju ni treba povezati z naročilom stranke.

En dokument lahko naredi nekaj od obojega. Če ste stranki zaračunali 6 stolov, ki so še pri vas, in jih dostavite 10, se `Qty to deliver` zmanjša za 6, `Qty to invoice` pa poveča za 4.

### Kako se naročila sprostijo

Vrstica naročila se neha šteti kot rezervirana ali naročena, takoj ko je **bodisi** zaračunana **bodisi** dostavljena, kar se zgodi prej. Od takrat se količina spremlja za stranko ali dobavitelja, ne za naročilo, ali pa je preprosto ni več:

| Kaj se je zgodilo prej | Kam gre količina |
|---|---|
| Izdani račun | `Qty to deliver`, dokler ne dostavite |
| Dostavnica | `Qty to invoice`, dokler ne izdate računa |
| Prejeti račun | `Qty to receive`, dokler blago ne prispe |
| Dobavnica | `Qty awaiting invoice`, dokler vam dobavitelj ne izda računa |

Zato je eno od obojega dovolj, da je naročilo opravljeno. Katera koli polovica še manjka, zanjo obstaja količina, ki vas nanjo opominja.

Da to deluje, mora biti račun ali dostavnica povezana z naročilom. Povezana je, kadar jo ustvarite iz naročila z gumbom `Copy to` ali kadar naročilo izberete na njenem obrazcu.

## Potrditveno polje, ki odloča o vsem

Na izdanem računu: `Also acts as delivery note`.
Na prejetem računu: `Also acts as goods receipt`.

| | Polje označeno | Polje ni označeno |
|---|---|---|
| Izdani račun | Blago takoj zapusti `Qty on hand` | Blago ostane na zalogi in je prikazano v stolpcu `Qty to deliver`, dokler ne vnesete dostavnice |
| Prejeti račun | Blago se takoj doda v `Qty on hand` | Blago je prikazano v stolpcu `Qty to receive`, dokler ne vnesete dobavnice |

To je izbira na vsakem dokumentu, ne nastavitev za podjetje ali artikel. Manager ne gleda, ali sta zavihka `Delivery Notes` in `Goods Receipts` vklopljena.

::: warning Najpogostejša napaka pri zalogah
Če polja nikoli ne označite in nikoli ne vnesete dostavnic ali dobavnic, ostane `Qty on hand` tam, kjer se je začela, medtem ko `Qty to deliver` in `Qty to receive` rasteta brez omejitve. `Qty owned` je še vedno pravilna.

Odločite se, kako delate, nato pa to nastavite v razdelku `Form Defaults`:

- **Blago se premika z računom:** v razdelku `Form Defaults` za izdane račune in prejete račune označite obe polji.
- **Blago se premika ločeno:** polji pustite neoznačeni in uporabljajte zavihka `Delivery Notes` in `Goods Receipts`.
:::

## Praktični primer

Prodajate stole. Na zalogi ni ničesar.

| Korak | Dokument | Na zalogi | Za prejem | Za dostavo | V lasti | Rezervirano | Naročeno |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Naročilnica za 20 | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Prejeti račun za 20, povezan z naročilnico | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Dobavnica za 20 | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Naročilo stranke za 8 | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Izdani račun za 8, povezan z naročilom | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Dostavnica za 8 | 12 | 0 | 0 | 12 | 0 | 0 |

Po 4. koraku je `Qty available` 12: dvajset na polici, osem obljubljenih. Po 5. koraku je še vedno 12: dvajset na polici, osem jih pripada stranki.

Ista prodaja, pri kateri blago odide najprej. Koraki od 1 do 4 so enaki kot zgoraj.

| Korak | Dokument | Na zalogi | Za dostavo | Za izdajo računa | V lasti | Rezervirano |
|---|---|--:|--:|--:|--:|--:|
| 4 | Naročilo stranke za 8 | 20 | 0 | 0 | 20 | 8 |
| 5 | Dostavnica za 8, povezana z naročilom | 12 | 0 | 8 | 20 | 0 |
| 6 | Izdani račun za 8 | 12 | 0 | 0 | 12 | 0 |

Po 5. koraku so stoli odšli, naročilo ne rezervira ničesar več, v lasti pa jih imate še vedno 20: osem stolov v stolpcu `Qty to invoice` je vaših, dokler zanje ne izdate računa.

## Podrobnosti

Vsaka količina je povezava.

| Kliknite | Da vidite |
|---|---|
| `Qty on hand` | Količino v vsakem skladišču, nato transakcije |
| `Qty owned` | Vse transakcije za artikel s tekočim seštevkom |
| `Qty to deliver` | Katere stranke čakajo |
| `Qty to invoice` | Katere stranke imajo blago, ki ga še niste zaračunali |
| `Qty to receive` | Kateri dobavitelji morajo še dobaviti |
| `Qty awaiting invoice` | Kateri dobavitelji vam morajo še izdati račun |
| `Qty reserved` | Naročila strank |
| `Qty on order` | Naročilnice |

## Ponovno naročanje

Pri artiklu označite `Reorder point` in vnesite vrednost v polje `Qty desired`. Na seznam dodajte stolpec `Qty to order`. Razvrstite po njem in dobili boste nakupovalni seznam, ki že upošteva zalogo na poti in zalogo, ki je že obljubljena.

## Zakaj deluje tako

Pri treh odločitvah o tem, kako Manager šteje, je vredno poznati razloge.

### Naročilo potrebuje samo eno od obojega

Zdi se lahko, da bi moralo naročilo ostati odprto, dokler ni zaračunano in tudi dostavljeno. Manager ga izpusti po prvem od obojega, in sicer iz teh razlogov:

- **Vsi ne uporabljajo obeh dokumentov.** Če označite `Also acts as delivery note` ali dostav sploh ne spremljate, bi pravilo, ki bi čakalo na oboje, vsako naročilo pustilo odprto za vedno.
- **Z naročilom mora biti povezan samo en dokument.** Druga polovica se najde po stranki in artiklu, zato se šteje, tudi če na njej nihče ni izbral naročila.
- **Nič se ne izgubi.** Polovica, ki še manjka, ni pozabljena, temveč premaknjena: v `Qty to deliver` ali `Qty to invoice` pri prodaji, v `Qty to receive` ali `Qty awaiting invoice` pri nakupu. Te številke ostanejo, dokler ne vnesete drugega dokumenta.

Naročilo torej odgovarja na eno vprašanje: ali je na njem še kaj, glede česar ni nihče še nič ukrenil? Kaj še dolgujete stranki ali kaj stranka še dolguje vam, je vprašanje o stranki, in tam Manager nanj tudi odgovori.

### Računi in dostave se povezujejo po artiklu, ne enega po enega

Deset stolov iste vrste je med seboj zamenljivih. Če ste jih stranki 10 dostavili v treh vožnjah in jih zaračunate enkrat ob koncu meseca, ni pomembno, katera vrstica računa pokriva katero vožnjo: 10 dostavljenih in 10 zaračunanih pomeni, da ni nič odprtega.

Zato na izdanem računu ni treba navesti njegovih dostavnic in zato skupno zaračunavanje številnih majhnih dostav deluje brez dodatnih korakov.

### Vsaka stranka in vsak dobavitelj se šteje posebej

Blago, ki ga dolgujete eni stranki, ni pokrito z blagom, ki ste ga dostavili nekomu drugemu. Če bi oboje sešteli, bi se 10 stolov, ki jih še dolgujete eni stranki, in 10 stolov, ki ste jih drugi dostavili brez računa, pokazalo, kot da ni treba storiti ničesar, čeprav je treba storiti dve stvari. Enako velja za dobavitelje.

## Negativna Količina na zalogi

Manager dovoli, da `Qty on hand` pade pod nič, in jo prikaže rdeče. To pomeni, da je glede na to, kar ste vnesli, odšlo več, kot je prispelo. Običajni vzroki: dobavnica, ki ni bila vnesena, nakup, vnesen po prodaji, ali prejeti račun brez možnosti `Also acts as goods receipt`. Glejte [Težave z zalogami](/inventory/troubleshooting/).
