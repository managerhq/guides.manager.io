---
title: "Reembolsos de despesa"
description: "Registe custos da empresa que alguém pagou com o seu próprio dinheiro e devolva esse dinheiro a quem pagou."
sourceHash: "c3de8b983313"
---
Um trabalhador compra papel para a impressora com o seu próprio cartão. O proprietário paga um almoço de negócios com dinheiro da sua carteira. A empresa não pagou, por isso não há nenhum pagamento a registar, mas há uma despesa, e a empresa passa a dever a essa pessoa.

Um reembolso de despesa regista as duas coisas.

Use-o também para um custo da empresa debitado num cartão de crédito pessoal. Não configure o cartão pessoal como conta bancária.

Os reembolsos de despesa servem também para ajudas de custo: um valor por quilómetro pelo uso de um automóvel particular, ou um subsídio diário de refeição. Nenhuma loja foi paga, mas a empresa tem um custo e deve à pessoa. Descreva a ajuda de custo em `Payee` ou em `Description`, por exemplo “Ajuda de custo por quilómetro”, e introduza a quantidade e o valor unitário na linha.

Ative `Expense Claims` em `Customize`.

## Quem pode ser o pagador

| Pagador | Onde se configura | A empresa passa a dever-lhe através de |
|---|---|---|
| Um trabalhador | Separador `Employees` | `Employee clearing account` |
| Um proprietário | Separador `Capital Accounts` | A conta de capital dele |
| Qualquer outra pessoa | `Settings` → `Expense Claim Payers` | `Expense claims` |

Uma pessoa pode estar configurada em mais do que um destes locais. Um sócio pode ser adicionado também como pagador de reembolsos de despesa, para manter os reembolsos do dia a dia fora da sua conta de capital. Nesse caso aparece duas vezes na lista `Paid by`, por isso dê aos dois registos nomes que consiga distinguir.

## Introduzir um reembolso

Abra `Expense Claims` e clique em `New Expense Claim`.

| Campo | O que introduzir |
|---|---|
| `Date` | A data do recibo |
| `Reference` | Opcional |
| `Paid by` | A pessoa que pagou |
| `Payee` | A loja ou o fornecedor que recebeu o dinheiro |
| `Description` | Opcional |
| Linhas | `Account` (a despesa), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Marque se os valores do recibo incluem imposto, como é habitual |

Depois de guardar, anexe uma fotografia do recibo.

Se o custo vai ser cobrado a um cliente, escolha `Billable expenses` como conta e, em seguida, o cliente. Consulte [Tempo e despesas faturáveis](/sales/billable-time/).

## O que faz

Um reembolso pedido por um trabalhador, de 66.00 em material de escritório, com 10% de imposto incluído:

| Conta | Débito | Crédito |
|---|--:|--:|
| Material de escritório | 60.00 | |
| Imposto a pagar | 6.00 | |
| Conta de compensação de funcionário (o trabalhador) | | 66.00 |

## Devolver o dinheiro à pessoa

Registe um pagamento na mesma conta em que o reembolso foi creditado:

| O pagador foi | Linha do pagamento |
|---|---|
| Um trabalhador | `Employee clearing account` → o trabalhador. Ou acrescente o valor ao próximo pagamento de salário: o reembolso já está no saldo dele |
| Um proprietário | Muitas vezes, nada. O reembolso aumentou o que a empresa deve ao proprietário, tal como uma entrada de capital. Se o pagar mesmo: `Capital Accounts` → o proprietário |
| Um pagador de reembolsos de despesa | `Expense claims` → o pagador |

Um administrador ou um empresário individual configurado como pagador de reembolsos de despesa pode não querer o dinheiro de volta. Nesse caso, salde o reembolso com um [movimento do diário](/accountants/journal-entries/): débito em `Expense claims` → o pagador, crédito na conta de empréstimo do administrador ou na conta de capital próprio do proprietário.

## Reembolso de despesa ou pagamento?

| Quem pagou | Use |
|---|---|
| A empresa, a partir da sua conta bancária, do seu cartão ou da sua caixa | Um pagamento |
| Uma pessoa, com o seu próprio dinheiro | Um reembolso de despesa |
| Um fornecedor, a crédito | Uma fatura de compra |

`Reports` → `Expense Claims Summary` mostra os reembolsos, as devoluções e o saldo em dívida a cada pagador de reembolsos de despesa. Não inclui os reembolsos de trabalhadores, que estão no saldo de cada trabalhador no separador `Employees`, nem os de proprietários, que estão nas respetivas contas de capital. Se quiser os reembolsos de todos num único relatório, configure todas as pessoas como pagadores de reembolsos de despesa.
