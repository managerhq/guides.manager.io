---
title: "La pestaña Resumen"
description: "Cómo leer la primera pantalla de cada empresa, establecer el período que abarca y usarla para encontrar problemas."
sourceHash: "8e867a6b164a"
---
`Summary` es la primera pestaña de cada empresa. Muestra sus dos estados financieros principales uno junto al otro, siempre actualizados:

| Izquierda: `Balance Sheet` | Derecha: `Profit and Loss Statement` |
|---|---|
| Lo que la empresa tiene y lo que debe | Lo que ganó y lo que gastó |
| `Assets`, `Liabilities`, `Equity` | Ingresos, gastos, `Net profit (loss)` |
| Una situación en una fecha | Un total de un período |

Las cuentas y su orden provienen de su [catálogo de cuentas](/accountants/chart-of-accounts/).

## Cómo leerla

Empiece por cinco cifras.

| Mire | Le indica |
|---|---|
| `Net profit (loss)` | Si la empresa ganó o perdió dinero en el período |
| `Cash & cash equivalents` | Cuánto dinero tiene usted |
| `Accounts receivable` | Cuánto le deben los clientes |
| `Accounts payable` | Cuánto debe usted a los proveedores |
| El total de `Equity` | Lo que quedaría para los propietarios si se vendiera todo y se pagaran todas las deudas a su valor en libros |

Dos comprobaciones de que la contabilidad está en orden:

- Activos = Pasivos + Patrimonio. En Manager esto se cumple siempre.
- No hay ninguna línea `Suspense`. Si la hay, algo está sin terminar: consulte [La cuenta Sin clasificar](/accountants/suspense/).

Si estas palabras son nuevas para usted, lea [La contabilidad en diez minutos](/concepts/the-big-picture/).

## Cada número es un enlace

Haga clic en cualquier saldo para ver de qué se compone.

- `Accounts receivable` → la lista de clientes con saldo → las facturas y los pagos de un cliente → el documento.
- Una cuenta de gastos → todas las transacciones registradas en ella.
- `Retained earnings` → los asientos de ingresos y de gastos que la componen.

El botón `Transactions` enumera todos los asientos de la empresa.

## Establecer el período

Una empresa nueva muestra todo lo que se ha registrado hasta el momento. Eso está bien durante el primer año. Después, el lado del estado de resultados mostraría todos los años sumados, por lo que usted establece un período.

1. En la pestaña `Summary`, haga clic en `Edit`, junto al título.
2. Marque `Show balances for specified period`.
3. Complete `From`: el primer día de su ejercicio actual.
4. Deje `To` en la fecha de hoy, o elija una fecha. Con la fecha de hoy, la pantalla está siempre al día, y las transacciones con fecha futura quedan fuera hasta que llegue su día.
5. Haga clic en `Update`.

El estado de situación financiera se muestra entonces a la fecha de `To`, y el estado de resultados abarca desde `From` hasta `To`.

Al comienzo de cada ejercicio, vuelva y adelante la fecha `From`. Eso es todo lo que hay que hacer para empezar un nuevo año en Manager: consulte [Cierre del ejercicio](/accountants/year-end/).

::: tip ¿Viene de otro sistema?
Si registró facturas antiguas impagas con fecha anterior a su fecha de inicio, establezca el período de inmediato. De lo contrario, los ingresos de esas facturas antiguas se incluyen en la ganancia que se muestra.
:::

## Otras opciones del formulario Editar

| Opción | Qué hace |
|---|---|
| `Show balances on cash basis` | Deja fuera las facturas impagas, de modo que los ingresos y los gastos cuentan cuando se pagan. Solo afecta a la visualización. Consulte [La ganancia no es efectivo](/concepts/profit-vs-cash/) |
| `Show account codes` | Muestra el código de cada cuenta junto a su nombre |
| `Exclude zero balances` | Oculta las cuentas que no tienen nada |
| `Groups to collapse` | Muestra cada uno de los grupos elegidos como una sola línea, para que la pantalla sea más corta |

## Ganancias retenidas y ganancia neta

`Retained earnings`, a la izquierda, ya incluye la cifra de `Net profit (loss)` que se muestra a la derecha. La ganancia pertenece a los propietarios, así que forma parte del patrimonio desde el momento en que se obtiene. Manager no tiene ningún paso que la «transfiera» al cierre del ejercicio.

## Resumen no es un informe para enviar

Es una pantalla de trabajo. Para obtener un estado que pueda imprimir, enviar por correo electrónico o entregar a un banco, use la pestaña `Reports`: consulte [Estados financieros](/reports/financial-statements/).

## Ocultar las cifras

Dos pequeños iconos cerca de la parte superior del área de trabajo ayudan cuando alguien está mirando por encima de su hombro o cuando usted comparte su pantalla: uno contrae la lista de pestañas y el otro oculta las cifras financieras.
