---
title: "Pagamentos devolvidos e estornados"
navTitle: "Pagamentos devolvidos"
description: "O que fazer quando o cheque de um cliente é devolvido por falta de pagamento ou o banco retira um depósito que já tinha registado."
sourceHash: "15e4fd83a520"
---
Registou um recibo de um cliente. Depois, o cheque é devolvido por falta de pagamento, ou o banco estorna o depósito. O cliente continua a dever-lhe, e a sua contabilidade tem de o refletir.

Qual das três soluções utilizar depende de uma pergunta: **o dinheiro chegou a aparecer no seu extrato bancário?**

| O que aconteceu no banco | O que fazer no Manager |
|---|---|
| Ainda nada. O cheque será apresentado de novo | Deixe o recibo pendente |
| Nada. O cheque não tem valor e nunca chegou ao seu extrato | Elimine o recibo |
| O depósito apareceu no extrato e depois foi retirado | Registe o estorno como um pagamento |

## Deixar pendente

Utilize esta solução quando o problema é temporário e o banco voltará a aceitar o cheque.

Edite o recibo, defina `Cleared` como `On a later date` e deixe a data vazia. O recibo fica agora com o estado `Pending`. Quando o cheque for finalmente pago, introduza a data.

Isto só funciona numa conta bancária com a opção `Can have pending transactions` marcada. Consulte [Contas bancárias e de caixa](/banking/bank-accounts/).

## Eliminar o recibo

Um cheque que nunca foi pago equivale a não ter havido pagamento nenhum. Se nunca apareceu no seu extrato bancário, elimine o recibo. A fatura volta a ficar por pagar.

::: warning Não se aplica a uma venda a dinheiro
Se o recibo era uma venda a dinheiro, sem fatura de venda por trás, o recibo é o único registo da venda e do inventário que saiu. Eliminá-lo elimina a venda. Em vez disso, faça o estorno, como descrito abaixo.
:::

## Registar o estorno

Se o banco registou o depósito e depois o retirou, o seu extrato mostra duas linhas: dinheiro que entrou e dinheiro que saiu. A sua contabilidade precisa das duas, caso contrário não será possível [reconciliar](/banking/reconciliation/) a conta.

Mantenha o recibo original. Registe um pagamento pelo dinheiro que saiu:

| Campo | O que introduzir |
|---|---|
| `Date` | A data em que o banco estornou o depósito |
| `Paid from` | A conta bancária |
| `Payee` | `Customer`, e escolha o cliente |
| `Account` | `Accounts receivable`, depois o cliente, depois a mesma fatura a que o recibo foi aplicado |
| Valor | O valor do cheque |
| `Description` | Por exemplo, “Cheque 1234 devolvido por falta de pagamento” |

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber (o cliente) | 550.00 | |
| Caixa e equivalentes de caixa (a conta bancária) | | 550.00 |

A fatura volta a estar por pagar e aparece como em atraso se a data de vencimento já tiver passado.

Se importa extratos bancários, o estorno chega por si como um pagamento não categorizado. Categorize-o da mesma forma.

### Se não havia fatura

Numa venda a dinheiro, não há fatura para reabrir e talvez nem exista registo do cliente. Crie o cliente e depois registe o pagamento em `Accounts receivable` e no cliente, sem fatura. A venda e o movimento de inventário ficam como estavam, e o cliente passa a dever-lhe o dinheiro.

Quando o cliente pagar devidamente, registe um recibo em `Accounts receivable` e no cliente. Se nunca pagar, anule o saldo como dívida incobrável: consulte [Movimentos do diário](/accountants/journal-entries/#write-off-a-bad-debt).

## A comissão do banco

Uma comissão que o banco lhe cobra pelo cheque devolvido é um pagamento separado: em `Payee`, o banco; na conta, a sua conta de despesa bancárias.

Se repercutir a comissão no cliente, emita uma fatura de venda separada para ela. Não a some ao estorno.
