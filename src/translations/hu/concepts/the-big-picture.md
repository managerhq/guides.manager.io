---
title: "Számvitel tíz percben"
navTitle: "Számvitel tíz percben"
description: "A könyvelés egész gondolatmenete egyetlen oldalon, azoknak, akik sosem tanulták. Egy kis pékséggel, amelyet Ön is vezethet."
sourceHash: "d15c51860822"
---
A Manager használatához nem kell könyvelőnek lennie. Nagyjából azonban tudnia kell, mit jelentenek a képernyőn látható számok, mert a Manager az első naptól kezdve mutatja őket. Ez az oldal ezt a képet adja meg.

## Mire ad választ a könyvelés

A könyvvezetés két kérdésre válaszol:

1. **Hol tart most a vállalkozás?** Mije van, és kinek van rá követelése?
2. **Hogyan teljesített egy időszakban?** Többet keresett-e, mint amennyit felhasznált?

Mindkét kérdésnek megvan a maga kimutatása. Az első a **mérleg**. A második az **eredménykimutatás**. A Managerben mindkettő az első képernyőn, az `Summary` lapon látható, egymás mellett.

## Ötféle számla

Minden, amit rögzít, **számlákra** kerül. A számla itt nem más, mint egy névvel ellátott gyűjtőhely, például „pénz a bankban” vagy „bérleti díj”. Minden számla az öt fajta egyikébe tartozik:

| Fajta | Mit tartalmaz | Példák | Kimutatás |
|---|---|---|---|
| **Eszközök** | Amije a vállalkozásnak van | Pénz a bankban, az ügyfelek tartozásai, készlet, berendezések | Mérleg |
| **Kötelezettségek** | Amivel a vállalkozás másoknak tartozik | Kifizetetlen beszállítói számlák, kölcsönök, az állam számára beszedett adó | Mérleg |
| **Saját tőke** | Ami a tulajdonosoknak marad | A tulajdonosok által betett pénz és a cégben hagyott nyereség | Mérleg |
| **Bevételek** | Amit a vállalkozás megkeresett | Értékesítés, kapott kamat | Eredménykimutatás |
| **Költségek** | Amit a vállalkozás ennek megkereséséhez felhasznált | Bérleti díj, bérek, az eladott áruk bekerülési értéke | Eredménykimutatás |

## Az egyetlen szabály

Minden, amije a vállalkozásnak van, származik valahonnan. Vagy valaki kölcsönadta, vagy a tulajdonosok adták, vagy a vállalkozás kereste meg. Ezért ez mindig igaz:

**Eszközök = Kötelezettségek + Saját tőke**

Ezt a mondatot számviteli alapegyenletnek hívják. Emiatt „egyezik” a mérleg. Nem Önnek kell elérnie, hogy igaz legyen: ha minden eseményt helyesen rögzítenek, nem is lehet hamis.

A nyereség a tulajdonosoké, tehát **a nyereség a saját tőke része**. Amikor a vállalkozás 100-at keres, az eszközei 100-zal nőnek, és a saját tőke is. Ez köti össze a két kimutatást.

## Minden esemény két számlát érint

Mivel az egyenletnek igaznak kell maradnia, semmi sem változhat csak egy helyen. Ha pénz érkezik a bankba, annak mindig oka van: egy ügyfél fizetett, kölcsön érkezett, a tulajdonos pénzt tett be. Azt, hogy minden eseménynek mindkét oldalát rögzítjük, **kettős könyvvitelnek** nevezik.

A két oldalnak furcsa neve van: **tartozik** és **követel**. Egyelőre tekintse őket „bal oldalnak” és „jobb oldalnak”. A következő útmutató, a [Tartozik és követel](/concepts/debits-and-credits/) rendesen elmagyarázza őket.

## Próbálja ki: vezessen egy pékséget

Kattintson az alábbi eseményekre tetszőleges sorrendben. Két dolgot figyeljen: a rögzített könyvelési tételt és a két sávot, amelyek mindig egyforma hosszúak maradnak.

A példa kicsiben indul, öt eseménnyel. Ha ez már érthető, a tetején lévő „+ Hozzáadás” gombbal vegye hozzá a két kimutatást, aztán a halasztott fizetésű értékesítést és a hitelfelvételt, végül a készletet.

<div data-widget="ledger"></div>

Amit érdemes kipróbálni:

Az egyszerű változatban:

- Kattintson erre: `Owner puts in 10,000`. A pénzeszköz 10,000, és a vállalkozás semmit sem keresett. **A beérkező pénz nem ugyanaz, mint a bevétel.**
- Kattintson erre: `Buy an oven for 3,000`. A sávok hossza nem változik. **Ha tartós dolgot vásárol, az nem költség.** Az egyik eszközt cseréli egy másikra.
- Kattintson erre: `Sell 400 of bread for cash`, majd erre: `Pay 600 rent`. A bevétel növeli a tulajdonosok oldalát, a költség csökkenti.

A két kimutatás hozzáadása után ismételje meg ezeket a kattintásokat, és figyelje, melyik kimutatásba kerülnek az egyes események.

A halasztott fizetés és a kölcsönök hozzáadása után:

- Kattintson erre: `Borrow 5,000 from the bank`. A pénzeszköz nő, a nyereség nem. A hitelfelvétel sem bevétel.
- Kattintson erre: `Invoice a café 1,200 for cakes`. A nyereség nő, pedig pénz még nem érkezett. **A bevételt akkor szerzi meg, amikor az értékesítés megtörténik, nem akkor, amikor kifizetik.**
- Kattintson erre: `The café pays 1,200`. A pénzeszköz nő. A nyereség nem változik.
- Kattintson erre: `Owner takes out 500`. A pénzeszköz csökken. A nyereség nem változik. **A tulajdonos által kivett pénz nem költség.**

A készlet hozzáadása után:

- Kattintson erre: `Buy 800 of flour on credit`. Költség még nincs: a liszt eszköz a polcán.
- Kattintson erre: `Invoice a café 1,200 for cakes`. Ezúttal az értékesítés 500-nyi alapanyagot is átvisz a polcról a költségek közé, így a nyereség 700-zal nő, nem 1,200-zal.

::: manager Hogyan néz ki ez a Managerben
A fentiekhez hasonló könyvelési tételeket Önnek sosem kell beírnia. Kitölt egy pénzbevételt, egy kifizetést, egy értékesítési számlát vagy egy beszerzési számlát, és a Manager elkészíti a tételt. A pékség `Cash & cash equivalents`, `Accounts receivable` és `Accounts payable` számláját a Manager hozza létre Ön helyett. Lásd: [Hogyan vezeti a Manager Ön helyett a könyvelést](/concepts/documents-not-journals/).
:::

## Ugyanez a példa táblázatban

Ha szívesebben olvas, mint kattintgat, íme egy lehetséges út a pékség hónapján keresztül.

| Esemény | Eszközök | Kötelezettségek | Saját tőke | Eddigi nyereség |
|---|--:|--:|--:|--:|
| A tulajdonos betesz 10,000-et | 10,000 | 0 | 10,000 | 0 |
| 5,000 hitelfelvétel a banktól | 15,000 | 5,000 | 10,000 | 0 |
| Kemence vásárlása 3,000-ért | 15,000 | 5,000 | 10,000 | 0 |
| 800 értékű liszt vásárlása halasztott fizetéssel | 15,800 | 5,800 | 10,000 | 0 |
| 1,200-as számla egy kávézónak (a sütemények bekerülési értéke 500) | 16,500 | 5,800 | 10,700 | 700 |
| A kávézó kifizeti az 1,200-at | 16,500 | 5,800 | 10,700 | 700 |
| 600 bérleti díj kifizetése | 15,900 | 5,800 | 10,100 | 100 |

Minden sorban az eszközök megegyeznek a kötelezettségek és a saját tőke összegével.

## Amit érdemes megjegyezni

- A **mérleg** egy adott napon készült fénykép. Az **eredménykimutatás** egy időszakról készült film.
- Eszközök = Kötelezettségek + Saját tőke, mindig.
- A nyereség a saját tőkének az a növekedése, amelyet a vállalkozás maga keresett meg.
- A pénz és a nyereség két különböző dolog. Hogy miért, azt [A nyereség nem pénz](/concepts/profit-vs-cash/) című útmutató magyarázza el.
