---
title: "Saldos iniciales"
description: "Cómo incorporar a Manager una empresa que ya existe. Elegir una fecha de inicio e introducir lo que tenía y lo que debía ese día."
sourceHash: "54928ee58f72"
---
Una empresa recién creada no tiene nada que incorporar: sáltese esta guía. Una empresa que ya existe tiene saldos bancarios, facturas pendientes de pago, existencias, equipos y deudas el día en que empieza a usar Manager. Esos son sus saldos iniciales.

## Elija una fecha de inicio

Elija el día a partir del cual todas las transacciones se introducirán en Manager. El primer día de un ejercicio es lo más fácil, porque puede tomar las cifras del estado de situación financiera de cierre del año anterior. El primer día de cualquier mes también sirve.

Sus saldos iniciales son los saldos **al final del día anterior**.

Manager no tiene ningún campo para la fecha de inicio. Los saldos iniciales simplemente se sitúan antes de cualquier transacción con fecha. Usted respeta su fecha de inicio no introduciendo transacciones ordinarias con fecha anterior.

## Dónde se introducen los saldos iniciales

Vaya a `Settings` → `Starting Balances`. La pantalla muestra una sección por cada clase de cuenta que puede tener saldo inicial. Abra una sección y haga clic en `New Starting Balance`.

| Sección | Qué introduce |
|---|---|
| `Bank and Cash Accounts` | La cuenta y su `Cleared balance`: el saldo del extracto bancario al inicio |
| `Sales Invoices` | Para una factura que se había pagado en parte antes del inicio: la factura y el `Partial payment` |
| `Purchase Invoices` | Lo mismo, para las facturas de proveedores |
| `Inventory Items` | Las cantidades y el `Average cost` de cada artículo |
| `Fixed Assets` | El `Acquisition cost` y la `Accumulated depreciation` de cada activo |
| `Intangible Assets` | El costo de adquisición y la amortización acumulada |
| `Investments` | La cantidad y el `Market price` |
| `Employees` | Si el saldo es `Debit` o `Credit`, y el importe |
| `Capital Accounts` | `Debit` o `Credit`, y el importe |
| `Special Accounts` | `Debit` o `Credit`, y el importe |
| `Balance Sheet Accounts` | Para las cuentas que usted mismo creó: `Debit` o `Credit`, y el importe |
| `Exchange Rates` | El tipo de cambio de cada moneda extranjera al inicio |

Las cuentas de ingresos y gastos no tienen saldos iniciales. Empiezan de cero.

::: tip ¿Débito o crédito?
Los activos son débitos. Los pasivos y el patrimonio son créditos. Así, un préstamo que usted debe es un crédito. Los sueldos que debe a un empleado son un crédito. El dinero que un empleado le debe a usted es un débito.
:::

## Cuentas bancarias

Introduzca en `Cleared balance` el saldo que muestra el extracto bancario al final del día anterior a su fecha de inicio.

Si había cheques que usted había emitido o depósitos que había hecho y que aún no figuraban en el extracto, introduzca cada uno como un pago o un recibo ordinario, con la fecha en que se emitió, y déjelo pendiente. Consulte [Conciliación bancaria](/banking/reconciliation/).

Para comprobarlo, mire la pestaña `Bank and Cash Accounts`. `Cleared balance` debe ser igual al extracto, y `Actual balance` debe ser igual al saldo de sus libros anteriores; la diferencia la explican `Pending deposits` y `Pending withdrawals`.

## Clientes y proveedores

No existe un único «saldo inicial» para un cliente. Manager necesita saber qué facturas están pendientes de pago, para poder asociar los pagos y para que los estados de cuenta y los informes de antigüedad sean correctos.

1. Para cada factura que estaba pendiente de pago al inicio, créela en la pestaña `Sales Invoices` con su fecha de emisión, su fecha de vencimiento y su referencia **originales**.
2. Si una factura se había pagado en parte, vaya a `Settings` → `Starting Balances` → `Sales Invoices`, haga clic en `New Starting Balance`, elija la factura e introduzca en `Partial payment` el importe ya recibido.

Haga lo mismo para los proveedores con `Purchase Invoices`.

Un cliente que le había pagado por adelantado, o al que usted le debía un reembolso, se introduce como una nota de crédito.

::: warning Las facturas antiguas y la ganancia de este año
Una factura con fecha anterior a su fecha de inicio lleva su ingreso en esa fecha anterior. Si su pestaña `Summary` muestra todo el tiempo, ese ingreso está incluido en la cifra de ganancia. Para dejarlo fuera, ajuste el período del Resumen a su ejercicio actual: en la pestaña `Summary` haga clic en `Edit`, marque `Show balances for specified period` y fije las fechas. Consulte [La pestaña Resumen](/reports/summary/).
:::

## Inventario

Para cada artículo, en `Settings` → `Starting Balances` → `Inventory Items`:

1. Elija el artículo en `Inventory Item`.
2. Marque `Qty on hand` e introduzca la cantidad en cada ubicación.
3. Si había comprado mercancías que no habían llegado, marque `Qty to receive` e introdúzcalas por proveedor. Si había vendido mercancías que no había entregado, marque `Qty to deliver` e introdúzcalas por cliente.
4. Introduzca el `Average cost` por unidad. Manager muestra los valores de `Qty owned` y `Total cost`.

Después añada un costo unitario para el artículo, de modo que sus primeras ventas tomen un costo: consulte [Costeo del inventario](/inventory/costing/).

::: warning Las facturas antiguas también mueven existencias
Una factura pendiente de pago que usted introduce con su fecha original sigue contando sus artículos de inventario. Una factura de venta antigua saca sus unidades de las existencias, y una factura de compra antigua añade sus unidades a las existencias, además del saldo inicial. Por eso, la cantidad inicial de un artículo es la cantidad **antes** de esas facturas:

- sume a lo que contó las unidades de las facturas de venta antiguas pendientes de pago, y
- deje fuera las unidades de las facturas de compra antiguas pendientes de pago.

Si las mercancías ya se habían entregado o recibido, marque `Also acts as delivery note` o `Also acts as goods receipt` en la factura antigua. Luego compruebe que `Qty on hand` en la pestaña `Inventory Items` sea igual a lo que realmente había en el estante en su fecha de inicio.
:::

## Activos fijos

Primero cree cada activo en la pestaña `Fixed Assets`. Después, en `Starting Balances` → `Fixed Assets`, introduzca su `Acquisition cost` original y la `Accumulated depreciation` hasta la fecha de inicio. La diferencia es su valor en libros.

## Todo lo demás del estado de situación financiera

Préstamos, impuestos adeudados, gastos devengados, pagos anticipados: cree la cuenta en el catálogo de cuentas y después introduzca su saldo en `Balance Sheet Accounts`.

Para `Tax payable`, lo más sencillo es introducir como crédito en esa cuenta lo que usted debía a la autoridad tributaria al inicio.

## Cómo cuadra

Cada saldo inicial registra automáticamente su contrapartida en `Retained earnings`. Usted nunca introduce una cifra de cuadre y nada queda «descuadrado» mientras está a medio camino.

Cuando lo haya introducido todo, `Retained earnings` es igual a los activos menos los pasivos menos el capital de los propietarios al inicio, que es lo que debe ser.

## Compruebe su trabajo

1. Abra `Reports` → `Balance Sheet` y cree un informe con fecha del día anterior a su fecha de inicio.
2. Compárelo línea por línea con el estado de situación financiera de cierre de su sistema anterior.
3. Compare el total de `Accounts receivable` con su lista anterior de facturas de clientes pendientes de pago, y el de `Accounts payable` con las facturas de proveedores pendientes de pago.

Si `Retained earnings` difiere del sistema anterior, falta algo o algo se introdujo en el lado equivocado, o el estado de situación financiera anterior no cuadraba. Busque la causa y corrija ese saldo inicial. No registre un ajuste en `Retained earnings` para forzar que las cifras coincidan: eso oculta el error y deja otra cuenta mal.

## Si su sistema anterior puede exportar una balanza de comprobación

Úsela como lista de verificación. Cada línea del estado de situación financiera que figure en ella debe acabar en Manager a través de alguna de las secciones anteriores. Las líneas de resultados de una balanza de comprobación de cierre de ejercicio ya están dentro de las ganancias retenidas y no se introducen.

Si empieza a mitad de un ejercicio y quiere tener en Manager los ingresos y gastos de este año hasta la fecha, introduzca las transacciones desde el comienzo del ejercicio, o bien registre un asiento de diario con fecha del día anterior a su fecha de inicio con los totales acumulados del año de cada cuenta de ingresos y gastos, con contrapartida en `Retained earnings`.
