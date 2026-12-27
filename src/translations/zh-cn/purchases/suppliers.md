---
title: "供应商"
description: "添加您赊购的往来企业，并跟踪您欠每一家多少钱。"
sourceHash: "d66bb6988759"
---
在 Manager 中，供应商是指给您开具发票、而您稍后才付款的一方。当场付清的东西不需要建立供应商记录：记录一笔[付款](/banking/receipts-and-payments/)并输入名称即可。

通过`Customize`启用`Suppliers`标签页。

## 添加供应商

打开`Suppliers`，点击`New Supplier`，填写表单，然后点击`Create`。

| 字段 | 作用 |
|---|---|
| `Name` | 供应商的名称 |
| `Code` | 可选。您可以输入它来代替名称 |
| `Credit limit` | 供应商允许您欠款的最高金额。Manager 会显示还剩多少额度 |
| `Currency` | 如果您有外币，则会显示。该供应商的订单、发票和借记单据随后都使用这种货币 |
| `Address` | 打印在采购订单上 |
| `Email` | 用电子邮件发送采购订单时使用 |
| `Division` | 如果您使用部门，则会显示 |
| `Control account` | 如果您为供应商创建了自定义控制账户，则会显示 |
| `Inactive` | 在列表中隐藏该供应商 |

有交易的供应商不能删除，否则这些交易就会失去所属的供应商。请改为勾选`Inactive`。未激活的供应商以淡色显示在`Suppliers`列表的底部，您可以在那里编辑它们并重新取消勾选。

`Code`的用处不只是加快录入：它可以区分两家同名的供应商，或者区分同一家公司中被您设置为不同供应商的两个订货部门。要记录供应商的其他信息，例如联系人，请添加[自定义字段](/customize/custom-fields/)。

## 读懂列表

| 列 | 含义 |
|---|---|
| `Accounts payable` | 您目前欠该供应商的金额，以对方的货币表示。点击可查看交易 |
| `Status` | 余额为零时为`Paid`，您欠对方时为`Unpaid`，对方欠您时为`Overpaid` |
| `Available credit` | `Credit limit`减去`Accounts payable` |
| `Qty to receive` | 供应商已开具发票但尚未到达的货物 |
| `Qty awaiting invoice` | 已经到达但供应商尚未开具发票的货物 |
| `Withholding tax payable` | 您从付给该供应商的款项中代扣、但尚未上缴税务机关的税款 |
| `Purchase Invoices`、`Purchase Orders`、`Purchase Quotes`、`Debit Notes`、`Goods Receipts`、`Payments` | 每种单据各有多少张。点击可查看 |

`Accounts payable`列的合计就是资产负债表上`Accounts payable`一行的金额。

## 对账单和账龄

| 报表 | 显示内容 |
|---|---|
| `Aged Payables` | 按逾期时间长短列出的未付供应商发票。用它来安排付款 |
| `Supplier Summary` | 某一期间内每家供应商的期初余额、开票金额、已付金额和期末余额 |
| `Supplier Statements (Unpaid Invoices)` | 某一家供应商的未付发票 |
| `Supplier Statements (Transactions)` | 某一期间内与某一家供应商的全部往来，用于同对方发给您的对账单核对 |

供应商对账单是供您自己使用的，很少发给供应商。

在`Supplier Statements (Transactions)`上，借方和贷方是从您的欠款的角度来看的：发票是贷方，因为它增加了欠款；付款是借方。

只有经过`Accounts payable`的金额才会出现在对账单上。用一笔直接记入费用账户的普通付款支付的账单不会出现，即使您选择了该供应商作为`Payee`。

## 完全不需要供应商的情况

如果您每张账单都是一到就付，可以不用`Suppliers`和`Purchase Invoices`，把每张账单记录为一笔记入费用账户的付款。这样您就看不到自己欠了多少钱，因为您从来不会长时间欠款。

两种做法可以混用：对给您赊账的供应商使用发票，对商店、水电燃气等公用事业费以及任何刷卡购买的东西使用普通付款。请记住，普通付款不会动用您存放在供应商那里的定金或贷项，也不会进入该供应商的往来记录。要做到这些，请录入购货发票再付款。

以下情况请使用供应商和购货发票：

- 您在收到账单一段时间之后才付款；
- 您希望费用计入其所属的月份，而不是付款的月份；
- 您赊购库存；或者
- 您需要一份欠款清单。
