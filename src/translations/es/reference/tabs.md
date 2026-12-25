---
title: "Todas las pestañas"
description: "Referencia: todas las pestañas en el orden en que aparecen, para qué sirve cada una, qué requiere y la guía que la explica."
sourceHash: "befda6fa3c38"
---
Las pestañas se activan y desactivan con `Customize`, debajo de la lista de pestañas. Cuatro están siempre activadas. Una pestaña que contiene registros sigue visible aunque esté desmarcada. Consulte [Elija sus pestañas](/start/tabs/).

| Pestaña | Registra | Afecta a las cuentas | Requiere | Guía |
|---|---|---|---|---|
| `Summary` | – | – | Siempre activada | [La pestaña Resumen](/reports/summary/) |
| `Bank and Cash Accounts` | Cuentas bancarias, cajas, tarjetas | – | | [Cuentas bancarias y de efectivo](/banking/bank-accounts/) |
| `Receipts` | Dinero recibido | Sí | `Bank and Cash Accounts` | [Recibos y pagos](/banking/receipts-and-payments/) |
| `Payments` | Dinero pagado | Sí | `Bank and Cash Accounts` | [Recibos y pagos](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Dinero movido entre sus cuentas | Sí | `Bank and Cash Accounts` | [Transferencias entre cuentas](/banking/transfers/) |
| `Bank Reconciliations` | Saldos de extractos con los que comparar | No | `Bank and Cash Accounts` | [Conciliación bancaria](/banking/reconciliation/) |
| `Expense Claims` | Costos que alguien pagó de su bolsillo | Sí | | [Reclamaciones de gastos](/purchases/expense-claims/) |
| `Customers` | Personas a las que usted vende a crédito | – | | [Clientes](/sales/customers/) |
| `Sales Quotes` | Ofertas a clientes | No | `Customers` | [Cotizaciones y órdenes](/sales/quotes-and-orders/) |
| `Sales Orders` | Pedidos de los clientes | No | `Customers` | [Cotizaciones y órdenes](/sales/quotes-and-orders/) |
| `Sales Invoices` | Facturas a clientes | Sí | `Customers` | [Facturas de venta](/sales/sales-invoices/) |
| `Credit Notes` | Reducciones de las deudas de los clientes | Sí | `Sales Invoices` | [Notas de crédito y reembolsos](/sales/credit-notes/) |
| `Late Payment Fees` | Cargos sobre facturas vencidas | Sí | `Sales Invoices` | [Cargos por pago atrasado y descuentos por pago anticipado](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Bienes entregados a clientes | No | `Customers` | [Notas de entrega](/sales/delivery-notes/) |
| `Billable Time` | Horas por facturar | Sí | `Sales Invoices` | [Tiempo y gastos facturables](/sales/billable-time/) |
| `Withholding Tax Receipts` | Certificados de retención de los clientes | Sí | `Sales Invoices` | [Retención de impuestos](/tax/withholding-tax/) |
| `Suppliers` | Personas a las que usted compra a crédito | – | | [Proveedores](/purchases/suppliers/) |
| `Purchase Quotes` | Ofertas de proveedores | No | `Suppliers` | [Órdenes y recibos de bienes](/purchases/purchase-orders/) |
| `Purchase Orders` | Sus pedidos a proveedores | No | `Suppliers` | [Órdenes y recibos de bienes](/purchases/purchase-orders/) |
| `Purchase Invoices` | Facturas de proveedores | Sí | `Suppliers` | [Facturas de compra](/purchases/purchase-invoices/) |
| `Debit Notes` | Reducciones de lo que usted debe | Sí | `Purchase Invoices` | [Notas de débito](/purchases/debit-notes/) |
| `Goods Receipts` | Bienes recibidos | No | `Suppliers` | [Órdenes y recibos de bienes](/purchases/purchase-orders/) |
| `Inventory Items` | Bienes que usted mantiene en existencias | – | | [Conceptos básicos de inventario](/inventory/basics/) |
| `Inventory Transfers` | Existencias movidas entre ubicaciones | No | `Inventory Items` | [Ubicaciones, transferencias y bajas](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Existencias perdidas o consumidas | Sí | `Inventory Items` | [Ubicaciones, transferencias y bajas](/inventory/locations-and-write-offs/) |
| `Production Orders` | Bienes fabricados | Sí | `Inventory Items` | [Paquetes y órdenes de producción](/inventory/kits-and-production/) |
| `Projects` | Trabajos cuya ganancia quiere medir | – | | [Divisiones y proyectos](/accountants/divisions-and-projects/) |
| `Employees` | Personas a las que usted paga | – | | [Empleados](/payroll/employees/) |
| `Payslips` | La paga de un período | Sí | `Employees` | [Recibos de nómina](/payroll/payslips/) |
| `Investments` | Valores en cartera | – | | [Inversiones](/assets/investments/) |
| `Fixed Assets` | Equipos, vehículos, edificios | – | | [Activos fijos y depreciación](/assets/fixed-assets/) |
| `Depreciation Entries` | Depreciación registrada | Sí | `Fixed Assets` | [Activos fijos y depreciación](/assets/fixed-assets/) |
| `Intangible Assets` | Programas informáticos, licencias, fondo de comercio | – | | [Activos intangibles](/assets/intangible-assets/) |
| `Amortization Entries` | Amortización registrada | Sí | `Intangible Assets` | [Activos intangibles](/assets/intangible-assets/) |
| `Capital Accounts` | Participaciones de los propietarios | – | | [Cuentas de capital](/assets/capital-accounts/) |
| `Special Accounts` | Préstamos, depósitos y similares | – | | [Cuentas especiales](/assets/special-accounts/) |
| `Journal Entries` | Débitos y créditos manuales | Sí | Siempre activada | [Asientos de diario](/accountants/journal-entries/) |
| `Folders` | Lugares para adjuntar archivos que no pertenecen a una sola transacción | No | | [Listas y herramientas masivas](/customize/lists-and-bulk-tools/) |
| `Reports` | Informes guardados | – | Siempre activada | [Todos los informes](/reports/all-reports/) |
| `Settings` | Configuración | – | Siempre activada | [Todas las configuraciones](/reference/settings/) |

«Afecta a las cuentas» indica si los registros de la pestaña modifican los saldos de sus estados financieros. Las pestañas marcadas con «–» contienen registros maestros (clientes, artículos, activos) o pantallas, no transacciones.

## Cuando lo que busca no es una pestaña

Algunas cosas que la gente busca como pestañas son configuraciones o cuentas:

| Lo que busca | Es |
|---|---|
| Gastos facturables | Una cuenta, que se activa en `Settings` → `Billable Expenses` |
| Artículos fuera de inventario, paquetes de existencias | `Settings` |
| Transacciones recurrentes | `Settings` → `Recurring Transactions` |
| Códigos de impuestos, monedas, catálogo de cuentas | `Settings` |
| Reglas bancarias | `Settings` → `Bank Rules` |
| Usuarios | La barra superior, en las ediciones de servidor y en la nube |
