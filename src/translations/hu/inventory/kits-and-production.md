---
title: "Készletcsomagok és gyártási megrendelések"
description: "Több cikk értékesítése egyetlen csomagként, és alapanyagok átalakítása késztermékké."
sourceHash: "874ed90b192b"
---
Két funkció kezeli a más cikkekből álló cikkeket. Egy dologban különböznek: a **készletcsomag** (a Manager képernyőin: „Leltárkészlet”) maga soha nincs raktáron, a **gyártási megrendelés** viszont új cikket hoz létre, amely raktárra kerül.

| | Készletcsomag | Gyártási megrendelés |
|---|---|---|
| Mi ez | Egyetlen sorként eladott csomag | Feljegyzés arról, hogy valamit elkészítettek |
| Van saját készletmennyisége | Nincs | Van: a kész cikké |
| Mikor kerülnek ki az összetevők a készletből | Az eladás pillanatában | A gyártás pillanatában |
| Mire jó | Ajándékcsomagok, kezdőcsomagok, eladáskor összeállított csomagok | Gyártás, raktárra történő összeszerelés, átcsomagolás |

## Készletcsomagok

### Csomag létrehozása

Lépjen a `Settings` → `Inventory Kits` menüpontba, és kattintson az `New Inventory Kit` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Item code`, `Item name` | Hogyan jelenik meg a csomag a bizonylatokon |
| `Unit Name` | Nem kötelező |
| `Bill of materials` | Az egy csomagban lévő készletcikkek és mindegyik mennyisége |
| `Autofill` mezők | Alapértelmezett leírás, eladási ár és adókód |
| `Custom income account` | Ha a csomag eladásait a `Inventory - sales` számlától eltérő számlára szeretné könyvelni |

### Csomag eladása

Válassza ki a csomagot az értékesítési számla, rendelés vagy árajánlat `Item` mezőjében. Az ügyfél egyetlen sort lát egyetlen árral.

A háttérben minden összetevő mennyisége csökken: a csomagonkénti mennyiségének és az eladott csomagok számának szorzatával. Minden összetevő költsége az értékesítési költségbe kerül.

::: example
A „Kávés kezdőcsomag” 1 kávédarálót és 2 zacskó kávébabot tartalmaz, és 90-ért kel el. Ön elad 3 csomagot.

- Bevétel: 270.
- Készlet: a darálók száma 3-mal, a kávébabos zacskóké 6-tal csökken.
- Értékesítési költség: 3 × a daráló egységköltsége + 6 × a kávébab egységköltsége.
:::

Nincs összeszerelési lépés, és magából a csomagból nincs mit megszámolni.

## Gyártási megrendelések

A gyártási megrendelés ezt mondja: „ezen a napon ezeket az anyagokat használtuk fel, és ennyi darabot készítettünk abból a cikkből”.

### Előkészítés

1. Hozzon létre készletcikkeket az alapanyagokhoz és a késztermékhez.
2. Kapcsolja be a `Production Orders` lapot a `Customize` gombbal.

### A gyártás rögzítése

Kattintson az `New Production Order` gombra.

| Mező | Mit kell megadni |
|---|---|
| `Date` | Mikor fejeződött be a gyártás |
| `Reference` | Nem kötelező |
| `Inventory Location` | Hol történt. Az alapanyagok erről a leltárhelyről kerülnek ki, és a késztermék is ide kerül |
| `Description` | Nem kötelező |
| `Finished item`, `Qty` | Mit készített és mennyit |
| `Bill of materials` | Minden alapanyag és a teljes tételhez felhasznált **összes** mennyiség, nem a darabonkénti |
| `Add non-inventory cost into production` | Jelölje be, ha olyan költségeket szeretne hozzáadni, amelyek nem alapanyagok. Minden sorban van `Account` és `Amount` |

### Mit csinál

- Minden alapanyag mennyisége csökken.
- A kész cikk mennyisége nő.
- Az alapanyagok költsége az aznapi egységköltségükön, plusz az Ön által hozzáadott költségek együtt adják a késztermék költségét.

::: example
100 üveg lekvárt készít 40 kg gyümölcsből (egységköltség 2.00), 30 kg cukorból (egységköltség 1.00) és 100 üvegből (egységköltség 0.50). Hozzáad 60 munkadíjat.

| | Menny. | Egységköltség | Költség |
|---|--:|--:|--:|
| Gyümölcs | 40 | 2.00 | 80.00 |
| Cukor | 30 | 1.00 | 30.00 |
| Üvegek | 100 | 0.50 | 50.00 |
| Munkadíj (hozzáadott költség) | | | 60.00 |
| **100 üveg lekvár** | | | **220.00** |

Egy üveg lekvár 2.20-ba kerül.
:::

### Munkadíj és általános költségek hozzáadása

A `Add non-inventory cost into production` beállítás egy összeget átvisz egy másik számláról a késztermék költségébe. A példában a 60 az Ön által választott számla, jellemzően a bérköltségszámla Követel oldalára kerül, és a `Inventory on hand` részévé válik. Ez a bérköltség így akkor jut el az eredménykimutatásba értékesítési költségként, amikor a lekvárt eladják, nem pedig bérként akkor, amikor kifizették.

### Utána futtassa le a Készletköltség-korrekciót

A kész cikk költsége az alapanyagai egységköltségétől függ, magának a kész cikknek az egységköltségét pedig a `Inventory Cost Correction` állítja be. Futtassa le a gyártási megrendelések rögzítése után. A láncokat is kezeli, amikor az egyik gyártási megrendelés terméke egy másiknak az alapanyaga. Lásd [Készletértékelés](/inventory/costing/).

### Raktáron lévő cikk javítása és feljavítása

A gyártási megrendelés egy már meglévő cikkhez is hozzáadhat költséget úgy, hogy nem készül belőle több. Adja meg a cikket a `Finished item` mezőben, a `Qty` mezőbe pedig írjon 0-t. Sorolja fel a felhasznált alkatrészeket az `Bill of materials` részben, a munkadíjat pedig a `Add non-inventory cost into production` beállítással adja hozzá.

Az alkatrészek kikerülnek a készletből. A költségük és a munkadíj hozzáadódik a kész cikk értékéhez. A cikk mennyisége nem változik, így az átlagköltsége nő.

::: example
Egy autókereskedő minden eladó autót készletcikként tart nyilván, és a pótalkatrészeket is. Egy használt autó eladása előtt a műhely felszerel két új gumiabroncsot a készletből, és 80 munkadíjat fordít rá. A gyártási megrendelésben az autó a kész cikk 0 mennyiséggel, az anyagjegyzékben két gumiabroncs szerepel, a hozzáadott költség pedig 80. A gumiabroncsok kikerülnek a készletből, az autó költsége pedig a gumiabroncsok költségével és 80-nal nő. Amikor az autót eladják, ez a teljes költség lesz az értékesítési költség.
:::

### Tudnivalók

- A gyártás egy lépésben kerül rögzítésre. Nincs külön „befejezetlen termelés” szakasz: akkor rögzítse a gyártási megrendelést, amikor az áru elkészült.
- Ha a ténylegesen felhasznált anyagok eltérnek a recepttől, azt rögzítse, amit ténylegesen felhasználtak.
- Átcsomagoláshoz, például egy 25 kg-os zsák 1 kg-os zacskókra osztásához használjon gyártási megrendelést: az alapanyag 1 zsák, a kész cikk 25 zacskó.

## Melyiket használjam?

- A készterméket a polcon tartja, és tudni szeretné, mennyi van belőle: gyártási megrendelés.
- A csomagot csak akkor állítja össze, amikor megrendelik: készletcsomag.
