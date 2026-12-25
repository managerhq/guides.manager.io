---
title: "Késedelmi díjak és korai fizetési kedvezmények"
description: "Számítson fel díjat a késve fizető ügyfeleknek, és jutalmazza azokat, akik korán fizetnek."
sourceHash: "6f0ed76f5a3a"
---
## Késedelmi díjak

A késedelmi díj többletdíj egy lejárt számlára. A Managerben ez önálló kis bizonylat, amely megnöveli az ügyfél tartozását az adott számlán.

### Beállítás

1. Kapcsolja be a `Late Payment Fees` lapot a `Customize` gombbal.
2. Minden olyan számlán, amelyre díjat szeretne felszámítani, jelölje be a `Late payment fees` négyzetet, és adja meg a havi százalékot. Ha minden új számlán szeretné, állítsa be az értékesítési számlák `Form Defaults` beállításánál.

### A díjak felszámítása

A Manager nem ad hozzá díjat észrevétlenül. Kiszámítja, melyek esedékesek, és megkérdezi Önt.

1. Nyissa meg a `Late Payment Fees` lapot. Ha vannak esedékes díjak, a Manager értesítést jelenít meg a függőben lévők számával.
2. Nyissa meg a függőben lévők listáját. Minden sor egy lejárt számla a Manager által kiszámított díjjal.
3. Jelölje be azokat, amelyeket fel szeretne számítani, és kattintson az `New Late Payment Fee` gombra.

A díj kiszámítása:

- Az első díj a számla esedékességét követő napon válik esedékessé.
- Minden további díj egy hónappal az előző után válik esedékessé.
- Az összeg a számla akkori esedékes egyenlege szorozva a havi százalékkal.

::: example A díjak kamatos kamatként halmozódnak
Egy 100.00 összegű számla havi 1.5% díjat számít fel. Az esedékességet követő napon a Manager 1.50 díjat javasol, és az esedékes egyenleg 101.50 lesz. Egy hónappal később a számla még mindig kifizetetlen, így a következő díj a 101.50 1.5%-a, azaz 1.52. A Manager minden díjat a korábbi díjakat is tartalmazó tartozásra számít ki.
:::

Hasznos tudnivalók:

- **Számlánként egyszerre egy díj.** Ha egy számla több hónapos késésben van, a függőben lévők listája csak a soron következő díját mutatja. Hozza létre, és a lista megmutatja a következőt. Ismételje, amíg semmi sem marad függőben. Erre azért van szükség, mert minden díj az előzőtől függ.
- **Rövid hónapok.** Az „egy hónappal később” a naptárhoz igazodik. Az október 31-i keltezésű díjat november 30-i, majd december 30-i követi.
- **Az idő a számla legutóbbi díjától számít**, a kézzel rögzítettet is beleértve. Egy mai keltezésű kézi díj a következő automatikus díjat a mai naptól számított egy hónapra tolja.
- **Kifizetett számlára nem jön több díj.** A díjak megszűnnek, amikor az esedékes egyenleg eléri a nullát.
- A `Closed invoice` jelölésű számla nem keletkeztet több díjat.

::: tip Megegyezés kisebb összegben
Ha kisebb díjban egyeznek meg, hogy egy régi számlát végre kifizessenek, törölje a már felszámított díjakat a `Late Payment Fees` lapon, a megállapodott összeget rögzítse kézzel egyetlen díjként, a számlán pedig törölje a `Late payment fees` jelölését, hogy a Manager ne javasoljon többet.
:::

Díjat kézzel is rögzíthet: `New Late Payment Fee`, majd `Date`, `Customer`, `Sales Invoice` és `Amount`.

### Mit eredményez

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Követelések/kinnlevőségek (az ügyfél, az adott számlán) | 15.00 | |
| Késedelmes fizetési díjak (bevétel) | | 15.00 |

A számla esedékes egyenlege a díjjal nő. A `Late payment fees` bevételi számlát a Manager veszi fel a számlatükörbe. Átnevezheti vagy másik csoportba helyezheti itt: `Settings` → `Chart of Accounts`.

## Korai fizetési kedvezmények

A korai fizetési kedvezmény ajánlat: aki ennyi napon belül fizet, kevesebbet fizet.

### A kedvezmény felajánlása

A számlán jelölje be a `Early payment discount` négyzetet. Adja meg a kedvezményt százalékban vagy összegben, a napok számát pedig a `If paid within` mezőben.

Az ajánlat rákerül a kinyomtatott számlára. A könyvelésben egyelőre semmi sem változik, mert nem tudni, él-e vele az ügyfél.

A napok a számla kiállításának dátumától számítanak. A százalék a számla adót is tartalmazó végösszegére vonatkozik.

Ez nem azonos a sorokban található `Discount` oszloppal. A sorkedvezmény mindenkinek és azonnal csökkenti az árat. A korai fizetési kedvezmény feltételhez kötött, és a teljes számlára vonatkozik.

### Ha az ügyfél él vele

Az ügyfél időben befizeti a csökkentett összeget. Rögzítse a pénzbevételt arról az összegről, amelyet ténylegesen megkapott.

A számlán most kis egyenleg marad: a kedvezmény. A Manager észreveszi, hogy a számlát a kedvezményes időszakon belül fizették ki, és függőben lévő kedvezményként felsorolja a `Credit Notes` lapon. Nyissa meg a függőben lévők listáját, jelölje be a számlát, és kattintson az `New Credit Note` gombra. A jóváírás rendezi a fennmaradó egyenleget, és a kedvezménnyel csökkenti az árbevételt.

A kedvezményre az ügyfél akkor jogosult, ha a határidőig a kedvezmény kivételével mindent befizetett. Ennél kisebb részfizetés nem jogosít rá.

::: example
Egy 300.00 összegű számla 10% adóval együtt 330.00, és 5% kedvezményt kínál 10 napon belüli fizetés esetén. A kedvezmény 16.50.

Az ügyfél a 8. napon 313.50-et fizet. Ön 313.50 pénzbevételt rögzít a számlával szemben, így 16.50 marad esedékes. A Manager függőben lévő kedvezményként felsorolja a számlát. Az `New Credit Note` ezt hozza létre:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Értékesítés | 15.00 | |
| Fizetendő adó | 1.50 | |
| Követelések/kinnlevőségek (az ügyfél, az adott számlán) | | 16.50 |

A számla állapota most `Paid in full`.
:::

A jóváírás kelte az a nap, amikor létrehozza. Ugyanazokat a könyvelési számlákat és adókódokat (a Managerben: „Adó azonosító”) használja, mint a számla sorai, és a kedvezményt arányosan osztja el közöttük, így az árbevétel és az adó egyaránt csökken.

::: warning A kedvezményt terhelő adó
A legtöbb helyen a korai fizetési kedvezmény csökkenti az adóalapot, és a jóváírás éppen ezt teszi. Néhány helyen viszont az adót a teljes ár után kell megfizetni. Ha ez Önre is vonatkozik, szerkessze a jóváírást, és törölje a soraiból az adókódot, hogy a teljes kedvezmény az árbevételt csökkentse. Kérdezze meg a könyvelőjét, melyik szabály érvényes.
:::

### Ha az ügyfél késve fizet

A teljes összeggel tartozik. Ha mégis a csökkentett összeget fizette be, a számla részben kifizetetlen marad. Kérje be a különbözetet, vagy állítson ki róla kézzel jóváírást.
