---
title: "Divisiones y proyectos"
description: "Dos maneras de ver el beneficio de una parte de la empresa. Divisiones para las partes permanentes, como las sucursales, y proyectos para los trabajos con un principio y un final."
sourceHash: "bb71ad9292a0"
---
Una sola contabilidad puede responder igualmente a «¿cómo va la sucursal de Sydney?» o a «¿ganamos dinero con la reforma de los Smith?». Manager tiene dos herramientas para ello.

| | Divisiones | Proyectos |
|---|---|---|
| Para | Partes permanentes de la empresa: sucursales, departamentos, fondos, líneas de producto | Trabajos con un inicio y un final: un contrato de obra, un evento, un encargo de un cliente |
| Controla | Ingresos, gastos y también activos y pasivos | Solo ingresos y gastos |
| Se configuran en | `Settings` → `Divisions` | La pestaña `Projects` |
| Te da | Una cuenta de pérdidas y ganancias y un balance de situación por división, una al lado de otra | Una cifra de beneficio por proyecto |

Puedes usar las dos a la vez.

## Divisiones

### Crearlas

`Settings` → `Divisions` → `New Division`. Introduce un nombre en `Name` y, opcionalmente, un código en `Code`.

Cuando una división cierra, edítala y marca `Inactive`. Deja de ofrecerse en las transacciones nuevas y sigue en los informes de periodos anteriores.

### Etiquetar transacciones

En cuanto existe una división, aparece un campo `Division` en dos clases de sitios.

**En las líneas de las transacciones**, cuando la cuenta de la línea es una cuenta de ingresos o de gastos, una cuenta de balance creada por ti o `Retained earnings`. Eliges la división para esa línea.

**En los registros**, para lo que pertenece entero a una división. Fijas la división una vez en el registro y todas sus transacciones la siguen:

- cuentas de banco y de efectivo
- clientes y proveedores
- trabajadores
- inmovilizado material e intangible
- artículos de existencias
- cuentas de capital y cuentas especiales
- pagadores de reclamaciones de gastos

Un registro sin división pertenece a la empresa en su conjunto. Su saldo aparece en los estados de toda la empresa y no en la columna de ninguna división.

Para repartir un coste entre divisiones, introdúcelo en varias líneas, una por división, cada una con su parte del importe.

::: tip Añadir divisiones a una empresa que ya existe
No hace falta empezar de nuevo. Crea las divisiones y después edita cada cuenta bancaria, cliente, proveedor, activo y demás registros para elegir su división. Sus transacciones anteriores la siguen.
:::

### Cuando las divisiones operan entre sí

Si la cuenta bancaria de una división paga un gasto de otra división, la primera le ha prestado dinero a la segunda. Manager mantiene cuadrada cada división llevando la diferencia a una cuenta llamada `Interdivisional loan`. Aparece en el balance de cada división y suma cero en el conjunto de la empresa.

### Informes por división

En `Profit and Loss Statement`, `Balance Sheet` y `Trial Balance`, cada columna se puede asignar a una división. Añade una columna por división para compararlas una al lado de otra, y deja `Division` vacío en una columna más para mostrar toda la empresa. Consulta [Estados financieros](/reports/financial-statements/).

La columna de una división contiene solo lo que está etiquetado con esa división. Los ingresos y gastos sin etiquetar aparecen únicamente en la columna de toda la empresa, así que puede que las columnas de las divisiones no sumen lo mismo que ella.

`Reports` → `Division Exception Report` encuentra lo que olvidaste etiquetar. Para un periodo, enumera las cuentas de ingresos y de gastos que tienen importes sin división. Haz clic en un importe para ver las transacciones y abre cada una con `Edit` para añadir la división. El informe solo puede decirte que falta una división, no que la elegida sea la correcta.

## Proyectos

### Crearlos

Activa la pestaña `Projects` con `Customize`. Haz clic en `New Project` e introduce un nombre en `Name`.

### Etiquetar transacciones

Aparece un campo `Project` en las líneas de cobros, pagos, facturas de venta y de compra, notas de crédito y de débito, asientos del diario, reclamaciones de gastos, recibos de nómina, bajas de existencias y pedidos de compra. Se ofrece cuando la línea es un ingreso o un gasto. Las líneas que solo mueven dinero entre cuentas de balance, como el pago de una factura, no se etiquetan. El ingreso o el gasto ya se etiquetó en la factura, y etiquetar también el pago lo contaría dos veces.

No añadas cuentas a tu cuadro de cuentas para un proyecto. Los proyectos terminan, y las cuentas se quedan en tus estados financieros para siempre.

### Leer la pestaña Proyectos

| Columna | Significado |
|---|---|
| `Income` | Ingresos etiquetados con el proyecto |
| `Expenses` | Gastos etiquetados con el proyecto |
| `Profit` | Ingresos menos gastos. Haz clic para ver una cuenta de resultados del proyecto |
| `Purchase Orders` | Pedidos de compra del proyecto que aún no se han facturado: costes que ya has comprometido |
| `Revised profit` | El beneficio menos esos compromisos |

Cuando un proyecto esté terminado, marca `Inactive` en él. Desaparece de las listas y conserva su historial.

## ¿Cuál debo usar?

- Si alguna vez vas a querer un **balance de situación** de ello, o va a existir mientras exista la empresa: una división.
- Si termina, y solo quieres saber si dio dinero: un proyecto.
- Si solo quieres etiquetar cosas, por ejemplo qué comercial hizo una venta, usa en su lugar un [campo personalizado](/customize/custom-fields/).
