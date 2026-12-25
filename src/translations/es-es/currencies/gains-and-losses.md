---
title: "Ganancias y pérdidas por tipo de cambio"
description: "De dónde sale la cifra de Ganancias (pérdidas) por diferencias en cambio, la diferencia entre realizadas y no realizadas, y cómo comprobarla."
sourceHash: "4ab156596423"
---
Si tienes saldos en moneda extranjera, tu cuenta de pérdidas y ganancias tiene una línea llamada `Foreign exchange gains (losses)`. Tú nunca contabilizas nada en ella. Esta página explica cómo llega Manager a esa cifra.

## El cálculo

Cada vez que se elabora un informe para una fecha, Manager hace lo siguiente con cada cuenta bancaria, cliente, proveedor, trabajador y cuenta especial en moneda extranjera:

1. Suma el saldo en la **moneda extranjera** hasta la fecha del informe.
2. Suma el valor por el que ese saldo está registrado en **moneda base**, usando el tipo de cambio con el que se introdujo cada transacción.
3. Convierte el saldo en moneda extranjera al **tipo de cambio de cierre**: el último tipo de cambio de la fecha del informe o anterior.
4. La diferencia entre 3 y 2 es la ganancia o la pérdida.

El balance de situación muestra el saldo por su valor al tipo de cambio de cierre. La ganancia o la pérdida va a `Foreign exchange gains (losses)`.

Para un periodo, la cuenta de pérdidas y ganancias muestra la **variación** de esa cifra entre el día anterior al inicio del periodo y el día en que termina.

::: example
Una cuenta bancaria en euros tiene 5,000 EUR. Los euros llegaron cuando el tipo de cambio era 1.08, así que figuran en la contabilidad por 5,400 USD.

| Fecha del informe | Tipo de cambio de cierre | Valor en el balance de situación | Ganancia (pérdida) acumulada |
|---|--:|--:|--:|
| 31 de marzo | 1.10 | 5,500 | 100 |
| 30 de abril | 1.07 | 5,350 | (50) |

La cuenta de pérdidas y ganancias de abril muestra una pérdida de 150: el paso de +100 a −50.
:::

## Realizadas y no realizadas

| | Significado |
|---|---|
| **No realizada** | El saldo sigue abierto. La ganancia existe sobre el papel y cambiará con el siguiente tipo de cambio |
| **Realizada** | El saldo se ha liquidado o convertido. La ganancia es definitiva |

La cuenta de pérdidas y ganancias **no** separa las dos. `Foreign exchange gains (losses)` es el total.

Para ver la parte realizada, usa `Reports` → `Realized Currency Gains and Losses`. Muestra las liquidaciones con su `Acquisition cost`, su `Settlement amount` y su `Realized Gain`. La parte no realizada es la cifra de la cuenta de pérdidas y ganancias menos el total de este informe.

::: accountant
El informe de ganancias realizadas agrupa todos los saldos **por moneda**, no por cuenta, y valora cada reducción del conjunto al tipo de cambio medio del conjunto. Por eso, una transferencia entre dos cuentas en la misma moneda extranjera no es una realización. Si tu normativa fiscal exige otro método, como el de primera entrada, primera salida por factura, calcúlalo fuera de Manager.
:::

## El tipo de cambio que más importa: el de cierre

El valor en el balance de situación de cada saldo en moneda extranjera depende del último tipo de cambio de la fecha del informe o anterior. Si tu último tipo de cambio del euro es de enero y sacas un balance de situación de junio, los euros se valoran al tipo de cambio de enero.

Antes de elaborar los informes de cierre de un periodo, introduce el tipo de cambio de la fecha de cierre del periodo. Consulta [Configurar las monedas](/currencies/setup/).

Si no hay ningún tipo de cambio, Manager recurre al tipo de cambio de apertura y, si tampoco lo hay, a 1.

## Por qué cambia la cifra si yo no cambio nada

Porque se recalcula cada vez. Añadir un nuevo tipo de cambio cambia el tipo de cambio de cierre de todos los informes con esa fecha o posterior. Es intencionado: así es como los saldos se mantienen a su valor actual.

Los informes de un periodo pasado no cambian salvo que añadas o edites un tipo de cambio con fecha dentro de ese periodo o anterior a él, o que edites transacciones del periodo. Usa la [fecha de bloqueo](/accountants/lock-date/) para evitarlo.

## Comprobar un saldo

1. En `Summary` (el resumen), haz clic en la cuenta de control, por ejemplo `Accounts receivable`.
2. Haz clic en el saldo del cliente extranjero.
3. La lista de transacciones muestra cada importe en la moneda del cliente y en moneda base, y la revalorización como una línea propia.

Un saldo cero en moneda extranjera con un saldo en moneda base distinto de cero es normal: ese importe en moneda base es la ganancia o la pérdida realizada en las transacciones liquidadas.

## Problemas habituales

| Síntoma | Causa probable |
|---|---|
| Una ganancia o una pérdida enorme | No hay tipo de cambio para la moneda (así que se usó 1), se introdujo un tipo de cambio al revés o se guardó un documento con un tipo de cambio erróneo |
| Una factura pagada por completo sigue mostrando un pequeño saldo | El cobro no tenía importe en divisa, así que se usó el tipo de cambio de la tabla. Edita el cobro e introduce el importe en moneda extranjera |
| El saldo en Manager de una cuenta bancaria en moneda extranjera no coincide con el del banco | Compara en la moneda **extranjera**. El valor en moneda base nunca coincidirá con nada de lo que muestra el banco |
| Aparecen ganancias en una cuenta que crees que está en moneda base | Su campo `Currency` tiene un valor. Revisa el registro |

## ¿Tengo que contabilizar alguna vez un asiento de revalorización?

No. Y no contabilices uno «por si acaso»: Manager seguiría aplicando su propia revalorización y la ganancia se contaría dos veces.
