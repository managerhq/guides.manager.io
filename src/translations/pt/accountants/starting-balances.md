---
title: "Saldos iniciais"
description: "Como trazer uma empresa já existente para o Manager. Escolher uma data de início e introduzir o que tinha e o que devia nesse dia."
---
Uma empresa acabada de criar não tem nada a trazer: ignore este guia. Uma empresa que já existe tem saldos bancários, facturas por pagar, mercadorias, equipamento e dívidas no dia em que começa a utilizar o Manager. Esses são os seus saldos iniciais.

## Escolher uma data de início

Escolha o dia a partir do qual todas as transações serão introduzidas no Manager. O primeiro dia de um exercício é o mais fácil, porque pode retirar os valores do balanço de encerramento do ano anterior. O primeiro dia de qualquer mês também serve.

Os seus saldos iniciais são os saldos **no final do dia anterior**.

O Manager não tem nenhum campo para a data de início. Os saldos iniciais são simplesmente colocados antes de qualquer transação datada. A data de início é respeitada não introduzindo transações correntes com data anterior a ela.

## Onde se introduzem os saldos iniciais

Vá a `Settings` → `Starting Balances`. A tela apresenta uma secção para cada tipo de conta que pode ter um saldo inicial. Abra uma secção e clique em `New Starting Balance`.

| Secção | O que introduz |
|---|---|
| `Bank and Cash Accounts` | A conta e o respetivo valor de `Cleared balance`: o saldo do extrato bancário no início |
| `Sales Invoices` | Para uma factura que foi parcialmente paga antes do início: a factura e o valor de `Partial payment` |
| `Purchase Invoices` | O mesmo, para as facturas de fornecedores |
| `Inventory Items` | As quantidades e o valor de `Average cost` de cada item |
| `Fixed Assets` | Os valores de `Acquisition cost` e de `Accumulated depreciation` de cada ativo |
| `Intangible Assets` | O custo de aquisição e a amortização acumulada |
| `Investments` | A quantidade e o valor de `Market price` |
| `Employees` | Se o saldo é `Debit` ou `Credit`, e o valor |
| `Capital Accounts` | `Debit` ou `Credit`, e o valor |
| `Special Accounts` | `Debit` ou `Credit`, e o valor |
| `Balance Sheet Accounts` | Para as contas criadas por si: `Debit` ou `Credit`, e o valor |
| `Exchange Rates` | A taxa de cada moeda estrangeira no início |

As contas de receitas e de despesas não têm saldos iniciais. Começam do zero.

::: tip Débito ou crédito?
Os ativos são débitos. Os passivos e o capital próprio são créditos. Assim, um empréstimo que deve é um crédito. Os salários que deve a um trabalhador são um crédito. O dinheiro que um trabalhador lhe deve é um débito.
:::

## Contas bancárias

Introduza no campo `Cleared balance` o saldo indicado no extrato bancário no final do dia anterior à sua data de início.

Se havia cheques emitidos por si ou depósitos feitos por si que ainda não constavam do extrato, introduza cada um como um pagamento ou recibo normal, com a data em que foi emitido, e deixe-o pendente. Consulte [Reconciliação bancária](/banking/reconciliation/).

Para verificar, veja o separador `Bank and Cash Accounts`. O valor de `Cleared balance` deve ser igual ao do extrato e o valor de `Actual balance` deve ser igual ao saldo da sua contabilidade antiga, com os valores de `Pending deposits` e de `Pending withdrawals` a explicar a diferença.

## Clientes e fornecedores

Não há um “saldo de abertura” único para um cliente. O Manager precisa de saber que facturas estão por pagar, para que os pagamentos possam ser associados a elas e para que os extratos e os relatórios de antiguidade de saldos fiquem corretos.

1. Para cada factura que estava por pagar no início, crie-a no separador `Sales Invoices` com a data de emissão, a data de vencimento e a referência **originais**.
2. Se uma factura tinha sido parcialmente paga, vá a `Settings` → `Starting Balances` → `Sales Invoices`, clique em `New Starting Balance`, escolha a factura e introduza no campo `Partial payment` o valor já recebido.

Faça o mesmo para os fornecedores com `Purchase Invoices`.

Um cliente que lhe tinha pago antecipadamente, ou a quem devia um reembolso, é introduzido como uma nota de crédito.

::: warning Facturas antigas e o lucro deste ano
Uma factura com data anterior à sua data de início leva a respetiva receita para essa data anterior. Se o separador `Summary` mostrar todo o período, essa receita está incluída no valor do lucro. Para a excluir, defina o período do Resumo como o seu exercício atual: no separador `Summary`, clique em `Edit`, marque a opção `Show balances for specified period` e defina as datas. Consulte [O separador Resumo](/reports/summary/).
:::

## Inventário

Para cada item, em `Settings` → `Starting Balances` → `Inventory Items`:

1. Escolha o item no campo `Inventory Item`.
2. Marque a opção `Qty on hand` e introduza a quantidade em cada localização.
3. Se tinha comprado mercadorias que ainda não tinham chegado, marque a opção `Qty to receive` e introduza-as por fornecedor. Se tinha vendido mercadorias que ainda não tinha entregado, marque a opção `Qty to deliver` e introduza-as por cliente.
4. Introduza no campo `Average cost` o custo médio por unidade. O Manager mostra os valores de `Qty owned` e de `Total cost`.

Em seguida, adicione um custo unitário ao item, para que as suas primeiras vendas já tenham um custo: consulte [Custeio do inventário](/inventory/costing/).

::: warning As facturas antigas também movimentam o inventário
Uma factura por pagar introduzida com a data original continua a contar os seus itens de inventário. Uma factura de venda antiga retira as suas unidades do inventário, e uma factura de compra antiga acrescenta as suas unidades ao inventário, além do saldo inicial. Assim, a quantidade inicial de um item é a quantidade **antes** dessas facturas:

- some ao que contou as unidades das facturas de venda antigas por pagar, e
- deixe de fora as unidades das facturas de compra antigas por pagar.

Se as mercadorias já tinham sido entregues ou recebidas, marque a opção `Also acts as delivery note` ou `Also acts as goods receipt` na factura antiga. Depois, verifique se o valor de `Qty on hand` no separador `Inventory Items` é igual ao que estava realmente na prateleira na sua data de início.
:::

## Ativos fixos

Crie primeiro cada ativo no separador `Fixed Assets`. Depois, em `Starting Balances` → `Fixed Assets`, introduza o custo original no campo `Acquisition cost` e, no campo `Accumulated depreciation`, a depreciação acumulada até à data de início. A diferença é o seu valor contabilístico.

## Tudo o resto no balanço

Empréstimos, impostos em dívida, despesas a pagar já incorridas, pagamentos antecipados: crie a conta no plano de contas e, em seguida, introduza o saldo dela em `Balance Sheet Accounts`.

Para a conta `Tax payable`, o mais simples é introduzir como crédito nessa conta o que devia à autoridade tributária no início.

## Como fica equilibrado

Cada saldo inicial lança automaticamente a sua contrapartida na conta `Retained earnings`. Nunca introduz um valor de acerto e nada fica “desequilibrado” enquanto o trabalho vai a meio.

Quando tiver introduzido tudo, a conta `Retained earnings` é igual aos ativos menos os passivos menos o capital dos proprietários no início, que é o que deve ser.

## Verificar o seu trabalho

1. Abra `Reports` → `Balance Sheet` e crie um relatório com a data do dia anterior à sua data de início.
2. Compare-o linha a linha com o balanço de encerramento do seu sistema antigo.
3. Compare o total da conta `Accounts receivable` com a sua lista antiga de facturas de clientes por pagar, e o da conta `Accounts payable` com as facturas de fornecedores por pagar.

Se a conta `Retained earnings` diferir do sistema antigo, falta alguma coisa, algo foi introduzido do lado errado ou o balanço antigo não estava equilibrado. Encontre a causa e corrija esse saldo inicial. Não lance um ajustamento na conta `Retained earnings` para forçar os valores a coincidir: isso esconde o erro e deixa outra conta errada.

## Se o seu sistema antigo conseguir exportar um balancete

Utilize-o como lista de verificação. Cada linha de balanço que nele consta tem de chegar ao Manager através de uma das secções acima. As linhas de resultados de um balancete de fim de exercício já estão dentro dos lucros acumulados e não são introduzidas.

Se começar a meio de um ano e pretender ter no Manager as receitas e as despesas deste ano até à data, introduza as transações desde o início do ano ou lance um único movimento de diário, com a data do dia anterior à sua data de início, com os totais acumulados no ano de cada conta de receitas e de despesas, tendo como contrapartida a conta `Retained earnings`.
