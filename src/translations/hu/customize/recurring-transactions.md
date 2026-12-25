---
title: "Ismétlődő tranzakciók"
description: "Állítson be ismétlődő számlákat, beszerzési számlákat, bérelszámolásokat és naplóbejegyzéseket, és hozza létre őket minden időszakban néhány kattintással."
sourceHash: "1a0ba54e5fab"
---
Egyes tranzakciók minden hónapban ugyanazok: a bérleti díj, egy átalánydíjas számla, egy fizetés, egy hiteltörlesztés. Az ismétlődő tranzakció ütemezéssel ellátott sablon. Amikor esedékessé válik, a Manager emlékezteti Önt, és létrehozza a bizonylatot.

## Mi ismétlődhet

Értékesítési árajánlatok, értékesítési rendelések, értékesítési számlák, beszerzési megrendelések, beszerzési számlák, pénzbevételek, kifizetések, számlaközi átutalások, bérelszámolások és naplóbejegyzések. Mindegyik akkor érhető el, ha a hozzá tartozó lap be van kapcsolva.

## Létrehozás

**Meglévő bizonylatból** (ez a legegyszerűbb): nyissa meg a bizonylatot a `View` gombbal, kattintson a `Copy to` gombra, és válassza az `New Recurring Sales Invoice` pontot vagy a megfelelőjét. A Manager átmásolja a tartalmat, Önnek csak az ütemezést kell megadnia.

**Elölről kezdve:** nyissa meg a `Settings` → `Recurring Transactions` menüpontot, válassza ki a fajtát, és kattintson a `New Recurring …` gombra.

### Az ütemezés

| Mező | Jelentése |
|---|---|
| Következő kiadási dátum | Milyen dátumot kapjon a következő bizonylat |
| `Every` | Milyen gyakran: megadott számú hónap, hét vagy nap. Éves ismétlődéshez adjon meg 12 hónapot |
| A hónap napja | Havi ütemezésnél: minden hónapban ugyanaz a nap, vagy az utolsó nap |
| Vége | `Until further notice`, vagy egy adott dátum |

Az űrlap többi része megegyezik a szokásos bizonylatéval: ügyfél vagy beszállító, sorok, összegek, adókódok. Az ismétlődő értékesítési számláknál a fizetési határidő is megadható napokban.

## Hogyan jönnek létre

Az ismétlődő tranzakciók **nem jönnek létre észrevétlenül**. A Manager megvárja az Ön jóváhagyását, hogy a tudta nélkül semmi ne kerüljön a könyveibe, és semmi ne menjen el az ügyfélnek.

1. Amikor egy sablon következő dátuma elérkezik, az érintett lap mellett megjelenik egy szám, a lapon pedig egy értesítés arról, hogy ismétlődő tranzakciók várnak létrehozásra.
2. Kattintson az értesítésre a függőben lévők listájának megtekintéséhez.
3. Jelölje be azokat, amelyeket létre szeretne hozni, és kattintson a `Batch Create` gombra.

Minden bizonylat:

- az ütemezett dátumát kapja,
- a soron következő automatikus hivatkozási számot kapja, és
- onnantól közönséges bizonylat. A szerkesztése nem változtatja meg a sablont.

A sablon következő dátuma ezután egy időközzel előrébb lép.

::: tip Lemaradás behozása
Ha három hónapja nem nyitotta meg a Managert, egy havi sablon három időszakkal van lemaradva. Minden `Batch Create` egy időszakot hoz létre, ezért ismételje addig, amíg semmi sem marad függőben.
:::

## Módosítás vagy leállítás

Nyissa meg a `Settings` → `Recurring Transactions` menüpontot, nyissa meg a sablont, és szerkessze. A módosítások az ezután létrehozott bizonylatokra érvényesek. A leállításhoz adjon meg záró dátumot, vagy törölje a sablont. A már létrehozott bizonylatokat ez nem érinti.

Ha egy időszakot ki szeretne hagyni, például mert egy ügyfél egy hónapra szünetelteti az előfizetését, szerkessze a sablont, és tegye át a következő kiadási dátumot arra a napra, amikor legközelebb valóban bizonylatot szeretne.

Ha csak egyetlen bizonylatot szeretne megváltoztatni, előbb hozza létre, majd magát a bizonylatot szerkessze.

## Ami alkalmanként kissé eltér

Ha az összeg minden alkalommal más, mint például a villanyszámlánál, az ismétlődő tranzakció akkor is munkát takarít meg: hozza létre a függőben lévők listájáról, majd írja át az összeget a bizonylaton.

## Ötletek

| Ismétlődő | Mire |
|---|---|
| Értékesítési számla | Bérlőknek felszámított bérleti díj, átalánydíjak, előfizetések, karbantartási szerződések |
| Beszerzési számla | Bérleti díj, lízing, biztosítási részletek, szoftver-előfizetések |
| Kifizetés | Hiteltörlesztések, állandó átutalási megbízások |
| Bérelszámolás | Havi fizetéses alkalmazottak |
| Naplóbejegyzés | Előre kifizetett költség havonkénti feloldása, havi elhatárolás |
| Számlaközi átutalás | Rendszeres átutalás megtakarítási vagy adótartalék-számlára |
