---
title: "A Manager által követett mennyiségek"
navTitle: "Mennyiségtípusok"
description: "Készleten lévő mennyiség, Tulajdonban lévő mennyiség, Szállítandó mennyiség, Számlázandó mennyiség, Fogadandó mennyiség, Fenntartott mennyiség és a többi. Mit jelentenek, mi változtatja meg őket, és egy szimulátor a kipróbálásukhoz."
sourceHash: "41f0388ef16c"
---
A legtöbb készletnyilvántartó rendszer cikkenként egyetlen számot tart nyilván: hány darab van belőle. A Manager többet is, mert arra a kérdésre, hogy „mennyi van nekünk?”, egynél több becsületes válasz létezik.

Tegyük fel, hogy tegnap kiszámlázott egy ügyfélnek 10 széket, és a székek még a raktárában várják a futárt. Hány széke van? Tíz áll ott. Egyik sem az Öné. A Manager mindkét tényt megmutatja.

## Két kérdés

**Kié?** A tulajdonjog a **számlákkal** változik. A beszerzési számlával az áru az Öné lesz. Az értékesítési számlával az ügyfélé. A könyvelés számára a tulajdonjog számít: a mérlegben szereplő készletérték annak az értéke, ami az Ön tulajdonában van.

**Hol van?** A hely az **áruátvételekkel és a szállítólevelekkel** változik. Az áruátvétel felteszi az árut a polcára. A szállítólevél leveszi onnan. Ezek a bizonylatok nem hordoznak pénzt, és soha nem érintik a könyvelési számláit.

A két kérdés közötti eltérés két további számot ad: az Ön tulajdonában lévő, de még meg nem érkezett árut, és a polcán lévő, de már nem az Ön tulajdonát képező árut.

Az eltérés fordított irányú is lehet, amikor az áru a számla előtt mozog: a polcán lévő, de még nem az Ön tulajdonát képező áru, és a már távozott, de még az Ön tulajdonában lévő áru. Ez még két számot ad.

## A mennyiségi oszlopok

A `Inventory Items` lapon kattintson az `Edit columns` gombra a megjelenítésükhöz.

| Oszlop | Jelentése | Hogyan számítódik |
|---|---|---|
| `Qty on hand` | Fizikailag az Ön birtokában van | Átvett áru mínusz kiszállított áru |
| `Qty to receive` | Kiszámlázták Önnek, de az áru még nem érkezett meg | Beszerzési számlák mínusz áruátvételek |
| `Qty awaiting invoice` | Az áru megérkezett, de a beszállító még nem számlázta ki Önnek | Áruátvételek mínusz beszerzési számlák |
| `Qty to deliver` | Ön kiszámlázta, de az árut még nem adta át | Értékesítési számlák mínusz szállítólevelek |
| `Qty to invoice` | Ön átadta az árut, de még nem számlázta ki | Szállítólevelek mínusz értékesítési számlák |
| `Qty owned` | Ami az Öné | `Qty on hand` + `Qty to receive` − `Qty awaiting invoice` − `Qty to deliver` + `Qty to invoice` |
| `Qty reserved` | Még ki nem számlázott és ki nem szállított értékesítési rendeléseken megígért mennyiség | Az értékesítési rendelésekből |
| `Qty available` | Amit még megígérhet egy új ügyfélnek | `Qty on hand` − `Qty to deliver` − `Qty reserved` |
| `Qty on order` | Még ki nem számlázott és át nem vett beszerzési megrendeléseken szereplő mennyiség | A beszerzési megrendelésekből |
| `Qty to be available` | Amit el tud majd adni, ha minden úton lévő áru megérkezett | `Qty available` + `Qty to receive` + `Qty on order` |
| `Qty desired` | A készletszint, amelyet tartani szeretne | A cikken beállított újrarendelési pont |
| `Qty to order` | Mennyit kell vásárolnia, hogy visszaálljon a kívánt szint | `Qty desired` − `Qty to be available`, ha ez nullánál több |

A `Qty to deliver` és a `Qty to invoice` ugyanannak az egyenlegnek a két oldala, amelyet a program ügyfelenként vezet: értékesítési számlák mínusz szállítólevelek. Ha egy ügyfélnek többet számlázott ki, mint amennyit kiszállított, a különbözet a `Qty to deliver`. Ha többet szállított ki, mint amennyit kiszámlázott, akkor a `Qty to invoice`. Egy ügyfélnél ugyanarra a cikkre soha nincs meg mindkettő.

A `Qty to receive` és a `Qty awaiting invoice` ugyanígy működik beszállítónként.

Mivel az egyenleget a program ügyfelenként és beszállítónként vezeti, az egyik nem oltja ki a másikat. Ha az egyik ügyfélnek 10 székkel tartozik, egy másiknak pedig 4 széket számlázás nélkül szállított ki, a cikknél a `Qty to deliver` 10, a `Qty to invoice` pedig 4.

Amit érdemes megjegyezni, ha mindig a számla az első:

**Tulajdonban lévő mennyiség = Készleten lévő mennyiség + Fogadandó mennyiség − Szállítandó mennyiség**

A teljes változat arra az esetre, ha az áru a számla előtt is mozog:

**Tulajdonban lévő mennyiség = Készleten lévő mennyiség + Fogadandó mennyiség − Számlára váró mennyiség − Szállítandó mennyiség + Számlázandó mennyiség**

## Próbálja ki

Rögzítsen bizonylatokat egy cikkhez, és figyelje a számokat.

A példa a négy legfontosabb bizonylattal és a négy legfontosabb mennyiséggel indul. Kattintson egy beszerzési számlára, egy áruátvételre, egy értékesítési számlára és egy szállítólevélre, majd próbálja ki őket más sorrendben: szállítson ki a számlázás előtt, vagy vegyen át árut, mielőtt a beszállító kiszámlázná Önnek. A `Qty to invoice` és a `Qty awaiting invoice` akkor jelenik meg a példában, amikor először szükség van rá.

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

### Amikor az áru a számla előtt mozog

A fenti táblázat azt feltételezi, hogy a számla az első. Ha az áru mozog előbb, a pár másik mennyisége változik:

| Bizonylat | Mi változik |
|---|---|
| Szállítólevél még ki nem számlázott áruról | `Qty to invoice` +q, a `Qty to deliver` pedig nem változik |
| Értékesítési számla már kiszállított áruról | `Qty to invoice` −q, a `Qty to deliver` pedig nem változik |
| Áruátvétel még ki nem számlázott áruról | `Qty awaiting invoice` +q, a `Qty to receive` pedig nem változik |
| Beszerzési számla már átvett áruról | `Qty awaiting invoice` −q, a `Qty to receive` pedig nem változik |

A tulajdonban és a készleten lévő mennyiség úgy változik, mint a fenti táblázatban.

A Manager a számlákat és az árumozgásokat ügyfél és cikk, illetve beszállító és cikk szerint párosítja, nem bizonylatonként. Az értékesítési számlán nem kell megnevezni a szállítólevelet, és egyiknek sem kell értékesítési rendeléshez kapcsolódnia.

Egy bizonylat mindkettőből végezhet valamennyit. Ha egy ügyfélnek kiszámlázott 6 széket, amelyek még Önnél vannak, és 10-et szállít ki, a `Qty to deliver` 6-tal csökken, a `Qty to invoice` pedig 4-gyel nő.

### Hogyan szabadulnak fel a rendelések

Egy rendelési sor akkor szűnik meg fenntartottnak, illetve rendelésen lévőnek számítani, amint **vagy** kiszámlázták, **vagy** kiszállították, attól függően, melyik történik előbb. Ettől kezdve a mennyiséget a program az ügyfélnél vagy a beszállítónál követi, nem a rendelésnél, vagy egyszerűen eltűnik:

| Mi történt előbb | Hová kerül a mennyiség |
|---|---|
| Értékesítési számla | `Qty to deliver`, amíg ki nem szállítja |
| Szállítólevél | `Qty to invoice`, amíg ki nem számlázza |
| Beszerzési számla | `Qty to receive`, amíg az áru meg nem érkezik |
| Áruátvétel | `Qty awaiting invoice`, amíg a beszállító ki nem számlázza Önnek |

Ezért elég bármelyik ahhoz, hogy a rendeléssel végezzen. Akármelyik fele van még hátra, van egy mennyiség, amely folyamatosan emlékezteti rá.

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

Ugyanez az eladás úgy, hogy előbb az áru megy ki. Az 1–4. lépés megegyezik a fentiekkel.

| Lépés | Bizonylat | Készleten | Szállítandó | Számlázandó | Tulajdonban | Fenntartott |
|---|---|--:|--:|--:|--:|--:|
| 4 | Értékesítési rendelés 8 darabra | 20 | 0 | 0 | 20 | 8 |
| 5 | Szállítólevél 8 darabról, a rendeléshez kapcsolva | 12 | 0 | 8 | 20 | 0 |
| 6 | Értékesítési számla 8 darabról | 12 | 0 | 0 | 12 | 0 |

Az 5. lépés után a székek távoztak, a rendelés már semmit sem tart fenn, és Önnek még mindig 20 van a tulajdonában: a `Qty to invoice` alatt szereplő nyolc az Öné, amíg ki nem számlázza.

## Lefúrás

Minden mennyiség hivatkozás.

| Kattintson ide | Hogy lássa |
|---|---|
| `Qty on hand` | A mennyiséget leltárhelyenként, majd a tranzakciókat |
| `Qty owned` | A cikk minden tranzakcióját, göngyölített összeggel |
| `Qty to deliver` | Mely ügyfelek várnak |
| `Qty to invoice` | Mely ügyfeleknél van olyan áru, amelyet még nem számlázott ki |
| `Qty to receive` | Mely beszállítóknak kell még szállítaniuk |
| `Qty awaiting invoice` | Mely beszállítóknak kell még számlázniuk Önnek |
| `Qty reserved` | Az értékesítési rendeléseket |
| `Qty on order` | A beszerzési megrendeléseket |

## Újrarendelés

Jelölje be egy cikken az `Reorder point` négyzetet, és adja meg a `Qty desired` értékét. Vegye fel a listába a `Qty to order` oszlopot. Rendezze eszerint, és máris kész a bevásárlólistája, amely már számol az úton lévő és a már megígért készlettel.

## Miért működik így

A Manager számolási módjában három döntésnek érdemes ismerni az okát.

### Egy rendeléshez a kettő közül csak az egyik kell

Úgy tűnhet, hogy a rendelésnek nyitva kellene maradnia, amíg ki nem számlázták és ki nem szállították. A Manager a kettő közül az első után elengedi, a következő okokból:

- **Nem mindenki használja mindkét bizonylatot.** Ha bejelöli a `Also acts as delivery note` négyzetet, vagy egyáltalán nem követi a szállításokat, egy mindkettőre váró szabály minden rendelést örökre nyitva hagyna.
- **Csak az egyik bizonylatnak kell a rendeléshez kapcsolódnia.** A másik felét a program ügyfél és cikk szerint találja meg, így akkor is beszámít, ha senki sem választotta ki rajta a rendelést.
- **Semmi sem vész el.** A még hátralévő fele nem merül feledésbe, hanem átkerül: eladásnál a `Qty to deliver` vagy a `Qty to invoice`, beszerzésnél a `Qty to receive` vagy a `Qty awaiting invoice` mennyiségbe. Ezek a számok megmaradnak, amíg a második bizonylatot nem rögzítik.

A rendelés tehát egyetlen kérdésre válaszol: van-e rajta még olyasmi, amivel senki sem tett semmit? Az, hogy Ön mivel tartozik még egy ügyfélnek, vagy az ügyfél mivel tartozik még Önnek, az ügyfélre vonatkozó kérdés, és a Manager ott is válaszol rá.

### A számlákat és a szállításokat cikk szerint párosítja, nem egyenként

Tíz egyforma szék felcserélhető egymással. Ha három fuvarral 10-et szállított ki egy ügyfélnek, és a hónap végén egyszer számlázza ki őket, nem számít, melyik számlasor melyik fuvart fedezi: 10 kiszállítva és 10 kiszámlázva, így semmi sem marad nyitva.

Ezért nem kell az értékesítési számlán megnevezni a szállítóleveleit, és ezért működik további lépések nélkül a sok kis szállítás összevont számlázása.

### Minden ügyfelet és minden beszállítót külön számol

Az egyik ügyfélnek járó árut nem fedezi az az áru, amelyet valaki másnak szállított ki. Ha a kettőt összeadnák, az egyik ügyfélnek még járó 10 szék és egy másiknak számla nélkül kiszállított 10 szék úgy jelenne meg, mintha nem lenne teendő, holott két teendő van. Ugyanez érvényes a beszállítókra is.

## Negatív Készleten lévő mennyiség

A Manager megengedi, hogy a `Qty on hand` nulla alá menjen, és pirossal jeleníti meg. Azt jelenti, hogy a rögzített adatok szerint több ment ki, mint amennyi beérkezett. Szokásos okok: egy nem rögzített áruátvétel, az eladás után rögzített vásárlás, vagy egy beszerzési számla, amelyen nincs bejelölve a `Also acts as goods receipt` négyzet. Lásd [Készletproblémák](/inventory/troubleshooting/).
