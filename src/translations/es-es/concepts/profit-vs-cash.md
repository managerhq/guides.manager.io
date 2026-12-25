---
title: "El beneficio no es efectivo"
description: "Por qué una empresa rentable puede quedarse sin dinero, qué significan el criterio de devengo y el criterio de caja, y cómo te deja ver Manager los dos."
sourceHash: "eaab2c916b02"
---
Quien empieza con una empresa suele mirar el saldo del banco para juzgar cómo va el negocio. No es el número adecuado para eso. Una empresa puede ser rentable y andar escasa de efectivo, o estar perdiendo dinero con un saldo bancario saneado.

## Por qué no coinciden

Cuatro cosas mueven el efectivo sin tocar el beneficio, o el beneficio sin tocar el efectivo:

| Hecho | Efectivo | Beneficio |
|---|---|---|
| Facturas a un cliente que paga el mes que viene | Sin cambios todavía | Sube ahora |
| Un proveedor te factura y pagas el mes que viene | Sin cambios todavía | Baja ahora |
| Compras equipos o existencias | Baja ahora | Sin cambios todavía (se convierte en gasto más adelante, como amortización o cuando se venden las existencias) |
| Recibes un préstamo, devuelves un préstamo, o el propietario aporta o retira dinero | Cambia | No cambia nunca |

## Dos formas de contar

El **criterio de devengo** cuenta los ingresos cuando los obtienes (la fecha de la factura) y los gastos cuando incurres en ellos (la fecha de la factura del proveedor). Así miden los contables los resultados, y así lleva Manager tu contabilidad.

El **criterio de caja** cuenta los ingresos cuando entra el dinero y los gastos cuando sale. Algunas administraciones tributarias permiten a las pequeñas empresas declarar de esta manera.

El ejemplo siguiente es la misma empresa contada de las dos formas. Empieza con una factura: cambia el mes en que se emite y el mes en que se paga. Después usa el botón «+ Añadir», en la parte superior, para añadir pagos parciales y, a continuación, una factura de un proveedor y el alquiler.

<div data-widget="cash-accrual"></div>

## El mismo ejemplo en una tabla

A un cliente se le facturan 4,000 en enero; paga la mitad en febrero y el resto en marzo. Una factura de un proveedor de 1,500 tiene fecha de enero y se paga en febrero. El alquiler es de 500 al mes.

| Mes | Devengo: ingresos | Devengo: gastos | Devengo: beneficio | Caja: ingresos | Caja: gastos | Caja: beneficio |
|---|--:|--:|--:|--:|--:|--:|
| Enero | 4,000 | 2,000 | 2,000 | 0 | 500 | (500) |
| Febrero | 0 | 500 | (500) | 2,000 | 2,000 | 0 |
| Marzo | 0 | 500 | (500) | 2,000 | 500 | 1,500 |
| Abril | 0 | 500 | (500) | 0 | 500 | (500) |
| **Total** | **4,000** | **3,500** | **500** | **4,000** | **3,500** | **500** |

Los totales coinciden. Solo cambia el momento.

## En Manager lo eliges en cada informe

Nunca le dices a Manager «esta empresa va por el criterio de caja». Siempre introduces las facturas en la fecha en que se emitieron y los cobros en la fecha en que entró el dinero. Después, en cada informe, eliges una opción en `Accounting method`: `Accrual basis` o `Cash basis`.

- Los informes `Profit and Loss Statement`, `Balance Sheet` y `Trial Balance`, y los informes de impuestos, tienen todos esta opción.
- La pestaña `Summary` (el resumen) tiene una casilla, `Show balances on cash basis`, en su formulario `Edit`.

Con el criterio de caja, Manager cuenta cada factura en proporción a la parte que se ha pagado. Una factura pagada a medias muestra la mitad de sus ingresos y la mitad de sus impuestos. Las facturas sin pagar desaparecen de `Accounts receivable` y de `Accounts payable`.

::: tip ¿Cuál debo usar?
Usa el criterio de devengo para dirigir la empresa: te dice si de verdad estás ganando dinero. Usa el criterio de caja solo donde tus normas fiscales lo pidan. Si no sabes cuál te corresponde, pregunta a tu asesor contable o a la administración tributaria.
:::

## Vigilar el efectivo

Para ver adónde ha ido el efectivo, usa lo siguiente:

- La pestaña `Bank and Cash Accounts` muestra el saldo de cada cuenta.
- El informe `Cash Flow Statement` explica la variación del efectivo durante un periodo, dividida en actividades de operación, de inversión y de financiación.
- El informe `Aged Receivables` muestra quién te debe dinero y desde hace cuánto. Las facturas sin cobrar son un beneficio que todavía no puedes gastar.

Más información en [Estados financieros](/reports/financial-statements/).
