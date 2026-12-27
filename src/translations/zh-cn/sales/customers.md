---
title: "客户"
description: "添加您赊销的个人和企业，查看每位客户的欠款，并发送对账单。"
sourceHash: "810b109ce1fd"
---
在 Manager 中，客户是指您向其开具发票、日后才付款的对象。当场付款的人不需要建立客户记录：录入一张[收据](/banking/receipts-and-payments/)，直接输入对方的名称即可。

通过`Customize`启用`Customers`标签页。

## 添加客户

打开`Customers`，点击`New Customer`，填写表单后点击`Create`。

| 字段 | 作用 |
|---|---|
| `Name` | 客户名称，打印在单据上 |
| `Code` | 可选。选择客户时，可以输入代码代替名称 |
| `Credit limit` | 您愿意让对方赊欠的最高金额。Manager 会显示剩余的信用额度，但不会阻止您超额开票 |
| `Currency` | 有外币时显示。此后该客户的所有报价、订单、发票和贷记单据都使用这种货币 |
| `Billing address` | 自动填入报价、订单、发票和贷记单据 |
| `Delivery address` | 填入交货单。使用`Delivery Notes`标签页时显示 |
| `Email` | 通过电子邮件向客户发送单据时使用 |
| `Division` | 使用部门时显示 |
| `Control account` | 为客户创建了自定义控制账户时显示 |
| `Autofill` → `Sales Invoice` → `Due date` | 您给这位客户的付款条件，例如`Net` 30 `Days`。该客户的新发票会以这些条件为初始值 |
| `Autofill` → `Billable Time` → `Hourly rate` | 使用计费时间时显示 |
| `Inactive` | 在列表中隐藏该客户。历史记录保留 |

::: tip 代码的用处
`Code`可以区分两个同名的客户。它还能让您把一家大客户的各个部门或分支机构分别设为独立的客户，各有自己的发票和余额。
:::

如果还想保存客户的其他信息，例如送货路线或销售区域，请添加[自定义字段](/customize/custom-fields/)。

新客户没有欠款。如果在您开始使用 Manager 时客户已经欠您钱，请录入其未付款的发票：参见[期初余额](/accountants/starting-balances/)。

## 删除客户

只有在没有任何记录引用某位客户时才能将其删除：先点`Edit`，再点`Delete`。客户一旦有了发票或其他交易，Manager 就会拒绝删除，并列出引用该客户的内容。这时请改为勾选`Inactive`。客户回来后再取消勾选。

## 查看列表

用`Edit columns`选择要显示的列。最有用的几列：

| 列 | 含义 |
|---|---|
| `Accounts receivable` | 客户目前欠您的金额，以客户的货币表示。点击可查看背后的交易 |
| `Status` | 余额为零时是`Paid`，客户欠您时是`Unpaid`，您欠客户时是`Overpaid` |
| `Available credit` | `Credit limit`减去`Accounts receivable`。未设限额时为空 |
| `Uninvoiced` | 该客户尚未开票的计费时间和可结算费用。点击即可为其开票 |
| `Qty to deliver` | 已向客户开票但尚未交付的货物 |
| `Qty to invoice` | 已交付给客户但尚未开票的货物 |
| `Withholding tax receivable` | 客户从付款中预扣、您正在等待凭证的税款 |
| `Sales Invoices`、`Sales Orders`、`Sales Quotes`、`Credit Notes`、`Delivery Notes`、`Receipts` | 该客户各类单据的数量。点击数字即可查看 |

`Accounts receivable`列的合计就是资产负债表上的`Accounts receivable`一行。

## 有贷方余额的客户

`Overpaid`以及负数的`Accounts receivable`表示您欠客户钱。以下情况会出现这种结果：

- 客户在您开票之前支付了定金；
- 客户重复付款或多付了钱；或者
- 客户付款之后您又开出了贷记单据。

这笔贷方余额会被客户的下一张发票自动用掉。如果要把钱退回去，请参见[贷记单据和退款](/sales/credit-notes/)。

## 对账单

对账单是您发给客户的汇总，用来提醒对方欠款情况。共有两种，都在`Reports`下：

| 报表 | 显示内容 | 用途 |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | 每张未付款的发票及其到期日和余额 | 催收款项 |
| `Customer Statements (Transactions)` | 某一期间内的每张发票、贷记单据和每笔付款，并附滚动余额 | 客户想把自己的记录与您的核对时 |

点击报表，再点`New Report`，选择客户和日期，然后点`Create`。在对账单上可以`Print`、生成 `PDF` 或通过`Email`发送。

对账单对您的账目没有任何影响。在交易对账单上，发票是借方（客户欠款增加），付款是贷方（客户欠款减少）。

::: note 现金销售不出现在对账单上
对账单显示的是经过客户`Accounts receivable`余额的内容。只用收据记入收入账户的销售从未触及这一余额，因此不会出现，即使您在`Paid by`中选择了该客户。
:::

## 谁欠您钱，逾期多久

`Reports` → `Aged Receivables`按逾期时间列出未付款的发票。请每周查看一次。参见[全部报表](/reports/all-reports/)。

## 客户门户

在服务器版和云端版中，您可以让客户在线查看自己的单据。

### 设置门户

进入`Settings` → `Customer Portals`，点击`New Customer Portal`，选择客户，并勾选对方可以查看的内容：销售报价、销售订单、销售发票、贷记单据、交货单。

### 让客户访问

没有用户名，也没有密码。门户是一个网址，其中包含一长串随机标识符，任何拿到这个网址的人都能打开它。

1. 在`Settings` → `Customer Portals`中，点击该门户的`View`。
2. `Customer Portal`字段显示一个链接：`Go to Customer Portal`。复制这个链接的地址。
3. 把地址发给客户。

### 客户看到的内容

- 一个`Summary`页面，上面有您存档的客户名称、账单寄送地址、送货地址和电子邮件。
- 您勾选的每种单据各有一个列表。发票列表显示每张发票的合计、结欠余额以及是否已付款。
- 每份单据都可以打开和打印。

门户是只读的。客户不能修改任何内容，也看不到收据、对账单和报表。它读取的是您的实时数据，因此新建或修改过的发票在客户下次查看时就会出现。

### 注意事项

- 客户的浏览器必须能够访问您的 Manager。云端版始终可以访问。服务器版要求您的服务器能从互联网访问。桌面版的链接只能在您自己的电脑上打开。
- 要更改客户能看到的内容，请编辑门户，勾选或取消勾选单据类型。
- 要关闭门户，请编辑它并点击`Delete`。该地址立即失效。

::: warning 把链接当作钥匙
任何得到这个地址的人都能看到同样的单据，上面有您的价格。它无法被猜到，但可以被转发。只勾选客户需要的单据类型；如果地址落入他人手中，请删除门户。
:::

## 既是供应商又是客户

在两个标签页上各创建一次。在客户的`View`界面上，`Copy to` → `New Supplier`会把详细信息复制过去。两边的余额分别记录。如需相互抵销，请参见[向供应商付款](/purchases/paying-suppliers/)。
