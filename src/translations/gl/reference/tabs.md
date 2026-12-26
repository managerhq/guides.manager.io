---
title: "Todas as pestanas"
description: "Referencia: todas as pestanas na orde en que aparecen, para que serve cada unha, que necesita e a guía que a explica."
sourceHash: "befda6fa3c38"
---
As pestanas actívanse e desactívanse con `Customize`, debaixo da lista de pestanas. Catro están sempre activadas. Unha pestana que contén rexistros segue visible aínda que estea desmarcada. Consulta [Escolle as túas pestanas](/start/tabs/).

| Pestana | Rexistra | Afecta ás contas | Necesita | Guía |
|---|---|---|---|---|
| `Summary` | – | – | Sempre activada | [A pestana Resumen](/reports/summary/) |
| `Bank and Cash Accounts` | Contas bancarias, caixas de efectivo, tarxetas | – | | [Contas bancarias e de efectivo](/banking/bank-accounts/) |
| `Receipts` | Diñeiro recibido | Si | `Bank and Cash Accounts` | [Recibos e pagamentos](/banking/receipts-and-payments/) |
| `Payments` | Diñeiro pagado | Si | `Bank and Cash Accounts` | [Recibos e pagamentos](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Diñeiro movido entre as túas contas | Si | `Bank and Cash Accounts` | [Transferencias entre contas](/banking/transfers/) |
| `Bank Reconciliations` | Saldos de extractos cos que comparar | Non | `Bank and Cash Accounts` | [Conciliación bancaria](/banking/reconciliation/) |
| `Expense Claims` | Custos que alguén pagou do seu peto | Si | | [Reclamacións de gastos](/purchases/expense-claims/) |
| `Customers` | Persoas ás que lles vendes a crédito | – | | [Clientes](/sales/customers/) |
| `Sales Quotes` | Orzamentos de venda: ofertas aos clientes | Non | `Customers` | [Orzamentos e pedidos](/sales/quotes-and-orders/) |
| `Sales Orders` | Pedidos dos clientes | Non | `Customers` | [Orzamentos e pedidos](/sales/quotes-and-orders/) |
| `Sales Invoices` | Facturas aos clientes | Si | `Customers` | [Facturas de venda](/sales/sales-invoices/) |
| `Credit Notes` | Reducións das débedas dos clientes | Si | `Sales Invoices` | [Notas de crédito e reembolsos](/sales/credit-notes/) |
| `Late Payment Fees` | Recargas sobre facturas vencidas | Si | `Sales Invoices` | [Recargas por atraso e descontos por pronto pagamento](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Mercadorías entregadas aos clientes | Non | `Customers` | [Notas de entrega](/sales/delivery-notes/) |
| `Billable Time` | Horas por facturar | Si | `Sales Invoices` | [Tempo e gastos facturables](/sales/billable-time/) |
| `Withholding Tax Receipts` | Certificados de retención dos clientes | Si | `Sales Invoices` | [Retencións fiscais](/tax/withholding-tax/) |
| `Suppliers` | Persoas ás que lles compras a crédito | – | | [Provedores](/purchases/suppliers/) |
| `Purchase Quotes` | Ofertas dos provedores | Non | `Suppliers` | [Ordes de compra e recibos de mercadorías](/purchases/purchase-orders/) |
| `Purchase Orders` | Os teus pedidos aos provedores | Non | `Suppliers` | [Ordes de compra e recibos de mercadorías](/purchases/purchase-orders/) |
| `Purchase Invoices` | Facturas dos provedores | Si | `Suppliers` | [Facturas de compra](/purchases/purchase-invoices/) |
| `Debit Notes` | Reducións do que debes | Si | `Purchase Invoices` | [Notas de débito](/purchases/debit-notes/) |
| `Goods Receipts` | Mercadorías recibidas | Non | `Suppliers` | [Ordes de compra e recibos de mercadorías](/purchases/purchase-orders/) |
| `Inventory Items` | Mercadorías que tes en existencias | – | | [Conceptos básicos do inventario](/inventory/basics/) |
| `Inventory Transfers` | Existencias movidas entre localizacións | Non | `Inventory Items` | [Localizacións, transferencias e baixas](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Existencias perdidas ou consumidas | Si | `Inventory Items` | [Localizacións, transferencias e baixas](/inventory/locations-and-write-offs/) |
| `Production Orders` | Mercadorías fabricadas | Si | `Inventory Items` | [Kits e ordes de produción](/inventory/kits-and-production/) |
| `Projects` | Traballos dos que queres medir o beneficio | – | | [Divisións e proxectos](/accountants/divisions-and-projects/) |
| `Employees` | Persoas ás que lles pagas un salario | – | | [Empregados](/payroll/employees/) |
| `Payslips` | A paga dun período | Si | `Employees` | [Nóminas](/payroll/payslips/) |
| `Investments` | Valores en carteira | – | | [Investimentos](/assets/investments/) |
| `Fixed Assets` | Equipamento, vehículos, edificios | – | | [Activos fixos](/assets/fixed-assets/) |
| `Depreciation Entries` | Depreciación cargada | Si | `Fixed Assets` | [Activos fixos](/assets/fixed-assets/) |
| `Intangible Assets` | Programas informáticos, licenzas, fondo de comercio | – | | [Activos intanxibles](/assets/intangible-assets/) |
| `Amortization Entries` | Amortización cargada | Si | `Intangible Assets` | [Activos intanxibles](/assets/intangible-assets/) |
| `Capital Accounts` | Participacións dos propietarios | – | | [Contas de capital](/assets/capital-accounts/) |
| `Special Accounts` | Préstamos, depósitos e similares | – | | [Contas especiais](/assets/special-accounts/) |
| `Journal Entries` | Asentos de diario: cargos e aboamentos manuais | Si | Sempre activada | [Asentos de diario](/accountants/journal-entries/) |
| `Folders` | Lugares para anexar ficheiros que non pertencen a unha única transacción | Non | | [Listas e ferramentas en lote](/customize/lists-and-bulk-tools/) |
| `Reports` | Informes gardados | – | Sempre activada | [Todos os informes](/reports/all-reports/) |
| `Settings` | Configuración | – | Sempre activada | [Todas as opcións de configuración](/reference/settings/) |

«Afecta ás contas» indica se os rexistros da pestana cambian os saldos dos teus estados financeiros. As pestanas marcadas con «–» conteñen rexistros mestres (clientes, artigos, activos) ou pantallas, non transaccións.

## Cando o que buscas non é unha pestana

Algunhas cousas que a xente busca como pestanas son opcións de configuración ou contas:

| Buscas | É |
|---|---|
| Gastos facturables | Unha conta, que se activa en `Settings` → `Billable Expenses` |
| Artigos non inventariados, kits de inventario | `Settings` |
| Transaccións recorrentes | `Settings` → `Recurring Transactions` |
| Códigos de imposto, moedas, plan de contas | `Settings` |
| Regras bancarias | `Settings` → `Bank Rules` |
| Usuarios | A barra superior, nas edicións de servidor e na nube |
