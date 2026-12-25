---
title: "您的第一批交易"
description: "半小时的上手演练。添加银行账户，记录一笔付款和一张收据，给客户开发票，收到货款，并在“汇总”标签页上查看结果。"
sourceHash: "a1d2e2c4a81c"
---
本演练带着一个全新的空白企业，走一遍大多数企业每周都要做的事情。您也可以使用测试企业：在`Businesses`界面上创建一个名为“练习”的企业，用完后再将其删除。请参阅[在测试企业中练习](/start/practice-business/)。

## 1. 启用标签页

点击`Customize`，勾选`Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`和`Sales Invoices`。点击`Update`。

## 2. 添加银行账户

1. 打开`Bank and Cash Accounts`，点击`New Bank or Cash Account`。
2. 在`Name`中输入您对该账户的称呼，例如“企业支票账户”。
3. 点击`Create`。

账户从零开始。如果您的真实账户里已经有钱，可以在`Settings` → `Starting Balances`下告诉 Manager。请参阅[期初余额](/accountants/starting-balances/)。在本演练中，请保持为零。

现在看一下`Summary`标签页。`Assets`下出现了新的一行：`Cash & cash equivalents`。这个账户是 Manager 替您添加的。

## 3. 记录所有者投入的资金

空账户里没有钱可花，所以先记录所有者投入的资金。

1. 通过`Customize`启用`Capital Accounts`标签页，打开它，点击`New Capital Account`，输入所有者的姓名，然后点击`Create`。
2. 打开`Receipts`，点击`New Receipt`。
3. 设置`Date`。在`Received in`中选择您的银行账户。
4. 在第一行的`Account`中选择`Capital Accounts`，然后选择该所有者。
5. 输入金额 5,000。点击`Create`。

在`Summary`上，`Cash & cash equivalents`为 5,000.00，`Equity`下的`Capital Accounts`也是 5,000.00。利润仍然为零：所有者投入的资金不是收入。

## 4. 创建费用账户并支付一笔账单

Manager 没有预置收入和费用账户的清单。企业需要哪些账户，由您自己创建。

1. 进入`Settings` → `Chart of Accounts`。
2. 在`Profit and Loss Statement`一侧点击`New Account`。
3. 将其命名为“租金”，然后点击`Create`。用同样的方法创建“销售额”和“办公用品”。

现在支付租金：

1. 打开`Payments`，点击`New Payment`。
2. 设置`Date`，并在`Paid from`中选择银行账户。
3. 在`Payee`中选择`Other`，然后输入房东的姓名。
4. 在行上的`Account`中选择`Rent`，并输入 800。
5. 点击`Create`。

`Summary`现在在费用下显示`Rent` 800.00，净亏损 800.00，银行里有 4,200.00。

## 5. 给客户开发票

1. 打开`Customers`，点击`New Customer`，输入名称，然后点击`Create`。
2. 打开`Sales Invoices`，点击`New Sales Invoice`。
3. 设置`Issue date`，并选择`Customer`。
4. 在行上输入`Description`，在`Account`中选择`Sales`，在`Qty`中输入 1，在`Unit price`中输入 1,500。
5. 点击`Create`。

您现在看到的发票就是客户将会看到的样子。使用`Print`、`PDF` 或`Email`把它发送出去。

查看`Summary`：`Accounts receivable`为 1,500.00，`Sales`为 1,500.00。您有 700.00 的利润，而银行余额没有变化。无论您是否已经收到货款，这笔销售都从发票日期起计入。

在`Sales Invoices`列表中，这张发票显示的`Balance due`为 1,500.00。

## 6. 收到货款

1. 通过`View`打开这张发票。
2. 点击`Copy to`，然后点击`New Receipt`。
3. Manager 会填好客户、账户`Accounts receivable`、发票以及尚未支付的金额。在`Received in`中选择银行账户，并设置`Date`。
4. 点击`Create`。

发票的状态现在是`Paid in full`。在`Summary`上，`Accounts receivable`回到零，银行里有 5,700.00。利润仍然是 700.00，因为这笔收款只是把一项资产（别人欠您的钱）变成了另一项资产（现金）。

## 7. 查看结果

您的`Summary`标签页应该显示：

| 资产负债表 | | 损益表 | |
|---|--:|---|--:|
| 现金与硬通货 | 5,700.00 | 销售额 | 1,500.00 |
| 资本账户 | 5,000.00 | 租金 | 800.00 |
| 留存收益 | 700.00 | 净利润(亏损) | 700.00 |

`Retained earnings`是 Manager 对企业留存利润的称呼。它始终等于迄今为止的全部利润，因此资产负债表是平衡的：资产 5,700，等于所有者投入的 5,000 加上赚得的 700。

点击其中任何一个数字。每个数字都会打开它背后的交易。

## 您学到了什么

- 收到的钱记为**收据**。付出的钱记为**付款**。两者都需要一个银行或现金账户，以及一个说明款项用途的账户。
- **销售发票**在开票当天记录收入，同时记录客户欠下的一笔债务。针对`Accounts receivable`记一张**收据**，即可结清这笔债务。
- 有些账户由 Manager 创建。收入和费用账户由您创建。
- `Summary`始终显示当前的状况。不需要过账，也不需要结账。

## 接下来看什么

- [正式设置](/start/setup-checklist/)
- [银行和现金账户](/banking/bank-accounts/)
- [销售发票](/sales/sales-invoices/)
- [十分钟了解会计](/concepts/the-big-picture/)，如果上面的词语对您来说还很陌生
