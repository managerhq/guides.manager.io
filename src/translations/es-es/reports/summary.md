---
title: "La pestaña Informe (el resumen)"
description: "Cómo leer la primera pantalla de toda empresa, fijar el periodo que abarca y usarla para encontrar problemas."
sourceHash: "8e867a6b164a"
---
`Summary` (el resumen) es la primera pestaña de toda empresa. Muestra tus dos estados financieros principales uno junto a otro, siempre al día:

| Izquierda: `Balance Sheet` | Derecha: `Profit and Loss Statement` |
|---|---|
| Lo que la empresa tiene y lo que debe | Lo que ha ganado y lo que ha gastado |
| `Assets`, `Liabilities`, `Equity` | Ingresos, gastos, `Net profit (loss)` |
| Una situación en una fecha | Un total a lo largo de un periodo |

Las cuentas y su orden proceden de tu [cuadro de cuentas](/accountants/chart-of-accounts/).

## Cómo leerla

Empieza por cinco cifras.

| Mira | Te dice |
|---|---|
| `Net profit (loss)` | Si la empresa ha ganado o ha perdido dinero en el periodo |
| `Cash & cash equivalents` | Cuánto dinero tienes |
| `Accounts receivable` | Cuánto te deben los clientes |
| `Accounts payable` | Cuánto debes a los proveedores |
| El total de `Equity` | Lo que quedaría para los propietarios si se vendiera todo y se pagaran todas las deudas a su valor contable |

Dos comprobaciones de que la contabilidad está en orden:

- Activo = Pasivo + Patrimonio neto. En Manager esto se cumple siempre.
- No hay ninguna línea `Suspense`. Si la hay, algo está sin terminar: consulta [La cuenta «Sin clasificar»](/accountants/suspense/).

Si estas palabras son nuevas para ti, lee [La contabilidad en diez minutos](/concepts/the-big-picture/).

## Cada cifra es un enlace

Haz clic en cualquier saldo para ver de qué se compone.

- `Accounts receivable` → la lista de clientes con saldo → las facturas y los pagos de un cliente → el documento.
- Una cuenta de gastos → todas las transacciones contabilizadas en ella.
- `Retained earnings` → los apuntes de ingresos y gastos que hay detrás.

El botón `Transactions` muestra la lista de todos los apuntes de la empresa.

## Fija el periodo

Una empresa nueva muestra todo lo que se ha introducido desde el principio. Eso está bien durante el primer año. Después, el lado de pérdidas y ganancias mostraría todos los años sumados, así que hay que fijar un periodo.

1. En la pestaña `Summary`, haz clic en `Edit`, junto al título.
2. Marca `Show balances for specified period`.
3. Rellena `From`: el primer día de tu ejercicio actual.
4. Deja `To` en la fecha de hoy, o elige una fecha. Con la de hoy, la pantalla está siempre al día y las transacciones con fecha futura se dejan fuera hasta que llegue su día.
5. Haz clic en `Update`.

A partir de ahí, el balance de situación se muestra a la fecha de `To`, y la cuenta de pérdidas y ganancias abarca desde `From` hasta `To`.

Al comienzo de cada ejercicio, vuelve y adelanta la fecha de `From`. Empezar un nuevo año en Manager no requiere nada más: consulta [Cierre del ejercicio](/accountants/year-end/).

::: tip ¿Vienes de otro sistema?
Si has introducido facturas antiguas pendientes con fecha anterior a tu fecha de inicio, fija el periodo enseguida. De lo contrario, los ingresos de esas facturas antiguas se incluyen en el beneficio que se muestra.
:::

## Otras opciones del formulario Editar

| Opción | Qué hace |
|---|---|
| `Show balances on cash basis` | Deja fuera las facturas pendientes, de modo que los ingresos y los gastos cuentan cuando se pagan. Solo afecta a lo que se muestra. Consulta [El beneficio no es efectivo](/concepts/profit-vs-cash/) |
| `Show account codes` | Muestra el código de cada cuenta junto a su nombre |
| `Exclude zero balances` | Oculta las cuentas que no tienen nada |
| `Groups to collapse` | Muestra cada uno de los grupos elegidos como una sola línea, para que la pantalla sea más corta |

## Reservas y beneficio neto

`Retained earnings`, a la izquierda, ya incluye el importe de `Net profit (loss)` que se muestra a la derecha. El beneficio pertenece a los propietarios, así que forma parte del patrimonio neto desde el momento en que se obtiene. Manager no tiene ningún paso que lo «traspase» al cierre del ejercicio.

## La pestaña Informe no es un informe para enviar

Es una pantalla de trabajo. Para obtener un estado que puedas imprimir, enviar por correo electrónico o entregar a un banco, usa la pestaña `Reports`: consulta [Estados financieros](/reports/financial-statements/).

## Ocultar las cifras

Dos iconos pequeños situados cerca de la parte superior del área de trabajo ayudan cuando alguien mira por encima de tu hombro o cuando compartes la pantalla: uno contrae la lista de pestañas y el otro oculta las cifras financieras.
