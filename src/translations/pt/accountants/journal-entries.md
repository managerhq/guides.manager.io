---
title: "Movimentos do diário"
description: "Quando utilizar um movimento do diário, quando não o fazer, como preencher o formulário e ajustamentos comuns com exemplos práticos."
sourceHash: "f523927e0799"
---
Um movimento do diário é o único lugar do Manager onde os débitos e os créditos são escritos por si. Serve para ajustamentos que nenhum outro documento cobre.

## Quando utilizar um e quando não

Utilize o separador criado para o efeito sempre que exista um. Dá-lhe numeração, estados, extratos e relatórios que um movimento do diário não dá.

| Não utilize um movimento do diário para | Utilize antes |
|---|---|
| Dinheiro recebido ou pago | `Receipts`, `Payments` |
| Passar dinheiro entre as suas contas | `Inter Account Transfers` |
| Vendas e compras a crédito | `Sales Invoices`, `Purchase Invoices` |
| Salários | `Payslips` |
| Depreciação | `Depreciation Entries` |
| Perdas de mercadorias | `Inventory Write-offs` |
| Saldos iniciais | `Settings` → `Starting Balances` |

Utilize um movimento do diário para:

- Acréscimos e pagamentos antecipados no final do período
- Corrigir um valor que foi colocado na conta errada, quando não é possível editar o original
- Atribuir o lucro às contas de capital dos sócios
- Declarar um dividendo
- Registar juros acrescidos a um empréstimo
- Dar baixa de uma dívida incobrável
- Reclassificar entre contas do balanço

## Preencher o formulário

Abra o separador `Journal Entries` e clique em `New Journal Entry`.

| Campo | O que introduzir |
|---|---|
| `Date` | A data a que o ajustamento se aplica |
| `Reference` | Um número. Marque a opção `Automatic reference` para que o Manager numere os movimentos por si |
| `Narration` | O motivo do movimento. Escreva-o a pensar em quem o vai ler daqui a dois anos |
| `Currency` | Só se o movimento for em moeda estrangeira |

Cada linha tem:

| Coluna | O que introduzir |
|---|---|
| `Account` | A conta. As contas de controlo pedem o cliente, o fornecedor, o trabalhador, o ativo e assim por diante |
| `Description` | Detalhe opcional da linha |
| `Debit` ou `Credit` | O valor, só de um dos lados |
| `Tax Code` | Só se a linha dever aparecer nos relatórios de impostos. Consulte [Linhas com um código de imposto](#lines-with-a-tax-code) |
| `Project`, `Division` | Se os utilizar e a conta os permitir |

Clique em `Add line` para obter mais linhas. Um movimento precisa de, pelo menos, duas.

**Os débitos têm de ser iguais aos créditos.** Enquanto trabalha, o Manager mostra a diferença no campo `Out of balance`. Na lista, uma coluna `Status` mostra `Balanced` ou `Unbalanced`. Qualquer diferença num movimento desequilibrado é lançada na conta `Suspense`, para que os livros no seu todo continuem equilibrados.

Opções abaixo das linhas:

- `Column` → `Item`, `Description`, `Qty`: colunas adicionais, para movimentos que movimentam itens de inventário, como [dar entrada de mercadorias encontradas](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: se as linhas com um código de imposto contam como vendas ou como compras nos relatórios de impostos.
- `Cash transaction for cash flow statement purposes`: marque se o movimento representar um movimento de dinheiro.

### Linhas com um código de imposto

Num movimento do diário, um valor com um código de imposto é sempre o valor **com** o imposto incluído. O Manager divide-o: a parte líquida vai para a conta da linha e a parte do imposto vai para a conta do imposto, do mesmo lado. As linhas sem código de imposto são lançadas pela totalidade.

Quando alguma linha tem um código de imposto, aparece o campo `For tax purposes, this is`. Escolha `sale or sale adjustment` ou `purchase or purchase adjustment` para que o imposto fique do lado certo dos seus relatórios de impostos.

::: example Passar uma despesa com imposto para um ativo fixo
Uma estrutura de carga para um camião novo custou 100.00, incluindo 10% de imposto, e foi registada como despesa com veículos, com o imposto deduzido. O seu contabilista decide que a totalidade dos 100.00, imposto incluído, pertence ao custo do camião e que o imposto não pode ser deduzido.

| Conta | Código de imposto | Débito | Crédito |
|---|---|--:|--:|
| Mais valias fixas, a custo → o camião | | 100.00 | |
| Despesas com veículos | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. O custo do camião aumenta 100.00. A despesa diminui 90.91, que é o que nela tinha sido lançado inicialmente, e os 9.09 de imposto deduzido são estornados.
:::

## Exemplos práticos

Os valores são exemplos. Os nomes de contas que não sejam as incorporadas do Manager são contas que teria de criar.

### Registar uma despesa por acréscimo

A eletricidade consumida em dezembro, 400, será faturada em janeiro.

| Conta | Débito | Crédito |
|---|--:|--:|
| Eletricidade | 400.00 | |
| Despesas a pagar | | 400.00 |

Com data de 31 de dezembro. Quando a fatura chegar, em janeiro, introduza a fatura de compra na conta “Despesas a pagar” em vez de na conta `Electricity`.

### Registar um pagamento antecipado

Em 1 de outubro pagou 1,200 por um ano de seguro e registou o pagamento na conta “Despesas antecipadas”. Em 31 de dezembro, três meses estão consumidos.

| Conta | Débito | Crédito |
|---|--:|--:|
| Seguros | 300.00 | |
| Despesas antecipadas | | 300.00 |

### Dar baixa de uma dívida incobrável

Um cliente nunca vai pagar a fatura 1042, de 950.

| Conta | Débito | Crédito |
|---|--:|--:|
| Dívidas incobráveis | 950.00 | |
| Contas a receber → o cliente → fatura 1042 | | 950.00 |

A fatura passa a aparecer como paga. A receita fica onde foi registada inicialmente, pelo que os seus valores de vendas continuam a mostrar a venda, e a despesa em “Dívidas incobráveis” anula-a.

Uma baixa é para dinheiro que não consegue cobrar. Devoluções de mercadorias, reduções de preço e reembolsos ao abrigo de garantia são [notas de crédito](/sales/credit-notes/), não dívidas incobráveis.

**Se a fatura incluía imposto**, o movimento depende das regras fiscais que se lhe aplicam. Pergunte ao seu contabilista qual é o caso. Tome-se uma fatura de 350.00 mais 10% de imposto, 385.00 no total.

*O imposto continua a ser devido, apesar de nunca ter recebido.* Dê baixa da totalidade dos 385.00 sem código de imposto. Os 35.00 de imposto passam a fazer parte da sua perda.

| Conta | Débito | Crédito |
|---|--:|--:|
| Dívidas incobráveis | 385.00 | |
| Contas a receber → o cliente → a fatura | | 385.00 |

*O imposto pode ser recuperado.* Introduza os mesmos valores, coloque o código de imposto da fatura na linha “Dívidas incobráveis” e defina o campo `For tax purposes, this is` como `sale or sale adjustment`. O Manager lança 350.00 em “Dívidas incobráveis” e retira 35.00 da conta `Tax payable`.

| Conta | Código de imposto | Débito | Crédito |
|---|---|--:|--:|
| Dívidas incobráveis | 10% | 385.00 | |
| Contas a receber → o cliente → a fatura | | | 385.00 |

**Se o cliente acabar por pagar**, não elimine a baixa. Faça o movimento inverso no dia em que tiver conhecimento disso: débito na conta `Accounts receivable` para o cliente e a fatura, crédito em “Dívidas incobráveis”, com o mesmo código de imposto, se tiver utilizado algum. A fatura volta a estar por pagar e o recibo é registado nela da forma habitual.

### Compensar o que um cliente lhe deve com o que deve a esse cliente

Uma empresa é ao mesmo tempo sua cliente e sua fornecedora. Ela deve-lhe 1,000 numa fatura de venda e a sua empresa deve a ela 200 numa fatura de compra. As duas partes acordam compensar uma com a outra.

| Conta | Débito | Crédito |
|---|--:|--:|
| Contas a pagar → o fornecedor → a fatura de compra | 200.00 | |
| Contas a receber → o cliente → a fatura de venda | | 200.00 |

O valor é o menor dos dois saldos. A fatura de compra aparece como paga e a fatura de venda fica com 800 por cobrar.

Se estiverem envolvidas várias faturas, deixe o campo `Invoice` em `Automatic` nas duas linhas. O Manager aplica o valor primeiro às faturas com as datas de vencimento mais antigas.

Um movimento do diário é um registo interno, sem nada para enviar à outra parte; por isso, acorde a compensação com ela por escrito. Se preferir trocar documentos, emita-lhe uma [nota de crédito](/sales/credit-notes/) enquanto cliente e introduza uma [nota de débito](/purchases/debit-notes/) para ela enquanto fornecedora, cada uma pelo valor a compensar.

### Acrescentar juros a um empréstimo

O banco acrescentou 85 de juros ao saldo do seu empréstimo.

| Conta | Débito | Crédito |
|---|--:|--:|
| Despesas com juros | 85.00 | |
| Empréstimo bancário | | 85.00 |

### Repartir o lucro entre sócios

O lucro do ano, 60,000, é dividido em partes iguais entre dois sócios.

| Conta | Débito | Crédito |
|---|--:|--:|
| Lucros acumulados | 60,000.00 | |
| Contas de Capital → Sócio A → Parte do lucro | | 30,000.00 |
| Contas de Capital → Sócio B → Parte do lucro | | 30,000.00 |

Consulte [Contas de capital](/assets/capital-accounts/).

### Declarar um dividendo

| Conta | Débito | Crédito |
|---|--:|--:|
| Lucros acumulados | 10,000.00 | |
| Dividendos a pagar | | 10,000.00 |

Pagá-lo mais tarde é um pagamento lançado na conta “Dividendos a pagar”.

## Movimentos do diário recorrentes

Para um movimento que faz todos os meses, como a imputação de um pagamento antecipado, configure um movimento do diário recorrente em `Settings` → `Recurring Transactions`. Consulte [Transações recorrentes](/customize/recurring-transactions/).

## Estornar um movimento

O Manager não tem um botão “estornar”. Para estornar um acréscimo no período seguinte, abra o movimento com o botão `View`, clique em `Clone`, altere a data e troque os valores de débito e de crédito.
