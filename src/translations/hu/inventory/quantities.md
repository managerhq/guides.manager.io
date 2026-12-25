---
title: "A Manager által követett mennyiségek"
navTitle: "Mennyiségtípusok"
description: "Készleten lévő mennyiség, Tulajdonban lévő mennyiség, Szállítandó mennyiség, Fogadandó mennyiség, Fenntartott mennyiség és a többi. Mit jelentenek, mi változtatja meg őket, és egy szimulátor a kipróbálásukhoz."
sourceHash: "7a78d14c9cc2"
---
A legtöbb készletnyilvántartó rendszer cikkenként egyetlen számot tart nyilván: hány darab van belőle. A Manager többet is, mert arra a kérdésre, hogy „mennyi van nekünk?”, egynél több becsületes válasz létezik.

Tegyük fel, hogy tegnap kiszámlázott egy ügyfélnek 10 széket, és a székek még a raktárában várják a futárt. Hány széke van? Tíz áll ott. Egyik sem az Öné. A Manager mindkét tényt megmutatja.

## Két kérdés

**Kié?** A tulajdonjog a **számlákkal** változik. A beszerzési számlával az áru az Öné lesz. Az értékesítési számlával az ügyfélé. A könyvelés számára a tulajdonjog számít: a mérlegben szereplő készletérték annak az értéke, ami az Ön tulajdonában van.

**Hol van?** A hely az **áruátvételekkel és a szállítólevelekkel** változik. Az áruátvétel felteszi az árut a polcára. A szállítólevél leveszi onnan. Ezek a bizonylatok nem hordoznak pénzt, és soha nem érintik a könyvelési számláit.

A két kérdés közötti eltérés két további számot ad: az Ön tulajdonában lévő, de még meg nem érkezett árut, és a polcán lévő, de már nem az Ön tulajdonát képező árut.

## A mennyiségi oszlopok

A `Inventory Items` lapon kattintson az `Edit columns` gombra a megjelenítésükhöz.

| Oszlop | Jelentése | Hogyan számítódik |
|---|---|---|
| `Qty on hand` | Fizikailag az Ön birtokában van | Átvett áru mínusz kiszállított áru |
| `Qty to receive` | Kiszámlázták Önnek, de az áru még nem érkezett meg | Beszerzési számlák mínusz áruátvételek |
| `Qty to deliver` | Ön kiszámlázta, de az árut még nem adta át | Értékesítési számlák mínusz szállítólevelek |
| `Qty owned` | Ami az Öné | `Qty on hand` + `Qty to receive` − `Qty to deliver` |
| `Qty reserved` | Még ki nem számlázott és ki nem szállított értékesítési rendeléseken megígért mennyiség | Az értékesítési rendelésekből |
| `Qty available` | Amit még megígérhet egy új ügyfélnek | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Még ki nem számlázott és át nem vett beszerzési megrendeléseken szereplő mennyiség | A beszerzési megrendelésekből |
| `Qty to be available` | Amit el tud majd adni, ha minden úton lévő áru megérkezett | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | A készletszint, amelyet tartani szeretne | A cikken beállított újrarendelési pont |
| `Qty to order` | Mennyit kell vásárolnia, hogy visszaálljon a kívánt szint | `Qty desired` − `Qty to be available`, ha ez nullánál több |

Amit érdemes megjegyezni:

**Tulajdonban lévő mennyiség = Készleten lévő mennyiség + Fogadandó mennyiség − Szállítandó mennyiség**

## Próbálja ki

Rögzítsen bizonylatokat egy cikkhez, és figyelje a számokat.

A példa a négy legfontosabb bizonylattal és a négy legfontosabb mennyiséggel indul. Kattintson egy beszerzési számlára, egy áruátvételre, egy értékesítési számlára és egy szállítólevélre, majd próbálja ki őket más sorrendben: szállítson ki a számlázás előtt, vagy számlázzon, mielőtt az áru megérkezik.

Ha ez már világos, a példa tetején lévő „+ Hozzáadás” gombbal vegye fel azokat a számlákat, amelyek egy lépésben mozgatják a készletet, majd a rendeléseket, végül az újrarendelést.

<div data-widget="inventory-qty"></div>

## Mit változtatnak meg az egyes bizonylatok

`q` a sorban szereplő mennyiség. A gondolatjel azt jelenti, hogy nincs változás.

| Bizonylat | Tulajdonban | Készleten | Fogadandó | Szállítandó | Fenntartott | Rendelésen |
|---|---|---|---|---|---|---|
| Beszerzési megrendelés | – | – | – | – | – | +q |
| Beszerzési számla | +q | – | +q | – | – | −q, ha a megrendeléshez kapcsolódik |
| Beszerzési számla, amelyen be van jelölve: `Also acts as goods receipt` | +q | +q | – | – | – | −q, ha kapcsolódik |
| Áruátvétel | – | +q | −q | – | – | −q, ha kapcsolódik, és még nincs kiszámlázva |
| Terhelési értesítő (visszáru a beszállítónak) | −q | – | −q | – | – | – |
| Terhelési értesítő, amelyen be van jelölve: `Also acts as goods receipt` | −q | −q | – | – | – | – |
| Értékesítési rendelés | – | – | – | – | +q | – |
| Értékesítési számla | −q | – | – | +q | −q, ha a rendeléshez kapcsolódik | – |
| Értékesítési számla, amelyen be van jelölve: `Also acts as delivery note` | −q | −q | – | – | −q, ha kapcsolódik | – |
| Szállítólevél | – | −q | – | −q | −q, ha kapcsolódik, és még nincs kiszámlázva | – |
| Jóváírás (visszáru az ügyféltől) | +q | – | – | −q | – | – |
| Jóváírás, amelyen be van jelölve: `Also acts as delivery note` | +q | +q | – | – | – | – |
| Pénzbevétel, amelynek egy sorában szerepel a cikk (készpénzes eladás) | −q | −q | – | – | – | – |
| Kifizetés vagy költségelszámolás a cikkel (készpénzes vásárlás) | +q | +q | – | – | – | – |
| Készletleírás | −q | −q | – | – | – | – |
| Készletátvitel | – | −q az egyik leltárhelyen, +q a másikon | – | – | – | – |
| Gyártási megrendelés | Kész cikk +, alapanyagok − | Ugyanez | – | – | – | – |

A készpénzes eladás és a készpénzes vásárlás azonnal mozgatja az árut: nincs „szállítandó” szakasz, amikor az ügyfél az áruval együtt távozik.

### Hogyan szabadulnak fel a rendelések

Egy rendelési sor akkor szűnik meg fenntartottnak, illetve rendelésen lévőnek számítani, amint **vagy** kiszámlázták, **vagy** kiszállították, attól függően, melyik történik előbb. Ettől kezdve a mennyiséget a `Qty to deliver` vagy a `Qty to receive` követi, vagy egyszerűen eltűnik.

Ahhoz, hogy ez működjön, a számlának vagy a szállítólevélnek kapcsolódnia kell a rendeléshez. Kapcsolódik, ha a rendelésből a `Copy to` gombbal hozza létre, vagy ha az űrlapján kiválasztja a rendelést.

## A jelölőnégyzet, amely mindent eldönt

Az értékesítési számlán: `Also acts as delivery note`.
A beszerzési számlán: `Also acts as goods receipt`.

| | A négyzet be van jelölve | A négyzet nincs bejelölve |
|---|---|---|
| Értékesítési számla | Az áru most kerül ki a `Qty on hand` értékéből | Az áru készleten marad, és a `Qty to deliver` oszlopban látszik, amíg nem rögzít szállítólevelet |
| Beszerzési számla | Az áru most adódik hozzá a `Qty on hand` értékéhez | Az áru a `Qty to receive` oszlopban látszik, amíg nem rögzít áruátvételt |

Ez bizonylatonkénti választás, nem a cégre vagy a cikkre vonatkozó beállítás. A Manager nem vizsgálja, hogy a `Delivery Notes` vagy az `Goods Receipts` lap be van-e kapcsolva.

::: warning A leggyakoribb készlethiba
Ha soha nem jelöli be a négyzetet, és soha nem rögzít szállítóleveleket vagy áruátvételeket, a `Qty on hand` ott marad, ahonnan indult, miközben a `Qty to deliver` és a `Qty to receive` korlátlanul nő. A `Qty owned` ettől még helyes.

Döntse el, hogyan dolgozik, majd állítsa be az `Form Defaults` menüpontban:

- **Az áru a számlával együtt mozog:** jelölje be mindkét négyzetet az értékesítési számlák és a beszerzési számlák `Form Defaults` beállításában.
- **Az áru külön mozog:** hagyja a négyzeteket üresen, és használja a `Delivery Notes` és az `Goods Receipts` lapot.
:::

## Kidolgozott példa

Ön székeket árul. Nincs semmi készleten.

| Lépés | Bizonylat | Készleten | Fogadandó | Szállítandó | Tulajdonban | Fenntartott | Rendelésen |
|---|---|--:|--:|--:|--:|--:|--:|
| 1 | Beszerzési megrendelés 20 darabra | 0 | 0 | 0 | 0 | 0 | 20 |
| 2 | Beszerzési számla 20 darabról, a megrendeléshez kapcsolva | 0 | 20 | 0 | 20 | 0 | 0 |
| 3 | Áruátvétel 20 darabról | 20 | 0 | 0 | 20 | 0 | 0 |
| 4 | Értékesítési rendelés 8 darabra | 20 | 0 | 0 | 20 | 8 | 0 |
| 5 | Értékesítési számla 8 darabról, a rendeléshez kapcsolva | 20 | 0 | 8 | 12 | 0 | 0 |
| 6 | Szállítólevél 8 darabról | 12 | 0 | 0 | 12 | 0 | 0 |

A 4. lépés után az `Qty available` 12: húsz van a polcon, nyolcat megígért. Az 5. lépés után még mindig 12: húsz van a polcon, nyolc egy ügyfélé.

## Lefúrás

Minden mennyiség hivatkozás.

| Kattintson ide | Hogy lássa |
|---|---|
| `Qty on hand` | A mennyiséget leltárhelyenként, majd a tranzakciókat |
| `Qty owned` | A cikk minden tranzakcióját, göngyölített összeggel |
| `Qty to deliver` | Mely ügyfelek várnak |
| `Qty to receive` | Mely beszállítóknak kell még szállítaniuk |
| `Qty reserved` | Az értékesítési rendeléseket |
| `Qty on order` | A beszerzési megrendeléseket |

## Újrarendelés

Jelölje be egy cikken az `Reorder point` négyzetet, és adja meg a `Qty desired` értékét. Vegye fel a listába a `Qty to order` oszlopot. Rendezze eszerint, és máris kész a bevásárlólistája, amely már számol az úton lévő és a már megígért készlettel.

## Negatív Készleten lévő mennyiség

A Manager megengedi, hogy a `Qty on hand` nulla alá menjen, és pirossal jeleníti meg. Azt jelenti, hogy a rögzített adatok szerint több ment ki, mint amennyi beérkezett. Szokásos okok: egy nem rögzített áruátvétel, az eladás után rögzített vásárlás, vagy egy beszerzési számla, amelyen nincs bejelölve a `Also acts as goods receipt` négyzet. Lásd [Készletproblémák](/inventory/troubleshooting/).
