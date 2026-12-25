---
title: "Hogyan működik a több pénznem kezelése"
description: "A külföldi pénznemek mögötti alapgondolatok a Managerben, egy euróban kiállított számlával, amellyel kísérletezhet."
sourceHash: "e65e509fb28f"
---
Ha mindig csak egyetlen pénznemmel dolgozik, hagyja ki ezt a részt. Ha van más pénznemű bankszámlája, vagy olyan ügyfelei, beszállítói, akik más pénznemben számláznak és fizetnek, olvasson tovább.

## Három alapgondolat

### 1. Egyetlen alappénznem

A könyveit egyetlen pénznemben vezeti: ez az **alappénznem**. Minden beszámoló ebben készül. Minden más pénznemű összeget a könyvek számára alappénznemre kell átszámítani.

### 2. Egyenlegek, amelyek külföldi pénznemben élnek

Egyes dolgok egyenlege valójában más pénznemben áll fenn: egy euró-bankszámlán euró van, és az az ügyfél, akinek euróban számláz, euróval tartozik Önnek. A Manager egymás mellett tartja nyilván a **külföldi pénznemű összeget** és annak **alappénznemű értékét**.

Ezek lehetnek külföldi pénznemben:

- bank- és készpénzszámlák
- ügyfelek
- beszállítók
- alkalmazottak
- különleges számlák

Minden más mindig alappénznemben van: a bevételi és költségszámlák, a készlet, a befektetett eszközök, a tőkeszámlák és a többi mérlegszámla.

### 3. Az árfolyamok változnak, tehát az értékek is

Egy euró, amellyel Önnek tartoznak, minden nap más összegű dollárt ér. Ezért:

- Amikor egy tranzakció megtörténik, **az aznapi árfolyamon** számítódik át, és az alappénznemű értéke rögzül.
- Amikor megnéz egy beszámolót, a még nyitott külföldi pénznemű egyenlegek **a beszámoló napján vagy az előtt érvényes legfrissebb árfolyamon** jelennek meg.
- A különbség **árfolyamnyereség vagy árfolyamveszteség**.

Ezt az átértékelést a Manager magától végzi el, valahányszor megnyit egy beszámolót. Önnek soha nem kell lekönyvelnie.

## Próbálja ki

A könyveit amerikai dollárban vezeti. Kiállít egy ügyfélnek egy 1,000 eurós számlát. A példa két árfolyammal indul: a számlázás napjáéval és a fizetés napjáéval. Mozgassa őket.

Ezután a példa tetején lévő „+ Hozzáadás” gombbal vegyen fel közéjük egy hó végi beszámolót, majd egy számlát, amely kifizetetlen marad.

<div data-widget="currency"></div>

Amit érdemes kipróbálni:

- Állítsa egyenlőre az árfolyamokat. Nincs se nyereség, se veszteség.
- Emelje meg a fizetéskori árfolyamot. Az euróból több dollár lesz, mint amennyit értékesítésként rögzített: ez nyereség.
- A hó végi beszámoló felvétele után emelje meg a január végi árfolyamot. A követelés több dollárt ér: januárban nyereség jelenik meg, pedig még semmit nem fizettek ki. Ez **nem realizált** nyereség.
- Változtassa meg újra a fizetéskori árfolyamot. Amint az ügyfél fizet, a nyereséget az rögzíti, ami ténylegesen beérkezett. Ez **realizált** nyereség.
- A kifizetetlen számla felvétele után törölje a jelölést a `The customer pays in February` mellől. A követelés nyitva marad, és folyamatosan átértékelődik.

## Ugyanez a példa számokban

| Dátum | Esemény | Árfolyam (1 EUR =) | A könyvekben |
|---|---|--:|---|
| jan. 10. | Számla: 1,000 EUR | 1.10 USD | 1,100 USD követelés és értékesítés |
| jan. 31. | Hó vége | 1.12 USD | A követelés 1,120 USD értéken szerepel. Januári nyereség: 20 |
| febr. 15. | Az ügyfél fizet; az Ön bankja 1,150 USD-re váltja át | 1.15 USD | A bankszámla 1,150 USD-vel nő. A követelés kiegyenlítve. Februári nyereség: 30 |

Teljes nyereség: 50, vagyis a beérkezett 1,150 mínusz az értékesítésként rögzített 1,100.

## Mi határozza meg egy bizonylat pénznemét

A legtöbb bizonylaton nem Ön választ pénznemet. Az abból következik, hogy a bizonylat kinek vagy minek szól.

| Bizonylat | A pénzneme megegyezik ennek a pénznemével |
|---|---|
| Értékesítési árajánlat, rendelés, számla; jóváírás | Az ügyfél |
| Beszerzési árajánlat, megrendelés, számla; terhelési értesítő | A beszállító |
| Pénzbevétel, kifizetés | A bank- vagy készpénzszámla |
| Bérelszámolás | Az alkalmazott |
| Naplóbejegyzés, költségelszámolás | Ön választja ki az űrlapon |

Ha tehát valakinek euróban szeretne számlázni, vegye fel eurós ügyfélként.

## Hová kerülnek a nyereségek és a veszteségek

Az eredménykimutatás egyetlen számlájára: ez az `Foreign exchange gains (losses)`. A Manager akkor veszi fel, amikor Ön létrehozza az első külföldi pénznemét.

## Mit kell tennie

1. Állítsa be az alappénznemet, és vegye fel a külföldi pénznemeket. Lásd [Pénznemek beállítása](/currencies/setup/).
2. Rendszeresen rögzítsen árfolyamokat: legalább minden hó végén és év végén.
3. Jelölje meg a bankszámlák, az ügyfelek és a beszállítók pénznemét.
4. A tranzakciókat a szokott módon vigye be. Lásd [Külföldi pénznemű tranzakciók](/currencies/transactions/).

A nyereség és a veszteség összegeinek értelmezéséről az [Árfolyamnyereségek és -veszteségek](/currencies/gains-and-losses/) című útmutató szól.
