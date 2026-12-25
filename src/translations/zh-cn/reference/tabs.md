---
title: "所有标签页"
description: "参考：按出现顺序列出全部标签页，说明各自的用途、需要的前提以及讲解它的指南。"
sourceHash: "befda6fa3c38"
---
标签页通过标签页列表下方的`Customize`来开启和关闭。其中四个始终开启。含有记录的标签页即使取消勾选也仍然可见。请参阅[选择您的标签页](/start/tabs/)。

| 标签页 | 记录的内容 | 影响账户 | 需要 | 指南 |
|---|---|---|---|---|
| `Summary` | – | – | 始终开启 | [“汇总”标签页](/reports/summary/) |
| `Bank and Cash Accounts` | 银行账户、收银现金、银行卡 | – | | [银行和现金账户](/banking/bank-accounts/) |
| `Receipts` | 收到的款项 | 是 | `Bank and Cash Accounts` | [收据和付款](/banking/receipts-and-payments/) |
| `Payments` | 付出的款项 | 是 | `Bank and Cash Accounts` | [收据和付款](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | 在您自己的账户之间转移的款项 | 是 | `Bank and Cash Accounts` | [账户之间的转账](/banking/transfers/) |
| `Bank Reconciliations` | 用于核对的对账单余额 | 否 | `Bank and Cash Accounts` | [银行对账](/banking/reconciliation/) |
| `Expense Claims` | 由某人自己垫付的费用 | 是 | | [费用报销](/purchases/expense-claims/) |
| `Customers` | 您向其赊销的对象 | – | | [客户](/sales/customers/) |
| `Sales Quotes` | 给客户的报价 | 否 | `Customers` | [报价和订单](/sales/quotes-and-orders/) |
| `Sales Orders` | 客户的订单 | 否 | `Customers` | [报价和订单](/sales/quotes-and-orders/) |
| `Sales Invoices` | 开给客户的账单 | 是 | `Customers` | [销售发票](/sales/sales-invoices/) |
| `Credit Notes` | 对客户欠款的冲减 | 是 | `Sales Invoices` | [贷记单据和退款](/sales/credit-notes/) |
| `Late Payment Fees` | 对逾期发票收取的费用 | 是 | `Sales Invoices` | [滞纳金和提前付款折扣](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | 交给客户的货物 | 否 | `Customers` | [交货单](/sales/delivery-notes/) |
| `Billable Time` | 待开票的工时 | 是 | `Sales Invoices` | [计费时间和可结算费用](/sales/billable-time/) |
| `Withholding Tax Receipts` | 客户提供的完税凭证 | 是 | `Sales Invoices` | [预扣税](/tax/withholding-tax/) |
| `Suppliers` | 您向其赊购的对象 | – | | [供应商](/purchases/suppliers/) |
| `Purchase Quotes` | 供应商的报价 | 否 | `Suppliers` | [订单和收货单](/purchases/purchase-orders/) |
| `Purchase Orders` | 您给供应商的订单 | 否 | `Suppliers` | [订单和收货单](/purchases/purchase-orders/) |
| `Purchase Invoices` | 供应商开来的账单 | 是 | `Suppliers` | [购货发票](/purchases/purchase-invoices/) |
| `Debit Notes` | 对您所欠款项的冲减 | 是 | `Purchase Invoices` | [借记单据](/purchases/debit-notes/) |
| `Goods Receipts` | 已到货的货物 | 否 | `Suppliers` | [订单和收货单](/purchases/purchase-orders/) |
| `Inventory Items` | 您备有存货的商品 | – | | [库存基础](/inventory/basics/) |
| `Inventory Transfers` | 在地址之间移动的存货 | 否 | `Inventory Items` | [地址、转移与注销](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | 丢失或耗用的存货 | 是 | `Inventory Items` | [地址、转移与注销](/inventory/locations-and-write-offs/) |
| `Production Orders` | 生产出来的商品 | 是 | `Inventory Items` | [套件与生产订单](/inventory/kits-and-production/) |
| `Projects` | 需要衡量利润的工作 | – | | [部门和项目](/accountants/divisions-and-projects/) |
| `Employees` | 您支付工资的人 | – | | [员工](/payroll/employees/) |
| `Payslips` | 某一期间的工资 | 是 | `Employees` | [工资单](/payroll/payslips/) |
| `Investments` | 持有的证券 | – | | [投资](/assets/investments/) |
| `Fixed Assets` | 设备、车辆、建筑物 | – | | [固定资产](/assets/fixed-assets/) |
| `Depreciation Entries` | 已计提的折旧 | 是 | `Fixed Assets` | [固定资产](/assets/fixed-assets/) |
| `Intangible Assets` | 软件、许可证、商誉 | – | | [无形资产](/assets/intangible-assets/) |
| `Amortization Entries` | 已计提的摊销 | 是 | `Intangible Assets` | [无形资产](/assets/intangible-assets/) |
| `Capital Accounts` | 所有者在企业中的权益 | – | | [资本账户](/assets/capital-accounts/) |
| `Special Accounts` | 贷款、押金及类似项目 | – | | [特殊账目](/assets/special-accounts/) |
| `Journal Entries` | 手工输入的借方和贷方 | 是 | 始终开启 | [会计分录](/accountants/journal-entries/) |
| `Folders` | 用来附加不属于某一笔交易的文件的地方 | 否 | | [列表和批量工具](/customize/lists-and-bulk-tools/) |
| `Reports` | 已保存的报表 | – | 始终开启 | [全部报表](/reports/all-reports/) |
| `Settings` | 设置 | – | 始终开启 | [所有设置](/reference/settings/) |

“影响账户”说明该标签页上的记录是否会改变财务报表上的余额。标为“–”的标签页存放的是主记录（客户、物品、资产）或界面，而不是交易。

## 不是标签页的“标签页”

有些内容人们会当作标签页去找，其实是设置或账户：

| 要找的内容 | 它其实是 |
|---|---|
| 可结算费用 | 一个账户，在`Settings` → `Billable Expenses`中开启 |
| 非库存物品、库存套件 | `Settings` |
| 定期交易 | `Settings` → `Recurring Transactions` |
| 税务代码、货币、会计科目表 | `Settings` |
| 银行规则 | `Settings` → `Bank Rules` |
| 用户 | 顶部栏，适用于服务器版和云端版 |
