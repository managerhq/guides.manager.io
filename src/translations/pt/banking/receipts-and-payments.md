---
title: "Recibos e pagamentos"
description: "Registe o dinheiro que entra e o que sai. Todos os campos dos formulários, com os casos mais comuns explicados passo a passo."
sourceHash: "1afc8d0c0824"
---
Um **recibo** regista dinheiro que chega a uma conta bancária ou de caixa. Um **pagamento** regista dinheiro que sai de uma. Em conjunto, cobrem a maior parte do que uma pequena empresa regista.

Os dois formulários são o espelho um do outro, por isso este guia descreve o recibo e assinala onde o pagamento é diferente.

## Registar um recibo

Abra `Receipts` e clique em `New Receipt`.

| Campo | O que introduzir |
|---|---|
| `Date` | O dia em que o dinheiro foi recebido |
| `Reference` | Opcional: um número de recibo, ou a referência do extrato bancário |
| `Paid by` | Quem pagou: `Customer`, `Supplier` ou `Other`. Com `Other`, pode escrever qualquer nome |
| `Received in` | A conta bancária ou de caixa em que o dinheiro entrou |
| `Cleared` | Apenas nas contas que podem ter transações pendentes. Consulte [Contas bancárias e de caixa](/banking/bank-accounts/) |
| `Description` | Resumo opcional de todo o recibo |

Depois, as linhas. Cada linha diz a que se destinava uma parte do dinheiro.

| Coluna | O que introduzir |
|---|---|
| `Item` | Opcional. Um item de inventário ou um item sem inventário. Preenche o resto da linha |
| `Account` | A que se destinava o dinheiro |
| `Description` | Detalhe opcional |
| `Qty`, `Unit price` | Aparecem se ativar essas colunas. Caso contrário, há um único campo `Amount` |
| `Tax Code` | Aparece assim que tiver códigos de imposto |
| `Project`, `Division` | Aparecem se os utilizar e a conta os permitir |

Clique em `Add line` para repartir um recibo por várias contas. Clique em `Create` quando terminar.

Num **pagamento**, `Paid by` passa a ser `Payee` e `Received in` passa a ser `Paid from`. Tudo o resto é igual.

## Escolher a conta

A conta responde à pergunta “a que se destinava este dinheiro?”.

| Situação | Conta a escolher |
|---|---|
| Uma venda a dinheiro | A sua conta de receita de vendas, ou escolha o item de inventário |
| Um cliente que paga uma fatura | `Accounts receivable`, depois o cliente, depois a fatura |
| O pagamento da fatura de um fornecedor | `Accounts payable`, depois o fornecedor, depois a fatura |
| O pagamento de uma conta que nunca introduziu como fatura | A conta de despesa: aluguer, eletricidade, combustível |
| O proprietário que põe ou retira dinheiro | `Capital Accounts`, depois o proprietário |
| O pagamento do salário de um trabalhador | `Employee clearing account`, depois o trabalhador |
| A compra de equipamento | `Fixed assets, at cost`, depois o ativo |
| O pagamento de impostos ao Estado | `Tax payable` |
| Um empréstimo recebido ou reembolsado | A conta do empréstimo |
| Juros bancários recebidos, comissões bancárias pagas | Uma conta de receita, uma conta de despesa |

Se não tem a certeza de que algo é sequer uma receita ou uma despesa, leia [O que não é receita nem despesa](/concepts/not-income-not-expense/).

Se deixar `Account` vazio, o valor vai para `Suspense` até voltar e escolher uma conta.

## Impostos nos recibos e pagamentos

Os valores nos recibos e pagamentos são tratados como **incluindo** o imposto, salvo indicação em contrário. Se recebeu 110 e o código de imposto é de 10%, introduza 110 e o Manager calcula que 100 são receita e 10 são imposto.

Marque `Amounts are tax exclusive` se os valores que está a introduzir não incluem o imposto.

É o contrário do que acontece nas faturas, em que os valores não incluem o imposto, a menos que marque `Amounts are tax inclusive`. Consulte [Imposto nas transações](/tax/tax-on-transactions/).

## Opções abaixo das linhas

| Opção | O que faz |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Adiciona essas colunas às linhas |
| `Amounts are tax exclusive` | O imposto é acrescentado aos valores |
| `Fixed total` | Introduz o total que realmente foi movimentado no banco. Se a soma das linhas der outro valor, a diferença vai para `Suspense`. Útil quando conhece o total mas ainda não apurou a repartição |
| `Custom title` | Altera o título do documento impresso |
| `Footers` | Adiciona texto no fim do documento impresso |

## Exemplos práticos

### Uma venda a dinheiro

Um cliente compra mercadorias por 55.00, com 10% de imposto incluído, e paga em dinheiro.

- `Received in`: Caixa da loja. `Paid by`: `Other`.
- Linha: `Account` Vendas, `Tax Code` 10%, valor 55.00.

O Manager regista 50.00 de vendas e 5.00 de imposto devido.

Uma venda a dinheiro não tem de ser paga em notas e moedas. É qualquer venda em que o cliente paga na hora, pelo que não é necessária fatura. Uma loja com muitas vendas pequenas pode introduzir um único recibo para a receita do dia inteiro, em vez de um por venda.

::: note O que uma venda a dinheiro deixa de fora
Um recibo que vai diretamente para uma conta de receita ou para um item nunca passa por `Accounts receivable`. Por isso, não consome um crédito que o cliente tenha consigo, e não aparece no extrato do cliente, mesmo que escolha o cliente em `Paid by`. Se precisar de uma coisa ou de outra, emita uma fatura de venda e registe o recibo nessa fatura. O mesmo se aplica às compras a um fornecedor com um simples pagamento.
:::

### Um cliente paga uma fatura

A forma rápida: abra a fatura, clique em `Copy to` → `New Receipt`, escolha a conta bancária, clique em `Create`. Consulte [Receber dos clientes](/sales/getting-paid/).

### Um pagamento que cobre várias coisas

Paga 1,340 a uma loja de ferragens: 900 de materiais para uma obra, 240 de ferramentas e 200 de produtos de limpeza.

- Três linhas, cada uma com a sua conta e o seu valor.

O extrato bancário mostra um único levantamento de 1,340, e o Manager também, enquanto as suas despesas ficam repartidas corretamente.

### Um reembolso de um fornecedor

- `Paid by`: `Supplier`, escolha o fornecedor.
- Linha: a mesma conta de despesa para onde foi a compra original. O reembolso reduz essa despesa.

Se a compra original foi uma fatura de compra com uma nota de débito, utilize antes `Accounts payable` e o fornecedor. Consulte [Notas de débito](/purchases/debit-notes/).

### Um pagamento que é devolvido

O cheque de um cliente é devolvido por falta de pagamento, ou o banco retira um depósito. Consulte [Pagamentos devolvidos e estornados](/banking/bounced-payments/).

## As listas

As listas `Receipts` e `Payments` mostram a data, a data em que a transação foi compensada, a referência, quem pagou ou a quem se pagou, a conta bancária, a descrição, as contas utilizadas e o valor. Utilize `Search` para encontrar uma transação pelo valor, pelo nome ou pela referência.

As transferências entre contas não estão nestas listas. Têm o seu próprio separador. Os três tipos aparecem juntos quando clica no saldo de uma conta no separador `Bank and Cash Accounts`.

## Mover muitas linhas para outra conta

A função `Find & recode`, no fundo dos separadores `Receipts` e `Payments`, altera a conta ou o código de imposto de muitas linhas de uma só vez.

1. Clique em `Find & recode`. O Manager lista as linhas de recibos (ou as linhas de pagamentos), uma por linha da lista, para que uma linha de uma transação repartida possa ser alterada sem as outras.
2. Escreva na caixa de pesquisa para reduzir a lista. A pesquisa abrange a data, a conta bancária, a descrição, a conta e o código de imposto.
3. Marque as linhas a alterar.
4. Em baixo, escolha o novo valor de `Account`, o novo código de imposto, ou ambos. O que deixar vazio fica como está.
5. Clique em `Bulk Update`.

As linhas com um item não são listadas, porque é o item que determina a sua conta.

::: example Dividir uma conta de receita em três
Uma empresária de catering registou todas as vendas numa única conta “Vendas”. Agora quer ver os casamentos e os eventos particulares em separado. Muda o nome de “Vendas” para “Catering para empresas”, adiciona duas contas de receita, encontra os recibos de casamentos em `Find & recode`, marca-os e move-os para “Casamentos”. Depois faz o mesmo para os eventos particulares.
:::

É também a solução rápida quando uma [regra bancária](/banking/bank-rules/) enviou linhas importadas para a conta errada, ou quando o seu contabilista decide, no fim do ano, que todo um grupo de pagamentos pertence a outra conta de despesa.

## Recibos e pagamentos que não precisa de digitar

- **Os extratos bancários importados** criam recibos e pagamentos por si. Consulte [Importar extratos bancários](/banking/import-bank-statements/).
- **Os recibos e pagamentos recorrentes**, como o aluguer, podem ser configurados uma única vez. Consulte [Transações recorrentes](/customize/recurring-transactions/).
- **Copiar para**, a partir de uma fatura, preenche um recibo ou um pagamento para ela.
