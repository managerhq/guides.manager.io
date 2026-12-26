---
title: "Escolle as túas pestanas"
description: "Unha empresa nova ten catro pestanas. Activa as demais a medida que as necesites. Cales escoller para os tipos de empresa máis habituais."
sourceHash: "6e2cf40a48ff"
---
Manager pode facer moitas cousas, e a maioría das empresas só necesitan unha parte. Por iso unha empresa nova amosa catro pestanas que están sempre presentes:

- `Summary`: a túa situación financeira e o teu beneficio dunha ollada.
- `Journal Entries`: os asentos de diario, para os axustes contables.
- `Reports`: todos os informes.
- `Settings`: como está configurada a empresa.

Todo o demais actívase con `Customize`.

## Activar e desactivar pestanas

1. Fai clic en `Customize` debaixo das pestanas, á esquerda.
2. Marca as pestanas que queres.
3. Fai clic en `Update`.

Algunhas pestanas aparecen na lista só despois de marcares aquela da que dependen. `Receipts` e `Payments` necesitan `Bank and Cash Accounts`. `Sales Invoices` necesita `Customers`. `Credit Notes` necesita `Sales Invoices`.

Desactivar unha pestana nunca elimina nada. Unha pestana que contén rexistros segue visible aínda que a desmarques.

## Suxestións segundo o tipo de empresa

| Es | Empeza con estas pestanas |
|---|---|
| Un autónomo ou consultor | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Consulta [Unha empresa de servizos dunha soa persoa](/start/service-business/) |
| Unha tenda que vende ao contado | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Unha empresa comercial ou almacenista | As anteriores e ademais `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Unha empresa con persoal | Engade `Employees` e `Payslips` |
| Unha empresa con equipamento ou vehículos | Engade `Fixed Assets` e `Depreciation Entries` |
| Unha sociedade de varios socios, ou un único propietario que mete e saca diñeiro | Engade `Capital Accounts` |

Empeza con pouco. Podes engadir unha pestana en calquera momento, e os rexistros anteriores non se ven afectados.

Menos pestanas significa tamén un programa máis sinxelo en todo o demais. As contas, os informes, as opcións de configuración e os campos de formulario que pertencen a unha pestana aparecen só cando a pestana está activada.

## Pestanas que quizais non necesites

| Pestana | Podes pasar sen ela se |
|---|---|
| `Customers`, `Sales Invoices` | Todo o mundo che paga no momento. Rexistra un recibo e escribe o nome do comprador |
| `Suppliers`, `Purchase Invoices` | Pagas todo no momento de compralo, aínda que o vendedor che entregue unha factura. Rexistra un pagamento |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Non necesitas eses papeis. Ningún deles modifica as túas contas |
| `Inter Account Transfers` | Tes unha soa conta bancaria ou de efectivo |
| `Inventory Transfers` | Todas as existencias están nun mesmo lugar |
| `Production Orders` | Todo o que vendes cómpralo xa feito |
| `Employees`, `Payslips` | Outra persoa leva as túas nóminas e ti só rexistras os totais |
| `Capital Accounts` | A empresa é unha sociedade con accionistas. Consulta [Contas de capital](/assets/capital-accounts/) |

## Todas as pestanas

| Pestana | Para que serve | Necesita |
|---|---|---|
| `Summary` | O balance de situación e a conta de perdas e ganancias nunha soa pantalla | Sempre activada |
| `Bank and Cash Accounts` | As túas contas bancarias, caixas de efectivo e tarxetas de crédito | |
| `Receipts` | Diñeiro recibido | `Bank and Cash Accounts` |
| `Payments` | Diñeiro pagado | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Diñeiro movido entre as túas propias contas | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Comprobar os teus rexistros cos extractos bancarios | `Bank and Cash Accounts` |
| `Expense Claims` | Gastos da empresa que alguén pagou do seu peto | |
| `Customers` | Persoas e empresas ás que lles vendes a crédito | |
| `Sales Quotes` | Orzamentos de venda: ofertas que lles envías aos clientes | `Customers` |
| `Sales Orders` | Pedidos que fixeron os clientes | `Customers` |
| `Sales Invoices` | Facturas que lles envías aos clientes | `Customers` |
| `Credit Notes` | Reducións do que debe un cliente | `Sales Invoices` |
| `Late Payment Fees` | Recargas sobre facturas vencidas | `Sales Invoices` |
| `Delivery Notes` | Mercadorías entregadas aos clientes | `Customers` |
| `Billable Time` | Horas traballadas para clientes, para facturar máis adiante | `Sales Invoices` |
| `Withholding Tax Receipts` | Certificados do imposto que os clientes retiveron nos pagamentos | `Sales Invoices` |
| `Suppliers` | Persoas e empresas ás que lles compras a crédito | |
| `Purchase Quotes` | Ofertas que recibes ou que lles pides aos provedores | `Suppliers` |
| `Purchase Orders` | Pedidos que lles fas aos provedores | `Suppliers` |
| `Purchase Invoices` | Facturas que recibes dos provedores | `Suppliers` |
| `Debit Notes` | Reducións do que lle debes a un provedor | `Purchase Invoices` |
| `Goods Receipts` | Mercadorías que chegaron dos provedores | `Suppliers` |
| `Inventory Items` | Mercadorías que compras, fabricas e vendes | |
| `Inventory Transfers` | Existencias movidas entre localizacións | `Inventory Items` |
| `Inventory Write-offs` | Existencias perdidas, danadas ou consumidas | `Inventory Items` |
| `Production Orders` | Transformar materiais en produtos acabados | `Inventory Items` |
| `Projects` | Ingresos e custos de traballos concretos | |
| `Employees` | As persoas ás que lles pagas | |
| `Payslips` | O que gañou cada empregado nun período de pagamento | `Employees` |
| `Investments` | Accións e outros valores que posúe a empresa | |
| `Fixed Assets` | Equipamento, vehículos, edificios | |
| `Depreciation Entries` | O desgaste anual dos activos fixos | `Fixed Assets` |
| `Intangible Assets` | Programas informáticos, licenzas, patentes | |
| `Amortization Entries` | O consumo anual dos activos intanxibles | `Intangible Assets` |
| `Capital Accounts` | A participación de cada propietario na empresa | |
| `Special Accounts` | Préstamos, depósitos e outras contas das que necesitas moitas | |
| `Journal Entries` | Anotacións manuais no debe e no haber | Sempre activada |
| `Folders` | Agrupar rexistros relacionados | |
| `Reports` | Todos os informes | Sempre activada |
| `Settings` | Configuración | Sempre activada |

Cada pestana explícase na súa propia guía. En [Todas as pestanas](/reference/tabs/) tes as ligazóns.
