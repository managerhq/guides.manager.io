---
title: "Transferências entre contas"
description: "Mova dinheiro entre as suas próprias contas bancárias e de caixa sem que pareça uma receita ou uma despesa."
sourceHash: "5e8de1d3eefe"
---
Mover dinheiro de uma das suas contas para outra não torna a empresa mais rica nem mais pobre. Não pode aparecer como receita numa conta e como despesa na outra. O Manager tem um documento para isso: a transferência entre contas.

Transferências típicas:

- Depositar no banco o dinheiro da caixa
- Repor o fundo fixo de caixa
- Passar dinheiro para uma conta poupança
- Pagar um cartão de crédito
- Mover fundos entre uma conta em moeda estrangeira e a sua conta principal

## Registar uma transferência

Ative `Inter Account Transfers` em `Customize`. Abra esse separador e clique em `New Inter Account Transfer`.

| Campo | O que introduzir |
|---|---|
| `Date` | O dia em que o dinheiro foi movido |
| `Reference` | Opcional |
| `Description` | Opcional |
| `Paid from` | A conta de onde o dinheiro saiu |
| `Amount` | Quanto |
| `Received in` | A conta para onde o dinheiro foi |

Se alguma das contas puder ter transações pendentes, cada lado tem o seu próprio campo `Cleared`, porque o dinheiro pode sair de um banco na segunda-feira e chegar ao outro na quarta-feira.

Clique em `Create`. Uma conta desce e a outra sobe no mesmo valor.

Uma transferência não aparece nos separadores `Receipts` nem `Payments`. Vê-a no separador `Inter Account Transfers` e nas transações de cada uma das duas contas.

Registar uma transferência não move dinheiro nenhum. Continua a ter de fazer a transferência no banco, ou de levar o dinheiro em mão.

## Transferências entre moedas

Se as duas contas estiverem em moedas diferentes, aparece um segundo campo `Amount` junto a `Received in`. Introduza o que saiu da primeira conta e o que chegou à segunda. A taxa de câmbio que o banco lhe aplicou resulta dos dois valores.

Se ambas as contas estiverem em moedas estrangeiras, diferentes uma da outra, aparece também um campo `Exchange rate`, para que o Manager possa valorizar a transferência na sua moeda base. Consulte [Transações em moeda estrangeira](/currencies/transactions/).

## Transferências e extratos bancários importados

Quando importa extratos das duas contas, uma transferência aparece duas vezes: como pagamento no extrato de uma conta e como recibo no da outra. Se categorizasse um como despesa e o outro como receita, ambos estariam errados.

Categorize os dois na conta `Inter Account Transfers` e, em cada um, escolha a outra conta bancária:

| Linha importada | Conta | Depois escolha |
|---|---|---|
| Pagamento de 2,000 a partir da conta principal | `Inter Account Transfers` | Conta poupança |
| Recibo de 2,000 na conta poupança | `Inter Account Transfers` | Conta principal |

Os dois anulam-se. `Inter Account Transfers` é uma conta de compensação: o dinheiro passa por ela e o saldo deve terminar em zero.

Se só importa extratos de uma das duas contas, registe antes a transferência à mão, como uma transferência entre contas, e ignore a linha importada; caso contrário, a outra conta nunca receberá o seu lado.

::: warning Um saldo em Transferências Inter Contas
Se `Inter Account Transfers` apresentar um saldo no separador `Summary`, falta um dos lados de uma transferência: um pagamento foi categorizado nessa conta e o recibo correspondente não, ou os valores são diferentes. Clique no saldo para ver as transações e encontrar a que não tem par.
:::

Uma [regra bancária](/banking/bank-rules/) pode fazer isto por si. Por exemplo: a descrição contém `TRANSFER TO SAVINGS`, conta `Inter Account Transfers`.
