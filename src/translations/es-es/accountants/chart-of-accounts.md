---
title: "Cuadro de cuentas"
description: "Cómo construir tu lista de cuentas. Grupos, subtotales, las cuentas que Manager añade por sí solo y cómo la estructura determina tus informes."
sourceHash: "ec0c81c82ef0"
---
El cuadro de cuentas es la lista de cuentas en las que se clasifican tus transacciones. En Manager es también la estructura de tu pestaña `Summary` (el resumen), de tu balance de situación y de tu cuenta de pérdidas y ganancias: el orden que fijes aquí es el orden en que se muestran.

Ábrelo en `Settings` → `Chart of Accounts`.

## Dos lados

La pantalla tiene dos paneles.

| Panel | Contiene | Botones |
|---|---|---|
| `Balance Sheet` | Tres encabezados fijos: `Assets`, `Liabilities`, `Equity` | `New Group`, `New Account` |
| `Profit and Loss Statement` | Tus grupos y cuentas de ingresos y de gastos | `New Group`, `New Account`, `New Total` |

Cada fila tiene un botón `Edit` y flechas para subirla o bajarla.

No hay ningún «tipo de cuenta» que elegir. Una cuenta es de activo porque la has puesto bajo `Assets`. Es de gasto porque la has puesto en un grupo de gastos.

`Assets` y `Liabilities` no se pueden renombrar. `Equity` sí: haz clic en `Edit` a su lado para llamarlo, por ejemplo, «Fondo social» en un club o «Fondos acumulados» en una entidad benéfica.

## Planifica antes de construir

El cuadro decide qué te pueden contar tus informes, así que dedícale unos minutos antes de introducir transacciones.

- **Parte de los impresos que tienes que presentar.** Si tu declaración de impuestos pide por separado los gastos de vehículos y los de viaje, haz dos cuentas distintas. Es mucho más fácil contabilizar en cuentas que coinciden con el impreso que desglosar una cuenta cuando vence el plazo.
- **Piensa en lo que querrás comparar.** Crea una cuenta por cada cifra que quieras ver mes contra mes o año contra año. No recojas un detalle que nunca vas a usar.
- **Crea cuentas que duren.** Una cuenta con transacciones no se puede borrar. «Eventos» es una buena cuenta. «Cena benéfica 2026» no lo es: seguirá en tus estados financieros años después. Usa un [proyecto](/accountants/divisions-and-projects/) para los trabajos puntuales y nunca crees una cuenta por cliente.
- **Deja por escrito qué va en cada sitio.** Una línea por cuenta que diga qué transacciones le corresponden ayuda a quien lleve la contabilidad después de ti.

::: tip Pruébalo en una empresa de prueba
Crea una segunda empresa, construye allí el cuadro e introduce unas cuantas transacciones típicas. Mira `Summary` y los informes. Desechar una empresa de prueba es más fácil que reorganizar una contabilidad real.
:::

## Añadir una cuenta de ingresos o de gastos

1. En el lado `Profit and Loss Statement`, haz clic en `New Account`.
2. Rellena el formulario y haz clic en `Create`.

| Campo | Para qué sirve |
|---|---|
| `Name` | Cómo se llama la cuenta en pantalla y en los informes |
| `Code` | Opcional. Si usas códigos, la cuenta aparece en las listas como «Código - Nombre» |
| `Group` | En qué grupo está. Una cuenta sin grupo se muestra bajo `Uncategorized` |
| `Cash Flow Statement` | Si los movimientos cuentan como actividades de operación, de inversión o de financiación |
| `Autofill` → `Line description` | Texto que se pone en una línea cuando se elige esta cuenta |
| `Autofill` → `Tax Code` | Código de impuesto que se pone en una línea cuando se elige esta cuenta. Aparece cuando ya tienes algún código de impuesto |
| `Inactive` | Oculta la cuenta de las listas sin tocar su historial |

::: tip Empieza con pocas cuentas
Crea una cuenta cuando quieras ver su total en un informe. «Gastos de vehículos» es útil. Una cuenta distinta para cada vehículo rara vez lo es: para eso usa [proyectos o divisiones](/accountants/divisions-and-projects/) o un campo personalizado.
:::

## Grupos y totales en el lado de pérdidas y ganancias

Los grupos reúnen cuentas bajo un encabezado con un subtotal. Al crear un grupo indicas si es `Income group`, `Expense group` o `Subgroup of` otro grupo.

`New Total` añade una línea de total acumulado entre grupos. Así se consigue una cuenta de resultados escalonada:

| Línea | Clase |
|---|---|
| Ventas | Grupo de ingresos |
| Coste de ventas | Grupo de gastos |
| **Margen bruto** | Total |
| Gastos de explotación | Grupo de gastos |
| **Resultado de explotación** | Total |
| Otros ingresos | Grupo de ingresos |
| Gastos financieros | Grupo de gastos |
| **Beneficio (pérdida) neto** | El total final, que siempre está. Puedes cambiarle el nombre |

## Añadir una cuenta de balance

Haz clic en `New Account` en el lado `Balance Sheet`. Los campos son los mismos. Usa cuentas de balance propias para aquello para lo que Manager no tiene una función específica, como un préstamo, gastos anticipados, gastos devengados pendientes de pago o una fianza entregada.

Usa `New Group` para crear encabezados como «Activo corriente» y «Activo no corriente». Puede haber grupos dentro de grupos.

Antes de crear una cuenta de balance, comprueba que Manager no tenga ya una función para eso:

| Para | Usa esto en lugar de una cuenta simple |
|---|---|
| Cuentas bancarias, efectivo, tarjetas de crédito | La pestaña `Bank and Cash Accounts` |
| Dinero que te deben los clientes | `Customers` y `Sales Invoices` |
| Dinero que debes a los proveedores | `Suppliers` y `Purchase Invoices` |
| Equipos y vehículos | `Fixed Assets` |
| Mercancías | `Inventory Items` |
| Aportaciones y retiros de los propietarios | `Capital Accounts` |
| Muchos préstamos o fianzas de la misma clase | `Special Accounts` |
| Sueldos que se deben al personal | `Employees` y `Payslips` |

Cada una de ellas lleva un saldo por cuenta bancaria, cliente, activo o persona, cosa que una cuenta simple no puede hacer.

::: warning No crees tu propia cuenta «Cuentas a cobrar»
Si creas una cuenta simple con ese nombre, Manager no puede vincular las facturas de venta con los clientes, ni clasificar lo que se debe por antigüedad, ni aplicar un anticipo o un pago en exceso a una factura. Lo mismo ocurre con una «Cuentas a pagar» hecha por ti. Añade un cliente o un proveedor y aparecerá la cuenta auténtica.
:::

## Cuentas que Manager añade por ti

Cuando empiezas a usar una función, las cuentas que necesita aparecen en el cuadro. Puedes cambiarles el nombre, darles un código y moverlas a otro grupo. No puedes borrarlas mientras la función esté en uso. Una cuenta integrada a la que le has cambiado el nombre sigue mostrando en esta pantalla su nombre original, tachado, junto al nuevo, así que siempre puedes saber cuál es. Ejemplos:

| Cuenta | Aparece cuando |
|---|---|
| `Retained earnings` | Siempre |
| `Cash & cash equivalents` | Añades una cuenta de banco o de efectivo |
| `Accounts receivable` | Añades un cliente |
| `Accounts payable` | Añades un proveedor |
| `Inventory on hand`, `Inventory - sales`, `Inventory - cost` | Añades un artículo de existencias |
| `Tax payable` | Añades un código de impuesto con un tipo |
| `Employee clearing account` | Añades un trabajador |
| `Fixed assets, at cost`, `Fixed assets, accumulated depreciation`, `Fixed assets - depreciation` | Añades un inmovilizado material |
| `Capital Accounts` | Añades una cuenta de capital |
| `Foreign exchange gains (losses)` | Añades una moneda extranjera |

La lista completa está en [Cuentas integradas](/reference/built-in-accounts/).

::: tip Ordena de antemano las cuentas integradas
Una cuenta integrada solo aparece cuando su función tiene algún registro. Para colocarla, cambiarle el nombre y darle un código antes de empezar, añade ya un registro: una cuenta bancaria, un cliente, un inmovilizado material. La cuenta aparece y puedes colocarla.
:::

## Poner las cosas en orden

Usa las flechas de cada fila para mover cuentas y grupos. El orden de aquí es el orden en `Summary` y en los estados financieros. Lo habitual es ordenar el activo de mayor a menor liquidez (banco, cuentas a cobrar, existencias, inmovilizado) y el pasivo del vencimiento más próximo al más lejano.

## Cambiar el cuadro más adelante

- **Cambiar el nombre o mover** una cuenta es seguro en cualquier momento. Los informes de periodos anteriores usan el nombre y el lugar nuevos, porque el libro mayor se calcula de nuevo cada vez.
- **Fusionar** dos cuentas: no hay botón de fusión. Usa `Batch Recode` en las pestañas que contienen transacciones, o una búsqueda con recodificación, para pasar las transacciones de una cuenta a la otra, y luego borra la que quede vacía. Consulta [Listas y herramientas en lote](/customize/lists-and-bulk-tools/).
- **Borrar** una cuenta solo funciona cuando nada la usa. Si no, márcala como `Inactive`.

## Cuadros ya hechos

Si prefieres no empezar de cero, mira en `Extensions`, en la barra superior. Hay un generador de cuadros de cuentas, y algunos paquetes de país incluyen un cuadro. Consulta [Extensiones](/customize/extensions/).
