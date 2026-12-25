---
title: "Escolher os separadores"
description: "Um negócio novo tem quatro separadores. Ative os outros à medida que precisar deles. Quais escolher para os tipos de negócio mais comuns."
sourceHash: "6e2cf40a48ff"
---
O Manager faz muita coisa, e a maioria dos negócios só precisa de uma parte. Por isso, um negócio novo mostra quatro separadores que estão sempre presentes:

- `Summary`: a sua posição financeira e o lucro num relance.
- `Journal Entries`: para ajustes contabilísticos.
- `Reports`: todos os relatórios.
- `Settings`: a forma como o negócio está configurado.

Tudo o resto é ativado com `Customize`.

## Ativar e desativar separadores

1. Clique em `Customize`, por baixo dos separadores, à esquerda.
2. Marque os separadores que pretende.
3. Clique em `Update`.

Alguns separadores só aparecem na lista depois de marcar aquele de que dependem. `Receipts` e `Payments` precisam de `Bank and Cash Accounts`. `Sales Invoices` precisa de `Customers`. `Credit Notes` precisa de `Sales Invoices`.

Desativar um separador nunca elimina nada. Um separador que contém registos continua visível mesmo que retire a marca.

## Sugestões por tipo de negócio

| O seu caso | Comece com estes separadores |
|---|---|
| Freelancer ou consultor | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Consulte [Um negócio de serviços de uma só pessoa](/start/service-business/) |
| Loja que vende a pronto pagamento | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Negócio de comércio ou de venda por grosso | Os anteriores e ainda `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Negócio com pessoal | Adicione `Employees` e `Payslips` |
| Negócio com equipamento ou veículos | Adicione `Fixed Assets` e `Depreciation Entries` |
| Sociedade de pessoas, ou proprietário único que coloca e retira dinheiro | Adicione `Capital Accounts` |

Comece com pouco. Pode adicionar um separador em qualquer altura, e os registos anteriores não são afetados.

Menos separadores significa também um programa mais simples em tudo o resto. As contas, os relatórios, as configurações e os campos de formulário que pertencem a um separador só aparecem quando o separador está ativado.

## Separadores de que talvez não precise

| Separador | Pode dispensá-lo se |
|---|---|
| `Customers`, `Sales Invoices` | Toda a gente lhe paga no momento. Registe um recibo e escreva o nome do comprador |
| `Suppliers`, `Purchase Invoices` | Paga tudo no momento em que compra, mesmo que o vendedor lhe entregue uma fatura. Registe um pagamento |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Não precisa dessa documentação. Nenhum deles altera as suas contas |
| `Inter Account Transfers` | Tem uma única conta bancária ou de caixa |
| `Inventory Transfers` | Todo o inventário está num só local |
| `Production Orders` | Compra já pronto tudo o que vende |
| `Employees`, `Payslips` | Outra pessoa processa os seus salários e apenas regista os totais |
| `Capital Accounts` | O negócio é uma sociedade com acionistas. Consulte [Contas de capital](/assets/capital-accounts/) |

## Todos os separadores

| Separador | Para que serve | Precisa de |
|---|---|---|
| `Summary` | Balanço e demonstração de resultados num só ecrã | Sempre ativo |
| `Bank and Cash Accounts` | As suas contas bancárias, caixas e cartões de crédito | |
| `Receipts` | Dinheiro recebido | `Bank and Cash Accounts` |
| `Payments` | Dinheiro pago | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Dinheiro movimentado entre as suas próprias contas | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Conferir os seus registos com os extratos bancários | `Bank and Cash Accounts` |
| `Expense Claims` | Custos do negócio que alguém pagou do seu próprio bolso | |
| `Customers` | Pessoas e empresas a quem vende a crédito | |
| `Sales Quotes` | Propostas que envia a clientes | `Customers` |
| `Sales Orders` | Encomendas que os clientes fizeram | `Customers` |
| `Sales Invoices` | Faturas que envia a clientes | `Customers` |
| `Credit Notes` | Reduções do que um cliente deve | `Sales Invoices` |
| `Late Payment Fees` | Encargos sobre faturas vencidas | `Sales Invoices` |
| `Delivery Notes` | Mercadorias entregues a clientes | `Customers` |
| `Billable Time` | Horas trabalhadas para clientes, a faturar mais tarde | `Sales Invoices` |
| `Withholding Tax Receipts` | Comprovativos do imposto que os clientes retiveram nos pagamentos | `Sales Invoices` |
| `Suppliers` | Pessoas e empresas a quem compra a crédito | |
| `Purchase Quotes` | Propostas que recebe ou pede a fornecedores | `Suppliers` |
| `Purchase Orders` | Encomendas que faz a fornecedores | `Suppliers` |
| `Purchase Invoices` | Faturas que recebe de fornecedores | `Suppliers` |
| `Debit Notes` | Reduções do que deve a um fornecedor | `Purchase Invoices` |
| `Goods Receipts` | Mercadorias que chegaram de fornecedores | `Suppliers` |
| `Inventory Items` | Mercadorias que compra, produz e vende | |
| `Inventory Transfers` | Inventário movimentado entre locais | `Inventory Items` |
| `Inventory Write-offs` | Inventário perdido, danificado ou consumido | `Inventory Items` |
| `Production Orders` | Transformar materiais em produtos acabados | `Inventory Items` |
| `Projects` | Receitas e custos de trabalhos individuais | |
| `Employees` | As pessoas a quem paga salário | |
| `Payslips` | O que cada trabalhador ganhou num período de pagamento | `Employees` |
| `Investments` | Ações e outros títulos que o negócio detém | |
| `Fixed Assets` | Equipamento, veículos, edifícios | |
| `Depreciation Entries` | O desgaste anual dos ativos fixos | `Fixed Assets` |
| `Intangible Assets` | Software, licenças, patentes | |
| `Amortization Entries` | O consumo anual dos ativos intangíveis | `Intangible Assets` |
| `Capital Accounts` | A participação de cada proprietário no negócio | |
| `Special Accounts` | Empréstimos, depósitos e outras contas de que precisa em grande número | |
| `Journal Entries` | Débitos e créditos manuais | Sempre ativo |
| `Folders` | Agrupar registos relacionados | |
| `Reports` | Todos os relatórios | Sempre ativo |
| `Settings` | Configuração | Sempre ativo |

Cada separador é explicado no seu próprio guia. Consulte [Todos os separadores](/reference/tabs/) para ver as ligações.
