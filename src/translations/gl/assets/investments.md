---
title: "Investimentos"
description: "Rexistra as accións e outros valores que posúe a empresa e móstraos ao seu valor de mercado."
sourceHash: "7a347889c95d"
---
A pestana `Investments` é para os valores que posúe a empresa: accións, participacións en fondos, bonos. Manager leva a conta da cantidade de cada un e móstraos no balance de situación ao seu valor de mercado.

Non é para depósitos a prazo nin para contas de aforro, que son [contas bancarias](/banking/bank-accounts/), nin para os equipos da propia empresa, que son [activos fixos](/assets/fixed-assets/).

## Configuración

1. Activa `Investments` con `Customize`.
2. Fai clic en `New Investment`. Introduce un `Name` e, se queres, un `Code`, como o símbolo bolsista.

Aparecen dúas contas: `Investments` (activo) e `Investment gains (losses)` (ingresos).

## Comprar

Rexistra un pagamento.

1. Activa a columna de cantidade: marca `Column` → `Qty`.
2. Na liña escolle a conta `Investments` e despois o investimento.
3. Introduce a `Qty` comprada e o prezo.

## Vender

Rexistra un recibo da mesma maneira: a conta `Investments`, o investimento, a `Qty` vendida e o prezo. Introduce a cantidade como un número positivo. Un pagamento engade unidades á túa carteira e un recibo quítaas.

## Corretaxe e outras comisións

Unha comisión nunha venda reduce os cartos que recibes. Engádea ao recibo como unha segunda liña, nunha conta de gastos como «Comisións de corretaxe», cun importe **negativo**.

::: example
Vendes 10 accións a 75.00 e o corredor queda con 15.00. O recibo ten unha liña de 10 accións a 75.00 en `Investments`, e unha liña de −15.00 en «Comisións de corretaxe». O total, 735.00, é o que chega á túa conta bancaria.
:::

Unha comisión nunha compra é unha segunda liña, positiva, no pagamento. Que vaia a unha conta de gastos ou que se engada ao custo do investimento, anotándoa en `Investments` → o investimento, depende das túas normas fiscais e contables. Pregúntalle ao teu contable.

## Prezos de mercado

Vai a `Settings` → `Investment Market Prices` e fai clic en `New Investment Market Price`. Introduce a `Date`, o `Investment` e o prezo por unidade. Se o prezo cotiza nunha moeda estranxeira, escolle a moeda.

Engade un prezo cada vez que queiras actualizar a valoración: a cada fin de mes ou ao peche do exercicio, por exemplo.

## Como se valoran os investimentos

O balance de situación mostra cada investimento por **cantidade × o último prezo de mercado** de data igual ou anterior á do informe.

A diferenza entre ese valor e o que pagaches vai a `Investment gains (losses)` na conta de perdas e ganancias. Igual que coas moedas estranxeiras, Manager calcúlao cada vez que se xera un informe. Nunca tes que contabilizar unha revalorización.

A pestana `Investments` mostra `Qty`, `Market price` e `Market value` de cada un.

::: example
Compras 100 accións a 20.00: custo 2,000. Ao peche do exercicio o prezo de mercado é 23.00.

- Balance de situación: `Investments` 2,300.
- Perdas e ganancias: `Investment gains (losses)` 300.

O ano seguinte vendes as 100 a 22.00 e recibes 2,200. Ese ano mostra unha perda de 100. Nos dous anos a ganancia é de 200, que é o que gañaches de verdade.
:::

`Reports` → `Realized investment gains (losses)` mostra a parte das ganancias que procede de vendas efectivas.

Mentres non exista para un investimento un prezo de mercado de data igual ou anterior á do informe, figura polo que pagaches por el.

## Dividendos e xuros

Rexistra un recibo nunha conta de ingresos como «Ingresos por dividendos». Non cambia a cantidade nin o valor do investimento.
