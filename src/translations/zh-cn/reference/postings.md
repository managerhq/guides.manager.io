---
title: "每种交易的过账内容"
description: "参考：Manager 从每种单据推导出的借方和贷方，包括税务、库存和外币方面的影响。"
sourceHash: "68c539744401"
---
Manager 保存的是单据，总账是从单据推导出来的。本页列出每种单据的过账内容。您可以用它来预测一张单据的影响、解释某个数字，或者在编写通过 [API](/admin/api/) 创建单据的软件时参考。

约定：

- **Dr** 表示借方，**Cr** 表示贷方。
- 除非另有说明，过账日期为单据日期。
- “该行的账户”是指在该行上选择的账户，或由该行上的物品隐含的账户。
- 控制账户总是连同其子账户一起过账：客户、供应商、员工、资产等。
- 金额按单据的汇率折算为基础货币。

## 不产生过账的单据

这些单据记录的是意向或实物的移动。它们绝不会影响账户余额。

| 单据 | 影响 |
|---|---|
| 销售报价、采购报价 | 无 |
| 销售订单 | `Qty reserved` |
| 采购订单 | `Qty on order` |
| 交货单 | `Qty on hand`减少。`Qty to deliver`减少；如果货物尚未开票，则`Qty to invoice`增加 |
| 收货单 | `Qty on hand`增加。`Qty to receive`减少；如果货物尚未开票，则`Qty awaiting invoice`增加 |
| 库存转移 | `Qty on hand`在地址之间移动 |

请参阅[Manager 跟踪的各种数量](/inventory/quantities/)。

## 银行和现金

### 收据

| | 账户 |
|---|---|
| Dr | 银行或现金账户（包含在`Cash & cash equivalents`中），金额为合计数 |
| Cr | 该行的账户，金额为每行的净额 |
| Cr | 税务代码的账户（通常是`Tax payable`），金额为每行的税额 |

附加影响：

- 带有库存物品的行属于现金销售：它还会过入“销售发票”下所示的那一对销售成本分录，并减少`Qty on hand`和`Qty owned`。
- 没有账户的行过入`Suspense`。
- 使用`Fixed total`时，合计数与各行之间的任何差额都过入`Suspense`。

### 付款

| | 账户 |
|---|---|
| Dr | 该行的账户，金额为每行的净额 |
| Dr | 税务代码的账户，金额为每行的税额 |
| Cr | 银行或现金账户，金额为合计数 |

带有库存物品的行借记`Inventory on hand`，并增加`Qty on hand`和`Qty owned`。

### 账户间转账

| | 账户 |
|---|---|
| Dr | 收款的银行账户 |
| Cr | 付款的银行账户 |

两个银行账户直接过账。只有当一笔转账被记录为单独的付款和收据，并且两者都归入`Inter Account Transfers`账户时，才会用到该账户：请参阅[账户之间的转账](/banking/transfers/)。

### 银行对账

不产生过账。它把对账单余额与已结算的交易进行比较。

## 销售

### 销售发票

| | 账户 |
|---|---|
| Dr | `Accounts receivable`（客户，本发票），金额为合计数 |
| Cr | 该行的账户，金额为每行的净额。对于库存物品：`Inventory - sales`，或该物品的自定义收入账户 |
| Cr | 税务代码的账户，金额为税额 |

对于每个带有库存物品的行，另外还有：

| | 账户 | 金额 |
|---|---|---|
| Dr | `Inventory - cost`，或该物品的自定义费用账户 | 数量 × 该物品在发票日期的单位成本 |
| Cr | `Inventory on hand` | 同上 |

选项：

| 选项 | 过账 |
|---|---|
| `Rounding` | 舍入差额过入`Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable`（客户），Cr `Accounts receivable`，金额为预扣的税额 |

数量：`Qty owned`减少。`Qty to deliver`增加；如果勾选了`Also acts as delivery note`，则`Qty on hand`减少。如果货物在开票之前已经交货，则`Qty to invoice`减少，`Qty to deliver`不变。

### 贷记单据

与销售发票相反。

| | 账户 |
|---|---|
| Dr | 该行的账户，净额 |
| Dr | 税务代码的账户，税额 |
| Cr | `Accounts receivable`（客户；所选的发票，或自动匹配） |

对于库存物品：Dr `Inventory on hand`，Cr `Inventory - cost`，按贷记单据日期的单位成本计算。

### 滞纳金

| | 账户 |
|---|---|
| Dr | `Accounts receivable`（客户，该发票） |
| Cr | `Late payment fees` |

### 计费时间

| 何时 | Dr | Cr |
|---|---|---|
| 录入时 | `Billable time`（客户） | `Billable time - movement` |
| 开票时，按发票日期 | `Billable time - movement` | `Billable time`（客户） |
| | （同时发票行贷记`Billable time - invoiced`） | |
| 注销时，按注销日期 | `Billable time - movement` | `Billable time`（客户） |

### 预扣税收据

| | 账户 |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable`（客户） |

## 采购

### 购货发票

| | 账户 |
|---|---|
| Dr | 该行的账户，净额。对于库存物品：`Inventory on hand` |
| Dr | 税务代码的账户，税额 |
| Cr | `Accounts payable`（供应商，本发票），金额为合计数 |

选项：

| 选项 | 过账 |
|---|---|
| `Freight-in` | 运费金额按各库存行的价值比例分摊到这些行上 |
| `Withholding tax` | Dr `Accounts payable`，Cr `Withholding tax payable`（供应商） |

数量：`Qty owned`增加。`Qty to receive`增加；如果勾选了`Also acts as goods receipt`，则`Qty on hand`增加。如果货物在开票之前已经收到，则`Qty awaiting invoice`减少，`Qty to receive`不变。

### 借记单据

与购货发票相反：Dr `Accounts payable`；Cr 该行的账户或`Inventory on hand`；Cr 税额。

### 费用报销

| | 账户 |
|---|---|
| Dr | 该行的账户，净额 |
| Dr | 税务代码的账户，税额 |
| Cr | 取决于`Paid by`：员工 → `Employee clearing account`；资本账户 → `Capital Accounts`；费用报销付款人 → `Expense claims` |

## 工资

### 工资单

| | 账户 | 金额 |
|---|---|---|
| Dr | 每个收入项目的费用账户 | 工资总额 |
| Cr | 每个扣除项目的账户 | 扣除 |
| Cr | `Employee clearing account`（员工） | 净工资 = 工资总额 − 扣除 |
| Dr | 每个单位缴款项目的费用账户 | 单位缴款 |
| Cr | 每个单位缴款项目的负债账户 | 单位缴款 |

## 资产

### 折旧条目

| | 账户 |
|---|---|
| Dr | `Fixed assets - depreciation`，或该资产的自定义费用账户 |
| Cr | `Fixed assets, accumulated depreciation`（资产） |

### 摊销条目

| | 账户 |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization`（资产） |

### 固定资产或无形资产的处置

这不是一种单据：它是在资产上勾选处置复选框后产生的。在处置日期：

| | 账户 | 金额 |
|---|---|---|
| Dr | 累积折旧（资产） | 累计折旧 |
| Dr | `Fixed assets - loss on disposal`，或所选的账户 | 账面价值 |
| Cr | `Fixed assets, at cost`（资产） | 成本 |

记到该资产成本上、日期在处置日期当天或之前的出售收入，会减少计入处置损失的金额。请参阅[固定资产](/assets/fixed-assets/)。

## 库存

### 库存注销

| | 账户 | 金额 |
|---|---|---|
| Dr | 所选的注销账户（默认：库存注销费用账户） | 数量 × 当日的单位成本 |
| Cr | `Inventory on hand` | 同上 |

### 生产订单

| | 账户 | 金额 |
|---|---|---|
| Cr | `Inventory on hand`，针对每种材料 | 数量 × 单位成本 |
| Cr | 所添加的每个非库存成本账户 | 输入的金额 |
| Dr | `Inventory on hand`，针对产成品 | 以上各项的合计 |

### 单位成本

上面提到的每一个“单位成本”，都是该物品在`Settings` → `Inventory Unit Costs`中日期最晚、且不晚于交易日期的那条记录。如果没有记录，成本为零。请参阅[库存成本核算](/inventory/costing/)。

## 会计分录

完全就是所输入的借方和贷方，使用了税务代码时再加上税额行。不平衡的差额过入`Suspense`。

## 期初余额

每项期初余额过入它自己的账户，其对方金额取自`Retained earnings`。期初余额排在所有带日期的交易之前。请参阅[期初余额](/accountants/starting-balances/)。

## 税务

| 行上的情况 | 过账 |
|---|---|
| 不含税金额 | 净额过入该行的账户；税额另行加上并过入税务代码的账户 |
| 含税金额 | 税额 = 金额 ÷ (100 + 税率) × 税率，从金额中剔除；其余部分过入该行的账户 |
| `Reverse charged`代码 | 税额过账两次，一次借方、一次贷方，净额为零 |
| `Pass-through (100%)` 代码 | 整行金额过入税务代码的账户 |
| 含多个税率的代码 | 每个组成部分过入各自的账户 |

## Manager 在生成报表时添加的分录

这些分录不会保存，也不与任何单据关联。每次运行报表时都会重新计算。

| 分录 | 作用 | 参阅 |
|---|---|---|
| 利润转入所有者权益 | 过入收入或费用账户的每一笔金额，也同时计入资产负债表上的`Retained earnings` | [年终](/accountants/year-end/) |
| 外币重估 | 按报表日期当天或之前的最新汇率重新计量每个外币余额；差额过入`Foreign exchange gains (losses)` | [汇兑损益](/currencies/gains-and-losses/) |
| 投资重估 | 按数量 × 最新市场价格重新计量每项投资；差额过入`Investment gains (losses)` | [投资](/assets/investments/) |
| 负库存 | 把库存数量为零或负数的物品的价值从`Inventory on hand`转到`Negative inventory clearing` | [库存问题](/inventory/troubleshooting/) |
| 自动匹配发票 | 把未指明发票的收据、付款和贷项按到期日的先后顺序用于抵付发票 | [收取货款](/sales/getting-paid/) |
| 现金制 | 当报表使用`Cash basis`时：剔除每张发票的收入、费用和税额中未支付的那一部分 | [利润不等于现金](/concepts/profit-vs-cash/) |
| 部门间贷款 | 当一笔交易跨部门时，使每个部门各自平衡 | [部门和项目](/accountants/divisions-and-projects/) |
