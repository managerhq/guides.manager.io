---
title: "Manager para contables"
description: "En qué se diferencia Manager si ya conoces la partida doble, y por qué está hecho así. El libro mayor, las cuentas de control, el cierre del ejercicio y más."
sourceHash: "aa8c8382c328"
---
Si has usado otros programas de contabilidad, casi todo en Manager te resultará familiar. Algunas cosas funcionan de otra manera, cada una por un motivo. Esta página explica cuáles son y qué ganas con ellas, dice con claridad dónde el diseño te deja trabajo a ti y enlaza con el detalle.

## El libro mayor se deduce, no se guarda

Manager guarda documentos: cobros, pagos, facturas, recibos de nómina, asientos del diario. No guarda los apuntes del libro mayor. El mayor se genera a partir de los documentos cada vez que hace falta una cifra, de modo que el mayor y los documentos nunca pueden discrepar.

Lo que esto te aporta:

- **Un documento guardado está en el mayor.** No hay paso de contabilización, ni lotes, ni estado «sin contabilizar» que vigilar.
- **Corriges un error allí donde se cometió.** Corrige una factura antigua, la cuenta asociada a un artículo de existencias, la cuenta de control de un cliente o el tipo de un código de impuesto, y todas las transacciones afectadas quedan bien en su fecha original. No hay anulaciones ni asientos nuevos que explicar después.
- **La pista de auditoría está completa sin contraasientos.** La pantalla `History` registra cada alta, modificación y borrado con los valores de antes y de después.
- **Tú decides cuándo un periodo es definitivo.** Fija la [fecha de bloqueo](/accountants/lock-date/) una vez presentado un periodo, y nada de esa fecha o anterior podrá cambiar.

## El cierre del ejercicio no necesita asiento de cierre

Las cuentas de pérdidas y ganancias nunca se saldan contra el patrimonio neto, porque no hace falta. Cada apunte en una cuenta de pérdidas y ganancias se cuenta, en ese mismo momento, en `Retained earnings` en el balance de situación. Por eso un balance a cualquier fecha muestra las reservas con el resultado hasta esa fecha incluido, y siempre cuadra.

La cuenta de pérdidas y ganancias suma las cuentas de ingresos y de gastos entre dos fechas cualesquiera, de modo que un ejercicio nuevo empieza de cero porque eliges fechas nuevas. No hay ningún proceso de cierre que ejecutar ni nada que reabrir si hay que corregir una cifra de un ejercicio anterior. Cualquier periodo se presenta de la misma manera: un ejercicio económico, un año natural o los últimos doce meses. Consulta [Cierre del ejercicio](/accountants/year-end/).

## Los libros auxiliares son cuentas de control, automáticamente

Los clientes, los proveedores, las cuentas bancarias, los trabajadores, los artículos de existencias, el inmovilizado material, las inversiones, las cuentas de capital y las cuentas especiales son libros auxiliares. Cada uno se totaliza en una cuenta de control que Manager crea cuando se añade el primer registro: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etcétera.

- No puedes hacer un apunte en una cuenta de control sin indicar la subcuenta. Una línea a `Accounts receivable` te pide el cliente. Si falta la subcuenta, el importe va a `Suspense`.
- El libro auxiliar siempre coincide con su cuenta de control, porque son los mismos datos.
- Puedes crear más cuentas de control y asignarles clientes, cuentas bancarias o activos concretos, por ejemplo para mostrar una tarjeta de crédito como pasivo. Consulta [Cuentas de control](/accountants/control-accounts/).

## El cuadro de cuentas lo diseñas tú

El cuadro de cuentas casi no tiene estructura fija. La estructura de la cuenta de pérdidas y ganancias la construyes tú con grupos, grupos anidados y subtotales, de modo que una cuenta escalonada con el margen bruto, el resultado de explotación y cualquier otro subtotal que presentes es cuestión de ordenarla. No hay un campo «tipo» de cuenta: la naturaleza de una cuenta depende de dónde la pongas, en el lado del balance, bajo `Assets`, `Liabilities` o `Equity`, o en el lado de pérdidas y ganancias, en un grupo de ingresos o de gastos. Por eso el tipo de una cuenta y su lugar en los estados no pueden discrepar.

Por el mismo motivo no hay un cuadro de cuentas de plantilla. Una empresa nueva empieza con solo unas pocas cuentas, y las cuentas de control aparecen a medida que se usan las funciones, de modo que el cuadro contiene lo que la empresa necesita en lugar de una lista predeterminada que haya que depurar. El coste es que la configuración inicial es un trabajo que haces a mano. Consulta [Cuadro de cuentas](/accountants/chart-of-accounts/).

Los códigos de cuenta son opcionales.

## Las anotaciones incompletas se guardan y se señalan, no se rechazan

Manager guarda un documento incompleto y lo señala en lugar de negarse a guardarlo. Una línea sin cuenta, un asiento del diario descuadrado o una importación bancaria sin categorizar llevan el importe sin explicar a `Suspense`. Nunca se pierde trabajo porque falte un dato, la contabilidad sigue cuadrando y todo lo que requiere atención está en un solo sitio. `Suspense` aparece en la pestaña `Summary` (el resumen) solo cuando tiene saldo, así que una contabilidad limpia no la muestra. Consulta [La cuenta «Sin clasificar»](/accountants/suspense/).

## Contabilidad por devengo, criterio de caja cuando lo pidas

La contabilidad se lleva siempre según el criterio de devengo. El criterio de caja es una opción de los informes (`Accounting method`) en los estados financieros y en los informes de impuestos, que se calcula al vuelo reconociendo cada factura en proporción al importe pagado. Una sola contabilidad da las dos vistas. Consulta [El beneficio no es efectivo](/concepts/profit-vs-cash/).

## Los pagos se asignan automáticamente salvo que indiques otra cosa

Un cobro contabilizado en `Accounts receivable` para un cliente, sin ninguna factura seleccionada, se aplica a las facturas de ese cliente empezando por la de vencimiento más antiguo. Lo mismo vale para los proveedores. Selecciona una factura en la línea para decidirlo tú. Consulta [Cobrar](/sales/getting-paid/).

## La moneda extranjera se revaloriza en los informes, nunca con un asiento

Los saldos en moneda extranjera (cuentas bancarias, clientes, proveedores, trabajadores, cuentas especiales) se convierten al último tipo de cambio de la fecha del informe o anterior cada vez que se genera un informe. La diferencia va a `Foreign exchange gains (losses)`. Por eso un balance a cualquier fecha ya está revalorizado: no hay ningún asiento de revalorización de fin de mes que hacer ni ninguno que anular al mes siguiente.

La cuenta de pérdidas y ganancias muestra una sola cifra para las diferencias de cambio, realizadas y no realizadas juntas. El total se calcula rápido. El desglose no, porque obliga a recorrer todas las transacciones en moneda extranjera del periodo, así que solo se calcula cuando lo pides, en un informe aparte. Así los estados financieros siguen siendo rápidos, y el desglose sigue siendo un análisis del total, no un apunte en tu contabilidad. Consulta [Ganancias y pérdidas por tipo de cambio](/currencies/gains-and-losses/).

## Existencias: inventario permanente, y los costes solo cambian cuando tú lo dices

El inventario es permanente. Las compras se cargan en `Inventory on hand`. Las ventas contabilizan el coste de ventas en la fecha de la factura usando un coste unitario con fecha. Los costes unitarios se actualizan cuando ejecutas `Inventory Cost Correction`, que calcula un precio medio ponderado móvil a partir del historial de transacciones y te muestra lo que propone cambiar antes de guardar nada.

Este paso es deliberado. Si los costes se recalcularan automáticamente, una compra con fecha anterior cambiaría sin avisar el coste de ventas de los meses posteriores, posiblemente en periodos que ya has presentado. Muchos sistemas lo evitan no recalculando nunca los costes después de una anotación con fecha anterior, lo que te deja sin forma de corregir un error real. Manager te permite corregir con efecto retroactivo, pero solo cuando tú lo decides y después de haber visto los cambios. Como los costes unitarios son cifras guardadas, tu contabilidad tampoco se mueve solo porque una versión nueva de Manager calcule el coste de otra manera.

Lo que te pide: ejecútala con regularidad, y antes de presentar informes. Mientras no lo hagas, las ventas de un artículo sin coste unitario contabilizan un coste cero. Consulta [Cálculo del coste de las existencias](/inventory/costing/).

Las cantidades se siguen en dos dimensiones, la propiedad y la ubicación física, de modo que se vean las mercancías facturadas pero no entregadas, y también las entregadas pero no facturadas.

La propiedad sigue a la factura, no al movimiento de las mercancías. Una factura de venta contabiliza la venta y el coste de ventas. Un albarán de entrega no contabiliza nada. Por eso las mercancías que has entregado pero no has facturado siguen en `Inventory on hand` y todavía no se registra ningún ingreso por ellas. En el lado de las compras, las mercancías que has recibido pero que no te han facturado no están en `Inventory on hand` y no se registra ninguna deuda con el proveedor.

Es una simplificación deliberada. Un solo documento decide todos los apuntes, de modo que un albarán de entrega o una entrada de materiales se puede introducir, cambiar u omitir sin mover el saldo de ninguna cuenta, y una empresa que nunca los usa tiene igualmente una contabilidad correcta.

Lo que te exige: si una venta tiene que reconocerse cuando salen las mercancías, pon en la factura la fecha de ese día. `Qty to invoice` y `Qty awaiting invoice` muestran lo que se ha movido sin factura, para que puedas comprobarlo antes de presentar informes. Consulta [Las cantidades que controla Manager](/inventory/quantities/).

## La amortización se introduce, no se programa

Manager no guarda un cuadro de amortización para cada activo y no contabiliza la amortización por su cuenta. Introduces la amortización de cada periodo, de modo que a la contabilidad no llega nada que no hayas visto. Un informe con hoja de cálculo calcula los importes por el método degresivo sobre el saldo y puede crear el asiento por ti; para cualquier otro método, calculas el importe y lo introduces. Con muchos activos, esto es más trabajo que un proceso programado. Consulta [Inmovilizado material y amortización](/assets/fixed-assets/).

## Los saldos de apertura no tienen fecha

Los saldos de apertura se introducen en `Settings` → `Starting Balances`. Quedan antes de cualquier transacción con fecha y cada uno tiene su contrapartida en `Retained earnings`, así que no hay ningún asiento de apertura que cuadrar y puedes introducirlos sección por sección, en cualquier orden. Las cuentas a cobrar y a pagar se incorporan como facturas pendientes, una a una. Consulta [Saldos de apertura](/accountants/starting-balances/).

## Trabajar con clientes

- Un cliente con la edición de escritorio puede enviarte una copia de seguridad. La importas, trabajas y le devuelves una copia de seguridad. Solo uno de los dos debe introducir datos a la vez.
- En la edición de servidor o en la nube, el cliente te añade como usuario. Consulta [Usuarios y permisos](/admin/users-and-permissions/).
- Los cambios masivos se hacen copiando una lista a una hoja de cálculo, editándola y pegándola de vuelta. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).

## Referencia rápida

| Quieres | Ve a |
|---|---|
| Ver el balance de sumas y saldos | `Reports` → `Trial Balance` |
| Ver el mayor de una cuenta | Haz clic en su saldo en `Summary`, o `Reports` → `General Ledger Transactions` |
| Contabilizar un ajuste | `Journal Entries` |
| Ver qué contabiliza un documento | [Qué contabiliza cada transacción](/reference/postings/) |
| Bloquear un periodo | `Settings` → `Lock Date` |
| Ver quién cambió qué | `History`, arriba a la derecha dentro de la empresa |
