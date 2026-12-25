---
title: "内置账户"
description: "参考：Manager 自动创建的每一个账户，它位于何处、何时出现以及有什么用途。"
sourceHash: "1efad2ad0ded"
---
当您开始使用各项功能时，Manager 会在您的[会计科目表](/accountants/chart-of-accounts/)中添加相应的账户。您可以给它们改名、设置代码，也可以把它们移到其他组。只要需要该账户的功能仍在使用，就无法删除它；功能不再使用后，账户会自动消失。

## 资产负债表：资产

| 账户 | 何时出现 | 记录的内容 |
|---|---|---|
| `Cash & cash equivalents` | 添加银行或现金账户时 | 所有银行和现金账户的合计 |
| `Accounts receivable` | 添加客户时 | 客户欠您的款项 |
| `Inventory on hand` | 添加库存物品时 | 您拥有的存货的成本 |
| `Negative inventory clearing` | 添加库存物品时 | 库存数量为零或负数的物品所附带的成本。正常情况下为空 |
| `Fixed assets, at cost` | 添加固定资产时 | 您购置固定资产所支付的金额 |
| `Fixed assets, accumulated depreciation` | 添加固定资产时 | 截至目前已计提的折旧（负数金额） |
| `Intangible assets, at cost` | 添加无形资产时 | 您购置无形资产所支付的金额 |
| `Intangible assets, accumulated amortization` | 添加无形资产时 | 截至目前已计提的摊销 |
| `Investments` | 添加投资时 | 按市场价值计量的投资 |
| `Special Accounts` | 添加特殊账目时 | 使用默认控制账户的各特殊账目的合计 |
| `Billable time` | 记录计费时间时 | 已完成但尚未开票的工作 |
| `Billable expenses` | 启用可结算费用时 | 将要转向客户收取的费用 |
| `Withholding tax receivable` | 在`Settings` → `Withholding tax`中启用时 | 客户已预扣、尚待取得完税凭证的税款 |
| `Withholding tax` | 记录预扣税收据时 | 已取得凭证、可以抵扣的预扣税 |

## 资产负债表：负债

| 账户 | 何时出现 | 记录的内容 |
|---|---|---|
| `Accounts payable` | 添加供应商时 | 您欠供应商的款项 |
| `Tax payable` | 添加带税率且使用默认账户的税务代码时 | 已收取的税款减去已支付的税款：您欠税务机关的金额 |
| `Employee clearing account` | 添加员工时 | 您欠员工的款项，或员工欠您的款项 |
| `Expense claims` | 添加费用报销付款人时 | 您欠那些垫付了业务费用的人的款项 |
| `Withholding tax payable` | 在`Settings` → `Withholding tax`中启用时 | 您从供应商处预扣、应缴给税务机关的税款 |
| `Interdivisional loan` | 添加部门时 | 各部门之间互相欠的款项。就整个企业而言，净额为零 |

## 资产负债表：所有者权益

| 账户 | 何时出现 | 记录的内容 |
|---|---|---|
| `Retained earnings` | 始终存在 | 截至目前的全部损益，加上期初余额的对方金额和直接过账的金额 |
| `Capital Accounts` | 添加资本账户时 | 所有者在企业中的权益 |
| `Inter Account Transfers` | 添加银行或现金账户时 | 一个清算账户，用于以单独的付款和收据记录的转账。余额应为零 |
| `Suspense` | 始终存在，但只在有余额时显示 | Manager 无法归类的金额。余额应为零 |

## 损益表：收入

| 账户 | 何时出现 | 记录的内容 |
|---|---|---|
| `Inventory - sales` | 添加库存物品时 | 库存物品的销售额 |
| `Billable time - invoiced` | 记录计费时间时 | 已开票的时间 |
| `Billable time - movement` | 记录计费时间时 | 已记录的时间减去已开票或已注销的时间 |
| `Billable expenses - invoiced` | 启用可结算费用时 | 已转向客户收取的费用 |
| `Late payment fees` | 记录滞纳金时 | 向客户收取的费用 |
| `Investment gains (losses)` | 添加投资时 | 投资市场价值的变动 |

## 损益表：费用

| 账户 | 何时出现 | 记录的内容 |
|---|---|---|
| `Inventory - cost` | 添加库存物品时 | 已售库存物品的成本 |
| 库存注销 | 记录库存注销时 | 已注销存货的成本 |
| `Billable expenses - cost` | 启用可结算费用时 | 已转向客户收取的费用的成本 |
| `Fixed assets - depreciation` | 添加固定资产时 | 本期折旧 |
| `Fixed assets - loss on disposal` | 处置固定资产时 | 被处置资产的账面价值减去处置收入 |
| `Intangible assets - amortization` | 添加无形资产时 | 本期摊销 |
| `Intangible assets - loss on disposal` | 处置无形资产时 | 被处置无形资产的账面价值减去处置收入 |
| `Foreign exchange gains (losses)` | 添加外币时 | 已实现和未实现的汇兑损益 |
| `Rounding expense` | 在销售发票上使用`Rounding`时 | 舍入差额 |

## 控制账户及其自定义版本

上面的许多资产负债表账户都是控制账户：用一行汇总一个明细账。您可以在`Settings` → `Control Accounts`下为每一类再创建更多控制账户，并把记录分配给它们。一旦没有任何记录使用默认的控制账户，它就会消失。请参阅[控制账户](/accountants/control-accounts/)。

## 您自己创建的账户

其余的一切：服务的销售账户、各项日常费用、贷款、股本、应计项目和预付款项。请参阅[会计科目表](/accountants/chart-of-accounts/)。
