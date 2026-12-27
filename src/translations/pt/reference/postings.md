---
title: "O que cada transação lança"
description: "Referência: os débitos e créditos que o Manager deriva de cada tipo de documento, incluindo os efeitos de impostos, inventário e moeda estrangeira."
sourceHash: "68c539744401"
---
O Manager guarda documentos e deriva deles o razão geral. Esta página indica o que cada documento lança. Utilize-a para prever o efeito de um documento, para explicar um valor ou ao escrever software que cria documentos através da [API](/admin/api/).

Convenções:

- **Dr** é um débito, **Cr** um crédito.
- Os lançamentos têm a data do documento, salvo indicação em contrário.
- “A conta da linha” é a conta escolhida na linha, ou a conta que decorre do item da linha.
- As contas de controlo são sempre lançadas juntamente com a respetiva subconta: o cliente, o fornecedor, o trabalhador, o ativo, etc.
- Os valores são convertidos para a moeda base à taxa de câmbio do documento.

## Documentos que não lançam nada

Estes documentos registam intenções ou movimentos físicos. Nunca afetam o saldo de uma conta.

| Documento | Efeito |
|---|---|
| Orçamento de vendas, requisição de compra | Nenhum |
| Encomenda de vendas | `Qty reserved` |
| Ordem de compra | `Qty on order` |
| Nota de entrega | `Qty on hand` diminui. `Qty to deliver` diminui, ou `Qty to invoice` aumenta se as mercadorias ainda não estiverem faturadas |
| Recibo de mercadorias | `Qty on hand` aumenta. `Qty to receive` diminui, ou `Qty awaiting invoice` aumenta se as mercadorias ainda não estiverem faturadas |
| Transferência de inventário | `Qty on hand` passa de uma localização para outra |

Consulte [As quantidades que o Manager acompanha](/inventory/quantities/).

## Banco e caixa

### Recibo

| | Conta |
|---|---|
| Dr | A conta bancária ou de caixa (dentro de `Cash & cash equivalents`), pelo total |
| Cr | A conta da linha, pelo valor líquido de cada linha |
| Cr | A conta do código de imposto (normalmente `Tax payable`), pelo imposto de cada linha |

Efeitos adicionais:

- Uma linha com um item de inventário é uma venda a dinheiro: lança também o par do custo de vendas mostrado em Fatura de venda e reduz `Qty on hand` e `Qty owned`.
- Uma linha sem conta é lançada em `Suspense`.
- Com `Fixed total`, qualquer diferença entre o total e as linhas é lançada em `Suspense`.

### Pagamento

| | Conta |
|---|---|
| Dr | A conta da linha, pelo valor líquido de cada linha |
| Dr | A conta do código de imposto, pelo imposto de cada linha |
| Cr | A conta bancária ou de caixa, pelo total |

Uma linha com um item de inventário debita `Inventory on hand` e aumenta `Qty on hand` e `Qty owned`.

### Transferência entre contas

| | Conta |
|---|---|
| Dr | A conta bancária que recebe |
| Cr | A conta bancária que paga |

As duas contas bancárias são lançadas diretamente. A conta `Inter Account Transfers` só é utilizada quando uma transferência é registada como um pagamento e um recibo separados, cada um classificado nessa conta: consulte [Transferências entre contas](/banking/transfers/).

### Reconciliação bancária

Não lança nada. Compara o saldo de um extrato com as transações compensadas.

## Vendas

### Fatura de venda

| | Conta |
|---|---|
| Dr | `Accounts receivable` (cliente, esta fatura), pelo total |
| Cr | A conta da linha, pelo valor líquido de cada linha. Para um item de inventário: `Inventory - sales`, ou a conta de receita personalizada do item |
| Cr | A conta do código de imposto, pelo imposto |

Para cada linha com um item de inventário, adicionalmente:

| | Conta | Valor |
|---|---|---|
| Dr | `Inventory - cost`, ou a conta de despesa personalizada do item | Quantidade × o custo unitário do item na data da fatura |
| Cr | `Inventory on hand` | O mesmo |

Opções:

| Opção | Lançamento |
|---|---|
| `Rounding` | A diferença de arredondamento em `Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable` (cliente), Cr `Accounts receivable`, pelo valor retido |

Quantidades: `Qty owned` diminui. `Qty to deliver` aumenta, ou `Qty on hand` diminui se `Also acts as delivery note` estiver marcado. Se as mercadorias foram entregues antes da fatura, `Qty to invoice` diminui e `Qty to deliver` não se altera.

### Nota de crédito

O inverso de uma fatura de venda.

| | Conta |
|---|---|
| Dr | A conta da linha, valor líquido |
| Dr | A conta do código de imposto, imposto |
| Cr | `Accounts receivable` (cliente; a fatura escolhida, ou associada automaticamente) |

Para itens de inventário: Dr `Inventory on hand`, Cr `Inventory - cost`, ao custo unitário na data da nota de crédito.

### Taxa de pagamento atrasado

| | Conta |
|---|---|
| Dr | `Accounts receivable` (cliente, a fatura) |
| Cr | `Late payment fees` |

### Tempo faturável

| Quando | Dr | Cr |
|---|---|---|
| Introduzido | `Billable time` (cliente) | `Billable time - movement` |
| Faturado, na data da fatura | `Billable time - movement` | `Billable time` (cliente) |
| | (e a linha da fatura credita `Billable time - invoiced`) | |
| Anulado, na data da anulação | `Billable time - movement` | `Billable time` (cliente) |

### Recibo de imposto retido na fonte

| | Conta |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (cliente) |

## Compras

### Fatura de compra

| | Conta |
|---|---|
| Dr | A conta da linha, valor líquido. Para um item de inventário: `Inventory on hand` |
| Dr | A conta do código de imposto, imposto |
| Cr | `Accounts payable` (fornecedor, esta fatura), pelo total |

Opções:

| Opção | Lançamento |
|---|---|
| `Freight-in` | O valor do frete é acrescentado às linhas de inventário na proporção do respetivo valor |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (fornecedor) |

Quantidades: `Qty owned` aumenta. `Qty to receive` aumenta, ou `Qty on hand` aumenta se `Also acts as goods receipt` estiver marcado. Se as mercadorias foram recebidas antes da fatura, `Qty awaiting invoice` diminui e `Qty to receive` não se altera.

### Nota de débito

O inverso de uma fatura de compra: Dr `Accounts payable`; Cr a conta da linha ou `Inventory on hand`; Cr imposto.

### Reembolso de despesa

| | Conta |
|---|---|
| Dr | A conta da linha, valor líquido |
| Dr | A conta do código de imposto, imposto |
| Cr | Depende de `Paid by`: um trabalhador → `Employee clearing account`; uma conta de capital → `Capital Accounts`; um pagador de reembolsos de despesa → `Expense claims` |

## Salários

### Recibo de vencimento

| | Conta | Valor |
|---|---|---|
| Dr | A conta de despesa de cada item de ganhos | Ganhos |
| Cr | A conta de cada item de dedução | Deduções |
| Cr | `Employee clearing account` (trabalhador) | Salário líquido = ganhos − deduções |
| Dr | A conta de despesa de cada item de contribuição | Contribuições |
| Cr | A conta do passivo de cada item de contribuição | Contribuições |

## Ativos

### Entrada de depreciação

| | Conta |
|---|---|
| Dr | `Fixed assets - depreciation`, ou a conta de despesa personalizada do ativo |
| Cr | `Fixed assets, accumulated depreciation` (ativo) |

### Entrada de amortização

| | Conta |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (ativo) |

### Alienação de um ativo fixo ou intangível

Não é um documento: resulta de marcar a caixa de seleção de alienação no ativo. Na data de alienação:

| | Conta | Valor |
|---|---|---|
| Dr | Depreciação acumulada (ativo) | A depreciação acumulada |
| Dr | `Fixed assets - loss on disposal`, ou a conta escolhida | O valor registado |
| Cr | `Fixed assets, at cost` (ativo) | O custo |

O produto da venda registado no ativo ao custo, com data igual ou anterior à data de alienação, reduz o valor que vai para o prejuízo na alienação. Consulte [Ativos fixos](/assets/fixed-assets/).

## Inventário

### Eliminação de inventário

| | Conta | Valor |
|---|---|---|
| Dr | A conta de eliminação escolhida (predefinição: a conta de despesa de eliminações de inventário) | Quantidade × custo unitário nessa data |
| Cr | `Inventory on hand` | O mesmo |

### Ordem de produção

| | Conta | Valor |
|---|---|---|
| Cr | `Inventory on hand`, por cada material | Quantidade × custo unitário |
| Cr | Cada conta de custos não relacionados com inventário que tenha sido acrescentada | O valor introduzido |
| Dr | `Inventory on hand`, pelo item acabado | O total dos anteriores |

### Custo unitário

Cada “custo unitário” acima é a entrada do item em `Settings` → `Inventory Unit Costs` com a data mais recente igual ou anterior à data da transação. Sem nenhuma entrada, o custo é zero. Consulte [Custeio do inventário](/inventory/costing/).

## Movimento do diário

Exatamente os débitos e créditos introduzidos, mais as linhas de imposto quando é utilizado um código de imposto. Uma diferença por equilibrar é lançada em `Suspense`.

## Saldos iniciais

Cada saldo inicial é lançado na sua própria conta e tem como contrapartida `Retained earnings`. Os saldos iniciais vêm antes de todas as transações datadas. Consulte [Saldos iniciais](/accountants/starting-balances/).

## Impostos

| Na linha | Lançamento |
|---|---|
| Valor sem imposto incluído | O valor líquido na conta da linha; o imposto é acrescentado e lançado na conta do código de imposto |
| Valor com imposto incluído | Imposto = valor ÷ (100 + taxa) × taxa, retirado do valor; o resto na conta da linha |
| Código com `Reverse charged` | O imposto é lançado duas vezes, a débito e a crédito, com saldo nulo |
| Código com `Pass-through (100%)` | Todo o valor da linha na conta do código de imposto |
| Um código com várias taxas | Cada componente na sua própria conta |

## Lançamentos que o Manager acrescenta ao elaborar relatórios

Não são guardados nem estão ligados a um documento. São calculados sempre que um relatório é executado.

| Lançamento | O que faz | Consulte |
|---|---|---|
| Lucro para o capital próprio | Cada lançamento numa conta de receita ou de despesas é também contado em `Retained earnings` no balanço | [Fim de exercício](/accountants/year-end/) |
| Reavaliação de moeda estrangeira | Atualiza cada saldo em moeda estrangeira à taxa mais recente igual ou anterior à data do relatório; a diferença vai para `Foreign exchange gains (losses)` | [Ganhos e perdas cambiais](/currencies/gains-and-losses/) |
| Reavaliação de investimentos | Atualiza cada investimento para quantidade × preço de mercado mais recente; a diferença vai para `Investment gains (losses)` | [Investimentos](/assets/investments/) |
| Inventário negativo | Passa o valor dos itens cuja quantidade que lhe pertence é zero ou negativa de `Inventory on hand` para `Negative inventory clearing` | [Problemas de inventário](/inventory/troubleshooting/) |
| Associação automática de faturas | Aplica os recibos, pagamentos e créditos que não indicam nenhuma fatura às faturas por ordem de data de vencimento | [Receber dos clientes](/sales/getting-paid/) |
| Regime de caixa | Quando um relatório utiliza `Cash basis`: retira a proporção não paga das receitas, das despesas e do imposto de cada fatura | [Lucro não é dinheiro](/concepts/profit-vs-cash/) |
| Empréstimo interdivisional | Equilibra cada divisão quando uma transação abrange mais de uma divisão | [Divisões e projetos](/accountants/divisions-and-projects/) |
