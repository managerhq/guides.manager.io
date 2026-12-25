---
title: "Todos os separadores"
description: "Referência: todos os separadores pela ordem em que aparecem, para que serve cada um, do que precisa e o guia que o explica."
sourceHash: "befda6fa3c38"
---
Os separadores são ativados e desativados com `Customize`, por baixo da lista de separadores. Quatro estão sempre ativos. Um separador que contém registos continua visível mesmo quando não está marcado. Consulte [Escolher os separadores](/start/tabs/).

| Separador | Regista | Afeta contas | Precisa de | Guia |
|---|---|---|---|---|
| `Summary` | – | – | Sempre ativo | [O separador Resumo](/reports/summary/) |
| `Bank and Cash Accounts` | Contas bancárias, caixas, cartões | – | | [Contas bancárias e de caixa](/banking/bank-accounts/) |
| `Receipts` | Dinheiro recebido | Sim | `Bank and Cash Accounts` | [Recibos e pagamentos](/banking/receipts-and-payments/) |
| `Payments` | Dinheiro pago | Sim | `Bank and Cash Accounts` | [Recibos e pagamentos](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Dinheiro movimentado entre as suas contas | Sim | `Bank and Cash Accounts` | [Transferências entre contas](/banking/transfers/) |
| `Bank Reconciliations` | Saldos de extratos a verificar | Não | `Bank and Cash Accounts` | [Reconciliação bancária](/banking/reconciliation/) |
| `Expense Claims` | Custos pagos por alguém do seu bolso | Sim | | [Reembolsos de despesa](/purchases/expense-claims/) |
| `Customers` | Pessoas a quem vende a crédito | – | | [Clientes](/sales/customers/) |
| `Sales Quotes` | Propostas a clientes | Não | `Customers` | [Orçamentos e encomendas](/sales/quotes-and-orders/) |
| `Sales Orders` | Encomendas dos clientes | Não | `Customers` | [Orçamentos e encomendas](/sales/quotes-and-orders/) |
| `Sales Invoices` | Faturas emitidas a clientes | Sim | `Customers` | [Faturas de venda](/sales/sales-invoices/) |
| `Credit Notes` | Reduções de dívidas de clientes | Sim | `Sales Invoices` | [Notas de crédito e reembolsos](/sales/credit-notes/) |
| `Late Payment Fees` | Encargos sobre faturas em atraso | Sim | `Sales Invoices` | [Taxas de atraso e descontos](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Mercadorias entregues a clientes | Não | `Customers` | [Notas de entrega](/sales/delivery-notes/) |
| `Billable Time` | Horas a faturar | Sim | `Sales Invoices` | [Tempo e despesas faturáveis](/sales/billable-time/) |
| `Withholding Tax Receipts` | Comprovativos de retenção recebidos de clientes | Sim | `Sales Invoices` | [Retenção na fonte](/tax/withholding-tax/) |
| `Suppliers` | Pessoas a quem compra a crédito | – | | [Fornecedores](/purchases/suppliers/) |
| `Purchase Quotes` | Propostas de fornecedores | Não | `Suppliers` | [Ordens de compra e recibos de mercadorias](/purchases/purchase-orders/) |
| `Purchase Orders` | As suas encomendas a fornecedores | Não | `Suppliers` | [Ordens de compra e recibos de mercadorias](/purchases/purchase-orders/) |
| `Purchase Invoices` | Faturas de fornecedores | Sim | `Suppliers` | [Faturas de compra](/purchases/purchase-invoices/) |
| `Debit Notes` | Reduções do que deve | Sim | `Purchase Invoices` | [Notas de débito](/purchases/debit-notes/) |
| `Goods Receipts` | Mercadorias chegadas | Não | `Suppliers` | [Ordens de compra e recibos de mercadorias](/purchases/purchase-orders/) |
| `Inventory Items` | Mercadorias que mantém em armazém | – | | [Noções básicas de inventário](/inventory/basics/) |
| `Inventory Transfers` | Mercadorias movidas entre localizações | Não | `Inventory Items` | [Localizações, transferências e eliminações](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Mercadorias perdidas ou consumidas | Sim | `Inventory Items` | [Localizações, transferências e eliminações](/inventory/locations-and-write-offs/) |
| `Production Orders` | Mercadorias fabricadas | Sim | `Inventory Items` | [Kits e ordens de produção](/inventory/kits-and-production/) |
| `Projects` | Trabalhos cujo lucro pretende medir | – | | [Divisões e projetos](/accountants/divisions-and-projects/) |
| `Employees` | Pessoas a quem paga salário | – | | [Trabalhadores](/payroll/employees/) |
| `Payslips` | Remuneração de um período | Sim | `Employees` | [Recibos de vencimento](/payroll/payslips/) |
| `Investments` | Títulos detidos | – | | [Investimentos](/assets/investments/) |
| `Fixed Assets` | Equipamento, veículos, edifícios | – | | [Ativos fixos](/assets/fixed-assets/) |
| `Depreciation Entries` | Depreciação lançada | Sim | `Fixed Assets` | [Ativos fixos](/assets/fixed-assets/) |
| `Intangible Assets` | Software, licenças, goodwill | – | | [Ativos intangíveis](/assets/intangible-assets/) |
| `Amortization Entries` | Amortização lançada | Sim | `Intangible Assets` | [Ativos intangíveis](/assets/intangible-assets/) |
| `Capital Accounts` | Participações dos proprietários | – | | [Contas de capital](/assets/capital-accounts/) |
| `Special Accounts` | Empréstimos, depósitos e semelhantes | – | | [Contas especiais](/assets/special-accounts/) |
| `Journal Entries` | Débitos e créditos manuais | Sim | Sempre ativo | [Movimentos do diário](/accountants/journal-entries/) |
| `Folders` | Locais para anexar ficheiros que não pertencem a uma só transação | Não | | [Listas e ferramentas em lote](/customize/lists-and-bulk-tools/) |
| `Reports` | Relatórios guardados | – | Sempre ativo | [Todos os relatórios](/reports/all-reports/) |
| `Settings` | Configuração | – | Sempre ativo | [Todas as configurações](/reference/settings/) |

“Afeta contas” indica se os registos do separador alteram saldos nas suas demonstrações financeiras. Os separadores marcados com “–” contêm registos de base (clientes, itens, ativos) ou ecrãs, não transações.

## Quando o separador não é um separador

Algumas coisas que as pessoas procuram como separadores são configurações ou contas:

| Procura | É |
|---|---|
| Despesas faturáveis | Uma conta, ativada em `Settings` → `Billable Expenses` |
| Itens sem inventário, kits de inventário | `Settings` |
| Transações recorrentes | `Settings` → `Recurring Transactions` |
| Códigos de imposto, moedas, plano de contas | `Settings` |
| Regras bancárias | `Settings` → `Bank Rules` |
| Utilizadores | A barra superior, na edição de servidor e na edição na nuvem |
