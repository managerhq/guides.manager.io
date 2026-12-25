---
title: "Saldos de apertura"
description: "Cómo traer a Manager una empresa que ya existe. Elegir una fecha de inicio e introducir lo que tenías y lo que debías ese día."
sourceHash: "54928ee58f72"
---
Una empresa recién creada no tiene nada que traer: sáltate esta guía. Una empresa que ya existe tiene saldos bancarios, facturas pendientes, mercancías, equipos y deudas el día en que empieza a usar Manager. Esos son sus saldos de apertura.

## Elige una fecha de inicio

Escoge el día a partir del cual todas las transacciones se introducirán en Manager. El primer día de un ejercicio es lo más fácil, porque puedes tomar las cifras del balance de cierre del año anterior. El primer día de cualquier mes también sirve.

Tus saldos de apertura son los saldos **al final del día anterior**.

Manager no tiene ningún campo para la fecha de inicio. Los saldos de apertura simplemente se colocan antes de cualquier transacción con fecha. Respetas tu fecha de inicio no introduciendo transacciones ordinarias con fecha anterior.

## Dónde se introducen los saldos de apertura

Ve a `Settings` → `Starting Balances`. La pantalla muestra una sección por cada clase de cuenta que puede tener uno. Abre una sección y haz clic en `New Starting Balance`.

| Sección | Qué introduces |
|---|---|
| `Bank and Cash Accounts` | La cuenta y su `Cleared balance`: el saldo del extracto bancario al inicio |
| `Sales Invoices` | Para una factura cobrada en parte antes del inicio: la factura y el `Partial payment` |
| `Purchase Invoices` | Lo mismo, para las facturas de proveedores |
| `Inventory Items` | Las cantidades y el `Average cost` de cada artículo |
| `Fixed Assets` | El `Acquisition cost` y la `Accumulated depreciation` de cada activo |
| `Intangible Assets` | El coste de adquisición y la amortización acumulada |
| `Investments` | La cantidad y el `Market price` |
| `Employees` | Si el saldo es `Debit` o `Credit`, y el importe |
| `Capital Accounts` | `Debit` o `Credit`, y el importe |
| `Special Accounts` | `Debit` o `Credit`, y el importe |
| `Balance Sheet Accounts` | Para las cuentas que has creado tú: `Debit` o `Credit`, y el importe |
| `Exchange Rates` | El tipo de cambio de cada moneda extranjera al inicio |

Las cuentas de ingresos y de gastos no tienen saldos de apertura. Empiezan de cero.

::: tip ¿Debe o haber?
Los activos van al debe. Los pasivos y el patrimonio neto van al haber. Así, un préstamo que debes va al haber. Los sueldos que debes a un trabajador van al haber. El dinero que te debe un trabajador va al debe.
:::

## Cuentas bancarias

Introduce en `Cleared balance` el saldo que figura en el extracto bancario al final del día anterior a tu fecha de inicio.

Si había cheques que habías emitido o ingresos que habías hecho y que aún no figuraban en el extracto, introduce cada uno como un pago o un cobro ordinario, con la fecha en que se emitió, y déjalo pendiente. Consulta [Conciliación bancaria](/banking/reconciliation/).

Para comprobarlo, mira la pestaña `Bank and Cash Accounts`. `Cleared balance` debe coincidir con el extracto y `Actual balance` debe coincidir con el saldo de tu contabilidad anterior; la diferencia la forman `Pending deposits` y `Pending withdrawals`.

## Clientes y proveedores

No existe un único «saldo de apertura» de un cliente. Manager necesita saber qué facturas están pendientes, para poder casar los cobros y para que los extractos y los informes de antigüedad sean correctos.

1. Crea cada factura que estaba pendiente al inicio en la pestaña `Sales Invoices`, con su fecha de emisión, su fecha de vencimiento y su referencia **originales**.
2. Si una factura se había cobrado en parte, ve a `Settings` → `Starting Balances` → `Sales Invoices`, haz clic en `New Starting Balance`, elige la factura e introduce en `Partial payment` el importe ya cobrado.

Haz lo mismo para los proveedores con `Purchase Invoices`.

Un cliente que te había pagado por adelantado, o al que debías una devolución, se introduce como una nota de crédito.

::: warning Las facturas antiguas y el beneficio de este año
Una factura con fecha anterior a tu fecha de inicio lleva su ingreso a esa fecha anterior. Si tu pestaña `Summary` (el resumen) muestra todo el tiempo, ese ingreso está incluido en la cifra de beneficio. Para dejarlo fuera, ajusta el periodo de esa pestaña a tu ejercicio actual: en la pestaña `Summary` haz clic en `Edit`, marca `Show balances for specified period` y fija las fechas. Consulta [La pestaña Informe](/reports/summary/).
:::

## Existencias

Para cada artículo, en `Settings` → `Starting Balances` → `Inventory Items`:

1. Elige el artículo en `Inventory Item`.
2. Marca `Qty on hand` e introduce la cantidad en cada ubicación.
3. Si habías comprado mercancías que no habían llegado, marca `Qty to receive` e introdúcelas por proveedor. Si habías vendido mercancías que no habías entregado, marca `Qty to deliver` e introdúcelas por cliente.
4. Introduce el `Average cost` por unidad. Manager muestra la `Qty owned` y el `Total cost`.

Después añade un coste unitario para el artículo, de modo que tus primeras ventas tengan un coste: consulta [Cálculo del coste de las existencias](/inventory/costing/).

::: warning Las facturas antiguas también mueven existencias
Una factura pendiente que introduces con su fecha original sigue contando sus artículos de existencias. Una factura de venta antigua saca sus unidades del almacén y una factura de compra antigua mete las suyas, además del saldo de apertura. Por eso la cantidad inicial de un artículo es la cantidad **antes** de esas facturas:

- suma a lo que contaste las unidades de las facturas de venta antiguas pendientes, y
- deja fuera las unidades de las facturas de compra antiguas pendientes.

Si las mercancías ya se habían entregado o recibido, marca `Also acts as delivery note` o `Also acts as goods receipt` en la factura antigua. Luego comprueba que `Qty on hand` en la pestaña `Inventory Items` coincida con lo que había realmente en las estanterías en tu fecha de inicio.
:::

## Inmovilizado material

Crea primero cada activo en la pestaña `Fixed Assets`. Después, en `Starting Balances` → `Fixed Assets`, introduce su `Acquisition cost` original y la `Accumulated depreciation` hasta la fecha de inicio. La diferencia es su valor contable.

## Todo lo demás del balance

Préstamos, impuestos adeudados, gastos devengados pendientes de pago, pagos anticipados: crea la cuenta en el cuadro de cuentas y después introduce su saldo en `Balance Sheet Accounts`.

Para `Tax payable`, lo más sencillo es introducir en esa cuenta, al haber, lo que debías a la administración tributaria al inicio.

## Cómo cuadra

Cada saldo de apertura lleva automáticamente su contrapartida a `Retained earnings`. Nunca introduces una cifra de cuadre y nada está «descuadrado» mientras vas por la mitad.

Cuando lo hayas introducido todo, `Retained earnings` es igual al activo menos el pasivo menos el capital de los propietarios al inicio, que es lo que debe ser.

## Comprueba tu trabajo

1. Abre `Reports` → `Balance Sheet` y crea un informe con fecha del día anterior a tu fecha de inicio.
2. Compáralo línea por línea con el balance de cierre de tu sistema anterior.
3. Compara el total de `Accounts receivable` con tu antigua lista de facturas de clientes pendientes, y el de `Accounts payable` con las facturas de proveedores pendientes.

Si `Retained earnings` difiere del sistema anterior, falta algo o algo está introducido en el lado equivocado, o el balance antiguo no cuadraba. Busca la causa y corrige ese saldo de apertura. No hagas un ajuste en `Retained earnings` para forzar que las cifras coincidan: eso esconde el error y deja mal otra cuenta.

## Si tu sistema anterior puede exportar un balance de sumas y saldos

Úsalo como lista de comprobación. Cada línea de balance que figure en él tiene que acabar en Manager a través de una de las secciones anteriores. Las líneas de pérdidas y ganancias de un balance de sumas y saldos de cierre de ejercicio ya están dentro de las reservas y no se introducen.

Si empiezas a mitad de año y quieres tener en Manager los ingresos y los gastos del año hasta la fecha, introduce las transacciones desde el comienzo del año o bien haz un solo asiento del diario, con fecha del día anterior a tu fecha de inicio, con los totales acumulados del año de cada cuenta de ingresos y de gastos y con contrapartida en `Retained earnings`.
