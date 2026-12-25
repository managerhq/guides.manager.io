---
title: "Ganancias y pérdidas por diferencias de cambio"
description: "De dónde sale la cifra de Ganancias (pérdidas) por diferencias en cambio, la diferencia entre realizadas y no realizadas, y cómo comprobarla."
sourceHash: "4ab156596423"
---
Si usted mantiene saldos en moneda extranjera, su estado de resultados tiene una línea llamada `Foreign exchange gains (losses)`. Usted nunca contabiliza nada en ella. Esta página explica cómo llega Manager a esa cifra.

## El cálculo

Cada vez que se genera un informe para una fecha, Manager hace lo siguiente para cada cuenta bancaria, cliente, proveedor, empleado y cuenta especial en moneda extranjera:

1. Suma el saldo en la **moneda extranjera** hasta la fecha del informe.
2. Suma el valor por el que ese saldo está registrado en **moneda local**, con el tipo de cambio con el que se introdujo cada transacción.
3. Convierte el saldo en moneda extranjera al **tipo de cambio de cierre**: el último tipo de cambio en la fecha del informe o antes.
4. La diferencia entre 3 y 2 es la ganancia o la pérdida.

El estado de situación financiera muestra el saldo por su valor al tipo de cambio de cierre. La ganancia o la pérdida va a `Foreign exchange gains (losses)`.

Para un período, el estado de resultados muestra la **variación** de esa cifra entre el día anterior al inicio del período y el día en que termina.

::: example
Una cuenta bancaria en euros tiene 5,000 EUR. Los euros llegaron cuando el tipo de cambio era 1.08, así que figuran en los libros por 5,400 USD.

| Fecha del informe | Tipo de cambio de cierre | Valor en el estado de situación financiera | Ganancia (pérdida) acumulada |
|---|--:|--:|--:|
| 31 de marzo | 1.10 | 5,500 | 100 |
| 30 de abril | 1.07 | 5,350 | (50) |

El estado de resultados de abril muestra una pérdida de 150: el paso de +100 a −50.
:::

## Realizadas y no realizadas

| | Significado |
|---|---|
| **No realizada** | El saldo sigue abierto. La ganancia existe sobre el papel y cambiará con el próximo tipo de cambio |
| **Realizada** | El saldo se ha liquidado o convertido. La ganancia es definitiva |

El estado de resultados **no** separa las dos. `Foreign exchange gains (losses)` es el total.

Para ver la parte realizada, use `Reports` → `Realized Currency Gains and Losses`. Este informe enumera las liquidaciones con su `Acquisition cost`, su `Settlement amount` y su `Realized Gain`. La parte no realizada es la cifra del estado de resultados menos el total de este informe.

::: accountant
El informe de ganancias realizadas agrupa todos los saldos **por moneda**, no por cuenta, y valora cada reducción del conjunto al tipo de cambio promedio del conjunto. Por lo tanto, una transferencia entre dos cuentas en la misma moneda extranjera no es una realización. Si sus normas fiscales exigen otro método, como el de primeras entradas, primeras salidas por factura, calcúlelo fuera de Manager.
:::

## El tipo de cambio que más importa: el de cierre

El valor en el estado de situación financiera de cada saldo en moneda extranjera depende del último tipo de cambio en la fecha del informe o antes. Si su último tipo de cambio del euro es de enero y usted genera un estado de situación financiera de junio, los euros se valoran al tipo de cambio de enero.

Antes de generar los informes de cierre de un período, introduzca el tipo de cambio de la fecha de cierre del período. Consulte [Configurar las monedas](/currencies/setup/).

Si no hay ningún tipo de cambio, Manager recurre al tipo de cambio inicial y, si tampoco lo hay, a 1.

## Por qué cambia la cifra si yo no cambio nada

Porque se vuelve a calcular cada vez. Añadir un nuevo tipo de cambio modifica el tipo de cambio de cierre de todos los informes con esa fecha o una posterior. Es intencionado: así es como los saldos se mantienen a su valor actual.

Los informes de un período pasado no cambian salvo que usted añada o edite un tipo de cambio con fecha dentro de ese período o anterior a él, o edite transacciones del período. Use la [fecha de bloqueo](/accountants/lock-date/) para impedirlo.

## Comprobar un saldo

1. En `Summary`, haga clic en la cuenta de control, por ejemplo `Accounts receivable`.
2. Haga clic en el saldo del cliente extranjero.
3. La lista de transacciones muestra cada importe en la moneda del cliente y en moneda local, y la revaluación en una línea propia.

Un saldo en moneda extranjera de cero con un saldo en moneda local distinto de cero es normal: ese importe en moneda local es la ganancia o la pérdida realizada en las transacciones liquidadas.

## Problemas frecuentes

| Síntoma | Causa probable |
|---|---|
| Una ganancia o una pérdida enorme | La moneda no tiene tipo de cambio (y por eso se usó 1), se introdujo un tipo de cambio al revés o se guardó un documento con un tipo de cambio erróneo |
| Una factura pagada en su totalidad sigue mostrando un pequeño saldo | El recibo no tenía importe en la otra moneda, así que se usó el tipo de cambio de la tabla. Edite el recibo e introduzca el importe en moneda extranjera |
| El saldo de una cuenta bancaria en moneda extranjera en Manager no coincide con el del banco | Compare en la moneda **extranjera**. El valor en moneda local nunca coincidirá con nada de lo que muestre el banco |
| Aparecen ganancias en una cuenta que usted cree que está en moneda local | Su campo `Currency` tiene un valor. Revise el registro |

## ¿Debo contabilizar alguna vez un asiento de revaluación?

No. Y no contabilice uno «por si acaso»: Manager seguiría aplicando su propia revaluación y la ganancia se contaría dos veces.
