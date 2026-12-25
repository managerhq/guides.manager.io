---
title: "Imposto nas transações"
description: "Como colocar um código de imposto numa linha, valores com e sem imposto incluído e em que difere a caixa de seleção de um documento para outro."
sourceHash: "faf4d62d41a2"
---
Assim que tiver pelo menos um [código de imposto](/tax/tax-codes/), aparece uma coluna `Tax Code` nas linhas das suas transações. Escolha um código numa linha e o Manager calcula o imposto dessa linha.

## Com ou sem imposto incluído

Um preço pode ser indicado **antes** do imposto (“100 mais imposto”) ou **com** o imposto incluído (“110 com imposto incluído”). É preciso dizer ao Manager que tipo de número digita.

<div data-widget="tax"></div>

O cálculo, para um valor de 110 a 10%:

| O que digita | Significado | Imposto | Líquido | Total |
|---|---|--:|--:|--:|
| 110, sem imposto incluído | 110 antes do imposto | 110 × 10% = 11.00 | 110.00 | 121.00 |
| 110, com imposto incluído | 110 com o imposto incluído | 110 ÷ 110 × 10 = 10.00 | 100.00 | 110.00 |

O imposto é calculado e arredondado em cada linha.

## A caixa de seleção é diferente em documentos diferentes

Isto apanha muita gente desprevenida.

| Documento | Os valores são tratados como | Para alterar, marque |
|---|---|---|
| Orçamentos, encomendas e faturas de venda; notas de crédito | **Sem** imposto incluído | `Amounts are tax inclusive` |
| Requisições, ordens e faturas de compra; notas de débito | **Sem** imposto incluído | `Amounts are tax inclusive` |
| Reembolsos de despesa | **Sem** imposto incluído | `Amounts are tax inclusive` |
| Recibos e pagamentos | **Com** imposto incluído | `Amounts are tax exclusive` |
| Movimentos do diário | **Com** imposto incluído, sempre | – |

A lógica: uma fatura é normalmente construída a partir de preços antes do imposto. Um recibo ou pagamento parte do valor que efetivamente foi movimentado no banco, que inclui o imposto.

Se trabalha sempre da mesma maneira, defina a caixa de seleção em `Form Defaults` para esse separador.

::: warning Os preços dos itens não são convertidos
Um preço de venda ou de compra guardado num item de inventário ou sem inventário é preenchido tal como está. Marcar ou desmarcar a caixa de seleção não o recalcula. Decida se os preços dos seus itens incluem imposto e defina a caixa de seleção em conformidade.
:::

## O que é lançado

O valor líquido vai para a conta da linha. O imposto vai para a conta do código de imposto, normalmente `Tax payable`.

Uma venda de 100 mais 10% de imposto:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber | 110.00 | |
| Vendas | | 100.00 |
| Imposto a pagar | | 10.00 |

Uma compra de 100 mais 10% de imposto:

| Conta | Débito | Crédito |
|---|--:|--:|
| Reparações | 100.00 | |
| Imposto a pagar | 10.00 | |
| Contas a pagar | | 110.00 |

Depois de ambas, `Tax payable` fica com saldo zero: cobrou 10 e pagou 10.

## Linhas em que não deve usar um código de imposto

- **Pagamento de uma fatura.** Uma linha de recibo ou de pagamento para `Accounts receivable` ou `Accounts payable` não tem código de imposto. O imposto já foi tratado na fatura.
- **Dinheiro que não é uma venda nem uma compra:** transferências, empréstimos, dinheiro do proprietário, salários.
- **Pagamento à autoridade tributária.** É um pagamento para `Tax payable` sem código de imposto.
- **Compras em que não pode recuperar o imposto.** Introduza o valor total sem código de imposto, para que o imposto passe a fazer parte do custo.

## Despesas parcialmente pessoais

Quando parte de uma compra se destina ao uso pessoal do proprietário, o imposto sobre essa parte normalmente não pode ser recuperado. Divida a compra em duas linhas: a parte da empresa, com o código de imposto, e a parte pessoal, incluindo o respetivo imposto, sem código de imposto e lançada na conta do proprietário.

::: example Combustível por 110 com 10% de imposto incluído, metade para uso pessoal
Introduzido num pagamento, em que os valores incluem imposto:

| Linha | Conta | Valor | Código de imposto |
|---|---|--:|---|
| Parte da empresa | Despesas com veículos | 55.00 | GST 10% |
| Parte pessoal | A conta de capital do proprietário, como saques | 55.00 | Nenhum |

| Conta | Débito | Crédito |
|---|--:|--:|
| Despesas com veículos | 50.00 | |
| Imposto a pagar | 5.00 | |
| Contas de Capital (proprietário) | 55.00 | |
| Caixa e equivalentes de caixa | | 110.00 |

Só são recuperados 5 dos 10 de imposto, e os relatórios de impostos mostram uma compra de 50.
:::

A mesma divisão funciona numa fatura de compra ou num reembolso de despesa. Pergunte ao seu contabilista que parte é permitida.

## Imposto nos movimentos do diário

Se uma linha de um movimento do diário deve aparecer nos relatórios de impostos, dê-lhe um código de imposto. O valor é tratado como tendo o imposto incluído, e o Manager separa o imposto. Use `For tax purposes, this is` para indicar se conta como uma venda ou como uma compra.

## Taxas diferentes num só documento

Cada linha tem o seu próprio código de imposto, por isso uma mesma fatura pode misturar linhas à taxa normal, à taxa reduzida e à taxa zero.

## A coluna de imposto nos documentos impressos

Marque `Show tax amount column` num documento para imprimir o imposto de cada linha. Os totais de cada código de imposto são impressos no fim.

## Imposto em regime de caixa

Se declara o imposto quando recebe o pagamento, e não quando fatura, continua a introduzir tudo da mesma maneira. Escolha `Cash basis` como `Accounting method` nos relatórios de impostos. Consulte [Relatórios de impostos](/tax/tax-reports/).
