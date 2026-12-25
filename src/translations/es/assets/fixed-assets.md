---
title: "Activos fijos y depreciación"
description: "Registre equipos, vehículos y edificios, reparta su costo entre los años en que los usa y resuelva su venta o su desecho."
sourceHash: "60f9b8881bfa"
---
Un activo fijo es algo que la empresa compra para usarlo durante varios años: un vehículo, una máquina, una computadora, mobiliario, un edificio. Su costo no es un gasto del año en que lo compra. Se reparte a lo largo de su vida útil. La parte que se carga a cada año se llama **depreciación**.

::: owner
Usted compra una furgoneta por 20,000 y espera usarla durante cinco años. Si los 20,000 completos recayeran sobre la ganancia de este año, este año se vería pésimo y los cuatro siguientes se verían demasiado bien, aunque la furgoneta trabajó igual de duro en cada uno. La depreciación carga una parte a cada año.
:::

## Las tres cuentas

| Cuenta | Tipo | Contiene |
|---|---|---|
| `Fixed assets, at cost` | Activo | Lo que usted pagó por los activos |
| `Fixed assets, accumulated depreciation` | Activo (negativo) | Toda la depreciación cargada hasta ahora |
| `Fixed assets - depreciation` | Gasto | La depreciación cargada en el período |

**Valor en libros** = costo − depreciación acumulada. Es el valor por el que el activo figura en el estado de situación financiera.

## 1. Crear el activo

Active `Fixed Assets` con `Customize`. Haga clic en `New Fixed Asset`.

| Campo | Qué introducir |
|---|---|
| `Item code` | Opcional: un número de activo |
| `Item name` | Por ejemplo, «Furgoneta de reparto, ABC-123» |
| `Description` | Opcional: número de serie, ubicación |
| `Depreciation rate` | Porcentaje anual. Lo usa la hoja de cálculo de depreciación |
| `Division` | Si usa divisiones |
| Cuentas de control | Si ha creado cuentas personalizadas, para el costo y para la depreciación acumulada |
| `Custom depreciation expense account` | Para cargar la depreciación de este activo a otra cuenta de gastos |

No hay ningún campo para el costo. El costo procede de la transacción con la que usted compró el activo.

## 2. Registrar la compra

En el pago o en la factura de compra del activo:

1. En la línea, elija la cuenta `Fixed assets, at cost`.
2. Elija el activo en el campo `Fixed asset` que aparece.
3. Introduzca el importe.

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Activos fijos, al costo (Furgoneta de reparto) | 20,000.00 | |
| Efectivo y equivalentes de Efectivo | | 20,000.00 |

El `Acquisition cost` del activo aparece ahora en la pestaña `Fixed Assets`.

Crear el activo no registra nada en sus cuentas. Hasta que usted introduzca la compra, permanece en la pestaña `Fixed Assets` sin costo. El documento que debe usar depende de cómo pagó:

| Cómo lo compró | Registre |
|---|---|
| Pagado de inmediato desde una cuenta bancaria o de efectivo | Pago |
| A crédito, a un proveedor | [Factura de compra](/purchases/purchase-invoices/) |
| Alguien lo pagó de su propio bolsillo | [Reclamación de gastos](/purchases/expense-claims/) |
| Con un préstamo que pagó directamente al vendedor | [Asiento de diario](/accountants/journal-entries/): debite `Fixed assets, at cost` → el activo y acredite la cuenta del préstamo |

::: note Las cuotas del préstamo no forman parte del activo
Cuando un préstamo paga un activo, cree primero una cuenta de pasivo para el préstamo. Las cuotas van a esa cuenta del préstamo, y los intereses, a una cuenta de gastos. No cambian el costo, la depreciación ni el valor en libros del activo.
:::

Los costos posteriores que mejoran el activo, como un motor nuevo, se añaden de la misma manera. Las reparaciones y el mantenimiento son gastos ordinarios.

Si usted ya era dueño del activo antes de empezar con Manager, introduzca su costo y su depreciación hasta la fecha en `Settings` → `Starting Balances` → `Fixed Assets`.

## 3. Registrar la depreciación

Manager no deprecia automáticamente. Usted introduce la depreciación, normalmente una vez al año o una vez al mes.

Active `Depreciation Entries`. Haga clic en `New Depreciation Entry`.

| Campo | Qué introducir |
|---|---|
| `Date` | El último día del período |
| `Reference`, `Description` | Opcionales |
| Líneas | `Fixed asset` y `Amount` por cada activo |

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Depreciación de Activos | 4,000.00 | |
| Depreciación acumulada de Activos (Furgoneta de reparto) | | 4,000.00 |

Manager suma lo que usted introduce. En la pestaña `Fixed Assets`, haga clic en la cifra de `Depreciation` de un activo para ver todos los registros hechos para él.

::: example Línea recta, mensual
Una máquina de embalaje cuesta 10,500 y debería durar 10 años, es decir, 120 meses. Cada mes usted introduce 10,500 ÷ 120 = 87.50.
:::

### Deje que Manager la calcule

`Reports` → `Depreciation Calculation Worksheet` calcula los importes por usted.

1. Haga clic en `New Report` e introduzca el período.
2. Para cada activo muestra la depreciación que calcula, la depreciación que usted ya introdujo para el período y la diferencia.
3. Haga clic en `New Depreciation Entry` en el informe. Manager rellena un registro de depreciación con las diferencias, fechado el último día del período. Revise las cifras, cambie las que necesite y haga clic en `Create`.

La hoja de cálculo usa el método de **saldo decreciente**: en cada período aplica la `Depreciation rate` del activo al valor en libros del inicio, en proporción al número de días. Los activos comprados durante el período se deprecian desde el día en que usted los compró.

Dos cosas que conviene saber:

- **Trabaje en orden de fechas.** La hoja de cálculo parte del valor en libros de cada activo en el primer día del período. Si la depreciación de un período anterior aún no se ha introducido, ese valor en libros es demasiado alto y el resultado también. Introduzca primero los períodos anteriores.
- **La tasa es por 365 días.** La depreciación de un día es la tasa anual ÷ 365, de modo que un año bisiesto da un resultado ligerísimamente más alto que un año normal.

### Comparación de los dos métodos

| Método | Cargo de cada año | Patrón |
|---|---|---|
| Línea recta | Costo × tasa | Igual todos los años, hasta llegar a cero |
| Saldo decreciente | Valor en libros × tasa | Mayor al principio, menor después, nunca llega del todo a cero |

<div data-widget="depreciation"></div>

Si usa el método de línea recta, o cualquier método que prescriban sus normas fiscales, calcule usted mismo los importes y escríbalos en el registro de depreciación. La hoja de cálculo es una comodidad, no un requisito.

## Leer la pestaña Propiedad, planta y equipo

| Columna | Significado |
|---|---|
| `Acquisition cost` | Total de lo que usted pagó |
| `Depreciation` | Depreciación acumulada |
| `Book value` | Costo menos depreciación |
| `Status` | `Active` o `Disposed` |

`Reports` → `Fixed Asset Summary` muestra el costo, la depreciación y el valor en libros de un período: un registro de activos fijos.

## 4. Vender o desechar un activo

Cuando un activo se vende, se desecha, se pierde o se regala, retírelo del estado de situación financiera. De lo contrario, el costo y la depreciación acumulada siguen creciendo con activos que usted ya no tiene.

Hágalo en este orden:

1. **Cargue la depreciación** hasta la fecha de baja, si esa es su política.
2. **Si lo vendió, registre primero la venta.** Introduzca un recibo (o una factura de venta, si el comprador paga más adelante) con fecha igual o anterior a la fecha de baja. En la línea elija la cuenta `Fixed assets, at cost` y después el activo, e introduzca el precio de venta. Esto reduce el valor por el que el activo figura en sus libros.
3. **Márquelo como dado de baja.** Edite el activo, marque `Disposed fixed asset`, introduzca la `Date of disposal` y haga clic en `Update`.

En la fecha de baja, Manager elimina lo que quede del activo en `Fixed assets, at cost` y en `Fixed assets, accumulated depreciation`, y lleva la diferencia a la cuenta de gastos `Fixed assets - loss on disposal`. Para usar otra cuenta, elíjala en el campo `Account` que aparece junto a la fecha.

Como el precio de venta ya se había descontado del activo, el importe que llega a `Fixed assets - loss on disposal` es el valor en libros menos el precio de venta: su pérdida en la venta. Si vendió por más del valor en libros, es un gasto negativo, es decir, una ganancia. Si desechó el activo y no recibió nada, es todo el valor en libros.

::: example
La furgoneta costó 20,000 y tiene 12,000 de depreciación acumulada, así que su valor en libros es de 8,000. Usted la vende por 9,500.

El recibo:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Efectivo y equivalentes de Efectivo | 9,500.00 | |
| Activos fijos, al costo (Furgoneta de reparto) | | 9,500.00 |

La baja, hecha por Manager:

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Depreciación acumulada de Activos (Furgoneta de reparto) | 12,000.00 | |
| Activos fijos, al costo (Furgoneta de reparto) | | 10,500.00 |
| Pérdida por Venta de Activos | | 1,500.00 |

Un saldo acreedor de 1,500 en una cuenta de gastos: una ganancia de 1,500 en la venta.
:::

::: warning Registre la venta antes de marcar la casilla
Un activo dado de baja ya no se puede elegir en transacciones nuevas, y en la baja solo se incluyen los importes con fecha igual o anterior a la fecha de baja. Si ya dio de baja el activo, puede desmarcar la casilla, introducir la venta y volver a marcarla, o bien registrar el recibo directamente en `Fixed assets - loss on disposal`. La cifra de ganancia es la misma de las dos maneras.
:::

`Reports` → `Fixed Asset Summary` muestra la historia completa de un período. Para cada activo, las compras aparecen en `Acquisition cost`; una venta registrada como se indicó arriba, en `Consideration received`; y los importes eliminados en la baja, en `Profit (loss)`. Una venta registrada directamente en `Fixed assets - loss on disposal` no aparece en este informe, porque no se contabilizó en el activo.

Un activo dado de baja permanece en la pestaña `Fixed Assets` con el estado `Disposed`, y su historial se conserva.

## Deducir todo el costo en el primer año

Algunas normas fiscales permiten deducir el costo total de un activo en el año en que se compra. Aun así, cree el activo y registre la compra como se indicó arriba. Después introduzca un registro de depreciación por todo el costo. El activo permanece en su registro con un valor en libros de cero, que es lo que usted quiere: sigue siendo suyo y, si lo vende más adelante, el precio de venta es una ganancia.

Si esas normas exigen que el activo siga en uso durante cierto número de años, lleve el control con [campos personalizados](/customize/custom-fields/) en los activos fijos, por ejemplo la fecha de puesta en servicio, el método utilizado y la fecha en que termina el plazo. Mostrados como columnas, convierten la pestaña `Fixed Assets` en un registro que usted puede consultar antes de dar de baja cualquier cosa.

## Artículos de poco valor

La mayoría de las empresas fijan un umbral por debajo del cual una compra es simplemente un gasto, aunque dure años: una engrapadora, una silla. Es posible que sus normas fiscales fijen ese umbral por usted.
