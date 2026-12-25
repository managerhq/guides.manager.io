---
title: "Transações em moeda estrangeira"
description: "Faturas, recibos, pagamentos e transferências que envolvem uma moeda estrangeira, incluindo o pagamento de uma fatura estrangeira a partir de uma conta bancária em moeda base."
sourceHash: "0b6732fe6993"
---
Introduzir uma transação em moeda estrangeira é o mesmo que introduzir qualquer outra, com um ou dois campos adicionais. Os campos que aparecem dependem das moedas dos elementos envolvidos.

## A mesma moeda nos dois lados

Um cliente em euros paga para a sua conta bancária em euros. Um fornecedor em euros é pago a partir dela.

O documento está em euros. Aparece no topo um campo `Exchange rate`.

- Deixe-o vazio e o Manager preenche a taxa mais recente da sua tabela `Exchange Rates` até à data do documento, inclusive.
- Ou escreva a taxa real.

A taxa é guardada no documento e permanece com ele. Alterar a tabela mais tarde não modifica os documentos guardados.

O mesmo se aplica às faturas: uma fatura de venda a um cliente em euros está em euros e tem um campo `Exchange rate`.

## Moedas diferentes: o campo do valor em moeda

Muitas vezes, os dois lados estão em moedas diferentes. Um cliente em euros paga, e o dinheiro entra na sua conta bancária em dólares, como dólares.

Quando a conta de uma linha pertence a alguém cuja moeda é diferente da moeda do documento, aparece nessa linha um campo adicional, identificado com o código da outra moeda. Chamemos-lhe o **valor em moeda**.

Introduz então os dois valores, que são exatamente a informação que consta do seu extrato bancário e da fatura:

| Campo | Introduza |
|---|---|
| O valor da linha | O que foi movimentado na conta bancária, na moeda da conta bancária |
| O valor em moeda | O que isso liquida, na moeda do cliente ou do fornecedor |

A taxa de câmbio resulta dos dois valores. Nunca tem de a calcular.

Aparece nas linhas para `Accounts receivable`, `Accounts payable`, `Employee clearing account`, contas especiais e contas bancárias.

### Exemplo: uma fatura em euros paga para uma conta em dólares

Faturou 1,000 EUR a um cliente em euros. O seu banco credita 1,150 USD.

No recibo:

- `Received in`: a conta bancária em USD.
- Linha: `Accounts receivable` → o cliente → a fatura.
- Valor: 1,150.00.
- Valor em moeda (EUR): 1,000.00.

A fatura fica totalmente paga, em euros. A sua conta bancária sobe 1,150 dólares.

### Exemplo: pagar a um fornecedor em euros a partir de uma conta em dólares

A fatura do fornecedor é de 2,000 EUR. O seu banco debita 2,240 USD.

No pagamento:

- `Paid from`: a conta bancária em USD.
- Linha: `Accounts payable` → o fornecedor → a fatura.
- Valor: 2,240.00.
- Valor em moeda (EUR): 2,000.00.

### Exemplo: um cliente em moeda base paga para uma conta em moeda estrangeira

Um cliente em dólares paga 500 USD da sua fatura para a conta em euros da empresa, na qual são creditados 455 EUR.

- `Received in`: a conta bancária em EUR. Valor: 455.00.
- Valor em moeda (USD): 500.00.

### Se deixar o valor em moeda vazio

O Manager converte utilizando a tabela `Exchange Rates` na data do documento. O resultado raramente coincidirá exatamente com a fatura, deixando nela um pequeno saldo. Introduza o valor em moeda sempre que o conhecer.

## Transferências entre as suas próprias contas

Numa [transferência entre contas](/banking/transfers/) entre contas em moedas diferentes, aparece um segundo campo `Amount` junto a `Received in`. Introduza o que saiu de uma conta e o que chegou à outra.

| Contas | O que introduz |
|---|---|
| Moeda base ↔ moeda estrangeira | Os dois valores. A taxa resulta deles |
| Moeda estrangeira ↔ outra moeda estrangeira | Os dois valores, mais um valor em `Exchange rate` para a moeda da conta de origem, para que a transferência possa ser valorizada em moeda base |

## Comissões bancárias e a margem do banco

A taxa do seu banco é normalmente pior do que a taxa de mercado, e ele pode cobrar uma comissão. Registe o que realmente aconteceu: o valor que efetivamente chegou à sua conta ou saiu dela. A margem do banco acaba em `Foreign exchange gains (losses)` sem nenhum trabalho adicional. Uma comissão apresentada em separado no extrato é um pagamento separado, ou uma segunda linha no mesmo pagamento, para uma conta de despesa bancárias.

## Movimentos do diário e reembolsos de despesa

Estes dois têm o seu próprio campo `Currency`. Escolha uma moeda estrangeira e todos os valores do documento ficam nessa moeda, convertidos à taxa indicada no campo `Exchange rate` do documento.

## Inventário e ativos fixos comprados em moeda estrangeira

O inventário e os ativos fixos são sempre mantidos em moeda base. Uma fatura de compra em moeda estrangeira é convertida à sua própria taxa de câmbio, e esse valor em moeda base torna-se o custo do item. Não é reavaliado mais tarde. Certifique-se de que a taxa de câmbio de uma fatura assim está certa, porque é ela que determina o seu custo.

## Imprimir uma fatura estrangeira com o total em moeda base

Numa fatura de venda a um cliente estrangeiro, marque `Total amount in base currency` para imprimir o total também na sua própria moeda. Algumas autoridades tributárias exigem-no.
