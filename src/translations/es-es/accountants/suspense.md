---
title: "La cuenta «Sin clasificar»"
description: "Qué es la cuenta «Sin clasificar», qué cosas llevan importes a ella y cómo dejarla a cero."
sourceHash: "a7119c5a9774"
---
`Suspense` es donde Manager pone un importe cuando no sabe a qué sitio corresponde. Te permite guardar trabajo sin terminar sin que la contabilidad se descuadre.

Aparece en la pestaña `Summary` (el resumen), bajo `Equity`, solo cuando tiene saldo. **Una contabilidad terminada no tiene ninguna línea «Sin clasificar».**

No puedes crear, renombrar, mover ni borrar `Suspense`, y no figura en el cuadro de cuentas. Cuando un formulario muestra `Suspense` en gris en un campo de cuenta vacío, ahí es adonde irá el importe hasta que elijas algo.

## Qué lleva importes a «Sin clasificar»

| Causa | Cómo corregirlo |
|---|---|
| Una línea de un cobro, un pago o una factura no tiene nada en `Account` ni en `Item` | Abre el documento y elige la cuenta |
| Transacciones bancarias importadas que aún no están categorizadas | Categorízalas: consulta [Importar extractos bancarios](/banking/import-bank-statements/) |
| Una línea usa una cuenta de control pero falta la subcuenta, por ejemplo `Accounts receivable` sin cliente o `Fixed assets, at cost` sin activo | Elige el cliente, el proveedor, el activo, el trabajador u otra subcuenta |
| Un asiento del diario cuyo debe y cuyo haber no coinciden | Corrige el asiento |
| Un cobro o un pago con `Fixed total` marcado, en el que las líneas no suman el total | Corrige las líneas o el total |
| Un cobro o un pago sin cuenta bancaria elegida | Elige la cuenta |
| Un artículo fuera de existencias que no tiene cuenta asignada | Asigna la cuenta en el artículo, en `Settings` → `Non-inventory Items` |
| Un concepto de nómina que no tiene cuenta asignada | Asigna la cuenta en `Settings` → `Payslip Items` |
| Una reclamación de gastos sin nada elegido en `Paid by` | Abre la reclamación y elige quién pagó |

## Dejarla a cero

1. En la pestaña `Summary`, haz clic en el saldo de `Suspense`.
2. Manager enumera todas las transacciones que contribuyen a él.
3. Abre cada una con `Edit` y complétala.

Cuando se corrige la última, la línea desaparece.

::: warning No saldes «Sin clasificar» con un asiento del diario
Un asiento del diario que traslada el saldo a otro sitio hace desaparecer la línea y deja todas las transacciones defectuosas como estaban. El balance de situación y la cuenta de pérdidas y ganancias quedan entonces mal los dos, y los problemas son mucho más difíciles de encontrar. Corrige las propias transacciones.
:::

::: tip Muchas a la vez
Si hay decenas de transacciones en «Sin clasificar» por el mismo motivo, por ejemplo cientos de líneas bancarias importadas, no las corrijas una a una. Usa [reglas bancarias](/banking/bank-rules/) para las líneas importadas, o `Batch Update` para todo lo demás. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).
:::

## ¿Debo contabilizar alguna vez en «Sin clasificar» a propósito?

A veces, por poco tiempo. Si llega dinero y todavía no sabes a qué corresponde, registrarlo sin cuenta es mejor que adivinar: se quedará en `Suspense`, donde no podrás olvidarlo. Vuelve y corrígelo en cuanto lo sepas.

No la uses como destino permanente de nada, y déjala a cero antes de generar informes para una declaración de impuestos o para tu contable.
