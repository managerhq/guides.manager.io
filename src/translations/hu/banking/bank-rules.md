---
title: "Banki szabályok"
description: "Tanítsa meg a Managert arra, hogy a leírásukban szereplő szavak alapján Ön helyett kategorizálja az importált banki tranzakciókat."
sourceHash: "aab639849be3"
---
A banki szabály ezt mondja: „ha egy importált tranzakció így néz ki, így kell kategorizálni”. Ha néhány hónapon át építi a szabályokat, az importált tételek nagy része magától kategorizálódik.

A szabályok csak az importált, még nem kategorizált tranzakciókra vonatkoznak. A kézzel bevitt vagy már kategorizált tranzakciókat soha nem módosítják.

## Szabály létrehozása

A legegyszerűbb a nem kategorizált tételek listájából indulni: annál a tranzakciónál, amelyhez nincs illeszkedő szabály, a gombbal hozhat létre szabályt. A leírást a Manager kitölti Ön helyett.

Megnyithatja a `Settings` → `Bank Rules` menüpontot is. Itt két lista van: a `Receipt Rules` a bejövő, a `Payment Rules` a kimenő pénzhez. Kattintson az `New Receipt Rule` vagy az `New Payment Rule` gombra.

### A feltételek

A szabály csak akkor illeszkedik, ha minden feltétel teljesül.

| Feltétel | Jelentése |
|---|---|
| `If bank account is:` | A szabály csak erre a számlára vonatkozik. Hagyja üresen, ha bármelyik számlára érvényes |
| `... and amount is` | `Any amount`, `Exactly`, `More than` vagy `Less than` egy megadott összeg |
| `... and description contains` | Egy vagy több szó vagy kifejezés. A tranzakció leírásának mindegyiket tartalmaznia kell. A kis- és nagybetűk nem számítanak |

A szabályhoz legalább egy leírásbeli szó kell. Az a szabály, amelyben egy sincs, soha nem illeszkedik.

### Az eredmény

| Mező | Jelentése |
|---|---|
| `Paid by` vagy `Payee` | Az ügyfél, a beszállító vagy más név, amely a tranzakcióra kerül |
| Sorok | Egy vagy több sor; mindegyikben `Account` vagy `Item`, továbbá igény szerint `Description`, `Tax Code` és `Division` |

Egy tranzakció megosztásához vegyen fel egynél több sort. Minden sorhoz vagy `Exact amount`, vagy `Percentage` tartozik. A százalékok arra az összegre vonatkoznak, amely a pontos összegek levonása után marad.

## Példák

**Bérleti díj a bérbeadónak**

- A leírás tartalmazza: `ACME PROPERTY`
- Sor: könyvelési számla `Rent`

**Banki díjak, amelyek mindig kis összegűek**

- A leírás tartalmazza: `FEE`
- Az összeg: `Less than` 50
- Sor: könyvelési számla `Bank charges`

**Telefonszámla, amely 30%-ban magáncélú**

- A leírás tartalmazza: `TELCO MOBILE`
- 1. sor: könyvelési számla `Telephone`, `Percentage` 70
- 2. sor: könyvelési számla `Capital Accounts` → tulajdonos → kivonások, `Percentage` 30

**Állandó ügyfél, aki átutalással fizet**

- A leírás tartalmazza: `BLUE HARBOUR CAFE`
- Befizető: a Blue Harbour Café nevű ügyfél
- Sor: könyvelési számla `Accounts receivable` → Blue Harbour Café

A Manager ezután a pénzt az ügyfél legrégebbi kifizetetlen számlájára számolja el. Lásd [Befizetések fogadása](/sales/getting-paid/).

## Ha egynél több szabály illeszkedik

A Manager a legspecifikusabbat használja: azt a szabályt, amelynek leírásbeli szavai együttesen a leghosszabbak. Így a `FUEL STATION MAIN ST` szövegre vonatkozó szabály megelőzi a `FUEL` szövegre vonatkozót.

## Szabályok alkalmazása

1. A `Bank and Cash Accounts` lapon kattintson a `Uncategorized Receipts` vagy a `Uncategorized Payments` oszlopban álló számra.
2. Azokban a sorokban, amelyekhez van illeszkedő szabály, megjelenik a javasolt könyvelési számla.
3. Ha egy javaslat azért hibás, mert a szabály hibás, kattintson a sorban a `Edit Bank Rule` gombra, és javítsa ki a szabályt.
4. Jelölje be azokat a sorokat, amelyekkel egyetért, vagy jelölje be az összeset.
5. Kattintson a `Batch Update` gombra.

Azok a tranzakciók, amelyeket a `Edit` gombbal kézzel kategorizál, azonnal eltűnnek a listából, így amit bejelöl, az rendszerint csak az, amire a szabályok illeszkedtek.

## Tippek a jó szabályokhoz

- **Használja a legrövidebb egyedi szöveget.** A banki leírásokban gyakran szerepelnek változó dátumok és hivatkozási számok. A `NETFLIX` szövegre illesszen, ne a `NETFLIX.COM 0412 REF 88213` szövegre.
- **Az összegfeltétellel különböztesse meg** az ugyanattól a kedvezményezettől származó kétféle tételt, például a havi és az éves előfizetést.
- **Adja meg a nevet a szabályban.** Az importált tranzakciók ügyfél és beszállító nélkül érkeznek. A `Paid by` vagy a `Payee` mezőt szabállyal a legegyszerűbb kitölteni.
- **Az egyszeri tételeket hagyja ki.** Azt a tranzakciót, amely nem ismétlődik, gyorsabb a `Edit` gombbal kategorizálni, mint olyan szabállyal, amelyet soha többé nem használ.
- **Alkalmazás előtt nézze át a javaslatokat.** Az a szabály, amely a `SHELL` szövegre illeszkedik, a „SHELLEY CONSULTING” szövegre is illeszkedni fog.
- **Tartson rendet.** Azoknak a beszállítóknak a szabályait, akiket már nem használ, jelölje inaktívnak.
