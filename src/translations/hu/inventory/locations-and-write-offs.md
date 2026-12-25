---
title: "Leltárhelyek, átvitelek és leírások"
description: "Kövesse a készletet több helyen, mozgassa a helyek között, és rögzítse az elveszett, megsérült vagy felhasznált készletet."
sourceHash: "83c1ffe0bb75"
---
## Leltárhelyek

Ha több helyen tart készletet, például egy raktárban és egy boltban, két raktárban vagy egy furgonban, a Manager mindegyik helyen követni tudja a készleten lévő mennyiséget.

### Leltárhelyek beállítása

Lépjen a `Settings` → `Inventory Locations` menüpontba. Mindig van egy beépített leltárhely, az alapértelmezett, amelyet átnevezhet. Továbbiak felvételéhez kattintson az `New Inventory Location` gombra. Mindegyiknek van `Name` mezője és egy nem kötelező `Code` mezője.

Amikor felveszi az első leltárhelyeket, minden, ami már megvan, az alapértelmezett leltárhelyen található. Számolja meg, mi hol van, majd mozgassa át [készletátvitelekkel](#inventory-transfers).

Ha egy leltárhelyet már nem használ, szerkessze, és jelölje be az `Inactive` négyzetet. Eltűnik a listákból, az előzményei pedig megmaradnak.

### Használatuk

Amint egynél több leltárhelye van, az árut fizikailag mozgató bizonylatok megkérdezik, hogy hol:

| Bizonylat | Mező |
|---|---|
| Áruátvétel | `To` |
| Szállítólevél | `From` |
| Értékesítési számla, amelyen be van jelölve: `Also acts as delivery note` | `Inventory Location` |
| Beszerzési számla, amelyen be van jelölve: `Also acts as goods receipt` | `Inventory Location` |
| Pénzbevétel, kifizetés vagy költségelszámolás készletcikkel | `Inventory Location` |
| Készletleírás, gyártási megrendelés | `Inventory Location` |

Ha üresen hagyja, a program az alapértelmezett leltárhelyet használja.

### Mennyiségek megtekintése leltárhelyenként

- Kattintson egy cikk `Qty on hand` értékére a `Inventory Items` lapon.
- `Reports` → `Inventory Quantity by Location`.

A leltárhelyek csak a `Qty on hand` értékére vonatkoznak. A tulajdonjogot és a költséget a program a cikk egészére követi: az átlagköltség ugyanaz, bárhol is legyen a cikk.

## Készletátvitelek

Az átvitel az egyik leltárhelyről a másikra mozgatja a készletet. Nem változtat azon, hogy mennyi van az Ön tulajdonában és mennyit ér, és a könyvelési számláit sem érinti.

Kapcsolja be a `Inventory Transfers` lapot a `Customize` gombbal. Kattintson az `New Inventory Transfer` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Mikor mozgott az áru |
| `Reference` | Nem kötelező |
| `From` | A leltárhely, ahonnan elkerült |
| `To` | A leltárhely, ahová került |
| Sorok | `Item`, `Qty` |

A `Qty on hand` az egyik leltárhelyen csökken, a másikon nő. Az összeg nem változik.

Az átvitel azt mozgatja, ami fizikailag ott van, akár még az Ön tulajdonában van, akár már kiszámlázta egy ügyfélnek.

## Készletleírások

A leírás (a Manager képernyőin: „Leltár veszteségleírása”) azt a készletet vezeti ki, amely nem eladás miatt hiányzik:

- megsérült, lejárt vagy ellopott áru,
- leltározáskor talált hiány,
- a vállalkozás által saját célra felhasznált vagy mintaként elajándékozott áru.

Kapcsolja be a `Inventory Write-offs` lapot. Kattintson az `New Write-off` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Mikor történt a veszteség, vagy mikor derült ki |
| `Reference` | Nem kötelező |
| `Inventory Location` | Hol volt a készlet |
| `Description` | Miért |
| Sorok | `Inventory Item`, `Qty` |
| `Account` | A költségszámla, amelyre a költség kerül. Szokásos veszteségeknél hagyja az alapértelmezetten |
| `Tax Code` | Ha az adószabályai szerint a saját célra felhasznált áru után adót kell fizetni |
| `Project`, `Division` | Ha használja őket |

### Mit csinál

A `Qty on hand` és a `Qty owned` csökken. A cikkek költsége, az aznapi egységköltségükön, kikerül a `Inventory on hand` számláról.

3 darab leírása 6.00 egységköltséggel:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Leltár veszteségleírásai | 18.00 | |
| Rendelkezésre álló készlet | | 18.00 |

### Másik számla választása

| Helyzet | Számla |
|---|---|
| Elajándékozott minták | Egy marketingköltség-számla |
| Az irodában felhasznált áru | A megfelelő költségszámla |
| Készlet, amelyből a vállalkozás berendezése lett | `Fixed assets, at cost`, majd az eszköz |
| A tulajdonos által elvitt áru | `Capital Accounts` → a tulajdonos, tulajdonosi kivétként |

## Talált készlet: a többlet bevételezése

Néha több készlete van, mint amennyit a nyilvántartása mutat: a leltár többletdarabokat talál, a beszállító többet szállított, mint amennyit kiszámlázott, vagy előkerül egy korábban leírt áru. A többlet bevételezésére nincs külön lap. Használjon naplóbejegyzést.

1. `Journal Entries` → `New Journal Entry`.
2. Jelölje be az `Column` → `Item` és az `Column` → `Qty` négyzetet.
3. Az első sorban válassza ki a készletcikket. A számla `Inventory on hand` lesz. Írja be a talált mennyiséget a `Qty` mezőbe, a `Debit` oszlopba pedig ezeknek a daraboknak az értékét.
4. A második sorban ugyanezt az összeget írja a Követel oldalra, arra a számlára, amelyet a készletkorrekciókhoz használ. Általában az a számla a megfelelő választás, amelyre a leírásai kerülnek, így a leltárból adódó többletek és hiányok egy helyen egyenlítik ki egymást.

A Manager nem számítja ki Ön helyett az értéket. Ön választja meg:

| Helyzet | Alkalmazandó érték |
|---|---|
| Leltározáskor talált többletdarabok | Mennyiség × a cikk aktuális `Average cost` értéke. Az átlag nem változik |
| Korábban leírt áru, amely előkerült | Az eredeti leírás összege, hogy az pontosan visszafordítható legyen |
| Régóta nem vásárolt cikk | Mennyiség × egy aktuális beszállítói ár, ha a számviteli szabályai megengedik |

2 lámpa bevételezése 196.06 átlagköltségen:

| Könyvelési számla | Tartozás | Követel |
|---|--:|--:|
| Rendelkezésre álló készlet (Asztali lámpa, Menny. 2) | 392.12 | |
| Leltár veszteségleírásai | | 392.12 |

Egy naplóbejegyzéssel több cikket is bevételezhet: vegyen fel mindegyikhez egy Tartozás sort, a végösszeghez pedig egy Követel sort.

## Leltározás

Rendszeresen számolja meg a készletét: legalább év végén.

1. Vegye fel a `Qty on hand` oszlopot a `Inventory Items` listába, majd kattintson a `Copy to clipboard` gombra, és illessze be egy táblázatkezelőbe leltárívként.
2. Számoljon.
3. Minden olyan cikknél, ahol a megszámolt mennyiség **kisebb**, mint a Manager adata, rögzítsen leírást a különbözetről.
4. Minden olyan cikknél, ahol a megszámolt mennyiség **nagyobb**, először derítse ki az okát. Rendszerint egy vásárlás vagy áruátvétel nem lett rögzítve, vagy egy eladást kétszer rögzítettek. Javítsa ki. Ha nem talál okot, vételezze be a többletet. Lásd [Talált készlet: a többlet bevételezése](#stock-you-find-writing-on).
5. Futtassa le a `Inventory Cost Correction` műveletet.

Ha sok leírási sort szeretne egyszerre rögzíteni, használja a `Batch Create` funkciót. Lásd [Listák és tömeges eszközök](/customize/lists-and-bulk-tools/).
