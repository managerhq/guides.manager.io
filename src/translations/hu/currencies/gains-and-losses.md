---
title: "Árfolyamnyereségek és -veszteségek"
description: "Honnan származik az Árfolyamnyereség (veszteség) soron látható összeg, mi a különbség a realizált és a nem realizált között, és hogyan ellenőrizheti."
sourceHash: "4ab156596423"
---
Ha vannak külföldi pénznemű egyenlegei, az eredménykimutatásában szerepel egy `Foreign exchange gains (losses)` nevű sor. Ön soha nem könyvel rá. Ez az oldal elmagyarázza, hogyan jut el a Manager ehhez az összeghez.

## A számítás

Valahányszor egy adott napra beszámoló készül, a Manager minden külföldi pénznemű bankszámlánál, ügyfélnél, beszállítónál, alkalmazottnál és különleges számlánál elvégzi a következőket:

1. Összeadja az egyenleget a **külföldi pénznemben** a beszámoló napjáig.
2. Összeadja, hogy ez az egyenleg milyen értéken szerepel **alappénznemben**, azon az árfolyamon, amelyen az egyes tranzakciókat rögzítették.
3. Átszámítja a külföldi pénznemű egyenleget a **záróárfolyamon**: ez a beszámoló napján vagy az előtt érvényes legfrissebb árfolyam.
4. A 3. és a 2. lépés eredményének különbsége a nyereség vagy a veszteség.

A mérleg az egyenleget záróárfolyamon számított értéken mutatja. A nyereség vagy a veszteség az `Foreign exchange gains (losses)` számlára kerül.

Egy időszakra az eredménykimutatás ennek az összegnek a **változását** mutatja az időszak kezdete előtti nap és az időszak utolsó napja között.

::: example
Egy euró-bankszámlán 5,000 EUR van. Az euró akkor érkezett, amikor az árfolyam 1.08 volt, így a könyvekben 5,400 USD értéken szerepel.

| A beszámoló napja | Záróárfolyam | Érték a mérlegben | Nyereség (veszteség) eddig |
|---|--:|--:|--:|
| március 31. | 1.10 | 5,500 | 100 |
| április 30. | 1.07 | 5,350 | (50) |

Az áprilisi eredménykimutatás 150 veszteséget mutat: ez a +100-ról −50-re történő elmozdulás.
:::

## Realizált és nem realizált

| | Jelentése |
|---|---|
| **Nem realizált** | Az egyenleg még nyitott. A nyereség csak papíron létezik, és a következő árfolyammal megváltozik |
| **Realizált** | Az egyenleget kiegyenlítették vagy átváltották. A nyereség végleges |

Az eredménykimutatás **nem** választja szét a kettőt. Az `Foreign exchange gains (losses)` sor a teljes összeg.

A realizált részt a `Reports` → `Realized Currency Gains and Losses` beszámolóban láthatja. Ez felsorolja a kiegyenlítéseket a következő adatokkal: `Acquisition cost`, `Settlement amount` és `Realized Gain`. A nem realizált rész az eredménykimutatásban szereplő összeg, csökkentve ennek a beszámolónak a végösszegével.

::: accountant
A realizált nyereségek beszámolója az összes egyenleget **pénznemenként** vonja össze, nem számlánként, és az így képzett állomány minden csökkenését az állomány átlagárfolyamán értékeli. Ezért az azonos külföldi pénznemű számlák közötti átutalás nem minősül realizálásnak. Ha az adószabályai más módszert írnak elő, például a számlánkénti „elsőként be, elsőként ki” elvet, azt a Manageren kívül számítsa ki.
:::

## A legfontosabb árfolyam: a záróárfolyam

Minden külföldi pénznemű egyenleg mérlegértéke a beszámoló napján vagy az előtt érvényes legfrissebb árfolyamtól függ. Ha az utolsó euróárfolyama januári, és júniusi mérleget készít, az euró a januári árfolyamon értékelődik.

Az időszak végi beszámolók elkészítése előtt rögzítse az időszak utolsó napjának árfolyamát. Lásd [Pénznemek beállítása](/currencies/setup/).

Ha egyáltalán nincs árfolyam, a Manager a kezdő árfolyamot használja, és ha az sincs, akkor 1-gyel számol.

## Miért változik az összeg, ha semmit sem módosítok

Mert minden alkalommal újraszámítódik. Egy új árfolyam felvétele megváltoztatja a záróárfolyamot minden olyan beszámolónál, amelynek a dátuma aznapra vagy későbbre esik. Ez szándékos: így maradnak az egyenlegek aktuális értéken.

Egy múltbeli időszak beszámolói csak akkor változnak, ha az időszakon belüli vagy az azt megelőző dátumú árfolyamot vesz fel vagy szerkeszt, vagy ha az időszak tranzakcióit szerkeszti. Ennek megakadályozására használja a [zárolás dátumát](/accountants/lock-date/).

## Egy egyenleg ellenőrzése

1. Az `Summary` lapon kattintson az ellenőrzőszámlára, például a `Accounts receivable` számlára.
2. Kattintson a külföldi ügyfél egyenlegére.
3. A tranzakciók listája minden összeget az ügyfél pénznemében és alappénznemben is megmutat, az átértékelést pedig külön sorban.

Teljesen szokványos, ha a külföldi pénznemű egyenleg nulla, az alappénznemű viszont nem: ez az alappénznemű összeg a kiegyenlített tranzakciók realizált nyeresége vagy vesztesége.

## Gyakori problémák

| Tünet | Valószínű ok |
|---|---|
| Hatalmas nyereség vagy veszteség | Nincs árfolyam a pénznemhez (ezért a Manager 1-gyel számolt), egy árfolyamot fordítva vittek be, vagy egy bizonylatot hibás árfolyammal mentettek el |
| Egy teljes egészében kifizetett számlán még mindig van egy kis egyenleg | A pénzbevételen nem volt pénznemösszeg, ezért a táblázatbeli árfolyam érvényesült. Szerkessze a pénzbevételt, és adja meg a külföldi pénznemű összeget |
| Egy külföldi pénznemű bankszámla egyenlege a Managerben eltér a bank szerintitől | A **külföldi** pénznemben hasonlítsa össze. Az alappénznemű érték soha nem fog egyezni semmivel, amit a bank mutat |
| Nyereség jelenik meg egy olyan számlán, amelyről azt gondolja, hogy alappénznemű | Ki van töltve a `Currency` mezője. Ellenőrizze az adatait |

## Kell-e valaha átértékelési naplóbejegyzést könyvelnem?

Nem. És „a biztonság kedvéért” se könyveljen ilyet: a Manager ettől függetlenül elvégezné a saját átértékelését, és a nyereség kétszer szerepelne.
