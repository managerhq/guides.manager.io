---
title: "Investimentos"
description: "Registe ações e outros valores mobiliários detidos pela empresa e mostre-os pelo valor de mercado."
sourceHash: "7a347889c95d"
---
O separador `Investments` destina-se aos valores mobiliários que a empresa detém: ações, unidades de participação em fundos, títulos de dívida. O Manager acompanha a quantidade de cada um e mostra-os no balanço pelo seu valor de mercado.

Não se destina a depósitos a prazo nem a contas poupança, que são [contas bancárias](/banking/bank-accounts/), nem ao equipamento da própria empresa, que é um [ativo fixo](/assets/fixed-assets/).

## Configurar

1. Ative `Investments` em `Customize`.
2. Clique em `New Investment`. Preencha `Name` e, opcionalmente, `Code`, por exemplo com o código de negociação do título.

Aparecem duas contas: `Investments` (ativo) e `Investment gains (losses)` (receita).

## Comprar

Registe um pagamento.

1. Ative a coluna da quantidade: marque `Column` → `Qty`.
2. Na linha escolha a conta `Investments` e, em seguida, o investimento.
3. Introduza em `Qty` a quantidade comprada e indique o preço.

## Vender

Registe um recibo da mesma forma: a conta `Investments`, o investimento, em `Qty` a quantidade vendida e o preço. Introduza a quantidade como número positivo. Um pagamento acrescenta unidades à sua posição e um recibo retira-as.

## Corretagem e outras comissões

Uma comissão sobre uma venda reduz o dinheiro que recebe. Acrescente-a ao recibo como segunda linha, numa conta de despesa como “Comissões de corretagem”, com um valor **negativo**.

::: example
Vende 10 ações a 75.00 e a corretora fica com 15.00. O recibo tem uma linha de 10 ações a 75.00 em `Investments` e uma linha de −15.00 em “Comissões de corretagem”. O total, 735.00, é o que chega à sua conta bancária.
:::

Uma comissão sobre uma compra é uma segunda linha, positiva, no pagamento. Se vai para uma conta de despesa ou se é acrescentada ao custo do investimento, lançando-a em `Investments` → o investimento, depende das regras fiscais e contabilísticas aplicáveis. Pergunte ao seu contabilista.

## Preços de mercado

Vá a `Settings` → `Investment Market Prices` e clique em `New Investment Market Price`. Preencha `Date`, `Investment` e o preço por unidade. Se o preço for cotado numa moeda estrangeira, escolha a moeda.

Adicione um preço sempre que quiser atualizar a valorização: por exemplo, no fim de cada mês ou de cada ano.

## Como os investimentos são valorizados

O balanço mostra cada investimento por **quantidade × o preço de mercado mais recente** com data igual ou anterior à data do relatório.

A diferença entre esse valor e o que pagou vai para `Investment gains (losses)` na demonstração de resultados. Tal como nas moedas estrangeiras, o Manager calcula-a sempre que um relatório é gerado. Nunca é preciso lançar uma reavaliação.

O separador `Investments` mostra `Qty`, `Market price` e `Market value` de cada um.

::: example
Compra 100 ações a 20.00: custo de 2,000. No fim do ano, o preço de mercado é 23.00.

- Balanço: `Investments` 2,300.
- Demonstração de resultados: `Investment gains (losses)` 300.

No ano seguinte vende as 100 a 22.00 e recebe 2,200. Esse ano mostra uma perda de 100. Nos dois anos, o ganho é de 200, que é o que realmente ganhou.
:::

`Reports` → `Realized investment gains (losses)` mostra a parte dos ganhos que resultou de vendas efetivas.

Enquanto não existir, para um investimento, um preço de mercado com data igual ou anterior à data do relatório, ele figura pelo valor que pagou por ele.

## Dividendos e juros

Registe um recibo numa conta de receita como “Rendimentos de dividendos”. Não altera a quantidade nem o valor do investimento.
