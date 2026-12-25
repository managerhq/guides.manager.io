---
title: "Immateriális javak és amortizáció"
navTitle: "Immateriális javak"
description: "Szoftverek, licencek, szabadalmak és cégérték. Ugyanaz az elv, mint a befektetett eszközöknél, csak megfoghatatlan dolgokra."
sourceHash: "d767ff305c8a"
---
Az immateriális eszköz olyan értékes dolog, amelynek nincs fizikai formája, és egy évnél tovább szolgál: megvásárolt szoftver, licenc, szabadalom, védjegy, franchise-díj, egy vállalkozás megvásárlásakor keletkező cégérték (goodwill).

A bekerülési értéke, akárcsak a befektetett eszközöké, a hasznos élettartamára oszlik el. Az immateriális javaknál ezt az elosztást értékcsökkenés helyett **amortizációnak** nevezik. Minden más ugyanúgy működik.

| Befektetett eszközök | Immateriális javak |
|---|---|
| `Fixed Assets` lap | `Intangible Assets` lap |
| `Depreciation Entries` lap | `Amortization Entries` lap |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## A lépések

1. Kapcsolja be az `Intangible Assets` és az `Amortization Entries` lapot a `Customize` segítségével.
2. Hozza létre az eszközt: `New Intangible Asset`, az `Item name` és az `Amortization rate` megadásával.
3. Rögzítse a vásárlást kifizetéssel vagy beszerzési számlával. A sorban válassza az `Intangible assets, at cost` számlát, majd az eszközt.
4. Minden időszak végén rögzítse az amortizációt a `New Amortization Entry` gombbal, vagy számíttassa ki a `Reports` → `Amortization Calculation Worksheet` munkalappal, és kattintson a beszámolón a `New Amortization Entry` gombra.
5. Amikor az eszközt eladják, vagy már nincs értéke, szerkessze, jelölje be a `Disposed intangible asset` négyzetet, és adja meg a dátumot. Ha eladta, előbb rögzítse a pénzbevételt az `Intangible assets, at cost` → az eszköz számlára, pontosan úgy, mint egy befektetett eszköznél.

Az egyes lépések részleteit a [Befektetett eszközök és értékcsökkenés](/assets/fixed-assets/) című útmutatóban olvashatja el; a neveket a fenti táblázat alapján cserélje ki.

Ha az eszköz már a Manager használatának megkezdése előtt is az Öné volt, a bekerülési értékét és az addig elszámolt amortizációját a `Settings` → `Starting Balances` → `Intangible Assets` alatt adja meg.

::: note Eszköz, amely nem vásárlásból származik
Nem minden immateriális eszközt vásárolnak meg egyetlen tranzakcióval. Egy megvásárolt vállalkozás árának egy része lehet cégérték vagy ügyféllista. Előfordulhat, hogy az előbb költségként elszámolt fejlesztési költségeket később eszközként, például szabadalomként kell kimutatni. Ilyen esetekben [naplóbejegyzés](/accountants/journal-entries/) vezeti át az összeget: tartozik `Intangible assets, at cost` → az eszköz, követel az a számla, amelyen a költség most szerepel. Hogy ez mikor megengedett, azt az Önre vonatkozó számviteli standardok döntik el.
:::

## Mi számít annak

| Általában immateriális eszköz | Általában költség |
|---|---|
| Egy összegben megvásárolt szoftver több évre szóló licenccel | Havi szoftver-előfizetések |
| Szabadalom vagy védjegy, amelynek megszerzéséért fizetett | Megújítási díjak |
| Több évre szóló franchise- vagy licencdíj | Éves licencdíjak |
| Egy vállalkozás megvásárlásakor kifizetett cégérték | Reklám, képzés |

Az immateriális javakra vonatkozó számviteli és adószabályok eltérőek. Kérdezze meg a könyvelőjét, hogy mely költségei felelnek meg a feltételeknek.
