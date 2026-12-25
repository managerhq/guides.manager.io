---
title: "期初余额"
description: "如何把一家已有的企业迁入 Manager：选择启用日期，并录入当天您拥有的和欠下的一切。"
sourceHash: "54928ee58f72"
---
全新的企业没有什么需要带入：请跳过本指南。已经存在的企业在开始使用 Manager 的那一天，会有银行余额、未付发票、存货、设备和债务。这些就是它的期初余额。

## 选择启用日期

选定一个日期，从这一天起的每一笔交易都将录入 Manager。会计年度的第一天最省事，因为您可以直接取用上一年度期末资产负债表上的数字。任何一个月的第一天也可以。

您的期初余额是**前一天结束时**的余额。

Manager 没有用来填写启用日期的字段。期初余额只是被放在所有带日期的交易之前。只要不录入日期早于启用日期的普通交易，您就守住了自己的启用日期。

## 在哪里录入期初余额

进入`Settings` → `Starting Balances`。屏幕上为每一种可以有期初余额的账户列出一个栏目。打开某个栏目，点击`New Starting Balance`。

| 栏目 | 录入内容 |
|---|---|
| `Bank and Cash Accounts` | 账户及其`Cleared balance`：启用时银行对账单上的余额 |
| `Sales Invoices` | 对于启用前已部分付款的发票：该发票和`Partial payment` |
| `Purchase Invoices` | 同上，适用于供应商发票 |
| `Inventory Items` | 每种物品的数量和`Average cost` |
| `Fixed Assets` | 每项资产的`Acquisition cost`和`Accumulated depreciation` |
| `Intangible Assets` | 购置成本和累计摊销 |
| `Investments` | 数量和`Market price` |
| `Employees` | 余额是`Debit`还是`Credit`，以及金额 |
| `Capital Accounts` | `Debit`或`Credit`，以及金额 |
| `Special Accounts` | `Debit`或`Credit`，以及金额 |
| `Balance Sheet Accounts` | 对于您自己创建的账户：`Debit`或`Credit`，以及金额 |
| `Exchange Rates` | 启用时每种外币的汇率 |

收入和费用账户没有期初余额。它们从零开始。

::: tip 借方还是贷方？
资产是借方余额。负债和所有者权益是贷方余额。所以，您欠下的贷款是贷方。您欠员工的工资是贷方。员工欠您的钱是借方。
:::

## 银行账户

把启用日期前一天结束时银行对账单上显示的余额填入`Cleared balance`。

如果您已开出的支票或已存入的款项当时还没有出现在对账单上，请把每一笔作为普通的付款或收据录入，日期填开出或存入的日期，并让它保持待处理状态。见[银行对账](/banking/reconciliation/)。

要进行核对，请查看`Bank and Cash Accounts`标签页。`Cleared balance`应等于对账单余额，`Actual balance`应等于您旧账簿中的余额，两者之差由`Pending deposits`和`Pending withdrawals`构成。

## 客户和供应商

客户没有单独一个“期初余额”。Manager 需要知道哪些发票尚未付款，这样才能匹配付款，对账单和账龄报表才会正确。

1. 对于启用时尚未付款的每一张发票，在`Sales Invoices`标签页中按其**原始**的开票日期、到期日和编号创建它。
2. 如果某张发票已经部分付款，请进入`Settings` → `Starting Balances` → `Sales Invoices`，点击`New Starting Balance`，选择该发票，并在`Partial payment`中输入已收到的金额。

对于供应商，用`Purchase Invoices`照此办理。

如果某个客户已向您预付了款项，或者您欠该客户一笔退款，则录入为贷记单据。

::: warning 旧发票与本年利润
日期早于启用日期的发票，其收入记在那个较早的日期上。如果您的`Summary`标签页显示的是全部时间，这笔收入就会包含在利润数字中。把汇总期间设为当前会计年度即可将它排除在外：在`Summary`标签页上点击`Edit`，勾选`Show balances for specified period`并设置日期。见[“汇总”标签页](/reports/summary/)。
:::

## 库存

对于每种物品，在`Settings` → `Starting Balances` → `Inventory Items`中：

1. 选择`Inventory Item`。
2. 勾选`Qty on hand`，输入每个存放地点的数量。
3. 如果您已购买的货物尚未到货，勾选`Qty to receive`并按供应商输入。如果您已售出的货物尚未交付，勾选`Qty to deliver`并按客户输入。
4. 输入每单位的`Average cost`。Manager 会显示`Qty owned`和`Total cost`。

然后为该物品添加一个单位成本，这样您的第一批销售才能取到成本：见[库存成本核算](/inventory/costing/)。

::: warning 旧发票也会使库存变动
按原始日期录入的未付发票，仍然会计算其中的库存物品。在期初余额的基础上，旧的销售发票会把其中的数量从库存中减去，旧的购货发票会把其中的数量加入库存。所以，某种物品的期初数量应该是这些发票**之前**的数量：

- 在您盘点的数量上，加上旧的未付销售发票中的数量，并且
- 不计入旧的未付购货发票中的数量。

如果货物当时已经交付或收到，请在旧发票上勾选`Also acts as delivery note`或`Also acts as goods receipt`。然后检查`Inventory Items`标签页上的`Qty on hand`是否等于启用日期当天货架上的实际数量。
:::

## 固定资产

先在`Fixed Assets`标签页上创建每项资产。然后在`Starting Balances` → `Fixed Assets`下输入它的原始`Acquisition cost`和截至启用日期的`Accumulated depreciation`。两者之差就是它的账面价值。

## 资产负债表上的其他项目

贷款、欠缴的税款、应计费用、预付款项：先在会计科目表中创建账户，然后在`Balance Sheet Accounts`下输入它的余额。

对于`Tax payable`，最简单的做法是把启用时您欠税务机关的金额作为贷方余额录入该账户。

## 它是如何平衡的

每一项期初余额都会自动把对方金额记入`Retained earnings`。您永远不需要录入一个轧平的数字，录到一半时也不会出现“不平衡”的情况。

全部录入完毕后，`Retained earnings`等于启用时的资产减去负债再减去所有者投入的资本，这正是它应有的数额。

## 检查您的工作

1. 打开`Reports` → `Balance Sheet`，创建一份日期为启用日期前一天的报表。
2. 把它与旧系统的期末资产负债表逐行比较。
3. 把`Accounts receivable`的合计与您原来的未付客户发票清单比较，把`Accounts payable`的合计与未付供应商发票比较。

如果`Retained earnings`与旧系统不同，说明有内容遗漏或者记错了方向，或者旧的资产负债表本身就不平衡。请找出原因，修正那一项期初余额。不要为了让数字一致而向`Retained earnings`过一笔调整：那样会掩盖错误，并让另一个账户出错。

## 如果您的旧系统可以导出试算平衡表

把它当作您的核对清单。上面的每一个资产负债表项目，都必须通过上述某个栏目进入 Manager。年终试算平衡表上的损益项目已经包含在留存收益之中，不需要录入。

如果您在年度中途启用，并希望 Manager 中有本年至今的收入和费用，可以录入年初以来的各笔交易，也可以做一笔会计分录，日期为启用日期的前一天，填入每个收入和费用账户的本年累计数，并以`Retained earnings`轧平。
