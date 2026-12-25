---
title: "Como funciona a multimoeda"
description: "As ideias por trás das moedas estrangeiras no Manager, com uma fatura em euros com que pode fazer experiências."
sourceHash: "e65e509fb28f"
---
Se só trabalha com uma moeda, salte esta secção. Se tem uma conta bancária noutra moeda, ou clientes ou fornecedores que faturam e pagam noutra moeda, continue a ler.

## Três ideias

### 1. Uma única moeda base

A sua contabilidade é mantida numa única moeda, a sua **moeda base**. Todos os relatórios são apresentados nela. Qualquer valor noutra moeda é convertido para a moeda base para efeitos da contabilidade.

### 2. Saldos que vivem numa moeda estrangeira

Algumas coisas têm um saldo que, na realidade, está noutra moeda: uma conta bancária em euros contém euros, e um cliente a quem fatura em euros deve-lhe euros. O Manager guarda lado a lado o **valor em moeda estrangeira** e o seu **valor em moeda base**.

Podem estar numa moeda estrangeira:

- as contas bancárias e de caixa
- os clientes
- os fornecedores
- os trabalhadores
- as contas especiais

Tudo o resto está sempre em moeda base: as suas contas de receita e de despesa, o inventário, os ativos fixos, as contas de capital e as outras contas do balanço.

### 3. As taxas de câmbio mudam, por isso os valores mudam

Um euro que lhe devem vale, em cada dia, um número diferente de dólares. Assim:

- Quando ocorre uma transação, ela é convertida à **taxa desse dia** e o seu valor em moeda base fica fixado.
- Quando consulta um relatório, qualquer saldo em moeda estrangeira ainda em aberto é apresentado à **taxa mais recente até à data do relatório, inclusive**.
- A diferença é um **ganho ou uma perda cambial**.

O Manager faz essa reavaliação sozinho, sempre que um relatório é aberto. Nunca tem de a lançar.

## Experimente

A sua contabilidade está em dólares dos EUA. Fatura 1,000 euros a um cliente. O exemplo começa com duas taxas de câmbio: a do dia em que fatura e a do dia em que recebe o pagamento. Altere-as.

Depois, utilize o botão “+ Adicionar”, no topo do exemplo, para adicionar um relatório de fim de mês entre as duas datas e, a seguir, uma fatura que fica por pagar.

<div data-widget="currency"></div>

O que experimentar:

- Iguale as taxas. Não há ganho nem perda.
- Aumente a taxa do pagamento. Os euros transformam-se em mais dólares do que os que registou como vendas: um ganho.
- Com o relatório de fim de mês adicionado, aumente a taxa do fim de janeiro. A dívida vale mais dólares: aparece um ganho em janeiro, embora nada tenha sido pago. É um ganho **não realizado**.
- Altere de novo a taxa do pagamento. Quando o cliente paga, o ganho fica fixado pelo que realmente chegou. É um ganho **realizado**.
- Com a fatura por pagar adicionada, desmarque `The customer pays in February`. A dívida continua em aberto e continua a ser reavaliada.

## O mesmo exemplo em números

| Data | Acontecimento | Taxa (1 EUR =) | Na contabilidade |
|---|---|--:|---|
| 10 jan | Fatura de 1,000 EUR | 1.10 USD | Conta a receber e vendas de 1,100 USD |
| 31 jan | Fim do mês | 1.12 USD | Conta a receber apresentada a 1,120 USD. Ganho de janeiro: 20 |
| 15 fev | O cliente paga; o seu banco converte em 1,150 USD | 1.15 USD | O banco sobe 1,150 USD. Conta a receber liquidada. Ganho de fevereiro: 30 |

Ganho total: 50, ou seja, 1,150 recebidos menos 1,100 registados como vendas.

## Quem define a moeda de um documento

Na maior parte dos documentos, não escolhe uma moeda. Ela decorre de quem ou daquilo a que o documento se destina.

| Documento | A sua moeda é a moeda de |
|---|---|
| Orçamento, encomenda e fatura de venda; nota de crédito | O cliente |
| Requisição, ordem e fatura de compra; nota de débito | O fornecedor |
| Recibo, pagamento | A conta bancária ou de caixa |
| Recibo de vencimento | O trabalhador |
| Movimento do diário, reembolso de despesa | Escolhe-a no formulário |

Portanto, para faturar a alguém em euros, defina-o como um cliente em euros.

## Para onde vão os ganhos e as perdas

Para uma única conta da demonstração de resultados: `Foreign exchange gains (losses)`. O Manager adiciona-a quando cria a sua primeira moeda estrangeira.

## O que tem de fazer

1. Defina a sua moeda base e adicione as moedas estrangeiras. Consulte [Configurar moedas](/currencies/setup/).
2. Introduza taxas de câmbio regularmente: pelo menos em cada fim de mês e fim de ano.
3. Indique a moeda das contas bancárias, dos clientes e dos fornecedores.
4. Introduza as transações como habitualmente. Consulte [Transações em moeda estrangeira](/currencies/transactions/).

A interpretação dos valores de ganhos e perdas é tratada em [Ganhos e perdas cambiais](/currencies/gains-and-losses/).
