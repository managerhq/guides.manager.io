---
title: "Ganancias e perdas por diferenzas de cambio"
description: "De onde sae a cifra de «Gañancias (perdas) de cambio de moeda estranxeira», a diferenza entre realizadas e non realizadas, e como comprobala."
sourceHash: "4ab156596423"
---
Se tes saldos en moeda estranxeira, a túa conta de perdas e ganancias ten unha liña chamada `Foreign exchange gains (losses)`. Nunca fas asentos nela. Esta páxina explica como chega Manager a esa cifra.

## O cálculo

Cada vez que se xera un informe para unha data, Manager fai isto con cada conta bancaria, cliente, provedor, empregado e conta especial en moeda estranxeira:

1. Suma o saldo na **moeda estranxeira** ata a data do informe.
2. Suma o valor polo que está rexistrado ese saldo en **moeda base**, usando o tipo de cambio co que se introduciu cada transacción.
3. Converte o saldo estranxeiro ao **tipo de cambio de peche**: o último tipo de cambio con data igual ou anterior á do informe.
4. A diferenza entre 3 e 2 é a ganancia ou a perda.

O balance de situación mostra o saldo polo seu valor ao tipo de cambio de peche. A ganancia ou a perda vai a `Foreign exchange gains (losses)`.

Para un período, a conta de perdas e ganancias mostra a **variación** desa cifra entre o día anterior ao comezo do período e o día en que remata.

::: example
Unha conta bancaria en euros ten 5,000 EUR. Os euros chegaron cando o tipo de cambio era 1.08, así que os libros téñenos rexistrados por 5,400 USD.

| Data do informe | Tipo de cambio de peche | Valor no balance de situación | Ganancia (perda) acumulada |
|---|--:|--:|--:|
| 31 de marzo | 1.10 | 5,500 | 100 |
| 30 de abril | 1.07 | 5,350 | (50) |

A conta de perdas e ganancias de abril mostra unha perda de 150: o paso de +100 a −50.
:::

## Realizadas e non realizadas

| | Significado |
|---|---|
| **Non realizada** | O saldo segue aberto. A ganancia existe sobre o papel e cambiará co seguinte tipo de cambio |
| **Realizada** | O saldo xa se saldou ou se converteu. A ganancia é definitiva |

A conta de perdas e ganancias **non** separa as dúas. `Foreign exchange gains (losses)` é o total.

Para ver a parte realizada, usa `Reports` → `Realized Currency Gains and Losses`. Lista as liquidacións con `Acquisition cost`, `Settlement amount` e `Realized Gain` de cada unha. A parte non realizada é a cifra da conta de perdas e ganancias menos o total deste informe.

::: accountant
O informe de ganancias realizadas agrupa todos os saldos **por moeda**, non por conta, e valora cada redución do conxunto ao tipo de cambio medio do conxunto. Por tanto, unha transferencia entre dúas contas na mesma moeda estranxeira non é unha realización. Se a túa normativa fiscal esixe outro método, como o de primeira entrada, primeira saída por factura, calcúlao fóra de Manager.
:::

## O tipo de cambio que máis importa: o de peche

O valor no balance de situación de cada saldo estranxeiro depende do último tipo de cambio con data igual ou anterior á do informe. Se o teu último tipo de cambio do euro é de xaneiro e sacas un balance de situación de xuño, os euros valóranse ao tipo de cambio de xaneiro.

Antes de xerar os informes de peche de período, introduce o tipo de cambio da data de peche do período. Consulta [Configurar as moedas](/currencies/setup/).

Se non hai ningún tipo de cambio, Manager recorre ao tipo de cambio inicial e, se tampouco o hai, a 1.

## Por que cambia a cifra se eu non cambio nada

Porque se recalcula cada vez. Engadir un novo tipo de cambio cambia o tipo de cambio de peche de todos os informes con data igual ou posterior. Iso é intencionado: é a maneira de manter os saldos ao seu valor actual.

Os informes dun período pasado non cambian, a non ser que engadas ou edites un tipo de cambio con data dentro dese período ou anterior a el, ou que edites transaccións dese período. Usa a [data de bloqueo](/accountants/lock-date/) para evitalo.

## Comprobar un saldo

1. En `Summary`, fai clic na conta de control, por exemplo `Accounts receivable`.
2. Fai clic no saldo do cliente estranxeiro.
3. A lista de transaccións mostra cada importe na moeda do cliente e en moeda base, e a revalorización como unha liña á parte.

Un saldo estranxeiro de cero cun saldo en moeda base distinto de cero é normal: ese importe en moeda base é a ganancia ou a perda realizada nas transaccións xa saldadas.

## Problemas habituais

| Síntoma | Causa probable |
|---|---|
| Unha ganancia ou unha perda enorme | Non hai tipo de cambio para a moeda (e por iso se usou 1), introduciuse un tipo de cambio ao revés, ou gardouse un documento cun tipo de cambio incorrecto |
| Unha factura pagada por completo segue mostrando un pequeno saldo | O recibo non tiña importe na outra moeda, así que se usou o tipo de cambio da táboa. Edita o recibo e introduce o importe en moeda estranxeira |
| O saldo dunha conta bancaria estranxeira en Manager non coincide co do banco | Compáraos na moeda **estranxeira**. O valor en moeda base nunca vai coincidir con nada do que mostre o banco |
| Aparecen ganancias nunha conta que cres que está en moeda base | Ten cuberto o campo `Currency`. Revisa a ficha |

## Teño que facer algunha vez un asento de revalorización?

Non. E non fagas un «por se acaso»: Manager seguiría aplicando a súa propia revalorización e a ganancia contaríase dúas veces.
