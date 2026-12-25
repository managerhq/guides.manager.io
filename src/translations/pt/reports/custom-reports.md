---
title: "Relatórios personalizados e consultas avançadas"
navTitle: "Relatórios personalizados"
description: "Construa o seu próprio relatório a partir do razão geral, ou a sua própria vista de qualquer lista, escolhendo colunas, filtros, ordenação e agrupamento."
sourceHash: "1ab2f21e90d6"
---
Quando nenhum relatório incorporado responde à sua pergunta, o Manager tem duas ferramentas que lhe permitem conceber o seu. Ambas utilizam os mesmos quatro blocos:

| Bloco | Decide |
|---|---|
| `Select` | Que colunas mostrar |
| `Where` | Que linhas incluir |
| `Order by` | Como ordenar |
| `Group by` | Por que critério totalizar |

`Select` está sempre presente. Os outros três são caixas de seleção: marque uma para acrescentar as respetivas linhas.

| | Relatórios personalizados | Consultas avançadas |
|---|---|---|
| Trabalham sobre | As transações do razão geral: todos os lançamentos da empresa | As linhas de um separador, como as faturas de venda ou os clientes |
| Encontram-se em | `Reports` → `Custom Reports` | A lista pendente ao lado de `Search` em qualquer lista |
| Bons para | “Despesas por fornecedor”, “vendas por projeto e mês” | “Faturas não pagas acima de 1,000”, “clientes de uma cidade” |

## Consultas avançadas

Uma consulta avançada é uma vista guardada de uma lista.

### Criar uma consulta

1. Abra o separador, por exemplo `Sales Invoices`.
2. Abra a lista pendente ao lado da caixa `Search` e clique em `New Advanced Query`.
3. Dê-lhe um nome em `Name`.
4. Em `Select`, escolha as colunas.
5. Opcionalmente, acrescente condições, ordenação e agrupamento.
6. Clique em `Create`.

A consulta fica guardada para esse separador. Escolha-a na mesma lista pendente sempre que precisar.

### Condições

Cada condição compara uma coluna com um valor: igual a, contém, maior que, está vazio, etc. Todas as condições têm de ser verdadeiras para que uma linha seja mostrada.

### Agrupamento

Agrupe por uma coluna para obter uma linha por valor. As colunas numéricas são totalizadas.

### Exemplos

| Separador | Consulta | Configuração |
|---|---|---|
| `Sales Invoices` | Em atraso por cliente | Onde `Status` é `Overdue`. Agrupar por `Customer`. Selecionar `Customer`, `Balance due` |
| `Sales Invoices` | Faturas deste mês | Onde `Issue date` está dentro do mês. Ordenar por `Issue date` |
| `Payments` | Pagamentos a um beneficiário | Onde `Payee` contém o nome |
| `Inventory Items` | Itens a encomendar de novo | Onde `Qty to order` é maior que 0. Selecionar `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Clientes acima do limite | Onde `Available credit` é menor que 0 |

Os campos personalizados podem ser utilizados como colunas, condições e grupos. É a principal razão para os acrescentar: consulte [Campos personalizados](/customize/custom-fields/).

Utilize `Copy to clipboard` para levar o resultado para uma folha de cálculo.

## Relatórios personalizados

Um relatório personalizado consulta o razão geral: todos os débitos e créditos que o Manager deriva dos seus documentos.

### Criar um relatório

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Introduza um nome em `Name` e o período em `From` e `To`.
3. Escolha uma opção em `Accounting method`.
4. Construa a consulta com `Select` e, opcionalmente, com condições, ordenação e agrupamento.
5. Clique em `Create`.

Cada linha de `Select` torna-se uma coluna. Se o nome do campo for longo, escreva um título mais curto em `Alias`. Com `Group by` marcado, pode também marcar `Groups to collapse`, que mostra cada grupo como uma única linha de total.

### O que pode perguntar

Cada lançamento do razão geral conhece a sua data, a conta, o valor, o documento de onde veio e, quando aplicável, o cliente, o fornecedor, o item de inventário, o projeto, a divisão e o código de imposto. Assim, pode fazer perguntas como:

| Pergunta | Agrupar por | Onde |
|---|---|---|
| Despesas por fornecedor | Fornecedor | A conta está nos seus grupos de despesas |
| Vendas por projeto | Projeto | A conta é a sua conta de vendas |
| Gastos por divisão e conta | Divisão, conta | – |

Comece com uma seleção pequena e um período curto, veja o resultado e, depois, vá afinando.

Há duas coisas que costumam confundir:

- **As linhas são lançamentos, não documentos.** Uma fatura de venda de um item de inventário lança em contas a receber, vendas, imposto, inventário e custo de vendas, pelo que, sem uma condição, aparece várias vezes. Acrescente uma condição `Where` sobre a conta para ficar só com os lançamentos que pretende.
- **As condições são ligadas por “e”.** Um lançamento tem de cumprir todas. Não existe “ou”: para obter “isto ou aquilo”, exclua tudo o resto.

Para fazer uma variante de um relatório, abra-o com `View`, clique em `Clone` e altere a cópia.

## Quando utilizar cada um

| Pretende | Utilize |
|---|---|
| Um conjunto diferente de colunas numa lista | `Edit columns`: consulte [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/) |
| Uma lista de documentos filtrada ou totalizada | Uma consulta avançada |
| Totais de movimentos de contas por alguma dimensão | Um relatório personalizado |
| Demonstrações normalizadas | Os [relatórios incorporados](/reports/all-reports/) |
