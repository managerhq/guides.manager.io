---
title: "Évzárás és felhalmozott eredmény"
navTitle: "Évzárás"
description: "A Managerben nincs zárótétel. Hogyan működik a felhalmozott eredmény, mi a teendő az üzleti év végén, és egy ellenőrzőlista."
sourceHash: "44fa56712d7b"
---
Sok könyvelőrendszerben „le kell zárni az évet”: egy folyamat átvezeti az év nyereségét a felhalmozott eredménybe (eredménytartalékba), a bevétel- és költségszámlákat pedig nullára állítja. A Managerben nincs ilyen folyamat, mert nincs rá szükség.

## Hogyan működik

Minden bevétel- vagy költségszámlára könyvelt összeg ugyanabban a pillanatban a mérleg `Retained earnings` sorában is megjelenik.

Tehát:

- **A mérleg mindig tartalmazza az addig elért nyereséget.** A `Retained earnings` bármely napon az addig a napig valaha rögzített összes nyereség és veszteség, valamint mindaz, amit közvetlenül a `Retained earnings` számlára könyveltek.
- **Az eredménykimutatás csupán egy dátumtartományt ad össze.** Január 1. és december 31. között az adott évet mutatja. Az új év azért indul nulláról, mert Ön más dátumokat kér.

::: owner
Gondoljon egy autóra. A kilométer-számláló minden valaha megtett kilométert mutat: ez a felhalmozott eredmény. A napi számláló azokat a kilométereket mutatja, amelyeket azóta tett meg, hogy legutóbb elindította a számlálást: ez az eredménykimutatás. Az új év megkezdése a napi számláló gombjának megnyomása. A kilométer-számlálóval semmi sem történik.
:::

Az `Summary` lapon a jobb oldali `Net profit (loss)` már benne van a bal oldali `Retained earnings` sorban.

## Mit jelent az „évváltás” a Managerben

Egyetlen dolgot: módosítsa a megtekintett dátumokat.

1. Az `Summary` lapon kattintson a `Edit` gombra.
2. Jelölje be az `Show balances for specified period` négyzetet.
3. A `From` mezőben adja meg az új üzleti év első napját.
4. Kattintson a `Update` gombra.

A beszámolókhoz készítsen új beszámolót, vagy másolja le a tavalyit, és módosítsa a dátumait.

## Az év nyereségének megtekintése a korábbi évektől elkülönítve

A mérleg egyetlen `Retained earnings` összeget mutat. Ha látni szeretné, miből áll össze, használja a `Reports` → `Statement of Changes in Equity` beszámolót. Ez a felhalmozott eredménynél megmutatja az időszak eleji egyenleget, az időszak nyereségét vagy veszteségét, az egyéb mozgásokat és az időszak végi egyenleget.

## A nyereség átvezetése a tulajdonosokhoz

Az, hogy mi történik a nyereséggel, a vállalkozás fajtájától függ. Ebből semmi sem automatikus.

| Vállalkozás | Mi történik általában | Hogyan |
|---|---|---|
| Egyéni vállalkozó | A nyereség a tulajdonosé. Sokan a `Retained earnings` számlán hagyják; egyesek átvezetik a tulajdonos tőkeszámlájára | Naplóbejegyzés: tartozik `Retained earnings`, követel `Capital Accounts` → tulajdonos |
| Személyegyesítő társaság | A nyereséget a tagok a megállapodás szerint osztják fel egymás között | Naplóbejegyzés: tartozik `Retained earnings`, követel az egyes tagok tőkeszámlája |
| Tőketársaság | A nyereség a `Retained earnings` számlán marad, amíg osztalékot nem hagynak jóvá | Naplóbejegyzés: tartozik `Retained earnings`, követel egy „Fizetendő osztalék” számla |

Kidolgozott példákat a [Naplóbejegyzések](/accountants/journal-entries/) útmutatóban talál.

## Egyszerűbb beállítás egyéni vállalkozóknak

Ha Ön az egyetlen tulajdonos, a teljes nyereség az Öné, és a `Retained earnings` számlán lévő minden összeg is. Ilyenkor teljesen elhagyhatja a tőkeszámlákat és az év végi átvezetéseket.

1. Nyissa meg a `Settings` → `Chart of Accounts` menüpontot, kattintson a `Retained earnings` melletti `Edit` gombra, és nevezze át, például „Tulajdonosi tőke” névre.
2. Amikor pénzt tesz a vállalkozásba, a pénzbevételt erre a számlára rögzítse. Amikor pénzt vesz ki, a kifizetést erre a számlára rögzítse.
3. Adjon ezeknek a soroknak egységes leírást, például „Tulajdonosi kivét” és „Tulajdonosi befizetés”.

A mérlegben ekkor egyetlen saját tőke sor szerepel. Ha látni szeretné, mennyit vett ki az idén, készítsen `Statement of Changes in Equity` beszámolót az évre: a számla mozgásait a program leírás szerint összesíti, így minden „Tulajdonosi kivét” leírású sor egyetlen összegként jelenik meg az év nyeresége mellett.

Ez csak az egytulajdonosú vállalkozásnak felel meg. Ha tagok vagy részvényesek vannak, tudnia kell, mennyi az egyes személyek részesedése, és éppen erre valók a [tőkeszámlák](/assets/capital-accounts/).

## Év végi ellenőrzőlista

| Lépés | Útmutató |
|---|---|
| Egyeztesse minden bankszámláját a kivonatával az év zárónapjára | [Banki egyeztetés](/banking/reconciliation/) |
| Ürítse ki a `Suspense` számlát, és rendezze a nem kategorizált banki tranzakciókat | [A Függő számla](/accountants/suspense/) |
| Nézze át a `Aged Receivables` beszámolót. Írja le azokat a követeléseket, amelyeket nem fognak megfizetni | [Ügyfelek](/sales/customers/) |
| Nézze át a `Aged Payables` beszámolót. Ellenőrizze, nincs-e még nem rögzített beszállítói számla | [Beszállítók](/purchases/suppliers/) |
| Leltározza a készletet. Írja le a hiányokat. Futtassa a `Inventory Cost Correction` funkciót | [Készletértékelés](/inventory/costing/) |
| Rögzítse az éves értékcsökkenést | [Befektetett eszközök és értékcsökkenés](/assets/fixed-assets/) |
| Rögzítse az időbeli elhatárolásokat | [Naplóbejegyzések](/accountants/journal-entries/) |
| Adja meg az év zárónapjára érvényes árfolyamokat, ha vannak külföldi pénznemei | [Pénznemek beállítása](/currencies/setup/) |
| Vesse össze a `Tax payable` egyenlegét az adóbevallásaival | [Adóbeszámolók](/tax/tax-reports/) |
| Készítse el az eredménykimutatást, a mérleget és a főkönyvi kivonatot | [Pénzügyi kimutatások](/reports/financial-statements/) |
| Készítsen biztonsági mentést, és őrizze meg | [Biztonsági mentés és visszaállítás](/admin/backup/) |
| Állítsa a zárolás dátumát az év zárónapjára | [Zárolás dátuma](/accountants/lock-date/) |
| Állítsa át az `Summary` időszakát az új évre | Lásd fent |
