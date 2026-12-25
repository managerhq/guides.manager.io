---
title: "Részlegek és projektek"
description: "Két módszer arra, hogy a cég egy részének nyereségét lássa. Részlegek az állandó egységekhez, például a fióktelepekhez, projektek azokhoz a munkákhoz, amelyeknek van kezdetük és végük."
sourceHash: "bb71ad9292a0"
---
Egyetlen könyvelés is választ adhat arra, hogy „hogyan teljesít a sydney-i fióktelep?” vagy „kerestünk-e a Smith-féle felújításon?”. A Managerben erre két eszköz szolgál.

| | Részlegek | Projektek |
|---|---|---|
| Mire való | A cég állandó egységei: fióktelepek, osztályok, alapok, termékvonalak | Olyan munkák, amelyeknek van kezdetük és végük: építési szerződés, rendezvény, ügyfélmegbízás |
| Mit követ | A bevételeket, a költségeket, valamint az eszközöket és a kötelezettségeket is | Csak a bevételeket és a költségeket |
| Hol állítható be | `Settings` → `Divisions` | A `Projects` lapon |
| Mit ad | Részlegenként eredménykimutatást és mérleget, egymás mellett | Projektenként egy nyereségadatot |

A kettő egyszerre is használható.

## Részlegek

### Létrehozás

`Settings` → `Divisions` → `New Division`. Adja meg a `Name` mezőt, és ha kívánja, a `Code` mezőt is.

Ha egy részleg megszűnik, szerkessze, és jelölje be az `Inactive` négyzetet. Új tranzakciókhoz a program többé nem kínálja fel, a korábbi időszakok beszámolóiban viszont megmarad.

### A tranzakciók megjelölése

Amint létezik egy részleg, kétféle helyen megjelenik a `Division` mező.

**A tranzakciók soraiban**, ha a sorban szereplő számla bevétel- vagy költségszámla, Ön által létrehozott mérlegszámla, vagy a `Retained earnings`. Itt az adott sorhoz választ részleget.

**A törzsadatok tételein**, olyan dolgoknál, amelyek egészükben egy részleghez tartoznak. A részleget egyszer állítja be a tételen, és annak minden tranzakciója követi:

- bankszámlák és készpénzszámlák
- ügyfelek és beszállítók
- alkalmazottak
- befektetett eszközök és immateriális javak
- készletcikkek
- tőkeszámlák és különleges számlák
- költségelszámolások kifizetői

A részleg nélküli tétel a cég egészéhez tartozik. Az egyenlege a teljes cég beszámolóiban jelenik meg, egyik részleg oszlopában sem.

Ha egy költséget több részleg között szeretne megosztani, rögzítse több sorban, részlegenként egyben, mindegyikben az összeg rá eső részével.

::: tip Részlegek bevezetése egy már működő cégnél
Nem kell mindent elölről kezdenie. Hozza létre a részlegeket, majd szerkessze az egyes bankszámlákat, ügyfeleket, beszállítókat, eszközöket és egyéb tételeket, és válassza ki a részlegüket. A korábbi tranzakcióik követik őket.
:::

### Ha a részlegek egymással állnak kapcsolatban

Ha az egyik részleg bankszámlája fizeti ki a másik részleg költségét, akkor az első részleg kölcsönt adott a másodiknak. A Manager minden részleget egyensúlyban tart azzal, hogy a különbözetet a `Interdivisional loan` nevű számlára könyveli. Ez a részleg mérlegében megjelenik, a teljes cég szintjén pedig nullára kiegyenlítődik.

### Beszámolók részlegenként

Az `Profit and Loss Statement`, a `Balance Sheet` és a `Trial Balance` beszámolóban minden oszlop beállítható egy-egy részlegre. Vegyen fel részlegenként egy oszlopot, hogy egymás mellett hasonlíthassa össze őket, és egy további oszlopban hagyja üresen a `Division` mezőt, hogy a teljes cég is látható legyen. Lásd: [Pénzügyi kimutatások](/reports/financial-statements/).

Egy részleg oszlopa csak azt tartalmazza, amit azzal a részleggel megjelöltek. A megjelöletlen bevételek és költségek csak a teljes cég oszlopában jelennek meg, ezért előfordulhat, hogy a részlegoszlopok összege nem adja ki azt.

A `Reports` → `Division Exception Report` megtalálja, amit elfelejtett megjelölni. Egy adott időszakra felsorolja azokat a bevétel- és költségszámlákat, amelyeken részleg nélküli összegek vannak. Kattintson egy összegre a tranzakciók megtekintéséhez, és nyissa meg mindegyiket a `Edit` gombbal, hogy megadja a részleget. A beszámoló csak azt tudja megmondani, hogy hiányzik a részleg, azt nem, hogy a kiválasztott részleg helyes-e.

## Projektek

### Létrehozás

Kapcsolja be a `Projects` lapot a `Customize` segítségével. Kattintson az `New Project` gombra, és adja meg a `Name` mezőt.

### A tranzakciók megjelölése

A `Project` mező megjelenik a pénzbevételek, a kifizetések, az értékesítési és a beszerzési számlák, a jóváírások és a terhelési értesítők, a naplóbejegyzések, a költségelszámolások, a bérelszámolások, a készletleírások és a beszerzési megrendelések soraiban. A program akkor kínálja fel, ha a sor bevétel vagy költség. Azok a sorok, amelyek csak mérlegszámlák között mozgatnak pénzt, például egy számla kifizetése, nem kapnak jelölést. A bevételt vagy a költséget már megjelölték a számlán, és ha a kifizetést is megjelölnék, kétszer számítana.

Ne vegyen fel számlákat a számlatükörbe egy projekt kedvéért. A projektek véget érnek, a számlák pedig végleg a beszámolókban maradnak.

### A Projektek lap olvasása

| Oszlop | Jelentése |
|---|---|
| `Income` | A projekthez rendelt bevételek |
| `Expenses` | A projekthez rendelt költségek |
| `Profit` | Bevételek mínusz költségek. Kattintson rá a projekt eredménykimutatásához |
| `Purchase Orders` | A projekt azon beszerzési megrendelései, amelyeket még nem számláztak ki: olyan költségek, amelyekre már elkötelezte magát |
| `Revised profit` | A nyereség, csökkentve ezekkel a kötelezettségvállalásokkal |

Ha egy projekt befejeződött, jelölje be rajta az `Inactive` négyzetet. Eltűnik a listákból, az előzményei pedig megmaradnak.

## Melyiket használjam?

- Ha valaha is **mérleget** szeretne róla, vagy addig fog létezni, ameddig a cég: részleg.
- Ha véget ér, és csak azt szeretné tudni, hogy hozott-e pénzt: projekt.
- Ha csak címkézni szeretne, például azt, hogy melyik értékesítő kötötte az üzletet, használjon inkább [egyéni mezőt](/customize/custom-fields/).
