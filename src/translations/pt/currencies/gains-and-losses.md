---
title: "Ganhos e perdas cambiais"
description: "De onde vem o valor de Ganhos de taxa de câmbio (prejuízos), a diferença entre realizado e não realizado, e como o verificar."
sourceHash: "4ab156596423"
---
Se tem saldos em moeda estrangeira, a sua demonstração de resultados tem uma linha chamada `Foreign exchange gains (losses)`. Nunca faz lançamentos nela. Esta página explica como o Manager chega a esse valor.

## O cálculo

Sempre que um relatório é produzido para uma data, o Manager faz o seguinte para cada conta bancária, cliente, fornecedor, trabalhador e conta especial em moeda estrangeira:

1. Soma o saldo na **moeda estrangeira** até à data do relatório.
2. Soma o valor pelo qual esse saldo está registado em **moeda base**, utilizando a taxa com que cada transação foi introduzida.
3. Converte o saldo em moeda estrangeira à **taxa de fecho**: a taxa de câmbio mais recente até à data do relatório, inclusive.
4. A diferença entre 3 e 2 é o ganho ou a perda.

O balanço apresenta o saldo pelo valor à taxa de fecho. O ganho ou a perda vai para `Foreign exchange gains (losses)`.

Para um período, a demonstração de resultados apresenta a **variação** desse valor entre a véspera do início do período e o dia em que ele termina.

::: example
Uma conta bancária em euros tem 5,000 EUR. Os euros chegaram quando a taxa era 1.08, por isso estão registados na contabilidade por 5,400 USD.

| Data do relatório | Taxa de fecho | Valor no balanço | Ganho (perda) acumulado |
|---|--:|--:|--:|
| 31 de março | 1.10 | 5,500 | 100 |
| 30 de abril | 1.07 | 5,350 | (50) |

A demonstração de resultados de abril apresenta uma perda de 150: a variação de +100 para −50.
:::

## Realizado e não realizado

| | Significado |
|---|---|
| **Não realizado** | O saldo ainda está em aberto. O ganho existe no papel e mudará com a próxima taxa |
| **Realizado** | O saldo foi liquidado ou convertido. O ganho é definitivo |

A demonstração de resultados **não** separa os dois. `Foreign exchange gains (losses)` é o total.

Para ver a parte realizada, utilize `Reports` → `Realized Currency Gains and Losses`. O relatório lista as liquidações com os respetivos valores de `Acquisition cost`, `Settlement amount` e `Realized Gain`. A parte não realizada é o valor da demonstração de resultados menos o total deste relatório.

::: accountant
O relatório de ganhos realizados agrupa todos os saldos **por moeda**, e não por conta, e custeia cada redução do conjunto à taxa média desse conjunto. Uma transferência entre duas contas na mesma moeda estrangeira não é, portanto, uma realização. Se as suas regras fiscais exigirem um método diferente, como o primeiro a entrar, primeiro a sair por fatura, calcule-o fora do Manager.
:::

## A taxa que mais importa: a taxa de fecho

O valor no balanço de cada saldo em moeda estrangeira depende da taxa de câmbio mais recente até à data do relatório, inclusive. Se a sua última taxa do euro é de janeiro e produz um balanço de junho, os euros são valorizados à taxa de janeiro.

Antes de produzir relatórios de fim de período, introduza a taxa para a data de fim do período. Consulte [Configurar moedas](/currencies/setup/).

Se não houver nenhuma taxa, o Manager recorre à taxa de câmbio dos saldos iniciais e, se esta também não existir, a 1.

## Porque é que o valor muda quando não altero nada

Porque é recalculado todas as vezes. Adicionar uma nova taxa de câmbio altera a taxa de fecho de todos os relatórios com data igual ou posterior à dela. É intencional: é assim que os saldos se mantêm ao valor atual.

Os relatórios de um período passado não mudam, a menos que adicione ou edite uma taxa com data dentro desse período ou anterior a ele, ou que edite transações desse período. Utilize a [data de bloqueio](/accountants/lock-date/) para o impedir.

## Verificar um saldo

1. Em `Summary`, clique na conta de controlo, por exemplo `Accounts receivable`.
2. Clique no saldo do cliente estrangeiro.
3. A lista de transações mostra cada valor na moeda do cliente e em moeda base, e a reavaliação numa linha própria.

Um saldo zero em moeda estrangeira com um saldo em moeda base diferente de zero é normal: esse valor em moeda base é o ganho ou a perda realizada nas transações liquidadas.

## Problemas comuns

| Sintoma | Causa provável |
|---|---|
| Um ganho ou uma perda enorme | Não há taxa de câmbio para a moeda (por isso foi utilizado 1), uma taxa foi introduzida ao contrário, ou um documento foi guardado com uma taxa errada |
| Uma fatura totalmente paga ainda apresenta um pequeno saldo | O recibo não tinha valor em moeda, por isso foi utilizada a taxa da tabela. Edite o recibo e introduza o valor em moeda estrangeira |
| O saldo de uma conta bancária em moeda estrangeira no Manager é diferente do saldo do banco | Compare na moeda **estrangeira**. O valor em moeda base nunca coincidirá com nada do que o banco apresenta |
| Aparecem ganhos numa conta que julga estar em moeda base | O campo `Currency` da conta está preenchido. Verifique o registo |

## Alguma vez tenho de lançar um movimento de reavaliação?

Não. E não lance um “por precaução”: o Manager continuaria a aplicar a sua própria reavaliação e o ganho seria contado duas vezes.
