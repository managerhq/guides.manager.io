---
title: "La ganancia no es efectivo"
description: "Por qué una empresa rentable puede quedarse sin dinero, qué significan la base devengado y la base efectivo, y cómo Manager le permite ver las dos."
sourceHash: "eaab2c916b02"
---
Quienes empiezan una empresa suelen mirar el saldo del banco para juzgar cómo va la empresa. No es el número adecuado para eso. Una empresa puede ser rentable y estar escasa de efectivo, o perder dinero y tener un buen saldo en el banco.

## Por qué difieren

Hay cuatro cosas que mueven el efectivo sin tocar la ganancia, o la ganancia sin tocar el efectivo:

| Hecho | Efectivo | Ganancia |
|---|---|---|
| Factura a un cliente que paga el mes siguiente | Todavía no cambia | Aumenta ahora |
| Un proveedor le factura y usted paga el mes siguiente | Todavía no cambia | Disminuye ahora |
| Compra equipos o inventario | Disminuye ahora | Todavía no cambia (se convierte en gasto más adelante, como depreciación o cuando se vende el inventario) |
| Toma un préstamo, lo devuelve, o el propietario aporta o retira dinero | Cambia | No cambia nunca |

## Dos maneras de contar

La **base devengado** cuenta los ingresos cuando usted los gana (la fecha de la factura) y los gastos cuando incurre en ellos (la fecha de la factura del proveedor). Así miden los contadores el desempeño, y así lleva Manager su contabilidad.

La **base efectivo** cuenta los ingresos cuando entra el dinero y los gastos cuando sale. Algunas autoridades fiscales permiten que las pequeñas empresas declaren de esta manera.

El ejemplo siguiente es la misma empresa contada de las dos maneras. Empieza con una factura: cambie el mes en que se emite y el mes en que se paga. Luego use el botón «+ Añadir», en la parte superior, para añadir pagos parciales, y después una factura de un proveedor y el alquiler.

<div data-widget="cash-accrual"></div>

## El mismo ejemplo en una tabla

A un cliente se le facturan 4,000 en enero; paga la mitad en febrero y el resto en marzo. Una factura de un proveedor por 1,500 tiene fecha de enero y se paga en febrero. El alquiler es de 500 al mes.

| Mes | Devengado: ingresos | Devengado: gastos | Devengado: ganancia | Efectivo: ingresos | Efectivo: gastos | Efectivo: ganancia |
|---|--:|--:|--:|--:|--:|--:|
| Enero | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Febrero | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marzo | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Abril | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Los totales coinciden. Solo cambia el momento.

## En Manager se elige en cada informe

Usted nunca le dice a Manager «esta empresa lleva base efectivo». Siempre introduce las facturas en la fecha en que se emitieron y los recibos en la fecha en que entró el dinero. Después, en cada informe, elige una opción en `Accounting method`: `Accrual basis` o `Cash basis`.

- `Profit and Loss Statement`, `Balance Sheet`, `Trial Balance` y los informes de impuestos tienen todos esta opción.
- La pestaña `Summary` tiene una casilla, `Show balances on cash basis`, en su formulario `Edit`.

Con la base efectivo, Manager cuenta cada factura en proporción a la parte que se ha pagado. Una factura pagada a medias muestra la mitad de su ingreso y la mitad de su impuesto. Las facturas sin pagar desaparecen de `Accounts receivable` y `Accounts payable`.

::: tip ¿Cuál debo usar?
Use la base devengado para dirigir la empresa: le dice si de verdad está ganando dinero. Use la base efectivo solo cuando sus normas fiscales lo pidan. Si no sabe cuál le corresponde, pregunte a su contador o a la autoridad fiscal.
:::

## Vigilar el efectivo

Para ver adónde fue el efectivo, use lo siguiente:

- La pestaña `Bank and Cash Accounts` muestra el saldo de cada cuenta.
- El informe `Cash Flow Statement` explica la variación del efectivo durante un período, separada en actividades de operación, de inversión y de financiación.
- El informe `Aged Receivables` muestra quién le debe dinero y desde cuándo. Las facturas sin cobrar son ganancia que todavía no puede gastar.

Más información en [Estados financieros](/reports/financial-statements/).
