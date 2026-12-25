---
title: "O separador Resumo"
description: "Como ler o primeiro ecrã de cada negócio, definir o período que abrange e utilizá-lo para encontrar problemas."
sourceHash: "8e867a6b164a"
---
`Summary` é o primeiro separador de cada negócio. Mostra as suas duas principais demonstrações financeiras lado a lado, sempre atualizadas:

| À esquerda: `Balance Sheet` | À direita: `Profit and Loss Statement` |
|---|---|
| O que a empresa tem e o que deve | O que ganhou e o que gastou |
| `Assets`, `Liabilities`, `Equity` | Receitas, despesas, `Net profit (loss)` |
| Uma posição numa data | Um total ao longo de um período |

As contas e a respetiva ordem vêm do seu [plano de contas](/accountants/chart-of-accounts/).

## Como ler

Comece por cinco números.

| Veja | Indica-lhe |
|---|---|
| `Net profit (loss)` | Se a empresa ganhou ou perdeu dinheiro no período |
| `Cash & cash equivalents` | Quanto dinheiro tem |
| `Accounts receivable` | Quanto os clientes lhe devem |
| `Accounts payable` | Quanto deve aos fornecedores |
| Total de `Equity` | O que restaria para os proprietários se tudo fosse vendido e todas as dívidas pagas pelo valor registado |

Duas verificações de que a contabilidade está em ordem:

- Ativos = Passivos + Capital próprio. No Manager, isto é sempre verdade.
- Não existe nenhuma linha `Suspense`. Se existir, algo está por terminar: consulte [A conta Indefinido](/accountants/suspense/).

Se estas palavras forem novas para si, leia [Contabilidade em dez minutos](/concepts/the-big-picture/).

## Cada número é uma ligação

Clique em qualquer saldo para ver de que é composto.

- `Accounts receivable` → a lista de clientes com saldo → as faturas e os pagamentos de um cliente → o documento.
- Uma conta de despesa → todas as transações nela lançadas.
- `Retained earnings` → os lançamentos de receitas e despesas que lhe dão origem.

O botão `Transactions` lista todos os lançamentos da empresa.

## Definir o período

Um negócio novo mostra tudo o que alguma vez foi introduzido. No primeiro ano, não há problema. Depois disso, o lado da demonstração de resultados mostraria todos os anos somados, por isso define-se um período.

1. No separador `Summary`, clique em `Edit`, ao lado do título.
2. Marque `Show balances for specified period`.
3. Introduza `From`: o primeiro dia do seu exercício atual.
4. Deixe `To` em hoje, ou escolha uma data. Com hoje, o ecrã está sempre atual, e as transações com data futura ficam de fora até chegar o respetivo dia.
5. Clique em `Update`.

O balanço passa então a ser mostrado à data `To`, e a demonstração de resultados abrange de `From` a `To`.

No início de cada exercício, volte aqui e avance a data `From`. É tudo o que é preciso para iniciar um novo ano no Manager: consulte [Fim de exercício](/accountants/year-end/).

::: tip Veio de outro sistema?
Se introduziu faturas antigas não pagas com data anterior à sua data de início, defina o período de imediato. Caso contrário, as receitas dessas faturas antigas são incluídas no lucro mostrado.
:::

## Outras opções do formulário Editar

| Opção | O que faz |
|---|---|
| `Show balances on cash basis` | Deixa de fora as faturas não pagas, pelo que as receitas e as despesas contam quando são pagas. Apenas para visualização. Consulte [Lucro não é dinheiro](/concepts/profit-vs-cash/) |
| `Show account codes` | Mostra o código de cada conta ao lado do nome |
| `Exclude zero balances` | Oculta as contas sem nada |
| `Groups to collapse` | Mostra cada grupo escolhido como uma só linha, para um ecrã mais curto |

## Lucros acumulados e lucro líquido

`Retained earnings`, à esquerda, já inclui o valor de `Net profit (loss)` mostrado à direita. O lucro pertence aos proprietários, pelo que faz parte do capital próprio desde o momento em que é obtido. O Manager não tem nenhum passo que o “transfira” no fim do exercício.

## O Resumo não é um relatório para enviar

É um ecrã de trabalho. Para uma demonstração que possa imprimir, enviar por e-mail ou entregar a um banco, utilize o separador `Reports`: consulte [Demonstrações financeiras](/reports/financial-statements/).

## Ocultar valores

Dois pequenos ícones perto do topo da área de trabalho ajudam quando alguém está a olhar por cima do seu ombro ou quando está a partilhar o ecrã: um recolhe a lista de separadores, o outro oculta os valores financeiros.
