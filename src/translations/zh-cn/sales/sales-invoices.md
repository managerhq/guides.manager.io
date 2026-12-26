---
title: "销售发票"
description: "创建发票，了解表单上的每个选项，读懂发票状态。"
sourceHash: "dc61139d94e2"
---
销售发票告诉客户欠您多少钱、何时到期。在您的账簿中，它在签发日期做两件事：记录收入，并记录客户欠您的款项。

::: note 当场付款？您不需要开发票
发票用于稍后付款的客户。如果客户在销售时付款，请改为记录一张收据，并在其行中选择您的销售账户或物品：参见[现金销售](/banking/receipts-and-payments/#a-cash-sale)。例外情况是涉及预扣税的销售，即使当场付清，也必须使用发票。
:::

通过`Customize`启用`Customers`和`Sales Invoices`。

## 创建发票

打开`Sales Invoices`，点击`New Sales Invoice`。

### 表单顶部

| 字段 | 填写内容 |
|---|---|
| `Issue date` | 发票的日期。收入从这一天起计算 |
| `Due date` | `Immediate`、`Net`（签发日期之后的若干天）或`By`（一个固定日期） |
| `Reference` | 发票编号。勾选`Automatic reference`后，Manager 会使用已用过的最大编号的下一个号码。系统只读取现有编号中的数字，因此使用自动编号时请避免 INV- 之类的前缀：参见[列表和批量工具](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | 向谁开票。其付款条件和账单寄送地址会自动填入 |
| `Sales Quote`、`Sales Order` | 可选，与这张发票所依据的报价或订单关联。选择客户后显示 |
| `Billing address` | 取自客户。可以只为这张发票修改 |
| `Exchange rate` | 仅用于使用外币的客户 |
| `Description` | 可选，整张发票的标题 |

### 行

| 列 | 填写内容 |
|---|---|
| `Item` | 库存物品、非库存物品或套件。选择后会填入描述、价格、账户和税务代码 |
| `Account` | 该行的收入账户。选择了物品时自动填入 |
| `Description` | 收费的内容 |
| `Qty` | 数量 |
| `Unit price` | 一个单位的价格 |
| `Discount` | 启用折扣列后显示。可以是百分比或金额 |
| `Tax Code` | 有了税务代码后显示 |
| `Project`、`Division` | 使用它们时显示 |

行合计 = `Qty` × `Unit price` − `Discount`。点击`Add line`可添加更多行。

在`Discount`列中输入的折扣不会记入单独的账户。它使该行金额变小，因此记录的收入更少，与您直接输入较低的价格完全一样。如果您想在账目中把给出的折扣作为一个数字单独看到，请改为另加一行：选择“销售折扣”之类的账户，说明折扣内容，并把它作为负数的`Unit price`输入。

您不一定要用物品。对于简单的业务，输入描述、选择销售账户、输入价格即可。如果您反复销售相同的东西，物品可以省去重复输入：见下文的[非库存物品](#non-inventory-items)。

### 选项

各行下方是一列复选框。每个复选框为这张发票启用一项功能。

| 选项 | 作用 |
|---|---|
| `Column` → `Line number`、`Description`、`Discount` | 显示这些列 |
| `Amounts are tax inclusive` | 您输入的价格已经含税。不勾选时，税款另加 |
| `Rounding` | 对发票合计进行舍入。差额记入`Rounding expense` |
| `Withholding tax` | 用于付款时必须预扣税款的客户。参见[预扣税](/tax/withholding-tax/) |
| `Early payment discount` | 在若干天内付款即可享受折扣 |
| `Late payment fees` | 逾期付款时按月收取一定百分比。参见[滞纳金和提前付款折扣](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | 对于外币发票，同时打印以您本国货币表示的合计 |
| `Custom title` | 替换顶部的“发票”一词，例如改为“税务发票” |
| `Custom theme` | 使用不同的版式。参见[主题和页脚](/customize/themes-and-footers/) |
| `Hide` → `Due date`、`Balance due` | 不在打印的发票上显示这些内容 |
| `Show item images`、`Show tax amount column` | 把它们加到打印的发票上 |
| `Also acts as delivery note` | 用于含库存物品的发票：货物随这张发票出库。参见[Manager 跟踪的各种数量](/inventory/quantities/) |
| `Footers` | 底部的文字，例如银行账户信息 |
| `Closed invoice` | 用于已有的发票。在选择发票的列表中隐藏这张发票 |

点击`Create`。您会看到完成的发票。

::: tip 一次设好
如果您在每张发票上都勾选同样的选项，请把它们设为默认值。在`Sales Invoices`列表上点击`Form Defaults`，按新发票应有的初始状态填写表单，然后点击`Update`。常见的默认设置是自动编号、付款条件和页脚。参见[列表和批量工具](/customize/lists-and-bulk-tools/)。
:::

## 从现有单据开始

您很少需要从头输入一张发票。

| 起点 | 做法 |
|---|---|
| 以前为同样内容开的发票 | 打开它并点击`Clone` |
| 报价、订单或交货单 | 打开它，`Copy to` → `New Sales Invoice`。参见[报价和订单](/sales/quotes-and-orders/) |
| 您要转售的货物的购货发票 | 打开它，`Copy to` → `New Sales Invoice`。各行会按您的销售价格带过来。请选择客户 |
| 计费时间和费用 | 从`Customers`标签页的`Uninvoiced`列开始。参见[计费时间和费用](/sales/billable-time/) |

::: tip 把旧价格更新为现价
克隆或复制得到的发票沿用来源单据的价格。如果此后您改过某个物品的价格，请清空该行的`Item`字段，再重新选择同一个物品。Manager 会填入该物品的现行价格，同时也会填入它惯用的描述、数量和税务代码，所以事后请检查这些内容。这一方法适用于所有带物品的表单。
:::

## 发送发票

在发票的查看界面上：

- `Print`打印发票。
- `PDF` 下载发票。
- 设置好[电子邮件](/customize/email/)之后，`Email`会把发票作为 PDF 附件发送。

## 发票对账目的影响

一张 1,000 加 10% 税的发票：

| 账户 | 借方 | 贷方 |
|---|--:|--:|
| 应收帐款（该客户） | 1,100.00 | |
| 销售额 | | 1,000.00 |
| 应缴税款 | | 100.00 |

如果各行包含库存物品，这些货物的成本会在同一天从`Inventory on hand`转入`Inventory - cost`。参见[库存成本核算](/inventory/costing/)。

## 状态

`Status`列告诉您每张发票的情况。

| 状态 | 含义 |
|---|---|
| `Coming due` | 未付款，到期日未过 |
| `Overdue` | 未付款，到期日已过 |
| `Paid in full` | 已无应付金额 |
| `Overpaid` | 针对这张发票收到的金额超过了它的合计 |

`Balance due`显示尚未支付的金额。点击它可以查看用于这张发票的付款和贷记金额。`Days to Due Date`和`Days overdue`可帮助您按紧急程度排序。

付款的记录方法见[收取货款](/sales/getting-paid/)。

## 修改或取消发票

- **有错误，而客户尚未据此采取行动**：用`Edit`修改并更正发票。
- **客户已经收到发票**：保留发票，另开一张[贷记单据](/sales/credit-notes/)，这样您和客户的记录中会有相同的单据。
- **误建的发票**：先点`Edit`，再点`Delete`。已有付款的发票，要先修改付款才能删除。

如果发票的日期在已锁定的期间内，请参见[锁定日期](/accountants/lock-date/)。

## 非库存物品

如果您反复为同样的服务开票，请在`Settings` → `Non-inventory Items`下把它们创建一次。每个物品都有名称、默认描述、销售价格、收入账户和税务代码。在行上选择该物品就会填入所有这些内容。

非库存物品没有库存数量，也没有成本。对于您备有库存的货物，请使用[库存物品](/inventory/basics/)。

## 重复开具的发票

对于每月按相同金额开票的客户，可以在`Settings` → `Recurring Transactions`下设置定期销售发票，或者打开一张现有发票，使用`Copy to` → `New Recurring Sales Invoice`。参见[定期交易](/customize/recurring-transactions/)。

## 有用的报表

| 报表 | 显示内容 |
|---|---|
| `Aged Receivables` | 按账龄列出未付款的发票 |
| `Sales Invoice Totals by Customer` | 某一期间内您对谁的销售最多 |
| `Sales Invoice Totals by Item` | 您哪种东西卖得最多 |
| `Sales Invoice Totals by Custom Field` | 按您自己的字段（例如销售员）分组的销售 |

这三份合计报表只统计销售发票。只用收据记录、没有发票的销售不在其中，所以它们的合计可能低于您的销售账户。

`Sales Invoice Totals by Custom Field`可以按发票、发票行、客户、库存物品或非库存物品上的自定义字段分组。这能回答大多数问题：按销售员（发票上的字段）、按国家（客户上的字段）、按品牌（物品上的字段）统计销售。字段为空的销售不列入报表。参见[自定义字段](/customize/custom-fields/)。
