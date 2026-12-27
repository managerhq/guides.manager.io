---
title: "Manager para contadores"
description: "Qué tiene Manager de diferente si usted ya conoce la partida doble, y por qué está hecho así. El libro mayor, las cuentas de control, el cierre del ejercicio y más."
sourceHash: "aa8c8382c328"
---
Si ha usado otros programas de contabilidad, la mayor parte de Manager le resultará familiar. Algunas cosas funcionan de otra manera, cada una por una razón. Esta página explica cuáles son y qué gana usted con ellas, dice con claridad dónde el diseño le deja trabajo a usted y enlaza con el detalle.

## El libro mayor se deriva, no se almacena

Manager almacena documentos: recibos, pagos, facturas, recibos de nómina, asientos de diario. No almacena los registros del libro mayor. El libro mayor se genera a partir de los documentos cada vez que se necesita una cifra, de modo que el libro mayor y los documentos nunca pueden discrepar.

Lo que esto le aporta:

- **Un documento guardado ya está en el libro mayor.** No hay paso de contabilización, ni lotes, ni estado «sin contabilizar» que vigilar.
- **Usted corrige un error allí donde se cometió.** Corrija una factura antigua, la cuenta asociada a un artículo de inventario, la cuenta de control de un cliente o la tasa de un código de impuesto, y todas las transacciones afectadas quedan correctas en su fecha original. No hay reversiones ni nuevos registros que explicar después.
- **La pista de auditoría está completa sin asientos de reversión.** La pantalla `History` registra cada creación, actualización y eliminación con los valores anteriores y posteriores.
- **Usted decide cuándo un período es definitivo.** Establezca la [fecha de bloqueo](/accountants/lock-date/) una vez que haya informado un período, y nada de esa fecha o anterior podrá cambiar.

## El cierre del ejercicio no necesita asiento de cierre

Las cuentas de resultados nunca se cierran contra el patrimonio, porque no hace falta. Cada registro en una cuenta de resultados se cuenta, en el mismo momento, en `Retained earnings` en el estado de situación financiera. Por eso, un estado de situación financiera a cualquier fecha muestra las ganancias retenidas con el resultado hasta esa fecha incluido, y siempre cuadra.

Un estado de resultados suma las cuentas de ingresos y gastos entre dos fechas cualesquiera, de modo que un ejercicio nuevo empieza de cero porque usted elige fechas nuevas. No hay ningún proceso de cierre que ejecutar ni nada que reabrir si hay que corregir una cifra de un ejercicio anterior. Cualquier período se informa de la misma manera: un ejercicio económico, un año calendario o los últimos doce meses. Consulte [Cierre del ejercicio](/accountants/year-end/).

## Los auxiliares son cuentas de control, de forma automática

Los clientes, los proveedores, las cuentas bancarias, los empleados, los artículos de inventario, los activos fijos, las inversiones, las cuentas de capital y las cuentas especiales son auxiliares. Cada uno se acumula en una cuenta de control que Manager crea cuando se añade el primer registro: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etc.

- No se puede registrar un importe en una cuenta de control sin indicar la subcuenta. Una línea a `Accounts receivable` pide el cliente. Si falta la subcuenta, el importe va a `Suspense`.
- El auxiliar siempre coincide con su cuenta de control, porque son los mismos datos.
- Puede crear cuentas de control adicionales y asignarles clientes, cuentas bancarias o activos concretos, por ejemplo para mostrar una tarjeta de crédito como pasivo. Consulte [Cuentas de control](/accountants/control-accounts/).

## El catálogo de cuentas lo diseña usted

El catálogo de cuentas casi no tiene estructura fija. La estructura del estado de resultados la construye usted con grupos, grupos anidados y subtotales, de modo que un estado de varios pasos con la ganancia bruta, la ganancia operativa y cualquier otro subtotal que usted presente es cuestión de ordenarlo. No hay un campo de «tipo» de cuenta: la naturaleza de una cuenta depende de dónde la coloque, en el lado del estado de situación financiera, bajo `Assets`, `Liabilities` o `Equity`, o en el lado del estado de resultados, en un grupo de ingresos o de gastos. Por eso, el tipo de una cuenta y su lugar en los estados no pueden discrepar.

Por la misma razón no hay un catálogo modelo. Una empresa nueva empieza con solo unas pocas cuentas, y las cuentas de control aparecen a medida que se usan las funciones, de modo que el catálogo contiene lo que la empresa necesita en lugar de una lista predeterminada que haya que depurar. El costo es que la configuración inicial es un trabajo que usted hace a mano. Consulte [Catálogo de cuentas](/accountants/chart-of-accounts/).

Los códigos de cuenta son opcionales.

## Los registros incompletos se guardan y se señalan, no se rechazan

Manager guarda un documento incompleto y lo señala en lugar de negarse a guardarlo. Una línea sin cuenta, un asiento de diario descuadrado o una importación bancaria sin categorizar llevan el importe sin explicar a `Suspense`. Nunca se pierde trabajo porque falte un dato, los libros siguen cuadrando y todo lo que requiere atención está en un solo lugar. `Suspense` aparece en la pestaña `Summary` solo cuando tiene saldo, así que unos libros limpios no la muestran. Consulte [La cuenta Sin clasificar](/accountants/suspense/).

## Libros en base devengado, base efectivo cuando la pida

Los libros se llevan siempre en base devengado. La base efectivo es una opción de los informes (`Accounting method`) en los estados financieros y en los informes de impuestos, y se calcula al momento reconociendo cada factura en proporción al importe pagado. Un solo juego de libros ofrece las dos vistas. Consulte [La ganancia no es efectivo](/concepts/profit-vs-cash/).

## Los pagos se asignan automáticamente, salvo que usted indique otra cosa

Un recibo registrado en `Accounts receivable` para un cliente, sin ninguna factura seleccionada, se aplica a las facturas de ese cliente empezando por la de vencimiento más antiguo. Lo mismo ocurre con los proveedores. Para cambiarlo, seleccione una factura en la línea. Consulte [Cobrar](/sales/getting-paid/).

## La moneda extranjera se revalúa en los informes, nunca con un asiento

Los saldos en moneda extranjera (cuentas bancarias, clientes, proveedores, empleados, cuentas especiales) se reexpresan al último tipo de cambio de la fecha del informe o anterior cada vez que se genera un informe. La diferencia va a `Foreign exchange gains (losses)`. Por eso, un estado de situación financiera a cualquier fecha ya está revaluado: no hay ningún asiento de revaluación de fin de mes que registrar ni ninguno que revertir al mes siguiente.

El estado de resultados muestra una sola cifra para las diferencias de cambio, realizadas y no realizadas juntas. El total se calcula rápido. El desglose no, porque obliga a recorrer todas las transacciones en moneda extranjera del período, así que solo se calcula cuando usted lo pide, en un informe aparte. Así los estados financieros siguen siendo rápidos, y el desglose sigue siendo un análisis del total, no un registro en sus libros. Consulte [Ganancias y pérdidas por diferencias de cambio](/currencies/gains-and-losses/).

## Inventario: permanente, y los costos solo cambian cuando usted lo indica

El inventario es permanente. Las compras se debitan en `Inventory on hand`. Las ventas registran el costo de ventas en la fecha de la factura usando un costo unitario con fecha. Los costos unitarios se actualizan cuando usted ejecuta `Inventory Cost Correction`, que calcula un promedio ponderado móvil a partir del historial de transacciones y le muestra lo que propone cambiar antes de guardar nada.

Este paso es deliberado. Si los costos se recalcularan automáticamente, una compra con fecha anterior cambiaría sin avisar el costo de ventas de los meses posteriores, posiblemente en períodos que usted ya informó. Muchos sistemas lo evitan no recalculando nunca los costos después de un registro con fecha anterior, lo que lo deja a usted sin forma de corregir un error real. Manager le permite corregir retroactivamente, pero solo cuando usted lo decide y después de haber visto los cambios. Como los costos unitarios son cifras almacenadas, sus libros tampoco se mueven solo porque una versión nueva de Manager calcule el costo de otra manera.

Lo que le pide a usted: ejecútela con regularidad, y antes de presentar informes. Hasta que lo haga, las ventas de un artículo sin costo unitario registran un costo de cero. Consulte [Costeo del inventario](/inventory/costing/).

Las cantidades se controlan en dos dimensiones, la propiedad y la ubicación física, de modo que se vean las mercancías facturadas pero no entregadas, y también las entregadas pero no facturadas.

La propiedad sigue a la factura, no al movimiento de las mercancías. Una factura de venta registra la venta y el costo de ventas. Una nota de entrega no registra nada. Por eso, las mercancías que usted ha entregado pero no ha facturado siguen en `Inventory on hand` y todavía no se registra ningún ingreso por ellas. Del lado de las compras, las mercancías que usted ha recibido pero que no le han facturado no están en `Inventory on hand` y no se registra ninguna cuenta por pagar.

Es una simplificación deliberada. Un solo documento decide todos los registros contables, de modo que una nota de entrega o un recibo de bienes se puede introducir, cambiar u omitir sin mover el saldo de ninguna cuenta, y una empresa que nunca los usa tiene igualmente unos libros correctos.

Lo que le pide a usted: si una venta tiene que reconocerse cuando salen las mercancías, ponga esa fecha en la factura. `Qty to invoice` y `Qty awaiting invoice` muestran lo que se ha movido sin factura, para que pueda comprobarlo antes de presentar informes. Consulte [Las cantidades que Manager controla](/inventory/quantities/).

## La depreciación se introduce, no se programa

Manager no guarda un plan de depreciación para cada activo y no registra la depreciación por su cuenta. Usted introduce la depreciación de cada período, de modo que a los libros no llega nada que usted no haya visto. Un informe en forma de hoja de trabajo calcula los importes por el método de saldo decreciente y puede crear el registro por usted; para cualquier otro método, usted calcula el importe y lo introduce. Con muchos activos, esto es más trabajo que un proceso programado. Consulte [Activos fijos y depreciación](/assets/fixed-assets/).

## Los saldos iniciales no tienen fecha

Los saldos iniciales se introducen en `Settings` → `Starting Balances`. Se sitúan antes de cualquier transacción con fecha y cada uno tiene su contrapartida en `Retained earnings`, así que no hay que cuadrar ningún asiento de apertura y puede introducirlos sección por sección, en cualquier orden. Las cuentas por cobrar y por pagar se incorporan como facturas individuales pendientes de pago. Consulte [Saldos iniciales](/accountants/starting-balances/).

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
