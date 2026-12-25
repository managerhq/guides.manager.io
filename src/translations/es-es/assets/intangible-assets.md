---
title: "Inmovilizado intangible y su amortización"
navTitle: "Inmovilizado intangible"
description: "Programas informáticos, licencias, patentes y fondo de comercio. La misma idea que el inmovilizado material, para lo que no se puede tocar."
sourceHash: "d767ff305c8a"
---
Un inmovilizado intangible es algo valioso que no tiene forma física y que dura más de un año: un programa informático comprado, una licencia, una patente, una marca, un canon de franquicia, el fondo de comercio que surge al comprar un negocio.

Igual que en un inmovilizado material, su coste se reparte a lo largo de su vida útil. En el inmovilizado intangible ese reparto se llama igualmente **amortización**. Todo funciona de la misma manera. Por eso Manager muestra el mismo nombre para la pestaña de asientos de amortización, la tasa y la hoja de trabajo de uno y otro inmovilizado: en pantalla se distinguen por el lugar en el que aparecen, junto al inmovilizado al que pertenecen.

| Inmovilizado material | Inmovilizado intangible |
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

1. Activa `Intangible Assets` y `Amortization Entries` (la del inmovilizado intangible, que va justo debajo) desde `Customize`.
2. Crea el activo: `New Intangible Asset`, con un `Item name` y una `Amortization rate`.
3. Registra la compra con un pago o una factura de compra. En la línea, elige `Intangible assets, at cost` y después el activo.
4. Al final de cada periodo, registra la amortización con `New Amortization Entry`, o deja que `Reports` → `Amortization Calculation Worksheet` la calcule y haz clic en `New Amortization Entry` en el informe.
5. Cuando el activo se venda o ya no tenga ningún valor, edítalo, marca `Disposed intangible asset` e introduce la fecha. Si lo has vendido, registra antes el cobro en `Intangible assets, at cost` → el activo, exactamente igual que con un inmovilizado material.

Para el detalle de cada paso, lee [Inmovilizado material y amortización](/assets/fixed-assets/) y cambia los nombres con ayuda de la tabla anterior.

Si ya tenías el activo antes de empezar con Manager, introduce su coste y la amortización acumulada hasta la fecha en `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Un activo que no procede de una compra
No todos los inmovilizados intangibles se compran en una sola transacción. Parte del precio de un negocio que compras puede ser fondo de comercio o una cartera de clientes. Los gastos de desarrollo que primero contabilizaste como gastos pueden tener que figurar más adelante como un activo, por ejemplo una patente. En esos casos, un [asiento del diario](/accountants/journal-entries/) traslada el importe: carga `Intangible assets, at cost` → el activo y abona la cuenta en la que está ahora el coste. Tus normas contables deciden cuándo está permitido.
:::

## Qué se considera inmovilizado intangible

| Normalmente es un inmovilizado intangible | Normalmente es un gasto |
|---|---|
| Un programa informático comprado en propiedad con una licencia de varios años | Las suscripciones mensuales de programas informáticos |
| Una patente o una marca por cuya adquisición has pagado | Las tasas de renovación |
| Un canon de franquicia o de licencia que cubre varios años | Los cánones de licencia anuales |
| El fondo de comercio pagado al comprar un negocio | La publicidad, la formación |

Las normas contables y fiscales sobre los intangibles varían. Pregunta a tu asesor contable cuáles de tus costes cumplen los requisitos.
