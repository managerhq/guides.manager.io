---
title: "Divisiones y proyectos"
description: "Dos maneras de ver la ganancia de una parte de la empresa. Divisiones para las partes permanentes, como las sucursales, y proyectos para los trabajos que tienen un principio y un final."
sourceHash: "bb71ad9292a0"
---
Un solo juego de libros puede responder igualmente a «¿cómo va la sucursal de Sídney?» o «¿ganamos dinero con la reforma de los Smith?». Manager tiene dos herramientas para ello.

| | Divisiones | Proyectos |
|---|---|---|
| Para | Partes permanentes de la empresa: sucursales, departamentos, fondos, líneas de productos | Trabajos con un inicio y un final: un contrato de construcción, un evento, un encargo de un cliente |
| Controla | Ingresos, gastos y también activos y pasivos | Solo ingresos y gastos |
| Se configura en | `Settings` → `Divisions` | La pestaña `Projects` |
| Le da | Un estado de resultados y un estado de situación financiera por división, uno al lado del otro | Una cifra de ganancia por proyecto |

Puede usar ambos a la vez.

## Divisiones

### Crearlas

`Settings` → `Divisions` → `New Division`. Introduzca un valor en `Name` y, opcionalmente, en `Code`.

Cuando una división cierre, edítela y marque `Inactive`. Deja de ofrecerse en las transacciones nuevas y permanece en los informes de períodos anteriores.

### Etiquetar las transacciones

En cuanto existe una división, aparece un campo `Division` en dos clases de lugares.

**En las líneas de las transacciones**, cuando la cuenta de la línea es una cuenta de ingresos o de gastos, una cuenta del estado de situación financiera creada por usted o `Retained earnings`. Usted elige la división para esa línea.

**En los registros**, para lo que pertenece en su totalidad a una división. Usted fija la división una vez en el registro y todas sus transacciones la siguen:

- cuentas bancarias y de efectivo
- clientes y proveedores
- empleados
- activos fijos e intangibles
- artículos de inventario
- cuentas de capital y cuentas especiales
- pagadores en reclamaciones de gastos

Un registro sin división pertenece a la empresa en su conjunto. Su saldo aparece en los estados de toda la empresa y no en la columna de ninguna división.

Para repartir un costo entre divisiones, introdúzcalo en varias líneas, una por división, cada una con su parte del importe.

::: tip Añadir divisiones a una empresa existente
No hace falta empezar de nuevo. Cree las divisiones y después edite cada cuenta bancaria, cliente, proveedor, activo y demás registros y elija su división. Sus transacciones anteriores la siguen.
:::

### Cuando las divisiones operan entre sí

Si la cuenta bancaria de una división paga un gasto de otra división, la primera le ha prestado dinero a la segunda. Manager mantiene cuadrada cada división llevando la diferencia a una cuenta llamada `Interdivisional loan`. Aparece en el estado de situación financiera de cada división y se compensa hasta quedar en cero en el conjunto de la empresa.

### Informes por división

En `Profit and Loss Statement`, `Balance Sheet` y `Trial Balance`, cada columna se puede asignar a una división. Añada una columna por división para compararlas una al lado de la otra, y deje `Division` vacío en una columna más para mostrar toda la empresa. Consulte [Estados financieros](/reports/financial-statements/).

La columna de una división contiene solo lo que está etiquetado con esa división. Los ingresos y gastos sin etiquetar aparecen únicamente en la columna de toda la empresa, así que las columnas de las divisiones pueden no sumar ese total.

`Reports` → `Division Exception Report` encuentra lo que olvidó etiquetar. Para un período, enumera las cuentas de ingresos y gastos que tienen importes sin división. Haga clic en un importe para ver las transacciones y abra cada una con `Edit` para añadir la división. El informe solo puede decirle que falta una división, no que la elegida sea la correcta.

## Proyectos

### Crearlos

Active la pestaña `Projects` con `Customize`. Haga clic en `New Project` e introduzca un valor en `Name`.

### Etiquetar las transacciones

Aparece un campo `Project` en las líneas de recibos, pagos, facturas de venta y de compra, notas de crédito y de débito, asientos de diario, reclamaciones de gastos, recibos de nómina, bajas de inventario y órdenes de compra. Se ofrece cuando la línea es un ingreso o un gasto. Las líneas que solo mueven dinero entre cuentas del estado de situación financiera, como el pago de una factura, no se etiquetan. El ingreso o el gasto ya se etiquetó en la factura, y etiquetar también el pago lo contaría dos veces.

No añada cuentas a su catálogo de cuentas para un proyecto. Los proyectos terminan, y las cuentas se quedan en sus estados financieros para siempre.

### Leer la pestaña Proyectos

| Columna | Significado |
|---|---|
| `Income` | Ingresos etiquetados con el proyecto |
| `Expenses` | Gastos etiquetados con el proyecto |
| `Profit` | Ingresos menos gastos. Haga clic para ver un estado de ganancias del proyecto |
| `Purchase Orders` | Órdenes de compra del proyecto que aún no se han facturado: costos que usted ya ha comprometido |
| `Revised profit` | La ganancia menos esos compromisos |

Cuando un proyecto termine, marque `Inactive` en él. Desaparece de las listas y conserva su historial.

## ¿Cuál debo usar?

- Si alguna vez querría un **estado de situación financiera** de ello, o si va a existir tanto tiempo como la empresa: una división.
- Si termina, y solo quiere saber si dio ganancia: un proyecto.
- Si solo quiere etiquetar cosas, por ejemplo qué vendedor hizo una venta, use en su lugar un [campo personalizado](/customize/custom-fields/).
