---
title: "Notas de crédito e reembolsos"
description: "Reduza o que um cliente deve por devoluções, erros ou descontos, e devolva dinheiro."
sourceHash: "d6652e82c708"
---
Uma nota de crédito é o contrário de uma fatura. Reduz o que o cliente lhe deve e reduz a sua receita no mesmo valor. Use uma quando:

- o cliente devolve mercadorias,
- cobrou a mais,
- combina um desconto depois de faturar, ou
- uma fatura não devia ter sido emitida e o cliente já a tem.

Ative `Credit Notes` em `Customize`.

## Criar uma nota de crédito

O caminho mais rápido é a partir da fatura: abra-a e use `Copy to` → `New Credit Note`. O Manager copia o cliente e as linhas e liga a nota de crédito à fatura. Remova as linhas que não são creditadas e ajuste as quantidades ou os preços.

Ou clique em `New Credit Note` no separador `Credit Notes`.

| Campo | O que indicar |
|---|---|
| `Issue date` | A data do crédito |
| `Reference` | O número da nota de crédito |
| `Customer` | A quem é dado o crédito |
| `Sales Invoice` | A fatura a que diz respeito. Deixe o campo em `Automatic` para que o Manager aplique o crédito às faturas mais antigas do cliente |
| Linhas | O que é creditado: o mesmo item ou a mesma conta, a mesma quantidade e o mesmo preço da fatura |
| `Amounts are tax inclusive` | Como na fatura |
| `Also acts as delivery note` | Para itens de inventário devolvidos: as mercadorias voltam ao inventário com esta nota de crédito |

Indique as quantidades e os valores como números positivos. Uma nota de crédito já significa “menos”.

::: tip Uma redução de preço sem devolução
Se dá um abatimento num item de inventário e o cliente fica com as mercadorias, deixe `Qty` em branco nessa linha e indique o valor da redução em `Unit price`. Sem quantidade, a nota de crédito reduz a receita e não mexe no inventário.
:::

Se usa notas de entrega e não marca `Also acts as delivery note`, lance o regresso das mercadorias com uma [nota de entrega](/sales/delivery-notes/) com `Qty` negativa.

## O que faz

Uma nota de crédito de 200 mais 10% de imposto:

| Conta | Débito | Crédito |
|---|--:|--:|
| Vendas | 200.00 | |
| Imposto a pagar | 20.00 | |
| Contas a receber (o cliente) | | 220.00 |

- Se a fatura não está paga, o saldo devedor dela desce 220.
- Se a fatura já estava paga, o cliente fica com um crédito de 220 na conta dele. O estado do cliente passa a `Overpaid`.

No caso de itens de inventário, as mercadorias devolvidas voltam a `Inventory on hand` e o custo de vendas é estornado.

## Devolver o dinheiro

Se o cliente tem um crédito e quer um reembolso em vez de o guardar para a próxima vez, lance um pagamento:

1. `Payments` → `New Payment`.
2. `Payee`: `Customer`, e escolha o cliente.
3. Linha: em `Account`, `Accounts receivable` e depois o cliente. Valor: o reembolso.
4. `Create`.

O saldo do cliente volta a zero. Indique o valor como número positivo. Se o reembolso disser respeito a uma única fatura, escolha-a em `Invoice`; caso contrário, deixe em `Automatic`.

::: warning O pagamento só movimenta dinheiro
Um pagamento de reembolso para `Accounts receivable` não reduz a sua receita nem o seu imposto, nem repõe mercadorias no inventário. Quem faz isso é a nota de crédito. Se o cliente tem direito a um reembolso por causa de uma devolução ou de uma cobrança a mais, emita primeiro a nota de crédito e depois pague o crédito que ela cria.
:::

## Reembolsar uma venda a pronto pagamento

Uma venda lançada com um recibo e sem fatura nunca passou por `Accounts receivable`, por isso uma nota de crédito não tem nada para reduzir. Anule a venda da mesma forma como foi lançada: com um recibo, usando números negativos.

1. Abra o recibo original e clique em `Clone`, ou comece por `New Receipt`.
2. Mantenha uma linha para cada coisa que é reembolsada, com o mesmo valor em `Item` ou `Account` e o mesmo `Tax Code` da venda.
3. Torne `Qty` negativa para as mercadorias que são devolvidas. Se não houver coluna `Qty`, marque `Column` → `Qty`. Para um abatimento sem devolução, deixe `Qty` em branco e indique o valor como número negativo.
4. `Create`. O recibo tem um total negativo: sai dinheiro da conta bancária, e a receita e o imposto descem.

::: warning Não reembolse vendas de itens com um pagamento
Num pagamento, um item de inventário significa que se trata de uma compra desse item. Um reembolso lançado dessa forma é tratado como uma compra: não anula a venda nem o custo dela, e altera o custo médio do item. Um recibo com quantidade negativa é tratado como uma venda ao contrário. As mercadorias voltam a `Inventory on hand` e o custo de vendas é anulado.
:::

Se quem comprou a pronto pagamento também está criado como cliente e prefere ficar com um crédito na conta a receber o dinheiro de volta, pode emitir uma nota de crédito em vez disso.

## Qual usar

| Situação | O que fazer |
|---|---|
| A fatura tem um erro e ainda não foi enviada | Edite a fatura |
| A fatura foi enviada e é preciso anular uma parte | Nota de crédito para essa parte |
| A fatura foi enviada e está totalmente errada | Nota de crédito pelo valor total e, depois, uma nova fatura correta |
| Reembolsa-se uma venda a pronto pagamento sem fatura | Um recibo negativo. Consulte [Reembolsar uma venda a pronto pagamento](#refunding-a-cash-sale) |
| O cliente pagou a mais por engano | Nenhuma nota de crédito. O pagamento em excesso já é um crédito. Reembolse-o com um pagamento ou deixe-o para a próxima fatura |
| Um cliente nunca vai pagar | Nota de crédito, se as regras fiscais permitirem recuperar o imposto; caso contrário, um [movimento do diário](/accountants/journal-entries/) de dívida incobrável |
