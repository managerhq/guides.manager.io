---
title: "全部报表"
description: "每一种内置报表，按“报表”标签页上的分组排列，并说明各自显示什么、何时使用。"
sourceHash: "c36742b912e4"
---
`Reports`标签页把报表归在各个标题之下。只有当报表所属的功能正在使用时，它才会出现：有了`Inventory Items`标签页后才会出现库存报表，有了税务代码后才会出现税务报表。

关于如何创建、复制和分享报表，请参阅[财务报表](/reports/financial-statements/)。

## 财务报表

| 报表 | 显示的内容 |
|---|---|
| `Profit and Loss Statement` | 一段期间的收入、费用和净利润 |
| `Profit and Loss Statement by Group` | 某一个损益组的明细 |
| `Balance Sheet` | 某一日期的资产、负债和所有者权益 |
| `Balance Sheet by Group` | 某一个资产负债表组的明细 |
| `Cash Flow Statement` | 按经营活动、投资活动和筹资活动划分的现金流动 |
| `Statement of Changes in Equity` | 每个权益账户的期初余额、利润、其他变动和期末余额 |

## 预测

| 报表 | 显示的内容 |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | 实际数字与您在报表中输入的预算金额的对比 |
| `Forecast Profit & Loss Statement` | 根据您的预测推算出的损益。在`Settings` → `Forecasts`下有了预测之后才会出现 |

请参阅[预算与预测](/reports/financial-statements/#budgets-and-forecasts)。

## 现金与硬通货

| 报表 | 显示的内容 |
|---|---|
| `Receipts & Payments Summary` | 一段期间内按账户列示的收款和付款 |
| `Bank Account Summary` | 每个银行账户的期初余额、收款、付款和期末余额 |

## 总账

| 报表 | 显示的内容 |
|---|---|
| `Trial Balance` | 每个账户的借方或贷方余额 |
| `General Ledger Summary` | 每个账户的期初余额、借方、贷方和期末余额 |
| `General Ledger Transactions` | 每一笔过账，可以只看某一个账户 |

## 税务代码

| 报表 | 显示的内容 |
|---|---|
| `Tax Audit` | 每个税务代码的净额和税额，可下钻查看 |
| `Tax Summary` | 每个代码已收取和已支付的税款，以及净额 |
| `Tax Totals` | 每个代码的税前合计、税额和税后合计 |
| `Tax Reconciliation` | 税务账户的变动 |
| `Tax Transactions` | 每一个计税的行 |
| `Taxable Sales per Customer` | 按客户列示的应税销售额 |
| `Taxable Purchases per Supplier` | 按供应商列示的应税采购额 |

请参阅[税务报表](/tax/tax-reports/)。

## 客户

| 报表 | 显示的内容 | 用途 |
|---|---|---|
| `Aged Receivables` | 按逾期时间长短分组的未付发票 | 催收款项 |
| `Customer Summary` | 每个客户的期初余额、开票金额、收款金额和期末余额 | 回顾一段期间 |
| `Customer Statements (Unpaid Invoices)` | 某一个客户尚未付清的发票 | 发送催款提醒 |
| `Customer Statements (Transactions)` | 某一个客户的往来明细及滚动余额 | 与客户核对余额 |

## 供应商

| 报表 | 显示的内容 |
|---|---|
| `Aged Payables` | 按账龄列示的未付供应商发票 |
| `Supplier Summary` | 每个供应商的期初余额、开票金额、付款金额和期末余额 |
| `Supplier Statements (Unpaid Invoices)` | 某一个供应商尚未付清的发票 |
| `Supplier Statements (Transactions)` | 某一个供应商的往来明细 |

## 销售发票

| 报表 | 显示的内容 |
|---|---|
| `Sales Invoice Totals by Customer` | 按客户列示的销售额 |
| `Sales Invoice Totals by Item` | 按物品列示的销售额 |
| `Sales Invoice Totals by Custom Field` | 按您的某个自定义字段分组的销售额 |

## 库存物品

| 报表 | 显示的内容 |
|---|---|
| `Inventory Value Summary` | 每种物品的期初价值、采购、生产、调整、销售成本和期末价值 |
| `Inventory Quantity Summary` | 同上，但以数量表示 |
| `Inventory Profit Margin` | 每种物品的销售额、销售成本、利润和利润率 |
| `Inventory Price List` | 销售价格 |
| `Inventory Costing Calculation Worksheet` | 在所选计价方法下的期末数量和价值 |
| `Inventory Quantity by Location` | 每个地址的现有数量 |

请参阅[库存基础](/inventory/basics/)。

## 固定资产和无形资产

| 报表 | 显示的内容 |
|---|---|
| `Fixed Asset Summary` | 每项资产的成本、折旧和账面价值 |
| `Depreciation Calculation Worksheet` | 一段期间内计算出的折旧，以及尚待入账的金额 |
| `Intangible Asset Summary` | 成本、摊销和账面价值 |
| `Amortization Calculation Worksheet` | 一段期间内计算出的摊销 |

## 员工和工资单

| 报表 | 显示的内容 |
|---|---|
| `Employee Summary` | 每名员工的工资单合计 |
| `Employee Statements (Transactions)` | 某一名员工的工资单和付款 |
| `Payslip Summary` | 每个工资单项目的合计 |
| `Payslip Totals per Item and Employee` | 每个项目的合计，并按员工细分 |

## 其他

| 标题 | 报表 | 显示的内容 |
|---|---|---|
| 费用报销 | `Expense Claims Summary` | 由费用报销付款人支付的报销，按付款人列示。由员工和所有者支付的报销不包括在内 |
| 资本账户 | `Capital Accounts Summary` | 每位所有者账户的变动 |
| 计费时间 | `Billable Time Summary` | 按客户和状态列示的时间 |
| 部门 | `Division Exception Report` | 没有指定部门的交易 |
| 投资 | `Realized investment gains (losses)` | 出售投资所实现的收益 |
| 货币 | `Realized Currency Gains and Losses` | 已结清余额上实现的汇兑收益 |
| 自定义报表 | `Custom Reports` | 您自己设计的报表 |

## 哪个报表能回答我的问题？

| 问题 | 报表 |
|---|---|
| 我在赚钱吗？ | `Profit and Loss Statement` |
| 我拥有什么、欠了什么？ | `Balance Sheet` |
| 现金去了哪里？ | `Cash Flow Statement` |
| 谁欠我钱，逾期了多久？ | `Aged Receivables` |
| 我近期必须支付哪些款项？ | `Aged Payables` |
| 我要缴多少税？ | `Tax Summary` |
| 哪些产品利润最高？ | `Inventory Profit Margin` |
| 谁是我最大的客户？ | `Sales Invoice Totals by Customer` |
| 工资花了多少钱？ | `Payslip Summary` |
| 我的会计师需要什么？ | `Trial Balance`、`General Ledger Transactions`，以及一份[备份](/admin/backup/) |

如果都不合适，请参阅[自定义报表与高级查询](/reports/custom-reports/)。
