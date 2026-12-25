---
title: "Inmovilizado material y amortización"
description: "Registra equipos, vehículos y edificios, reparte su coste entre los años en que los usas y contabiliza su venta o su retirada."
sourceHash: "60f9b8881bfa"
---
Un inmovilizado material es algo que la empresa compra para usarlo durante varios años: un vehículo, una máquina, un ordenador, mobiliario, un edificio. Su coste no es un gasto del año en que lo compras. Se reparte a lo largo de su vida útil. La parte que se carga cada año se llama **amortización**.

::: owner
Compras una furgoneta por 20,000 y esperas usarla durante cinco años. Si los 20,000 enteros fueran contra el beneficio de este año, este año parecería desastroso y los cuatro siguientes parecerían demasiado buenos, aunque la furgoneta haya trabajado lo mismo en cada uno. La amortización carga una parte a cada año.
:::

## Las tres cuentas

| Cuenta | Tipo | Qué contiene |
|---|---|---|
| `Fixed assets, at cost` | Activo | Lo que pagaste por los activos |
| `Fixed assets, accumulated depreciation` | Activo (negativo) | Toda la amortización cargada hasta ahora |
| `Fixed assets - depreciation` | Gasto | La amortización cargada en el periodo |

**Valor contable** = coste − amortización acumulada. Es el valor por el que el activo figura en el balance de situación.

## 1. Crear el activo

Activa `Fixed Assets` desde `Customize`. Haz clic en `New Fixed Asset`.

| Campo | Qué introducir |
|---|---|
| `Item code` | Opcional: un número de activo |
| `Item name` | Por ejemplo «Furgoneta de reparto, ABC-123» |
| `Description` | Opcional: número de serie, ubicación |
| `Depreciation rate` | Porcentaje anual. Lo usa la hoja de trabajo de cálculo de amortización |
| `Division` | Si usas divisiones |
| Cuentas de control | Si has creado cuentas personalizadas, para el coste y para la amortización acumulada |
| `Custom depreciation expense account` | Para cargar la amortización de este activo a otra cuenta de gasto |

No hay ningún campo para el coste. El coste procede de la transacción con la que lo compraste.

## 2. Registrar la compra

En el pago o en la factura de compra del activo:

1. En la línea, elige la cuenta `Fixed assets, at cost`.
2. Elige el activo en el campo `Fixed asset` que aparece.
3. Introduce el importe.

| Cuenta | Debe | Haber |
|---|--:|--:|
| Inmovilizado material, a coste (Furgoneta de reparto) | 20,000.00 | |
| Efectivo y equivalentes de efectivo | | 20,000.00 |

El `Acquisition cost` del activo aparece ahora en la pestaña `Fixed Assets`.

Crear el activo no registra nada en tus cuentas. Hasta que introduces la compra, está en la pestaña `Fixed Assets` sin coste. Qué documento usar depende de cómo lo pagaste:

| Cómo lo compraste | Registra |
|---|---|
| Pagado al contado desde una cuenta bancaria o de caja | Pago |
| A crédito a un proveedor | [Factura de compra](/purchases/purchase-invoices/) |
| Alguien lo pagó de su bolsillo | [Reclamación de gastos](/purchases/expense-claims/) |
| Con un préstamo que pagó directamente al vendedor | [Asiento del diario](/accountants/journal-entries/): carga `Fixed assets, at cost` → el activo y abona la cuenta del préstamo |

::: note Las cuotas del préstamo no forman parte del activo
Cuando un préstamo paga un activo, crea primero una cuenta de pasivo para el préstamo. Las cuotas van a esa cuenta del préstamo, y los intereses a una cuenta de gasto. No cambian el coste, la amortización ni el valor contable del activo.
:::

Los costes posteriores que mejoran el activo, como un motor nuevo, se añaden de la misma manera. Las reparaciones y el mantenimiento son gastos corrientes.

Si ya tenías el activo antes de empezar con Manager, introduce su coste y la amortización acumulada hasta la fecha en `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registrar la amortización

Manager no amortiza automáticamente. La amortización la introduces tú, normalmente una vez al año o una vez al mes.

Activa `Depreciation Entries`. Haz clic en `New Depreciation Entry`.

| Campo | Qué introducir |
|---|---|
| `Date` | El último día del periodo |
| `Reference`, `Description` | Opcionales |
| Líneas | `Fixed asset` y `Amount` por cada activo |

| Cuenta | Debe | Haber |
|---|--:|--:|
| Inmovilizado material - amortización | 4,000.00 | |
| Inmovilizado material, amortización acumulada (Furgoneta de reparto) | | 4,000.00 |

Manager suma lo que introduces. En la pestaña `Fixed Assets`, haz clic en la cifra de `Depreciation` de un activo para ver todos los asientos que se le han hecho.

::: example Lineal, mensual
Una máquina de embalaje cuesta 10,500 y debería durar 10 años, es decir, 120 meses. Cada mes introduces 10,500 ÷ 120 = 87.50.
:::

### Deja que Manager la calcule

`Reports` → `Depreciation Calculation Worksheet` calcula los importes por ti.

1. Haz clic en `New Report` e introduce el periodo.
2. Para cada activo muestra la amortización que calcula, la amortización que ya has introducido en el periodo y la diferencia.
3. Haz clic en `New Depreciation Entry` en el informe. Manager rellena un asiento de amortización con las diferencias, con fecha del último día del periodo. Comprueba las cifras, cambia las que haga falta y haz clic en `Create`.

La hoja de trabajo usa el método **degresivo**, de porcentaje constante: en cada periodo aplica la `Depreciation rate` del activo al valor contable del inicio, en proporción al número de días. Los activos comprados durante el periodo se amortizan desde el día en que los compraste.

Dos cosas que conviene saber:

- **Trabaja por orden de fechas.** La hoja de trabajo parte del valor contable de cada activo el primer día del periodo. Si todavía no se ha introducido la amortización de un periodo anterior, ese valor contable es demasiado alto, y el resultado también. Introduce primero los periodos anteriores.
- **La tasa es por 365 días.** La amortización de un día es la tasa anual ÷ 365, de modo que un año bisiesto sale muy ligeramente más alto que un año normal.

### Comparación de los dos métodos

| Método | Cargo de cada año | Evolución |
|---|---|---|
| Lineal | Coste × tasa | El mismo todos los años, hasta llegar a cero |
| Degresivo | Valor contable × tasa | Mayor al principio, menor después, sin llegar nunca del todo a cero |

<div data-widget="depreciation"></div>

Si usas el método lineal, o cualquier otro que prescriban tus normas fiscales, calcula tú los importes y escríbelos en el asiento de amortización. La hoja de trabajo es una comodidad, no una obligación.

## Leer la pestaña Inmovilizado material

| Columna | Significado |
|---|---|
| `Acquisition cost` | El total de lo que pagaste |
| `Depreciation` | La amortización acumulada |
| `Book value` | El coste menos la amortización |
| `Status` | `Active` o `Disposed` |

`Reports` → `Fixed Asset Summary` muestra el coste, la amortización y el valor contable de un periodo: un registro del inmovilizado material.

## 4. Vender un activo o darlo de baja

Cuando un activo se vende, se desecha, se pierde o se regala, sácalo del balance de situación. De lo contrario, el coste y la amortización acumulada siguen creciendo con activos que ya no tienes.

Hazlo en este orden:

1. **Carga la amortización** hasta la fecha de baja, si esa es tu política.
2. **Si lo has vendido, registra primero la venta.** Introduce un cobro (o una factura de venta, si el comprador paga más adelante) con fecha igual o anterior a la fecha de baja. En la línea, elige la cuenta `Fixed assets, at cost` y después el activo, e introduce el precio de venta. Esto reduce el valor por el que el activo figura en tu contabilidad.
3. **Márcalo como dado de baja.** Edita el activo, marca `Disposed fixed asset`, introduce la `Date of disposal` y haz clic en `Update`.

En la fecha de baja, Manager elimina lo que quede del activo en `Fixed assets, at cost` y en `Fixed assets, accumulated depreciation`, y lleva la diferencia a la cuenta de gasto `Fixed assets - loss on disposal`. Para usar otra cuenta, elígela en el campo `Account` que aparece junto a la fecha.

Como el precio de venta ya se había restado del activo, el importe que llega a `Fixed assets - loss on disposal` es el valor contable menos el precio de venta: tu pérdida en la venta. Si vendiste por más que el valor contable, es un gasto negativo, es decir, una ganancia. Si desechaste el activo y no obtuviste nada, es todo el valor contable.

::: example
La furgoneta costó 20,000 y tiene 12,000 de amortización acumulada, así que su valor contable es 8,000. La vendes por 9,500.

El cobro:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Efectivo y equivalentes de efectivo | 9,500.00 | |
| Inmovilizado material, a coste (Furgoneta de reparto) | | 9,500.00 |

La baja, que hace Manager:

| Cuenta | Debe | Haber |
|---|--:|--:|
| Inmovilizado material, amortización acumulada (Furgoneta de reparto) | 12,000.00 | |
| Inmovilizado material, a coste (Furgoneta de reparto) | | 10,500.00 |
| Inmovilizado material - pérdida en baja | | 1,500.00 |

Un abono de 1,500 en una cuenta de gasto: una ganancia de 1,500 en la venta.
:::

::: warning Registra la venta antes de marcar la casilla
Un activo dado de baja ya no se puede elegir en transacciones nuevas, y en la baja solo se incluyen los importes con fecha igual o anterior a la fecha de baja. Si ya has dado de baja el activo, puedes desmarcar la casilla, introducir la venta y volver a marcarla, o bien registrar el cobro directamente en `Fixed assets - loss on disposal`. La cifra del beneficio es la misma de las dos formas.
:::

`Reports` → `Fixed Asset Summary` muestra la historia completa de un periodo. Para cada activo, las compras aparecen en `Acquisition cost`, una venta registrada como se ha explicado en `Consideration received`, y los importes eliminados en la baja en `Profit (loss)`. Una venta registrada directamente en `Fixed assets - loss on disposal` no aparece en este informe, porque no se contabilizó en el activo.

Un activo dado de baja sigue en la pestaña `Fixed Assets` con el estado `Disposed`, y su historial se conserva.

## Amortizar todo el coste en el primer año

Algunas normas fiscales te permiten deducir el coste completo de un activo en el año en que lo compras. Crea igualmente el activo y registra la compra como se ha explicado. Después introduce un asiento de amortización por todo el coste. El activo sigue en tu registro con un valor contable de cero, que es lo que quieres: sigue siendo tuyo, y si lo vendes más adelante el precio de venta es una ganancia.

Si esas normas exigen que el activo siga en uso durante un número de años, llévalo controlado con [campos personalizados](/customize/custom-fields/) en el inmovilizado material, por ejemplo la fecha de puesta en servicio, el método utilizado y la fecha en que termina el plazo. Mostrados como columnas, convierten la pestaña `Fixed Assets` en un registro que puedes consultar antes de dar de baja cualquier cosa.

## Bienes de escaso valor

La mayoría de las empresas fijan un umbral por debajo del cual una compra es simplemente un gasto, aunque dure años: una grapadora, una silla. Puede que tus normas fiscales fijen ese umbral por ti.
