---
title: "Activos intangibles y amortización"
navTitle: "Activos intangibles"
description: "Software, licencias, patentes y fondo de comercio. La misma idea que los activos fijos, para cosas que no se pueden tocar."
sourceHash: "d767ff305c8a"
---
Un activo intangible es algo valioso que no tiene forma física y dura más de un año: software comprado, una licencia, una patente, una marca registrada, un derecho de franquicia, el fondo de comercio surgido al comprar una empresa.

Igual que el de un activo fijo, su costo se reparte a lo largo de su vida útil. En los activos intangibles, ese reparto se llama **amortización** en lugar de depreciación. Todo lo demás funciona de la misma manera.

| Activos fijos | Activos intangibles |
|---|---|
| Pestaña `Fixed Assets` | Pestaña `Intangible Assets` |
| Pestaña `Depreciation Entries` | Pestaña `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Los pasos

1. Active `Intangible Assets` y `Amortization Entries` con `Customize`.
2. Cree el activo: `New Intangible Asset`, con un `Item name` y una `Amortization rate`.
3. Registre la compra con un pago o una factura de compra. En la línea elija `Intangible assets, at cost` y después el activo.
4. Al final de cada período, registre la amortización con `New Amortization Entry`, o deje que `Reports` → `Amortization Calculation Worksheet` la calcule y haga clic en `New Amortization Entry` en el informe.
5. Cuando el activo se venda o ya no tenga ningún valor, edítelo, marque `Disposed intangible asset` e introduzca la fecha. Si lo vendió, registre primero el recibo en `Intangible assets, at cost` → el activo, exactamente igual que con un activo fijo.

Para el detalle de cada paso, lea [Activos fijos y depreciación](/assets/fixed-assets/) y sustituya los nombres según la tabla anterior.

Si usted ya tenía el activo antes de empezar con Manager, introduzca su costo y su amortización hasta la fecha en `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Un activo que no procede de una compra
No todos los activos intangibles se compran en una sola transacción. Parte del precio de una empresa que usted compra puede ser fondo de comercio o una lista de clientes. Los costos de desarrollo que primero contabilizó como gastos quizá deban figurar después como un activo, por ejemplo una patente. En esos casos, un [asiento de diario](/accountants/journal-entries/) traslada el importe: debite `Intangible assets, at cost` → el activo y acredite la cuenta en la que está ahora el costo. Sus normas contables deciden cuándo está permitido.
:::

## Qué cuenta como activo intangible

| Normalmente un activo intangible | Normalmente un gasto |
|---|---|
| Software comprado en propiedad con una licencia de varios años | Suscripciones mensuales de software |
| Una patente o una marca registrada que usted pagó por adquirir | Tasas de renovación |
| Un derecho de franquicia o de licencia que cubre varios años | Cuotas anuales de licencia |
| El fondo de comercio pagado al comprar una empresa | Publicidad, capacitación |

Las normas contables y fiscales sobre los intangibles varían. Pregunte a su contador cuáles de sus costos cumplen los requisitos.
