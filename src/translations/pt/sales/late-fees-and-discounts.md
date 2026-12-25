---
title: "Taxas de atraso e descontos de pagamento antecipado"
description: "Cobre os clientes que pagam com atraso e recompense os que pagam cedo."
sourceHash: "6f0ed76f5a3a"
---
## Taxas de pagamento atrasado

Uma taxa de pagamento atrasado é um encargo adicional sobre uma fatura em atraso. No Manager é um pequeno documento próprio, que aumenta o que o cliente deve nessa fatura.

### Configurar

1. Ative o separador `Late Payment Fees` em `Customize`.
2. Em cada fatura que deva gerar taxas, marque `Late payment fees` e indique a percentagem mensal. Para que fique ativo em todas as novas faturas, defina-o em `Form Defaults` das faturas de venda.

### Cobrar as taxas

O Manager não adiciona taxas sem avisar. Calcula quais são devidas e pergunta-lhe.

1. Abra o separador `Late Payment Fees`. Se houver taxas devidas, o Manager mostra um aviso com o número de taxas pendentes.
2. Abra a lista de pendentes. Cada linha é uma fatura em atraso com a taxa que o Manager calculou.
3. Marque as que quer cobrar e clique em `New Late Payment Fee`.

Como a taxa é calculada:

- A primeira taxa é devida no dia seguinte à data de vencimento da fatura.
- Cada taxa posterior é devida um mês depois da anterior.
- O valor é o saldo devedor da fatura nesse momento multiplicado pela percentagem mensal.

::: example As taxas acumulam-se
Uma fatura de 100.00 cobra 1.5% ao mês. No dia seguinte ao vencimento, o Manager propõe uma taxa de 1.50 e o saldo devedor passa a 101.50. Um mês depois a fatura continua por pagar, por isso a taxa seguinte é 1.5% de 101.50, ou seja, 1.52. Cada taxa é calculada sobre o que está em dívida, incluindo as taxas anteriores.
:::

Pormenores que convém conhecer:

- **Uma taxa por fatura de cada vez.** Se uma fatura tem vários meses de atraso, a lista de pendentes mostra apenas a próxima taxa. Crie-a e a lista mostra a seguinte. Repita até não haver nada pendente. Isto é necessário porque cada taxa depende da anterior.
- **Meses curtos.** “Um mês depois” segue o calendário. A uma taxa com data de 31 de outubro segue-se a de 30 de novembro e depois a de 30 de dezembro.
- **A contagem parte da taxa mais recente da fatura**, incluindo uma que tenha introduzido à mão. Uma taxa manual com a data de hoje empurra a próxima taxa automática para daqui a um mês.
- **Uma fatura paga não gera mais nada.** As taxas param quando o saldo devedor chega a zero.
- Uma fatura marcada como `Closed invoice` deixa de gerar taxas.

::: tip Aceitar menos
Se combinar uma taxa menor para conseguir o pagamento de uma fatura antiga, elimine as taxas já cobradas no separador `Late Payment Fees`, introduza à mão o valor combinado como uma única taxa e desmarque `Late payment fees` na fatura, para que não sejam propostas mais taxas.
:::

Também pode introduzir uma taxa à mão: `New Late Payment Fee` e depois `Date`, `Customer`, `Sales Invoice` e `Amount`.

### O que faz

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a receber (o cliente, nessa fatura) | 15.00 | |
| Taxas de pagamento atrasado (receita) | | 15.00 |

O saldo devedor da fatura sobe no valor da taxa. A conta de receita `Late payment fees` é adicionada ao seu plano de contas pelo Manager. Pode mudar-lhe o nome ou passá-la para outro grupo em `Settings` → `Chart of Accounts`.

## Descontos de pagamento antecipado

Um desconto de pagamento antecipado é uma oferta: pague dentro de um certo número de dias e pague menos.

### Oferecer o desconto

Na fatura, marque `Early payment discount`. Indique o desconto como percentagem ou como valor, e o número de dias em `If paid within`.

A oferta é impressa na fatura. Nada muda ainda nas suas contas, porque não sabe se o cliente a vai aproveitar.

Os dias contam a partir da data de emissão da fatura. A percentagem incide sobre o total da fatura, com imposto incluído.

Isto não é o mesmo que a coluna `Discount` das linhas. Um desconto de linha baixa o preço para todos, de imediato. Um desconto de pagamento antecipado é condicional e abrange a fatura inteira.

### Quando o cliente aproveita o desconto

O cliente paga o valor reduzido dentro do prazo. Lance o recibo pelo valor que efetivamente recebeu.

A fatura fica com um pequeno saldo: o desconto. O Manager repara que a fatura foi paga dentro do prazo do desconto e lista-a como desconto pendente no separador `Credit Notes`. Abra a lista de pendentes, marque a fatura e clique em `New Credit Note`. A nota de crédito elimina o saldo restante e reduz a sua receita no valor do desconto.

Para ter direito ao desconto, o cliente tem de ter pago tudo, exceto o desconto, até à data-limite. Um pagamento parcial inferior não dá direito a ele.

::: example
Uma fatura de 300.00 mais 10% de imposto totaliza 330.00 e oferece 5% se for paga em 10 dias. O desconto é de 16.50.

O cliente paga 313.50 no dia 8. Lança-se um recibo de 313.50 na fatura, o que deixa 16.50 em dívida. O Manager lista a fatura como desconto pendente. `New Credit Note` cria isto:

| Conta | Débito | Crédito |
|---|--:|--:|
| Vendas | 15.00 | |
| Imposto a pagar | 1.50 | |
| Contas a receber (o cliente, nessa fatura) | | 16.50 |

A fatura fica agora como `Paid in full`.
:::

A nota de crédito tem a data do dia em que é criada. Usa as mesmas contas e os mesmos códigos de imposto das linhas da fatura e reparte o desconto por elas proporcionalmente, pelo que descem tanto a receita como o imposto.

::: warning Imposto sobre o desconto
Na maioria dos países, um desconto de pagamento antecipado reduz o preço tributável, e é isso que a nota de crédito faz. Em alguns, o imposto continua a ser devido sobre o preço total. Se for o seu caso, edite a nota de crédito e remova o código de imposto das linhas, para que todo o desconto seja abatido à receita. Pergunte ao seu contabilista qual é a regra aplicável.
:::

### Quando o cliente paga com atraso

Deve o valor total. Se mesmo assim pagou o valor reduzido, a fatura fica parcialmente por pagar. Cobre a diferença ou emita à mão uma nota de crédito por ela.
