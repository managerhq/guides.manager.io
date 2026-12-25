---
title: "Informes de impuestos y pago del impuesto"
description: "Obtenga las cifras para su declaración de impuestos, revíselas y registre el pago a la autoridad fiscal."
navTitle: "Informes de impuestos"
sourceHash: "b35b156167b0"
---
Al final de cada período fiscal usted necesita dos cosas: las cifras que debe poner en la declaración y un registro del pago o de la devolución.

## Los informes

Están en la pestaña `Reports`, bajo el encabezado `Tax Codes`, una vez que usted tiene un código de impuesto.

| Informe | Muestra | Úselo para |
|---|---|---|
| `Tax Summary` | Por cada código de impuesto: el impuesto recaudado en las ventas, el impuesto pagado en las compras y el importe neto | Las cifras principales de la declaración |
| `Tax Audit` | Por cada código de impuesto: las ventas y compras netas y el impuesto, con acceso al detalle de cada transacción | Revisar las cifras y responder preguntas sobre ellas |
| `Tax Totals` | Por cada código de impuesto y componente: total antes de impuestos, impuesto, total con impuesto incluido | Declaraciones que piden el volumen de operaciones gravadas |
| `Tax Transactions` | Todas las líneas gravadas del período | Un listado completo, para revisarlo o exportarlo |
| `Tax Reconciliation` | Las cuentas de impuestos: saldo inicial, impuesto generado por los códigos de impuestos, pagos y devoluciones, saldo final | Demostrar que el estado de situación financiera coincide con sus declaraciones |
| `Taxable Sales per Customer` | Las ventas gravadas agrupadas por cliente | Declaraciones que enumeran los clientes |
| `Taxable Purchases per Supplier` | Las compras gravadas agrupadas por proveedor | Declaraciones que enumeran los proveedores |

## Crear un informe

1. Haga clic en el nombre del informe y luego en `New Report`.
2. Introduzca el período en los campos `From` y `To`.
3. Elija una opción en `Accounting method`:
   - `Accrual basis`: el impuesto cuenta en la fecha de la factura.
   - `Cash basis`: el impuesto cuenta cuando la factura se paga, en proporción a lo que se paga.
4. Haga clic en `Create`.

Los informes se guardan. En el período siguiente, abra el informe del período anterior, haga clic en `Clone` y cambie las fechas.

## Revise antes de presentar la declaración

1. **Deje en cero la cuenta `Suspense`** y categorice todas las transacciones bancarias importadas. Lo que queda sin categorizar no tiene código de impuesto.
2. **Abra `Tax Audit`** y repase las transacciones de cada código. Busque compras con un código propio de ventas e importes grandes o que no reconozca.
3. **Busque códigos que falten.** Haga clic en el saldo de una cuenta de ingresos en `Summary` y compruebe que todas las líneas que deben llevar impuesto lo llevan.
4. **Concilie.** En `Tax Reconciliation`, el saldo final de `Tax payable` debe ser el importe que usted está a punto de pagar, más lo que haya quedado sin pagar de períodos anteriores.

## Registrar el pago

Cuando pague a la autoridad fiscal:

1. `Payments` → `New Payment`.
2. `Paid from`: su cuenta bancaria. `Payee`: `Other`, la autoridad fiscal.
3. Línea: en `Account`, `Tax payable`. Importe: lo que usted pagó. **Sin código de impuesto.**

| Cuenta | Débito | Crédito |
|---|--:|--:|
| Impuestos a pagar | 1,850.00 | |
| Efectivo y equivalentes de Efectivo | | 1,850.00 |

Una devolución de la autoridad fiscal es, del mismo modo, un recibo a `Tax payable`.

Después del pago, `Tax payable` debe mostrar solo el impuesto generado desde el final del período que usted pagó.

## Redondeo y ajustes

Las declaraciones suelen redondearse a unidades enteras. Si usted paga 1,850 y los libros dicen 1,850.37, los 0.37 se quedan en `Tax payable`. Elimínelos con un pequeño asiento de diario a una cuenta de gastos o de ingresos.

Las multas y los intereses que cobra la autoridad fiscal no son impuesto: regístrelos en una cuenta de gastos, no en `Tax payable`.

## Bloquear el período

Después de presentar la declaración, fije la [fecha de bloqueo](/accountants/lock-date/) en el último día del período, para que las cifras que usted declaró no puedan cambiar.

## Declaraciones específicas de cada país

Las declaraciones de algunos países tienen casillas que no se corresponden una a una con los códigos de impuestos. Busque su país en `Extensions`, en la barra superior: varias ofrecen una hoja de trabajo o una declaración con el formato oficial. Consulte [Extensiones](/customize/extensions/).
