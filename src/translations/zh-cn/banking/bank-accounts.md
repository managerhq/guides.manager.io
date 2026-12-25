---
title: "银行和现金账户"
description: "添加银行账户、收银机现金和信用卡，并了解 Manager 为每个账户显示的各项余额。"
sourceHash: "cf1b30d7cb99"
---
在 Manager 中，银行或现金账户是指企业存放资金的任何地方：活期账户、储蓄账户、收银机、备用金、PayPal 之类的支付服务，或者信用卡。Manager 对它们一视同仁。

如果尚未启用`Bank and Cash Accounts`标签页，请通过`Customize`将其打开。

## 添加账户

1. 打开`Bank and Cash Accounts`，点击`New Bank or Cash Account`。
2. 填写表单，然后点击`Create`。

| 字段 | 填写内容 |
|---|---|
| `Name` | 您对该账户的称呼，例如“ANZ 公司账户”或“店铺收银机” |
| `Code` | 可选的简短代码 |
| `Currency` | 仅在设有外币时显示。使用基础货币时留空 |
| `Division` | 仅在使用部门时显示 |
| `Control account` | 仅在您为银行账户创建了自定义控制账户时显示。可用它把信用卡列示为负债：参见[控制账户](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | 勾选后可记录 IBAN |
| `Can have pending transactions` | 如果该账户的付款可能在银行处理之前就已入账，请勾选。详见下文 |
| `Credit limit` | 勾选后可记录透支额度或信用卡额度 |
| `Inactive` | 在列表中隐藏已销户的账户 |

新账户的余额为零。要录入账户中已有的资金，请前往`Settings` → `Starting Balances` → `Bank and Cash Accounts`。参见[期初余额](/accountants/starting-balances/)。

::: note 只添加属于企业的账户
偶尔才用于业务的个人银行账户或个人卡，不要添加进来。用它购买的东西应改为记作[费用报销](/purchases/expense-claims/)。
:::

添加第一个账户时，会计科目表中会新增两个账户：`Cash & cash equivalents`，它在资产负债表上汇总所有银行和现金账户；以及`Inter Account Transfers`，其说明见[账户之间的转账](/banking/transfers/)。

## 资金的收与付

有三个标签页用于记录银行或现金账户的资金变动：

| 标签页 | 记录内容 |
|---|---|
| `Receipts` | 收到的款项 |
| `Payments` | 付出的款项 |
| `Inter Account Transfers` | 从您的一个账户转到另一个账户的款项 |

参见[收据和付款](/banking/receipts-and-payments/)。

## 各列的含义

| 列 | 含义 |
|---|---|
| `Uncategorized Receipts`、`Uncategorized Payments` | 导入后仍需指定账户的交易。点击数字即可处理 |
| `Cleared balance` | 银行已处理的交易合计。它应与银行对账单一致 |
| `Pending deposits` | 您已记为收到、但银行尚未处理的款项 |
| `Pending withdrawals` | 您已入账、但银行尚未处理的付款 |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`。即所有交易都处理完毕后账户中的金额。这就是您账簿上的余额 |
| `Last Bank Reconciliation` | 该账户最近一次对账的日期 |

使用`Edit columns`选择要显示哪些列。

## 待处理与已结算

有些交易需要时间。您在 28 日开出支票，供应商到 4 日才存入银行。您在星期五收到刷卡付款，钱到星期一才进入您的账户。

如果账户勾选了`Can have pending transactions`，该账户的每一张收据、每一笔付款和转账都会有一个`Cleared`字段：

| 选项 | 含义 |
|---|---|
| `On the same date` | 银行在交易日期当天处理了该交易 |
| `On a later date` | 填写它出现在银行对账单上的日期。仍在等待时请将日期留空：此时交易的状态为`Pending` |

在您的账簿中，交易从其自身日期起计入。在与银行对账单核对时，它从结算日期起计入。正是这一差别让[银行对账](/banking/reconciliation/)得以进行。

对于收银机，不要勾选`Can have pending transactions`。现金不存在待处理的情况。只通过导入对账单来录入的银行账户也可以不勾选：导入的交易总是在其自身日期结算。

### 待处理的交易结算时

在`Bank and Cash Accounts`标签页上，点击该账户`Pending deposits`或`Pending withdrawals`下的数字。Manager 会列出仍在等待的交易。找到已到达银行的那一笔，点击`Edit`，填写对账单上的日期。

## 现金账户

为每一处存放实物现金的地方创建一个现金账户：“店铺收银机”、“备用金”。现金销售记为存入收银机的收据，把营业款存入银行则记为从收银机到银行账户的账户间转账。

请定期清点现金，并与 Manager 中的余额比较。如果两者不符，请针对“现金长短款”之类的账户录入一笔付款（现金短缺）或收据（现金溢余）。

## 信用卡

属于企业的信用卡是一个余额为负的银行账户。消费是从该卡支出的付款，因此余额减少。退款和偿还信用卡账单则使余额回升。

1. 将该卡添加为银行账户。勾选`Credit limit`以记录信用卡额度。
2. 每笔消费都记为从该卡支出的付款。
3. 偿还信用卡账单记为从银行账户到该卡的账户间转账。

如果开始使用 Manager 时该卡上已有欠款，请将其期初余额录入为负数。

信用卡在资产负债表上有两种列示方式。两种都正确。

| 信用卡列示的位置 | 做法 | 适用情形 |
|---|---|---|
| 包含在`Cash & cash equivalents`之内，冲减其金额 | 什么都不用做。这是默认方式 | 一眼看出还清信用卡后还剩多少钱 |
| 作为负债 | 在负债下为银行账户创建一个自定义控制账户，例如命名为“信用卡”，然后在该卡的`Control account`中选择它。参见[控制账户](/accountants/control-accounts/) | 分别查看拥有的资金和所欠的款项。如果您不是每月都还清信用卡，这种方式更合适 |

无论采用哪种方式，在`Bank and Cash Accounts`标签页上该卡的余额都是负数。在`Summary`标签页的负债下，同一余额显示为正数的欠款。

## 导入对账单，免去手工录入

如果您的银行允许下载对账单，您可以导入对账单并对各行进行分类，而不必手工录入每一张收据和每一笔付款。参见[导入银行对账单](/banking/import-bank-statements/)。
