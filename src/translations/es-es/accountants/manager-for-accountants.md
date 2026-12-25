---
title: "Manager para contables"
description: "En qué se diferencia Manager si ya conoces la partida doble. El libro mayor, las cuentas de control, el cierre del ejercicio y lo que te va a sorprender."
sourceHash: "4dc3ee6ed1d7"
---
Si has usado otros programas de contabilidad, casi todo en Manager te resultará familiar. Algunas decisiones de diseño son lo bastante distintas como para que convenga conocerlas antes de empezar. Esta página las enumera y enlaza con el detalle.

## El libro mayor se deduce, no se guarda

Manager guarda documentos: cobros, pagos, facturas, recibos de nómina, asientos del diario. No guarda los apuntes del libro mayor. El mayor se genera a partir de los documentos cada vez que hace falta una cifra.

Consecuencias:

- **No hay paso de contabilización, ni lotes, ni estado «sin contabilizar».** Un documento guardado está en el mayor.
- **Las modificaciones vuelven a contabilizar el pasado.** Cambiar una factura antigua, la cuenta asociada a un artículo de existencias, la cuenta de control de un cliente o el tipo de un código de impuesto cambia el mayor en todas las transacciones afectadas, en sus fechas originales.
- **Borrar no deja ningún asiento de anulación.** La pista de auditoría es la pantalla `History`, que registra cada alta, modificación y borrado con los valores de antes y de después, no una cadena de contraasientos.
- **La integridad de los periodos es cosa tuya.** Usa la [fecha de bloqueo](/accountants/lock-date/) una vez presentado un periodo.

## No hay cierre del ejercicio

Las cuentas de pérdidas y ganancias nunca se saldan contra el patrimonio neto. Cada apunte en una cuenta de pérdidas y ganancias se cuenta, en ese mismo momento, en `Retained earnings` en el balance de situación. Por eso un balance a cualquier fecha muestra las reservas con el resultado hasta esa fecha incluido, y siempre cuadra.

La cuenta de pérdidas y ganancias simplemente suma las cuentas de ingresos y de gastos entre dos fechas. Un ejercicio nuevo empieza de cero porque eliges fechas nuevas. Consulta [Cierre del ejercicio](/accountants/year-end/).

## Los libros auxiliares son cuentas de control, automáticamente

Los clientes, los proveedores, las cuentas bancarias, los trabajadores, los artículos de existencias, el inmovilizado material, las inversiones, las cuentas de capital y las cuentas especiales son libros auxiliares. Cada uno se totaliza en una cuenta de control que Manager crea cuando se añade el primer registro: `Accounts receivable`, `Accounts payable`, `Cash & cash equivalents`, `Employee clearing account`, `Inventory on hand`, etcétera.

- No puedes hacer un apunte en una cuenta de control sin indicar la subcuenta. Una línea a `Accounts receivable` te pide el cliente. Si falta la subcuenta, el importe va a `Suspense`.
- El libro auxiliar siempre coincide con su cuenta de control, porque son los mismos datos.
- Puedes crear más cuentas de control y asignarles clientes, cuentas bancarias o activos concretos, por ejemplo para mostrar una tarjeta de crédito como pasivo. Consulta [Cuentas de control](/accountants/control-accounts/).

## El cuadro de cuentas empieza casi vacío

No hay un cuadro de cuentas de plantilla ni un campo «tipo» de cuenta. La naturaleza de una cuenta depende de dónde la pongas: en el lado del balance, bajo `Assets`, `Liabilities` o `Equity`, o en el lado de pérdidas y ganancias, en un grupo de ingresos o de gastos. La estructura de la cuenta de pérdidas y ganancias la construyes tú con grupos y subtotales. Consulta [Cuadro de cuentas](/accountants/chart-of-accounts/).

Los códigos de cuenta son opcionales.

## «Sin clasificar» en lugar de errores de validación

Manager prefiere guardar un documento incompleto y señalarlo antes que negarse a guardarlo. Una línea sin cuenta, un asiento del diario descuadrado o una importación bancaria sin categorizar llevan el importe sin explicar a `Suspense`, que aparece en la pestaña `Summary` (el resumen) solo cuando tiene saldo. Consulta [La cuenta «Sin clasificar»](/accountants/suspense/).

## Contabilidad por devengo, criterio de caja cuando lo pidas

La contabilidad se lleva siempre según el criterio de devengo. El criterio de caja es una opción de los informes (`Accounting method`) en los estados financieros y en los informes de impuestos, que se calcula al vuelo reconociendo cada factura en proporción al importe pagado. Una sola contabilidad da las dos vistas. Consulta [El beneficio no es efectivo](/concepts/profit-vs-cash/).

## Los pagos se asignan automáticamente salvo que indiques otra cosa

Un cobro contabilizado en `Accounts receivable` para un cliente, sin ninguna factura seleccionada, se aplica a las facturas de ese cliente empezando por la de vencimiento más antiguo. Lo mismo vale para los proveedores. Selecciona una factura en la línea para decidirlo tú. Consulta [Cobrar](/sales/getting-paid/).

## La moneda extranjera se revaloriza en los informes, nunca con un asiento

Los saldos en moneda extranjera (cuentas bancarias, clientes, proveedores, trabajadores, cuentas especiales) se convierten al último tipo de cambio de la fecha del informe o anterior cada vez que se genera un informe. La diferencia va a `Foreign exchange gains (losses)`. Nunca haces un asiento de revalorización. Los importes realizados y no realizados no se separan en la cuenta de pérdidas y ganancias; un informe aparte da la parte realizada. Consulta [Ganancias y pérdidas por tipo de cambio](/currencies/gains-and-losses/).

## Existencias: inventario permanente, con un paso de valoración que ejecutas tú

El inventario es permanente. Las compras se cargan en `Inventory on hand`. Las ventas contabilizan el coste de ventas en la fecha de la factura usando un coste unitario con fecha. Esos costes unitarios no se mantienen automáticamente: ejecutas `Inventory Cost Correction`, que calcula un precio medio ponderado móvil a partir del historial de transacciones y los actualiza. Mientras no lo hagas, las ventas de un artículo sin coste unitario contabilizan un coste cero. Consulta [Cálculo del coste de las existencias](/inventory/costing/).

Las cantidades se siguen en dos dimensiones, la propiedad y la ubicación física, de modo que se vean las mercancías facturadas pero no entregadas. Consulta [Las cantidades que controla Manager](/inventory/quantities/).

## La amortización se introduce, no se programa

No hay un proceso automático de amortización. Un informe con hoja de cálculo calcula los importes por el método degresivo sobre el saldo y puede crear el asiento por ti; cualquier otra cosa la introduces tú por su importe. Consulta [Inmovilizado material y amortización](/assets/fixed-assets/).

## Los saldos de apertura no tienen fecha

Los saldos de apertura se introducen en `Settings` → `Starting Balances`. Quedan antes de cualquier transacción con fecha y cada uno tiene su contrapartida en `Retained earnings`, así que no hay ningún asiento de apertura que cuadrar. Las cuentas a cobrar y a pagar se incorporan como facturas pendientes, una a una. Consulta [Saldos de apertura](/accountants/starting-balances/).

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
