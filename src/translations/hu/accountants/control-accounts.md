---
title: "Ellenőrzőszámlák"
description: "A mérleg azon sorai, amelyek az ügyfelek, a beszállítók, a bankszámlák és más analitikus nyilvántartások összegét mutatják, és ezek megbontásának módja."
sourceHash: "9ddcd3f29660"
---
Az ellenőrzőszámla (a könyvelői szóhasználatban gyűjtőszámla) a mérleg egyetlen sora, amely sok egyedi egyenleget képvisel.

::: owner
A mérlegben a `Accounts receivable` sor azt mondja, hogy az ügyfelek összesen 12,400 összeggel tartoznak Önnek. Azt nem mondja meg, hogy ki. Az `Customers` lap igen: minden ügyfélnek saját egyenlege van, és ezek az egyenlegek együtt 12,400-at tesznek ki. A mérleg sora az ellenőrzőszámla. A mögötte álló ügyféllistát analitikus nyilvántartásnak nevezik.
:::

## A Manager által létrehozott ellenőrzőszámlák

| Analitikus nyilvántartás (lap) | Alapértelmezett ellenőrzőszámla | Hol található |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | Eszközök |
| `Customers` | `Accounts receivable` | Eszközök |
| `Suppliers` | `Accounts payable` | Kötelezettségek |
| `Inventory Items` | `Inventory on hand` | Eszközök |
| `Fixed Assets` | `Fixed assets, at cost` és `Fixed assets, accumulated depreciation` | Eszközök |
| `Intangible Assets` | `Intangible assets, at cost` és `Intangible assets, accumulated amortization` | Eszközök |
| `Investments` | `Investments` | Eszközök |
| `Employees` | `Employee clearing account` | Kötelezettségek |
| `Capital Accounts` | `Capital Accounts` | Saját tőke |
| `Special Accounts` | `Special Accounts` | Eszközök |

Mindegyik akkor jelenik meg, amikor a lapján felveszi az első tételt.

## Ellenőrzőszámla használata egy tranzakcióban

Ha egy sorban ellenőrzőszámlát választ, a Manager megkérdezi, melyik alszámlára gondol:

- A `Accounts receivable` számla az `Customer` mezőt kéri, és választhatóan a `Invoice` mezőt.
- A `Accounts payable` számla a `Supplier` mezőt kéri, és választhatóan a `Invoice` mezőt.
- A `Fixed assets, at cost` számla a `Fixed asset` mezőt kéri.
- A `Capital Accounts` számla a tőkeszámlát kéri.
- A `Employee clearing account` számla az `Employee` mezőt kéri.

Ha az alszámlát üresen hagyja, a Manager nem tudja, kinek az egyenlegét kell módosítania, és az összeget a `Suspense` számlára könyveli.

## Miért lehet szüksége egynél többre

Alapértelmezés szerint minden analitikus nyilvántartáshoz egy sor tartozik. Ez néha kevés:

| Helyzet | Létrehozandó egyéni ellenőrzőszámlák |
|---|---|
| A hitelkártya tartozás, nem eszköz | Egy „Hitelkártyák” nevű ellenőrzőszámla a kötelezettségek között, bankszámlákhoz |
| Minden bankot külön sorban szeretne látni | Bankonként egy ellenőrzőszámla |
| Kapcsolt feleknek adott és tőlük kapott kölcsönök, különleges számlaként vezetve | „Adott kölcsönök” az eszközök és „Kapott kölcsönök” a kötelezettségek között |
| A járművek és a gépek külön jelenjenek meg | „Járművek, beszerzési ár”, „Gépek, beszerzési ár” és a hozzájuk tartozó halmozottértékcsökkenés-számlák |
| Az alapanyagok és a késztermékek külön jelenjenek meg | Két ellenőrzőszámla a készlethez |
| Vevőkövetelések és egyéb követelések | Két ellenőrzőszámla az ügyfelekhez |
| Fizetendő bérek és munkavállalói kölcsönök | Két ellenőrzőszámla az alkalmazottakhoz |

## Egyéni ellenőrzőszámla létrehozása

1. Nyissa meg a `Settings` → `Control Accounts` menüpontot.
2. Válassza ki, milyen fajta analitikus nyilvántartáshoz készül.
3. Kattintson a `New Control Account` gombra.
4. Adja meg a `Name` mezőt, ha kívánja, a `Code` mezőt is, és a `Group` mezőben válassza ki a mérleg azon csoportját, ahová a számla tartozik. Kattintson a `Create` gombra.

## Tételek hozzárendelése

Amint egy analitikus nyilvántartáshoz legalább egy egyéni ellenőrzőszámla létezik, a nyilvántartás minden tételének űrlapján megjelenik az `Control account` mező.

1. Nyissa meg a tételt a `Edit` gombbal: a bankszámlát, az ügyfelet, a befektetett eszközt és így tovább.
2. Az `Control account` mezőben válassza ki az ellenőrzőszámlát.
3. Kattintson a `Update` gombra.

Ha a mezőt üresen hagyja, a tétel az alapértelmezett ellenőrzőszámlán marad. A befektetett eszközöknél két mező van: egy a beszerzési árhoz, egy a halmozott értékcsökkenéshez.

A tétel összes tranzakciója, a múltbeliek és a jövőbeliek is, azonnal átkerül az új ellenőrzőszámlára. Ha az alapértelmezett ellenőrzőszámlát már egyetlen tétel sem használja, az eltűnik a számlatükörből. Továbbra is ez az alapértelmezett: egy új tétel, amelynél az `Control account` mező üres, visszahozza.

::: example Befektetett eszközök kategóriánként
Egy cég külön sorban szeretné látni a telkeket és épületeket, a gépjárműveket és a bútorokat, mindegyiket a saját halmozott értékcsökkenésével.

1. A `Settings` → `Control Accounts` menüpontban hozzon létre három ellenőrzőszámlát a befektetett eszközök beszerzési árához: „Telkek és épületek”, „Gépjárművek” és „Bútorok”.
2. Hozzon létre további hármat a halmozott értékcsökkenéshez: „Telkek és épületek, halmozott értékcsökkenés”, és ugyanígy a másik kettőhöz.
3. Tegye mind a hatot ugyanabba a mérlegcsoportba, hogy minden beszerzésiár-sor az értékcsökkenési sora mellett álljon.
4. A `Fixed Assets` lapon szerkessze az egyes eszközöket, és válassza ki mindegyikhez a két ellenőrzőszámláját.
:::

::: example Hitelkártya
1. `Settings` → `Control Accounts`, fajta: bankszámlák, `New Control Account`, név: „Hitelkártyák”, csoport: `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, név: „Céges Visa”, `Control account`: „Hitelkártyák”.
3. A kártyás vásárlásokat a „Céges Visa” számláról teljesített kifizetésként rögzítse. A kártyatartozás rendezését számlaközi átutalásként rögzítse a bankszámlájáról a „Céges Visa” számlára.

A kártya egyenlege mostantól a kötelezettségek között jelenik meg.
:::

## Ha már nincs rá szükség

Nyissa meg az ellenőrzőszámlát a `Edit` gombbal, és jelölje be az `Inactive` négyzetet. A számla eltűnik a választólistákból, az előzményei pedig megmaradnak. Csak az Ön által létrehozott ellenőrzőszámlák tehetők inaktívvá, a beépítettek nem.
