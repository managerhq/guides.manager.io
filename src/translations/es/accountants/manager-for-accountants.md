---
title: "Manager para contadores"
description: "Qué tiene Manager de diferente si usted ya conoce la partida doble. El libro mayor, las cuentas de control, el cierre del ejercicio y lo que le va a sorprender."
sourceHash: "4dc3ee6ed1d7"
---
Si ha usado otros programas de contabilidad, la mayor parte de Manager le resultará familiar. Algunas decisiones de diseño son lo bastante distintas como para que convenga conocerlas antes de empezar. Esta página las enumera y enlaza con el detalle.

## El libro mayor se deriva, no se almacena

Manager almacena documentos: recibos, pagos, facturas, recibos de nómina, asientos de diario. No almacena los registros del libro mayor. El libro mayor se genera a partir de los documentos cada vez que se necesita una cifra.

Consecuencias:

- **No hay paso de contabilización, ni lotes, ni estado «sin contabilizar».** Un documento guardado ya está en el libro mayor.
- **Las ediciones vuelven a contabilizar el pasado.** Cambiar una factura antigua, la cuenta asociada a un artículo de inventario, la cuenta de control de un cliente o la tasa de un código de impuesto cambia el libro mayor en todas las transacciones afectadas, en sus fechas originales.
- **La eliminación no deja asiento de reversión.** La pista de auditoría es la pantalla `History`, que registra cada creación, actualización y eliminación con los valores anteriores y posteriores, no una cadena de reversiones.
- **La integridad de los períodos es responsabilidad suya.** Use la [fecha de bloqueo](/accountants/lock-date/) una vez que haya informado un período.

## No hay cierre de ejercicio

Las cuentas de resultados nunca se cierran contra el patrimonio. Cada registro en una cuenta de resultados se cuenta, en el mismo momento, en `Retained earnings` en el estado de situación financiera. Por eso, un estado de situación financiera a cualquier fecha muestra las ganancias retenidas con el resultado hasta esa fecha incluido, y siempre cuadra.

Un estado de resultados simplemente suma las cuentas de ingresos y gastos entre dos fechas. Un ejercicio nuevo empieza de cero porque usted elige fechas nuevas. Consulte [Cierre del ejercicio](/accountants/year-end/).

## Los auxiliares son cuentas de control, de forma automática

Los clientes, los proveedores, las cuentas bancarias, los empleados, los artículos de inventario, los activos fijos, las inversiones, las cuentas de capital y las cuentas especiales son auxiliares. Cada uno se acumula en una cuenta de control que Manager crea cuando se añade el primer registro: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etc.

- No se puede registrar un importe en una cuenta de control sin indicar la subcuenta. Una línea a `Accounts receivable` pide el cliente. Si falta la subcuenta, el importe va a `Suspense`.
- El auxiliar siempre coincide con su cuenta de control, porque son los mismos datos.
- Puede crear cuentas de control adicionales y asignarles clientes, cuentas bancarias o activos concretos, por ejemplo para mostrar una tarjeta de crédito como pasivo. Consulte [Cuentas de control](/accountants/control-accounts/).

## El catálogo de cuentas empieza casi vacío

No hay un catálogo modelo ni un campo de «tipo» de cuenta. La naturaleza de una cuenta depende de dónde la coloque: en el lado del estado de situación financiera, bajo `Assets`, `Liabilities` o `Equity`, o en el lado del estado de resultados, en un grupo de ingresos o de gastos. La estructura del estado de resultados la construye usted con grupos y subtotales. Consulte [Catálogo de cuentas](/accountants/chart-of-accounts/).

Los códigos de cuenta son opcionales.

## Sin clasificar en lugar de errores de validación

Manager prefiere guardar un documento incompleto y señalarlo antes que negarse a guardarlo. Una línea sin cuenta, un asiento de diario descuadrado o una importación bancaria sin categorizar llevan el importe sin explicar a `Suspense`, que aparece en la pestaña `Summary` solo cuando tiene saldo. Consulte [La cuenta Sin clasificar](/accountants/suspense/).

## Libros en base devengado, base efectivo cuando la pida

Los libros se llevan siempre en base devengado. La base efectivo es una opción de los informes (`Accounting method`) en los estados financieros y en los informes de impuestos, y se calcula al momento reconociendo cada factura en proporción al importe pagado. Un solo juego de libros ofrece las dos vistas. Consulte [La ganancia no es efectivo](/concepts/profit-vs-cash/).

## Los pagos se asignan automáticamente, salvo que usted indique otra cosa

Un recibo registrado en `Accounts receivable` para un cliente, sin ninguna factura seleccionada, se aplica a las facturas de ese cliente empezando por la de vencimiento más antiguo. Lo mismo ocurre con los proveedores. Para cambiarlo, seleccione una factura en la línea. Consulte [Cobrar](/sales/getting-paid/).

## La moneda extranjera se revalúa en los informes, nunca con un asiento

Los saldos en moneda extranjera (cuentas bancarias, clientes, proveedores, empleados, cuentas especiales) se reexpresan al último tipo de cambio de la fecha del informe o anterior cada vez que se genera un informe. La diferencia va a `Foreign exchange gains (losses)`. Usted nunca registra un asiento de revaluación. En el estado de resultados no se separan los importes realizados de los no realizados; un informe aparte muestra la parte realizada. Consulte [Ganancias y pérdidas por diferencias de cambio](/currencies/gains-and-losses/).

## Inventario: permanente, con un paso de costeo que ejecuta usted

El inventario es permanente. Las compras se debitan en `Inventory on hand`. Las ventas registran el costo de ventas en la fecha de la factura usando un costo unitario con fecha. Esos costos unitarios no se mantienen automáticamente: usted ejecuta `Inventory Cost Correction`, que calcula un promedio ponderado móvil a partir del historial de transacciones y los actualiza. Hasta que lo haga, las ventas de un artículo sin costo unitario registran un costo de cero. Consulte [Costeo del inventario](/inventory/costing/).

Las cantidades se controlan en dos dimensiones, la propiedad y la ubicación física, de modo que se vean las mercancías facturadas pero no entregadas. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

## La depreciación se introduce, no se programa

No hay un proceso automático de depreciación. Un informe en forma de hoja de trabajo calcula los importes por el método de saldo decreciente y puede crear el registro por usted; todo lo demás lo introduce usted por importe. Consulte [Activos fijos y depreciación](/assets/fixed-assets/).

## Los saldos iniciales no tienen fecha

Los saldos iniciales se introducen en `Settings` → `Starting Balances`. Se sitúan antes de cualquier transacción con fecha y cada uno tiene su contrapartida en `Retained earnings`, así que no hay que cuadrar ningún asiento de apertura. Las cuentas por cobrar y por pagar se incorporan como facturas individuales pendientes de pago. Consulte [Saldos iniciales](/accountants/starting-balances/).

## Trabajar con clientes

- Un cliente que usa la edición de escritorio puede enviarle un archivo de copia de seguridad. Usted lo importa, trabaja y le devuelve una copia de seguridad. Solo uno de los dos debe introducir datos a la vez.
- En la edición de servidor o en la nube, el cliente lo añade a usted como usuario. Consulte [Usuarios y permisos](/admin/users-and-permissions/).
- Los cambios masivos se hacen copiando una lista a una hoja de cálculo, editándola y pegándola de vuelta. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).

## Referencia rápida

| Usted quiere | Vaya a |
|---|---|
| Ver la balanza de comprobación | `Reports` → `Trial Balance` |
| Ver el libro mayor de una cuenta | Haga clic en su saldo en `Summary`, o `Reports` → `General Ledger Transactions` |
| Registrar un ajuste | `Journal Entries` |
| Ver qué registra un documento | [Qué contabiliza cada transacción](/reference/postings/) |
| Bloquear un período | `Settings` → `Lock Date` |
| Ver quién cambió qué | `History`, arriba a la derecha dentro de la empresa |
