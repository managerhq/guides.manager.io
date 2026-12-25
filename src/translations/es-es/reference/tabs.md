---
title: "Todas las pestañas"
description: "Referencia: todas las pestañas en el orden en que aparecen, para qué sirve cada una, qué necesita y la guía que la explica."
sourceHash: "befda6fa3c38"
---
Las pestañas se activan y se desactivan con `Customize`, debajo de la lista de pestañas. Cuatro están siempre activadas. Una pestaña que contiene registros sigue visible aunque esté desmarcada. Consulta [Elige tus pestañas](/start/tabs/).

| Pestaña | Registra | Afecta a las cuentas | Necesita | Guía |
|---|---|---|---|---|
| `Summary` (el resumen) | – | – | Siempre activada | [La pestaña Informe](/reports/summary/) |
| `Bank and Cash Accounts` | Cuentas bancarias, cajas, tarjetas | – | | [Cuentas bancarias y de efectivo](/banking/bank-accounts/) |
| `Receipts` | Dinero recibido | Sí | `Bank and Cash Accounts` | [Cobros y pagos](/banking/receipts-and-payments/) |
| `Payments` | Dinero pagado | Sí | `Bank and Cash Accounts` | [Cobros y pagos](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Dinero movido entre tus cuentas | Sí | `Bank and Cash Accounts` | [Transferencias entre cuentas](/banking/transfers/) |
| `Bank Reconciliations` | Saldos de extracto con los que comparar | No | `Bank and Cash Accounts` | [Conciliación bancaria](/banking/reconciliation/) |
| `Expense Claims` | Gastos que alguien ha pagado de su bolsillo | Sí | | [Reclamaciones de gastos](/purchases/expense-claims/) |
| `Customers` | Personas a las que vendes a crédito | – | | [Clientes](/sales/customers/) |
| `Sales Quotes` | Ofertas a clientes | No | `Customers` | [Presupuestos y pedidos](/sales/quotes-and-orders/) |
| `Sales Orders` | Pedidos de clientes | No | `Customers` | [Presupuestos y pedidos](/sales/quotes-and-orders/) |
| `Sales Invoices` | Facturas a clientes | Sí | `Customers` | [Facturas de venta](/sales/sales-invoices/) |
| `Credit Notes` | Reducciones de las deudas de clientes | Sí | `Sales Invoices` | [Notas de crédito y reembolsos](/sales/credit-notes/) |
| `Late Payment Fees` | Cargos sobre facturas vencidas | Sí | `Sales Invoices` | [Cargos por pago atrasado y descuentos por pronto pago](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Mercancías entregadas a clientes | No | `Customers` | [Albaranes de entrega](/sales/delivery-notes/) |
| `Billable Time` | Horas por facturar | Sí | `Sales Invoices` | [Tiempo y gastos facturables](/sales/billable-time/) |
| `Withholding Tax Receipts` | Certificados de retención de clientes | Sí | `Sales Invoices` | [Retenciones](/tax/withholding-tax/) |
| `Suppliers` | Personas a las que compras a crédito | – | | [Proveedores](/purchases/suppliers/) |
| `Purchase Quotes` | Ofertas de proveedores | No | `Suppliers` | [Pedidos y entradas de materiales](/purchases/purchase-orders/) |
| `Purchase Orders` | Tus pedidos a proveedores | No | `Suppliers` | [Pedidos y entradas de materiales](/purchases/purchase-orders/) |
| `Purchase Invoices` | Facturas de proveedores | Sí | `Suppliers` | [Facturas de compra](/purchases/purchase-invoices/) |
| `Debit Notes` | Reducciones de lo que debes | Sí | `Purchase Invoices` | [Notas de débito](/purchases/debit-notes/) |
| `Goods Receipts` | Mercancías recibidas | No | `Suppliers` | [Pedidos y entradas de materiales](/purchases/purchase-orders/) |
| `Inventory Items` | Mercancías que tienes en almacén | – | | [Conceptos básicos de las existencias](/inventory/basics/) |
| `Inventory Transfers` | Existencias movidas entre ubicaciones | No | `Inventory Items` | [Ubicaciones, transferencias y bajas](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Existencias perdidas o consumidas | Sí | `Inventory Items` | [Ubicaciones, transferencias y bajas](/inventory/locations-and-write-offs/) |
| `Production Orders` | Mercancías fabricadas | Sí | `Inventory Items` | [Paquetes y órdenes de producción](/inventory/kits-and-production/) |
| `Projects` | Trabajos cuyo beneficio quieres medir | – | | [Divisiones y proyectos](/accountants/divisions-and-projects/) |
| `Employees` | Personas a las que pagas un salario | – | | [Trabajadores](/payroll/employees/) |
| `Payslips` | La paga de un periodo | Sí | `Employees` | [Recibos de nómina](/payroll/payslips/) |
| `Investments` | Valores en cartera | – | | [Inversiones](/assets/investments/) |
| `Fixed Assets` | Equipos, vehículos, edificios | – | | [Inmovilizado material](/assets/fixed-assets/) |
| `Depreciation Entries` | Amortización dotada del inmovilizado material | Sí | `Fixed Assets` | [Inmovilizado material](/assets/fixed-assets/) |
| `Intangible Assets` | Programas informáticos, licencias, fondo de comercio | – | | [Inmovilizado intangible](/assets/intangible-assets/) |
| `Amortization Entries` | Amortización dotada del inmovilizado intangible | Sí | `Intangible Assets` | [Inmovilizado intangible](/assets/intangible-assets/) |
| `Capital Accounts` | La participación de los propietarios | – | | [Cuentas de capital](/assets/capital-accounts/) |
| `Special Accounts` | Préstamos, depósitos y similares | – | | [Cuentas especiales](/assets/special-accounts/) |
| `Journal Entries` | Cargos y abonos manuales | Sí | Siempre activada | [Asientos del diario](/accountants/journal-entries/) |
| `Folders` | Lugares donde adjuntar archivos que no pertenecen a una sola transacción | No | | [Listas y herramientas en lote](/customize/lists-and-bulk-tools/) |
| `Reports` | Informes guardados | – | Siempre activada | [Todos los informes](/reports/all-reports/) |
| `Settings` | Configuración | – | Siempre activada | [Todos los ajustes](/reference/settings/) |

«Afecta a las cuentas» indica si los registros de la pestaña cambian los saldos de tus estados financieros. Las pestañas marcadas con «–» contienen registros maestros (clientes, artículos, elementos del inmovilizado) o pantallas, no transacciones.

## Cuando lo que buscas no es una pestaña

Algunas cosas que la gente busca como pestañas son ajustes o cuentas:

| Si buscas | Es |
|---|---|
| Gastos facturables | Una cuenta, que se activa en `Settings` → `Billable Expenses` |
| Artículos fuera de existencias, paquetes de existencias | `Settings` |
| Transacciones recurrentes | `Settings` → `Recurring Transactions` |
| Códigos de impuestos, monedas, cuadro de cuentas | `Settings` |
| Reglas bancarias | `Settings` → `Bank Rules` |
| Usuarios | La barra superior, en las ediciones de servidor y en la nube |
