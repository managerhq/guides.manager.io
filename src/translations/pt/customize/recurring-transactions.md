---
title: "Transações recorrentes"
description: "Configure faturas de venda e de compra, recibos de vencimento e movimentos do diário que se repetem e crie-os em cada período com poucos cliques."
sourceHash: "1a0ba54e5fab"
---
Algumas transações são iguais todos os meses: o aluguer, uma fatura de honorários fixos, um salário, a prestação de um empréstimo. Uma transação recorrente é um modelo com um calendário. Quando chega a data de uma delas, o Manager avisa e cria o documento por si.

## O que pode ser recorrente

Orçamentos de vendas, encomendas de vendas, faturas de venda, ordens de compra, faturas de compra, recibos, pagamentos, transferências entre contas, recibos de vencimento e movimentos do diário. Cada tipo fica disponível quando o respetivo separador está ativado.

## Criar uma

**A partir de um documento existente** (o mais fácil): abra o documento com `View`, clique em `Copy to` e escolha `New Recurring Sales Invoice` ou o equivalente. O Manager copia o conteúdo; falta apenas acrescentar o calendário.

**De raiz:** vá a `Settings` → `Recurring Transactions`, escolha o tipo e clique no botão `New Recurring …`.

### O calendário

| Campo | Significado |
|---|---|
| Próxima data de emissão | A data que o próximo documento deve ter |
| `Every` | Com que frequência: um número de meses, semanas ou dias. Para uma frequência anual, use 12 meses |
| Dia do mês | Para calendários mensais: o mesmo dia de cada mês ou o último dia |
| Termina | `Until further notice`, ou numa data |

O resto do formulário é igual ao do documento normal: cliente ou fornecedor, linhas, valores, códigos de imposto. As faturas de venda recorrentes têm ainda o prazo de pagamento em dias.

## Como são criadas

As transações recorrentes **não são criadas em silêncio**. O Manager espera pela sua confirmação, para que nada seja lançado na sua contabilidade nem enviado a um cliente sem o seu conhecimento.

1. Quando chega a próxima data de um modelo, aparece um contador ao lado do separador correspondente, e o separador mostra um aviso de que há transações recorrentes pendentes.
2. Clique no aviso para ver a lista de pendentes.
3. Marque as que quer criar e clique em `Batch Create`.

Cada documento:

- fica com a data prevista no calendário,
- recebe o número de referência automático seguinte e
- passa a ser, daí em diante, um documento normal. Editá-lo não altera o modelo.

A próxima data do modelo avança então um intervalo.

::: tip Recuperar o atraso
Se não abriu o Manager durante três meses, um modelo mensal está três períodos atrasado. Cada `Batch Create` cria um período, por isso repita a operação até não haver nada pendente.
:::

## Alterar ou parar

Vá a `Settings` → `Recurring Transactions`, abra o modelo e edite-o. As alterações aplicam-se aos documentos criados daí em diante. Para parar, defina uma data de fim ou elimine o modelo. Os documentos já criados não são afetados.

Para saltar um período, por exemplo quando um cliente suspende uma assinatura durante um mês, edite o modelo e avance a próxima data de emissão para a data seguinte em que realmente quer um documento.

Para alterar apenas um documento, crie-o primeiro e depois edite o documento.

## Coisas que variam um pouco

Se o valor muda de cada vez, como numa conta de eletricidade, uma transação recorrente poupa trabalho na mesma: crie o documento a partir da lista de pendentes e depois edite o valor no documento.

## Ideias

| Recorrente | Para |
|---|---|
| Fatura de venda | Alugueres cobrados a inquilinos, honorários fixos, assinaturas, contratos de manutenção |
| Fatura de compra | Alugueres, locações, prestações de seguros, assinaturas de software |
| Pagamento | Prestações de empréstimos, ordens de pagamento permanentes |
| Recibo de vencimento | Pessoal com salário fixo |
| Movimento do diário | Reconhecer mês a mês uma despesa paga antecipadamente, um acréscimo mensal |
| Transferência entre contas | Uma transferência regular para uma conta poupança ou de reserva para impostos |
