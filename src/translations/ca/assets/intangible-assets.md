---
title: "Actius intangibles i amortització"
description: "Programari, llicències, patents i fons de comerç. La mateixa idea que els actius fixos, per a coses que no es poden tocar."
navTitle: "Actius intangibles"
sourceHash: "d767ff305c8a"
---
Un actiu intangible és una cosa de valor que no té forma física i que dura més d'un any: programari comprat, una llicència, una patent, una marca, un cànon de franquícia, el fons de comerç que sorgeix en comprar una empresa.

Com en un actiu fix, el seu cost es reparteix al llarg de la seva vida útil. En els actius intangibles, aquest repartiment s'anomena **amortització** en lloc de depreciació. Tota la resta funciona igual.

| Actius fixos | Actius intangibles |
|---|---|
| Pestanya `Fixed Assets` | Pestanya `Intangible Assets` |
| Pestanya `Depreciation Entries` | Pestanya `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` (Manager mostra el mateix nom, «Taxa d'amortització», per a tots dos camps) |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Els passos

1. Activeu `Intangible Assets` i `Amortization Entries` amb `Customize`.
2. Creeu l'actiu: `New Intangible Asset`, amb un `Item name` i una `Amortization rate`.
3. Registreu la compra amb un pagament o una factura de compra. A la línia trieu `Intangible assets, at cost` i després l'actiu.
4. Al final de cada període, registreu l'amortització amb `New Amortization Entry`, o deixeu que `Reports` → `Amortization Calculation Worksheet` la calculi i feu clic a `New Amortization Entry` a l'informe.
5. Quan l'actiu es ven o ja no té cap valor, editeu-lo, marqueu `Disposed intangible asset` i introduïu la data. Si l'heu venut, registreu primer el rebut a `Intangible assets, at cost` → l'actiu, exactament igual que amb un actiu fix.

Per al detall de cada pas, llegiu [Actius fixos i depreciació](/assets/fixed-assets/) i canvieu-hi els noms segons la taula anterior.

Si ja teníeu l'actiu abans de començar amb Manager, introduïu-ne el cost i l'amortització fins a la data a `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Un actiu que no prové d'una compra
No tots els actius intangibles es compren en una sola transacció. Una part del preu d'una empresa que compreu pot ser fons de comerç o una cartera de clients. Pot ser que uns costos de desenvolupament que primer vau comptabilitzar com a despeses s'hagin de reconèixer després com a actiu, per exemple una patent. En aquests casos, un [assentament comptable](/accountants/journal-entries/) traspassa l'import: càrrec a `Intangible assets, at cost` → l'actiu, abonament al compte on ara hi ha el cost. Les vostres normes comptables determinen quan això està permès.
:::

## Què hi entra

| Normalment és un actiu intangible | Normalment és una despesa |
|---|---|
| Programari comprat en propietat amb una llicència per a diversos anys | Subscripcions mensuals de programari |
| Una patent o una marca que heu pagat per adquirir | Taxes de renovació |
| Un cànon de franquícia o de llicència que cobreix diversos anys | Quotes anuals de llicència |
| El fons de comerç pagat en comprar una empresa | Publicitat, formació |

Les normes comptables i fiscals dels intangibles varien. Pregunteu al vostre comptable quins dels vostres costos hi poden entrar.
