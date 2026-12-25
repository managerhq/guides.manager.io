---
title: "Pagar a fornecedores"
description: "Registe o pagamento de faturas de fornecedores, pagamentos parciais, pagamentos adiantados e compensações de saldos."
sourceHash: "f6985db32757"
---
Quando paga a fatura de um fornecedor, regista um pagamento em `Accounts payable`. A despesa foi contabilizada quando introduziu a fatura de compra, por isso o pagamento não pode ir outra vez para uma conta de despesa.

## A forma rápida

1. Abra a fatura de compra com `View`.
2. Clique em `Copy to` → `New Payment`.
3. O Manager preenche o fornecedor, a conta, a fatura e o saldo em dívida. Defina o campo `Date` e escolha a conta em `Paid from`.
4. Clique em `Create`.

## A forma longa

Num novo pagamento:

1. `Payee`: `Supplier`, e escolha o fornecedor.
2. Na linha, `Account`: `Accounts payable`. Depois escolha o fornecedor em `Supplier` e a fatura em `Invoice`, ou deixe este campo em `Automatic`.
3. Introduza o valor.

## O que faz

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a pagar (o fornecedor) | 550.00 | |
| Caixa e equivalentes de caixa (a conta bancária) | | 550.00 |

## Várias faturas num só pagamento

Adicione uma linha por fatura, ou use uma única linha com `Invoice` em `Automatic`. A correspondência automática funciona como no caso dos clientes: o dinheiro vai para as faturas por pagar do fornecedor, por ordem de data de vencimento. Consulte [Receber dos clientes](/sales/getting-paid/) para conhecer a regra e experimentar um exemplo.

Para pagar tudo o que deve a um fornecedor, com cada fatura identificada: abra `Reports` → `Supplier Statements (Unpaid Invoices)`, veja o extrato do fornecedor e clique em `Copy to` → `New Payment`. O pagamento tem uma linha para cada fatura por pagar. Remova as linhas que não vai pagar, escolha a conta em `Paid from` e clique em `Create`.

## Pagamentos parciais

Introduza o que pagou. A fatura mantém um `Balance due` pelo restante.

## Pagar adiantado

Alguns fornecedores pedem um adiantamento antes de entregarem.

1. Registe um pagamento em `Accounts payable` → o fornecedor, sem fatura.
2. O status do fornecedor passa a `Overpaid`: ele deve-lhe mercadorias ou o dinheiro.
3. Quando a fatura dele chegar e a introduzir, o adiantamento é aplicado a essa fatura automaticamente.

No adiantamento:

- Não escolha nada em `Item`, mesmo que o adiantamento seja para mercadorias de inventário. Ainda nada foi comprado. As mercadorias são registadas pela fatura de compra.
- Deixe `Tax Code` vazio, a não ser que as regras fiscais aplicáveis considerem o próprio adiantamento tributável. Em caso de dúvida, pergunte ao seu contabilista.

O mesmo tratamento serve para o sinal de um hotel, um pagamento antecipado a uma empresa de serviços públicos ou a caução que um inquilino paga ao senhorio, desde que o fornecedor lhe emita uma fatura mais tarde. O adiantamento só é consumido por uma fatura de compra. Um simples pagamento numa conta de despesa deixa-o lá parado.

## Descontos por pronto pagamento

Um fornecedor oferece 5% de desconto se pagar no prazo de 10 dias. Aproveita a oferta. O desconto é uma redução de preço e é preciso indicá-lo ao Manager, caso contrário a fatura fica com 5% por pagar.

Uma fatura de 300.00 mais 10% de imposto dá 330.00. Paga 313.50. O desconto é de 16.50.

**Com uma nota de débito.** Introduza uma [nota de débito](/purchases/debit-notes/) para o fornecedor, com a fatura escolhida em `Purchase Invoice`:

- Linha: a mesma conta de despesa da fatura, ou uma conta própria, como “Descontos obtidos”, se quiser ver quanto poupa. `Unit price` 16.50, o mesmo `Tax Code` e `Amounts are tax inclusive` marcado.

O saldo da fatura desce para 313.50. Pague esse valor.

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a pagar (o fornecedor) | 16.50 | |
| A conta de despesa | | 15.00 |
| Imposto a pagar | | 1.50 |

**Sem nota de débito.** Coloque o desconto no próprio pagamento, como segunda linha com valor negativo:

| Linha | Conta | Código de imposto | Valor |
|---|---|---|--:|
| 1 | `Accounts payable` → o fornecedor → a fatura | | 330.00 |
| 2 | A conta de despesa | 10% | −16.50 |

O pagamento totaliza 313.50, a fatura fica paga na totalidade e os lançamentos são os mesmos.

Se a fatura tinha linhas com taxas de imposto diferentes, use uma linha de desconto por taxa.

::: warning O desconto reduz o imposto?
Na maioria dos países, um desconto por pronto pagamento baixa o preço e, por isso, baixa também o imposto que pode deduzir, como acima. Em alguns, não. Nesse caso, não indique código de imposto na linha do desconto. Verifique a regra do seu país.
:::

## Um fornecedor concede-lhe um crédito

Se o fornecedor reduz a sua dívida para com ele, introduza uma [nota de débito](/purchases/debit-notes/). Se devolve dinheiro, registe um recibo do fornecedor em `Accounts payable`.

## Compensar com o saldo de um cliente

Quando a mesma entidade é ao mesmo tempo cliente e fornecedor e os dois acordam compensar os dois saldos, use um movimento do diário:

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a pagar → o fornecedor | 300.00 | |
| Contas a receber → o cliente | | 300.00 |

## Planear o que pagar

`Reports` → `Aged Payables` mostra as faturas por pagar por antiguidade. No separador `Purchase Invoices`, ordene por `Due date` ou por `Days overdue`.

## Pagamentos que chegam numa importação bancária

Se paga através do banco online e importa o extrato, o pagamento chega sem categoria. Atribua-lhe a categoria `Accounts payable` → o fornecedor. Uma [regra bancária](/banking/bank-rules/) pode fazê-lo pelos fornecedores a quem paga regularmente.
