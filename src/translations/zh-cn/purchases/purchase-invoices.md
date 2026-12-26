---
title: "购货发票"
description: "录入供应商发来的账单，让费用计入正确的日期，并让您清楚自己欠了多少钱。"
sourceHash: "508da6b0f6c5"
---
购货发票是供应商开给您、您稍后才支付的账单。它不是由您开具的，而是由供应商开具的。您把它录入 Manager，账簿上才会反映这笔费用和这笔欠款。

::: note 当场付款？您不需要录入购货发票
如果您在购买时付款，就没有欠款需要记录。请改为录入一笔付款，并在其行中选择费用账户或物品：参见[选择账户](/banking/receipts-and-payments/#choosing-the-account)。例外情况是涉及预扣税的采购，即使当场付清，也必须使用发票。
:::

通过`Customize`启用`Suppliers`和`Purchase Invoices`。

## 录入购货发票

打开`Purchase Invoices`，点击`New Purchase Invoice`。

| 字段 | 填写内容 |
|---|---|
| `Issue date` | 供应商发票上印的日期 |
| `Due date` | `Immediate`、`Net`加天数，或`By`加日期 |
| `Reference` | 供应商的发票号码 |
| `Supplier` | 发票来自哪家供应商 |
| `Purchase Quote`、`Purchase Order` | 可选的关联单据 |
| `Description` | 可选 |

明细行：

| 列 | 填写内容 |
|---|---|
| `Item` | 库存物品或非库存物品（如果您使用它们）。非库存物品也可用于采购：对于经常购买的东西，在`Settings` → `Non-inventory Items`下为其设置采购账户和价格，之后选择它就会自动填好这一行 |
| `Account` | 这笔采购的内容：费用账户，或某项资产，例如`Fixed assets, at cost` |
| `Description` | 可选的详细说明 |
| `Qty`、`Unit price` | 数量和单价 |
| `Discount` | 如果已启用折扣列 |
| `Tax Code` | 该行的税，前提是您可以申请抵扣 |
| `Project`、`Division` | 如果您使用它们 |

明细行下方的选项：

| 选项 | 作用 |
|---|---|
| `Amounts are tax inclusive` | 您输入的价格已含税 |
| `Freight-in` | 把运费及类似费用计入发票上库存物品的成本。参见[库存成本核算](/inventory/costing/)。如果运费不是由货物的供应商而是由其他人开具账单，参见[由其他方开具账单的运费](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | 如果向该供应商付款时您必须代扣税款 |
| `Also acts as goods receipt` | 用于库存物品：货物随这张发票一同到达。参见[Manager 跟踪的各种数量](/inventory/quantities/) |
| `Closed invoice` | 在需要选择发票的列表中隐藏这张发票 |

点击`Create`。

::: warning 用供应商的编号或用自己的编号，二者不可混用
`Reference`可以填写供应商的发票号码，您也可以勾选`Automatic reference`，让 Manager 为发票编号。自动编号会取已使用过的最大编号再加一，因此只要有一张供应商发票的号码是 884213，下一个自动编号就会变成 884214。请选定一种方法并始终坚持使用。
:::

如果账单与以前录入过的某张类似，打开之前的发票，点击`Clone`。如果您下过采购订单，打开订单并使用`Copy to` → `New Purchase Invoice`。参见[采购报价、采购订单和收货单](/purchases/purchase-orders/)。

::: tip 附上原件
保存之后，在查看界面上附上供应商发票的扫描件或照片。这样您随时都能找到它，您的会计师也不必开口索要就能看到。
:::

## 它对账户的影响

一张 500 的维修费账单，另加 10% 税：

| 账户 | 借方 | 贷方 |
|---|--:|--:|
| 维修保养 | 500.00 | |
| 应缴税款 | 50.00 | |
| 应付帐款（该供应商） | | 550.00 |

您支付的税款会减少您欠税务机关的金额，这就是它记入`Tax payable`借方的原因。

如果某一行有库存物品，金额会记入`Inventory on hand`而不是费用。货物售出时，它才成为费用。

## 账户应该选什么

| 账单的内容 | 账户 |
|---|---|
| 日常运营成本：租金、电费、电话费、维修费 | 相应的费用账户 |
| 作为库存跟踪的转售商品 | 在明细行上选择库存物品 |
| 设备、车辆、家具 | `Fixed assets, at cost`，然后选择资产。请先在`Fixed Assets`标签页上创建该资产 |
| 将要转收给客户的款项 | `Billable expenses`，然后选择客户。参见[计费时间和可结算费用](/sales/billable-time/) |
| 涵盖未来若干个月的成本，例如年度保险费 | “预付费用”资产账户，再用[会计分录](/accountants/journal-entries/)逐月转出 |

## 状态

与销售发票相同，只是从您这一方来看：

| 状态 | 含义 |
|---|---|
| `Coming due` | 未付款，尚未到期 |
| `Overdue` | 未付款，已过到期日 |
| `Paid in full` | 没有剩余款项需要支付 |
| `Overpaid` | 您支付的金额超过了发票总额 |

付款的操作见[向供应商付款](/purchases/paying-suppliers/)。

### 显示为“多缴”的发票

发票上的`Overpaid`表示冲抵到它上面的金额超过了它的总额。点击该发票的`Balance due`，可以查看应用到它上面的每一笔交易。原因通常是以下之一：

| 原因 | 解决办法 |
|---|---|
| 付款金额输错了 | 编辑这笔付款 |
| 付款应用到了错误的发票上 | 编辑这笔付款并选择正确的发票 |
| 您确实多付了 | 编辑这笔付款并将其拆成两行：一行为发票总额，并选择该发票；另一行为多付的部分，`Invoice`保留为`Automatic`。多付的部分会按到期日从早到晚用于该供应商的其他未付发票，或者作为贷项留待下一张发票使用 |
| 发票付清之后才收到借记单据 | 要么取得退款，并针对该发票记录这张收据；要么编辑借记单据，清空其`Purchase Invoice`字段，让贷项留待下一张发票使用 |

请告诉供应商您想要哪一种：退款，还是把贷项保留在您的账户上。

## 当您的合计与供应商的相差一分钱时

Manager 逐行计算折扣和税，并对每一行分别四舍五入。有些供应商则先把各行相加，再一次性计算折扣或税。这两种方法的结果可能相差一两分钱。

::: example
两行金额分别为 11.55 和 24.59，折扣为 3%。

- 逐行计算：11.20 + 23.85 = **35.05**
- 按合计计算：36.14 × 0.97 = 35.0558，四舍五入为 **35.06**
:::

您的发票必须与供应商的一致，否则对方的对账单和您的`Accounts payable`永远对不上。这种情况下不要使用百分比折扣。可以采用以下任一做法：

- 在`Unit price`中输入折后价格，并把差的那一分钱加到其中一个价格上；或者
- 把`Discount`列切换为`Exact amount`，输入合计等于供应商数字的折扣金额。

这一分钱加在哪一行上都无所谓。

如果差异来自税，请勾选`Amounts are tax inclusive`，并输入供应商发票上的含税价格。

## 重复发生的账单

租金、订阅费和租赁费可以在`Settings` → `Recurring Transactions`下设置为定期购货发票。参见[定期交易](/customize/recurring-transactions/)。

## 快速录入大量账单

`Purchase Invoices`标签页上的`Batch Create`可以让您粘贴电子表格中的行。参见[列表和批量工具](/customize/lists-and-bulk-tools/)。
