---
title: "Informes de impuestos y pago del impuesto"
description: "Obtén las cifras para tu declaración de impuestos, compruébalas y registra el pago a la administración tributaria."
navTitle: "Informes de impuestos"
sourceHash: "b35b156167b0"
---
Al final de cada periodo de liquidación necesitas dos cosas: las cifras que hay que poner en la declaración y el registro del pago o de la devolución.

## Los informes

Están en la pestaña `Reports`, bajo el encabezado `Tax Codes`, una vez que tienes un código de impuesto.

| Informe | Muestra | Úsalo para |
|---|---|---|
| `Tax Summary` | Por cada código de impuesto: el impuesto recaudado en las ventas, el impuesto pagado en las compras y el importe neto | Las cifras principales de la declaración |
| `Tax Audit` | Por cada código de impuesto: las ventas y las compras netas y el impuesto, con acceso al detalle de cada transacción | Comprobar las cifras y responder a preguntas sobre ellas |
| `Tax Totals` | Por cada código de impuesto y componente: total antes de impuestos, impuesto, total con impuestos | Declaraciones que piden el volumen de operaciones sujetas |
| `Tax Transactions` | Todas las líneas con impuesto del periodo | Un listado completo, para revisarlo o exportarlo |
| `Tax Reconciliation` | Las cuentas de impuestos: saldo inicial, impuesto generado por los códigos de impuestos, pagos y devoluciones, saldo final | Demostrar que el balance cuadra con tus declaraciones |
| `Taxable Sales per Customer` | Las ventas sujetas agrupadas por cliente | Declaraciones que detallan los clientes |
| `Taxable Purchases per Supplier` | Las compras sujetas agrupadas por proveedor | Declaraciones que detallan los proveedores |

## Crear un informe

1. Haz clic en el nombre del informe y después en `New Report`.
2. Introduce el periodo en `From` y `To`.
3. Elige el `Accounting method`:
   - `Accrual basis`: el impuesto cuenta en la fecha de la factura.
   - `Cash basis`: el impuesto cuenta cuando se paga la factura, en proporción a lo que se paga.
4. Haz clic en `Create`.

Los informes se guardan. En el periodo siguiente, abre el informe del periodo anterior, haz clic en `Clone` y cambia las fechas.

## Comprueba antes de presentar

1. **Deja a cero la cuenta `Suspense`** y categoriza todas las transacciones bancarias importadas. Lo que está sin categorizar no tiene código de impuesto.
2. **Abre `Tax Audit`** y repasa las transacciones de cada código. Busca compras con un código propio de ventas, e importes grandes o que no te suenen.
3. **Busca códigos que falten.** Haz clic en el saldo de una cuenta de ingresos en `Summary` (el resumen) y comprueba que todas las líneas que deben llevar impuesto lo llevan.
4. **Concilia.** En `Tax Reconciliation`, el saldo final de `Tax payable` debe ser el importe que vas a pagar, más lo que quede sin pagar de periodos anteriores.

## Registrar el pago

Cuando pagas a la administración tributaria:

1. `Payments` → `New Payment`.
2. `Paid from`: tu cuenta bancaria. `Payee`: `Other`, la administración tributaria.
3. Línea: `Account` `Tax payable`. Importe: lo que has pagado. **Sin código de impuesto.**

| Cuenta | Debe | Haber |
|---|--:|--:|
| Impuesto a pagar | 1,850.00 | |
| Efectivo y equivalentes de efectivo | | 1,850.00 |

Una devolución de la administración tributaria es, del mismo modo, un cobro a `Tax payable`.

Después del pago, `Tax payable` debe mostrar solo el impuesto generado desde el final del periodo que has pagado.

## Redondeo y ajustes

Las declaraciones suelen redondearse a unidades enteras. Si pagas 1,850 y la contabilidad dice 1,850.37, los 0.37 se quedan en `Tax payable`. Elimínalos con un pequeño asiento del diario contra una cuenta de gastos o de ingresos.

Las sanciones y los intereses que cobra la administración tributaria no son impuesto: regístralos en una cuenta de gastos, no en `Tax payable`.

## Bloquear el periodo

Después de presentar la declaración, pon la [fecha de bloqueo](/accountants/lock-date/) en el último día del periodo, para que las cifras que has declarado no puedan cambiar.

## Declaraciones propias de cada país

Las declaraciones de algunos países tienen casillas que no se corresponden una a una con los códigos de impuestos. Mira en `Extensions`, en la barra superior, si hay algo para tu país: varias extensiones ofrecen una hoja de trabajo o una declaración con el formato oficial. Consulta [Extensiones](/customize/extensions/).
