---
title: "选择您的标签页"
description: "新建的企业有四个标签页，其余的可在需要时启用。常见类型的企业应该选择哪些。"
sourceHash: "6e2cf40a48ff"
---
Manager 的功能很多，而大多数企业只需要其中一部分。因此，新建的企业只显示四个始终存在的标签页：

- `Summary`：财务状况和利润一目了然。
- `Journal Entries`：用于会计调整。
- `Reports`：所有报表。
- `Settings`：企业的各项设置。

其余的一切都通过`Customize`启用。

## 启用和关闭标签页

1. 点击左侧标签页下方的`Customize`。
2. 勾选您需要的标签页。
3. 点击`Update`。

有些标签页只有在您勾选了它所依赖的标签页之后，才会出现在列表中。`Receipts`和`Payments`需要`Bank and Cash Accounts`。`Sales Invoices`需要`Customers`。`Credit Notes`需要`Sales Invoices`。

关闭标签页绝不会删除任何内容。已有记录的标签页即使取消勾选，也仍然会显示。

## 按企业类型给出的建议

| 您是 | 先启用这些标签页 |
|---|---|
| 自由职业者或顾问 | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`、`Sales Invoices`。请参阅[个人服务型企业](/start/service-business/) |
| 现金销售的商店 | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Inventory Items`、`Suppliers`、`Purchase Invoices` |
| 贸易或批发企业 | 以上各项，再加上`Customers`、`Sales Invoices`、`Sales Orders`、`Purchase Orders`、`Delivery Notes`、`Goods Receipts` |
| 有员工的企业 | 加上`Employees`和`Payslips` |
| 拥有设备或车辆的企业 | 加上`Fixed Assets`和`Depreciation Entries` |
| 合伙企业，或者经常投入和提取资金的个体经营者 | 加上`Capital Accounts` |

从少量标签页开始。您可以随时添加标签页，之前的记录不受影响。

标签页越少，程序的其他部分也越简洁。属于某个标签页的账户、报表、设置和表单字段，只有在该标签页启用之后才会出现。

## 您可能不需要的标签页

| 标签页 | 在以下情况下可以不用 |
|---|---|
| `Customers`、`Sales Invoices` | 所有人都当场向您付款。记一张收据，并输入买方的名称即可 |
| `Suppliers`、`Purchase Invoices` | 您买什么都当场付款，即使卖方给了您发票。记一笔付款即可 |
| `Sales Quotes`、`Sales Orders`、`Purchase Quotes`、`Purchase Orders` | 您不需要这些单据。它们都不会改变您的账目 |
| `Inter Account Transfers` | 您只有一个银行或现金账户 |
| `Inventory Transfers` | 所有库存都放在同一个地点 |
| `Production Orders` | 您销售的所有商品都是买来的成品 |
| `Employees`、`Payslips` | 工资由别人替您核算，您只记录总额 |
| `Capital Accounts` | 企业是有股东的公司。请参阅[资本账户](/assets/capital-accounts/) |

## 所有标签页

| 标签页 | 用途 | 需要 |
|---|---|---|
| `Summary` | 在一个界面上显示资产负债表和损益表 | 始终启用 |
| `Bank and Cash Accounts` | 您的银行账户、收银现金、信用卡 | |
| `Receipts` | 收到的款项 | `Bank and Cash Accounts` |
| `Payments` | 付出的款项 | `Bank and Cash Accounts` |
| `Inter Account Transfers` | 在您自己的账户之间转移的款项 | `Bank and Cash Accounts` |
| `Bank Reconciliations` | 将您的记录与银行对账单核对 | `Bank and Cash Accounts` |
| `Expense Claims` | 某人自掏腰包垫付的业务费用 | |
| `Customers` | 您向其赊销的个人和企业 | |
| `Sales Quotes` | 您发给客户的报价 | `Customers` |
| `Sales Orders` | 客户下的订单 | `Customers` |
| `Sales Invoices` | 您发给客户的账单 | `Customers` |
| `Credit Notes` | 减少客户所欠的金额 | `Sales Invoices` |
| `Late Payment Fees` | 对逾期发票收取的费用 | `Sales Invoices` |
| `Delivery Notes` | 交付给客户的货物 | `Customers` |
| `Billable Time` | 为客户工作的小时数，留待以后开票 | `Sales Invoices` |
| `Withholding Tax Receipts` | 客户从付款中预扣税款的凭证 | `Sales Invoices` |
| `Suppliers` | 您向其赊购的个人和企业 | |
| `Purchase Quotes` | 您从供应商处收到或向其索取的报价 | `Suppliers` |
| `Purchase Orders` | 您向供应商下的订单 | `Suppliers` |
| `Purchase Invoices` | 您从供应商处收到的账单 | `Suppliers` |
| `Debit Notes` | 减少您欠供应商的金额 | `Purchase Invoices` |
| `Goods Receipts` | 从供应商处到达的货物 | `Suppliers` |
| `Inventory Items` | 您购买、制造和销售的货物 | |
| `Inventory Transfers` | 在不同地点之间调拨的库存 | `Inventory Items` |
| `Inventory Write-offs` | 丢失、损坏或耗用的库存 | `Inventory Items` |
| `Production Orders` | 把原材料变成产成品 | `Inventory Items` |
| `Projects` | 各个项目的收入和成本 | |
| `Employees` | 您向其发放工资的人员 | |
| `Payslips` | 每位员工在一个工资期内的所得 | `Employees` |
| `Investments` | 企业持有的股票和其他证券 | |
| `Fixed Assets` | 设备、车辆、建筑物 | |
| `Depreciation Entries` | 固定资产每年的损耗 | `Fixed Assets` |
| `Intangible Assets` | 软件、许可、专利 | |
| `Amortization Entries` | 无形资产每年的消耗 | `Intangible Assets` |
| `Capital Accounts` | 每位所有者在企业中的权益 | |
| `Special Accounts` | 贷款、押金以及其他需要开设很多个的账户 | |
| `Journal Entries` | 手工录入的借方和贷方 | 始终启用 |
| `Folders` | 把相关的记录归在一起 | |
| `Reports` | 所有报表 | 始终启用 |
| `Settings` | 设置 | 始终启用 |

每个标签页都有专门的指南加以说明。相关链接请参阅[所有标签页](/reference/tabs/)。
