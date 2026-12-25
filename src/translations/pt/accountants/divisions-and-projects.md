---
title: "Divisões e projetos"
description: "Duas formas de ver o lucro de uma parte da empresa. Divisões para partes permanentes, como filiais, e projetos para trabalhos com princípio e fim."
sourceHash: "bb71ad9292a0"
---
Um único conjunto de livros consegue, ainda assim, responder a “como está a filial de Sydney?” ou “tivemos lucro com a renovação dos Smith?”. O Manager tem duas ferramentas para isso.

| | Divisões | Projetos |
|---|---|---|
| Para | Partes permanentes da empresa: filiais, departamentos, fundos, linhas de produtos | Trabalhos com início e fim: um contrato de construção, um evento, um serviço prestado a um cliente |
| Acompanha | Receitas, despesas e também ativos e passivos | Apenas receitas e despesas |
| Configura-se em | `Settings` → `Divisions` | O separador `Projects` |
| Fornece | Uma demonstração de resultados e um balanço por divisão, lado a lado | Um valor de lucro por projeto |

Pode utilizar as duas ao mesmo tempo.

## Divisões

### Criá-las

`Settings` → `Divisions` → `New Division`. Introduza um nome no campo `Name` e, opcionalmente, um código no campo `Code`.

Quando uma divisão encerrar, edite-a e marque a opção `Inactive`. Deixa de ser proposta em novas transações e permanece nos relatórios de períodos anteriores.

### Classificar as transações

Assim que existe uma divisão, aparece um campo `Division` em dois tipos de lugar.

**Nas linhas das transações**, quando a conta da linha é uma conta de receita ou de despesas, uma conta do balanço criada por si ou a conta `Retained earnings`. Escolhe a divisão para essa linha.

**Nos registos**, para aquilo que pertence por inteiro a uma divisão. Define a divisão uma vez no registo e todas as transações dele a seguem:

- contas bancárias e de caixa
- clientes e fornecedores
- trabalhadores
- ativos fixos e intangíveis
- itens de inventário
- contas de capital e contas especiais
- pagadores de reembolsos de despesa

Um registo sem divisão pertence à empresa no seu todo. O saldo dele aparece nas demonstrações da empresa inteira e não na coluna de nenhuma divisão.

Para repartir um custo entre divisões, introduza-o em várias linhas, uma por divisão, cada uma com a sua parte do valor.

::: tip Adicionar divisões a uma empresa já existente
Não é preciso começar de novo. Crie as divisões e, depois, edite cada conta bancária, cliente, fornecedor, ativo e outro registo e escolha a respetiva divisão. As transações anteriores deles seguem-na.
:::

### Quando as divisões fazem operações entre si

Se a conta bancária de uma divisão pagar uma despesa de outra divisão, a primeira emprestou dinheiro à segunda. O Manager mantém cada divisão equilibrada, lançando a diferença numa conta chamada `Interdivisional loan`. Ela aparece no balanço de cada divisão e anula-se no conjunto da empresa.

### Relatórios por divisão

Nos relatórios `Profit and Loss Statement`, `Balance Sheet` e `Trial Balance`, cada coluna pode ser definida para uma divisão. Adicione uma coluna por divisão para as comparar lado a lado e deixe o campo `Division` vazio em mais uma coluna para mostrar a empresa inteira. Consulte [Demonstrações financeiras](/reports/financial-statements/).

A coluna de uma divisão contém apenas o que está classificado com essa divisão. As receitas e as despesas não classificadas aparecem só na coluna da empresa inteira, pelo que a soma das colunas das divisões pode não coincidir com ela.

O relatório em `Reports` → `Division Exception Report` encontra o que se esqueceu de classificar. Para um período, enumera as contas de receita e de despesas que têm valores sem divisão. Clique num valor para ver as transações e abra cada uma com o botão `Edit` para adicionar a divisão. O relatório só consegue dizer-lhe que falta uma divisão, não que a divisão escolhida é a correta.

## Projetos

### Criá-los

Ative o separador `Projects` com o botão `Customize`. Clique em `New Project` e introduza um nome no campo `Name`.

### Classificar as transações

Aparece um campo `Project` nas linhas de recibos, pagamentos, faturas de venda e de compra, notas de crédito e de débito, movimentos do diário, reembolsos de despesa, recibos de vencimento, eliminações de inventário e ordens de compra. É proposto quando a linha é uma receita ou uma despesa. As linhas que apenas movimentam dinheiro entre contas do balanço, como o pagamento de uma fatura, não são classificadas. A receita ou a despesa já foi classificada na fatura, e classificar também o pagamento iria contá-la duas vezes.

Não adicione contas ao seu plano de contas para um projeto. Os projetos terminam, e as contas ficam nas suas demonstrações para sempre.

### Ler o separador Projetos

| Coluna | Significado |
|---|---|
| `Income` | Receitas classificadas no projeto |
| `Expenses` | Despesas classificadas no projeto |
| `Profit` | Receitas menos despesas. Clique nele para obter uma demonstração do lucro do projeto |
| `Purchase Orders` | Ordens de compra do projeto que ainda não foram faturadas: custos com que já se comprometeu |
| `Revised profit` | Lucro menos esses compromissos |

Quando um projeto estiver concluído, marque nele a opção `Inactive`. Desaparece das listas e mantém o seu histórico.

## Qual devo utilizar?

- Se alguma vez puder querer um **balanço** para isso, ou se for existir enquanto a empresa existir: uma divisão.
- Se termina, e só pretende saber se deu lucro: um projeto.
- Se só pretende etiquetar as coisas, por exemplo que vendedor fez uma venda, utilize antes um [campo personalizado](/customize/custom-fields/).
