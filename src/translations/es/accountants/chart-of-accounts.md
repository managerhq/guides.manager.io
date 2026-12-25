---
title: "Catálogo de cuentas"
description: "Cómo construir su lista de cuentas. Los grupos, los subtotales, las cuentas que Manager añade por sí solo y cómo la estructura determina sus informes."
sourceHash: "ec0c81c82ef0"
---
El catálogo de cuentas es la lista de cuentas en las que se clasifican sus transacciones. En Manager es también la estructura de su pestaña `Summary`, de su estado de situación financiera y de su estado de resultados: el orden que establezca aquí es el orden en que se muestran.

Ábralo en `Settings` → `Chart of Accounts`.

## Dos lados

La pantalla tiene dos paneles.

| Panel | Contiene | Botones |
|---|---|---|
| `Balance Sheet` | Tres encabezados fijos: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Sus grupos y cuentas de ingresos y gastos | `New Group`, `New Account`, `New Total` |

Cada fila tiene un botón `Edit` y flechas para moverla hacia arriba o hacia abajo.

No hay ningún «tipo de cuenta» que elegir. Una cuenta es un activo porque usted la colocó bajo `Assets`. Es un gasto porque la colocó en un grupo de gastos.

`Assets` y `Liabilities` no se pueden renombrar. `Equity` sí: haga clic en `Edit` a su lado para llamarlo, por ejemplo, «Fondo social» en un club o «Fondos acumulados» en una organización benéfica.

## Planifique antes de construir

El catálogo decide qué pueden decirle sus informes, así que dedíquele unos minutos antes de introducir transacciones.

- **Parta de los formularios que debe presentar.** Si su declaración de impuestos pide por separado los gastos de vehículos y los de viaje, cree cuentas separadas. Es mucho más fácil registrar en cuentas que coinciden con el formulario que dividir una cuenta cuando vence el plazo.
- **Piense en lo que querrá comparar.** Cree una cuenta para cada cifra que quiera ver mes contra mes o año contra año. No recoja detalles que nunca va a usar.
- **Cree cuentas que duren.** Una cuenta que tiene transacciones no se puede eliminar. «Eventos» es una buena cuenta. «Cena benéfica 2026» no lo es: seguirá en sus estados financieros años después. Use un [proyecto](/accountants/divisions-and-projects/) para los trabajos puntuales y nunca cree una cuenta por cliente.
- **Anote qué va en cada cuenta.** Una línea por cuenta, que diga qué transacciones le corresponden, ayuda a quien lleve los libros después de usted.

::: tip Pruébelo en una empresa de prueba
Cree una segunda empresa, construya allí el catálogo e introduzca unas cuantas transacciones típicas. Mire `Summary` y los informes. Desechar una empresa de prueba es más fácil que reorganizar unos libros reales.
:::

## Añadir una cuenta de ingresos o de gastos

1. En el lado `Profit and Loss Statement` haga clic en `New Account`.
2. Rellene el formulario y haga clic en `Create`.

| Campo | Qué hace |
|---|---|
| `Name` | Cómo se llama la cuenta en pantalla y en los informes |
| `Code` | Opcional. Si usa códigos, la cuenta aparece como «Código - Nombre» en las listas |
| `Group` | En qué grupo está. Una cuenta sin grupo se muestra bajo `Uncategorized` |
| `Cash Flow Statement` | Si los movimientos cuentan como actividades de operación, de inversión o de financiación |
| `Autofill` → `Line description` | Texto que se pone en una línea cuando se elige esta cuenta |
| `Autofill` → `Tax Code` | Código de impuesto que se pone en una línea cuando se elige esta cuenta. Se muestra cuando ya tiene algún código de impuesto |
| `Inactive` | Oculta la cuenta de las listas sin tocar su historial |

::: tip Empiece con pocas cuentas
Cree una cuenta cuando quiera ver su total en un informe. «Gastos de vehículos» es útil. Una cuenta separada para cada vehículo rara vez lo es: para eso use [proyectos o divisiones](/accountants/divisions-and-projects/) o un campo personalizado.
:::

## Grupos y totales en el lado del estado de resultados

Los grupos reúnen cuentas bajo un encabezado con un subtotal. Al crear un grupo usted indica si es un `Income group`, un `Expense group` o un `Subgroup of` otro grupo.

`New Total` añade una línea de total acumulado entre grupos. Así se obtiene un estado de resultados de varios pasos:

| Línea | Clase |
|---|---|
| Ventas | Grupo de ingresos |
| Costo de ventas | Grupo de gastos |
| **Ganancia bruta** | Total |
| Gastos de operación | Grupo de gastos |
| **Ganancia de operación** | Total |
| Otros ingresos | Grupo de ingresos |
| Costos financieros | Grupo de gastos |
| **Utilidad o (pérdida) neta** | El total final, que siempre está. Puede renombrarlo |

## Añadir una cuenta del estado de situación financiera

Haga clic en `New Account` en el lado `Balance Sheet`. Los campos son los mismos. Use sus propias cuentas del estado de situación financiera para aquello para lo que Manager no tiene una función específica, como un préstamo, gastos pagados por anticipado, gastos devengados o un depósito entregado.

Use `New Group` para crear encabezados como «Activos corrientes» y «Activos no corrientes». Los grupos pueden estar dentro de otros grupos.

Antes de crear una cuenta del estado de situación financiera, compruebe que Manager no tenga ya una función para ello:

| Para | Use esto en lugar de una cuenta simple |
|---|---|
| Cuentas bancarias, efectivo, tarjetas de crédito | La pestaña `Bank and Cash Accounts` |
| Dinero que le deben los clientes | `Customers` y `Sales Invoices` |
| Dinero que usted debe a los proveedores | `Suppliers` y `Purchase Invoices` |
| Equipos y vehículos | `Fixed Assets` |
| Existencias | `Inventory Items` |
| Aportes y retiros de los propietarios | `Capital Accounts` |
| Muchos préstamos o depósitos de la misma clase | `Special Accounts` |
| Sueldos que se deben al personal | `Employees` y `Payslips` |

Cada una de ellas lleva un saldo por cuenta bancaria, cliente, activo o persona, cosa que una cuenta simple no puede hacer.

::: warning No cree sus propias «Cuentas por cobrar»
Si crea una cuenta simple con ese nombre, Manager no puede vincular las facturas de venta con los clientes, calcular la antigüedad de lo que se debe ni aplicar un depósito o un pago en exceso a una factura. Lo mismo vale para unas «Cuentas por pagar» hechas por usted. Añada un cliente o un proveedor y aparecerá la cuenta verdadera.
:::

## Cuentas que Manager añade por usted

Cuando empieza a usar una función, las cuentas que esta necesita aparecen en el catálogo. Puede renombrarlas, darles un código y moverlas a otro grupo. No puede eliminarlas mientras la función esté en uso. Una cuenta integrada que se ha renombrado sigue mostrando en esta pantalla su nombre original, tachado, junto al nuevo, para que siempre sepa cuál es. Ejemplos:

| Cuenta | Aparece cuando |
|---|---|
| `Retained earnings` | Siempre |
| `Cash & cash equivalents` | Añade una cuenta bancaria o de efectivo |
| `Accounts receivable` | Añade un cliente |
| `Accounts payable` | Añade un proveedor |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Añade un artículo de inventario |
| `Tax payable` | Añade un código de impuesto con una tasa |
| `Employee clearing account` | Añade un empleado |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Añade un activo fijo |
| `Capital Accounts` | Añade una cuenta de capital |
| `Foreign exchange gains (losses)` | Añade una moneda extranjera |

La lista completa está en [Cuentas integradas](/reference/built-in-accounts/).

::: tip Ordene las cuentas integradas por adelantado
Una cuenta integrada solo aparece cuando su función tiene algún registro. Para colocarla, renombrarla y darle un código antes de empezar, añada un registro ahora: una cuenta bancaria, un cliente, un activo fijo. La cuenta aparece y ya puede ordenarla.
:::

## Ponga las cosas en orden

Use las flechas de cada fila para mover cuentas y grupos. El orden de aquí es el orden en `Summary` y en los estados financieros. Lo habitual es ordenar los activos de mayor a menor liquidez (banco, cuentas por cobrar, inventario, activos fijos) y los pasivos del vencimiento más próximo al más lejano.

## Cambiar el catálogo más adelante

- **Renombrar o mover** una cuenta es seguro en cualquier momento. Los informes de períodos anteriores usan el nombre y el lugar nuevos, porque el libro mayor se calcula de nuevo cada vez.
- **Fusionar** dos cuentas: no hay un botón para fusionar. Use `Batch Recode` en las pestañas que contienen transacciones, o una búsqueda con recodificación, para pasar las transacciones de una cuenta a la otra y luego elimine la que quedó vacía. Consulte [Listas y herramientas masivas](/customize/lists-and-bulk-tools/).
- **Eliminar** una cuenta solo funciona cuando nada la usa. En caso contrario, márquela como `Inactive`.

## Catálogos ya preparados

Si prefiere no empezar de cero, mire en `Extensions`, en la barra superior. Hay un constructor de catálogos de cuentas, y algunos paquetes por país incluyen un catálogo. Consulte [Extensiones](/customize/extensions/).
