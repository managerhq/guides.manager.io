---
title: "“汇总”标签页"
description: "如何阅读每个企业的第一个界面、设置它涵盖的期间，并用它来发现问题。"
sourceHash: "8e867a6b164a"
---
`Summary`是每个企业的第一个标签页。它并排显示您的两张主要财务报表，并且始终是最新的：

| 左侧：`Balance Sheet` | 右侧：`Profit and Loss Statement` |
|---|---|
| 企业拥有什么、欠了什么 | 企业赚了多少、花了多少 |
| `Assets`、`Liabilities`、`Equity` | 收入、费用、`Net profit (loss)` |
| 某一日期的状况 | 一段期间的合计 |

账户及其顺序来自您的[会计科目表](/accountants/chart-of-accounts/)。

## 如何阅读

先看五个数字。

| 查看 | 它告诉您 |
|---|---|
| `Net profit (loss)` | 企业在该期间是赚钱还是亏钱 |
| `Cash & cash equivalents` | 您有多少钱 |
| `Accounts receivable` | 客户欠您多少 |
| `Accounts payable` | 您欠供应商多少 |
| `Equity`合计 | 如果按账面价值卖掉一切并还清所有债务，留给所有者的还有多少 |

检查账簿是否正常的两个方法：

- 资产 = 负债 + 所有者权益。这在 Manager 中永远成立。
- 没有`Suspense`这一行。如果有，说明有内容没有完成：请参阅[暂记账户](/accountants/suspense/)。

如果这些词对您来说很陌生，请阅读[十分钟了解会计](/concepts/the-big-picture/)。

## 每个数字都是链接

点击任意余额，即可查看它由哪些内容构成。

- `Accounts receivable` → 有余额的客户列表 → 某一个客户的发票和付款 → 单据。
- 某个费用账户 → 过入该账户的每一笔交易。
- `Retained earnings` → 其背后的收入和费用过账。

`Transactions`按钮会列出企业中的每一笔过账。

## 设置期间

新建的企业会显示有史以来录入的全部内容。第一年这样没有问题。之后，损益一侧会把所有年度加在一起显示，所以您需要设置期间。

1. 在`Summary`标签页上，点击标题旁边的`Edit`。
2. 勾选`Show balances for specified period`。
3. 在`From`中输入您当前会计年度的第一天。
4. 让`To`保持为今天，或者选择一个日期。保持为今天时，界面始终是最新的，日期在未来的交易在到期之前不会计入。
5. 点击`Update`。

这样，资产负债表按`To`日期显示，损益表涵盖从`From`到`To`的期间。

每个会计年度开始时，请回到这里把`From`日期往后调。在 Manager 中开始新的年度只需要做这一件事：请参阅[年终](/accountants/year-end/)。

::: tip 从其他系统迁移过来？
如果您录入了日期早于启用日期的旧未付发票，请立即设置期间。否则，这些旧发票上的收入会被计入所显示的利润。
:::

## 编辑表单中的其他选项

| 选项 | 作用 |
|---|---|
| `Show balances on cash basis` | 略去未付的发票，使收入和费用在付款时才计入。仅用于显示。请参阅[利润不等于现金](/concepts/profit-vs-cash/) |
| `Show account codes` | 在每个账户的名称旁边显示其代码 |
| `Exclude zero balances` | 隐藏没有余额的账户 |
| `Groups to collapse` | 把所选的组各显示为一行，使界面更短 |

## 留存收益和净利润

左侧的`Retained earnings`已经包含右侧显示的`Net profit (loss)`。利润属于所有者，所以从赚到的那一刻起，它就是所有者权益的一部分。Manager 没有在年终把它“结转”过去的步骤。

## “汇总”不是用来发送的报表

它是一个工作界面。如果需要可以打印、用电子邮件发送或交给银行的报表，请使用`Reports`标签页：请参阅[财务报表](/reports/financial-statements/)。

## 隐藏数字

工作区顶部附近有两个小图标，在有人从您身后看屏幕或者您正在共享屏幕时很有用：一个用于折叠标签页列表，另一个用于隐藏财务数字。
