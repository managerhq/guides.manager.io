---
title: "La cuenta Sin clasificar"
description: "Qué es Sin clasificar, qué lleva importes a esa cuenta y cómo dejarla en cero."
sourceHash: "a7119c5a9774"
---
`Suspense` es donde Manager pone un importe cuando no sabe a dónde pertenece. Le permite guardar trabajo sin terminar sin que los libros se descuadren.

Aparece en la pestaña `Summary`, bajo `Equity`, solo cuando tiene saldo. **Unos libros terminados no tienen ninguna línea Sin clasificar.**

Usted no puede crear, renombrar, mover ni eliminar `Suspense`, y la cuenta no figura en el catálogo de cuentas. Dondequiera que un formulario muestre `Suspense` en gris en un campo de cuenta vacío, ahí es a donde irá el importe hasta que usted elija algo.

## Qué lleva importes a Sin clasificar

| Causa | Cómo corregirlo |
|---|---|
| Una línea de un recibo, un pago o una factura no tiene nada en `Account` ni en `Item` | Abra el documento y elija la cuenta |
| Transacciones bancarias importadas que aún no están categorizadas | Categorícelas: consulte [Importar extractos bancarios](/banking/import-bank-statements/) |
| Una línea usa una cuenta de control pero falta la subcuenta, por ejemplo `Accounts receivable` sin cliente o `Fixed assets, at cost` sin activo | Elija el cliente, el proveedor, el activo, el empleado u otra subcuenta |
| Un asiento de diario cuyos débitos y créditos no coinciden | Corrija el asiento |
| Un recibo o un pago con `Fixed total` marcado, cuyas líneas no suman el total | Corrija las líneas o el total |
| Un recibo o un pago sin cuenta bancaria elegida | Elija la cuenta |
| Un artículo fuera de inventario que no tiene cuenta asignada | Asigne la cuenta en el artículo, en `Settings` → `Non-inventory Items` |
| Un elemento de nómina que no tiene cuenta asignada | Asigne la cuenta en `Settings` → `Payslip Items` |
| Una reclamación de gastos sin nada elegido en `Paid by` | Abra la reclamación y elija quién pagó |

## Dejarla en cero

1. En la pestaña `Summary`, haga clic en el saldo de `Suspense`.
2. Manager enumera todas las transacciones que contribuyen a él.
3. Abra cada una con `Edit` y complétela.

Cuando se corrige la última, la línea desaparece.

::: warning No vacíe Sin clasificar con un asiento de diario
Un asiento de diario que traslada el saldo a otro lugar hace desaparecer la línea y deja cada transacción defectuosa tal como estaba. Entonces el estado de situación financiera y el estado de resultados están los dos mal, y los problemas son mucho más difíciles de encontrar. Corrija las transacciones mismas.
:::

::: tip Muchas a la vez
Si hay decenas de transacciones en Sin clasificar por el mismo motivo, por ejemplo cientos de líneas bancarias importadas, no las corrija una por una. Use [reglas bancarias](/banking/bank-rules/) para las líneas importadas, o `Batch Update` para todo lo demás. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).
:::

## ¿Debo registrar algo en Sin clasificar a propósito alguna vez?

A veces, por poco tiempo. Si entra dinero y usted aún no sabe a qué corresponde, registrarlo sin cuenta es mejor que adivinar: quedará en `Suspense`, donde no podrá olvidarlo. Vuelva y corríjalo en cuanto lo sepa.

No la use como destino permanente de nada, y déjela en cero antes de generar informes para una declaración de impuestos o para su contador.
