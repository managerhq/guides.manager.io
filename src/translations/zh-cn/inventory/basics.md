---
title: "库存基础"
description: "什么是库存物品，如何创建，以及购入和售出时会发生什么。"
sourceHash: "8b1343ea0c40"
---
库存物品是您购入或自制、存放并出售的实物。Manager 记录它的两件事：您有**多少**，以及它们**花了您多少钱**。

需要了解数量或每种产品的利润时，请使用库存物品。如果您只销售服务，或者买来的货物马上就用掉，则不需要库存物品。对于反复开票的服务和收费，请使用非库存物品：参见[销售发票](/sales/sales-invoices/)。

## 一段话讲清原理

购入存货不是费用。它只是把钱换成了货物，这些货物记在资产负债表的`Inventory on hand`中。售出物品时会发生两件事：售价是收入（`Inventory - sales`），该物品的成本则从`Inventory on hand`转为费用（`Inventory - cost`）。两者之差就是这笔销售的毛利。

## 创建物品

在`Customize`中启用`Inventory Items`。打开它，点击`New Inventory Item`。

| 字段 | 作用 |
|---|---|
| `Item code` | 可选。存货编码或 SKU。显示为“代码 - 名称”。不要填序列号，否则每一件都会变成一个单独的物品 |
| `Item name` | 物品在单据上显示的名称 |
| `Unit Name` | 可选：个、箱、千克、米。打印在数量之后。一个物品只有一个单位，因此购入、售出和盘点都要用这个单位 |
| `Valuation method` | 一个标签，用来记录您采用的方法。Manager 如何计算成本，参见[库存成本核算](/inventory/costing/) |
| `Division` | 如果您使用部门 |
| `Control account` | 如果您为库存创建了自定义控制账户 |
| `Reorder point` | 勾选后可设置`Qty desired`，即您希望保持的库存水平。Manager 随后会告诉您需要订购多少 |
| `Custom income account` | 勾选后，该物品的销售将记入`Inventory - sales`以外的账户 |
| `Custom expense account` | 勾选后，该物品的销售成本将记入`Inventory - cost`以外的账户 |
| `Autofill` → `Line description` | 选择该物品时填入行中的文字 |
| `Autofill` → `Purchases` → `Unit price` | 您通常的进货价 |
| `Autofill` → `Sales` → `Unit price` | 您通常的售价 |
| `Autofill` → `Tax Code` | 填入行中的税务代码 |
| `Hide item name on printed documents` | 只打印代码 |
| `Inactive` | 隐藏您不再销售的物品 |

以后修改物品的自动填充价格或文字，只影响新单据。已经录入的单据保持原有数字。

新物品没有数量。对于您已经持有的存货，请录入期初余额：参见[期初余额](/accountants/starting-balances/)。

添加第一个物品时，会计科目表中会出现四个账户：

| 账户 | 类别 | 内容 |
|---|---|---|
| `Inventory on hand` | 资产 | 您拥有的存货的成本 |
| `Inventory - sales` | 收入 | 库存物品的销售 |
| `Inventory - cost` | 费用 | 已售物品的成本 |
| `Negative inventory clearing` | 资产 | 通常为空。参见[库存问题](/inventory/troubleshooting/) |

## 购入存货

在购货发票的行中选择该物品（如果当场付款，则在付款的行中选择）。输入数量和您支付的价格。

以 5.00 的单价购入 10 件：

| 账户 | 借方 | 贷方 |
|---|--:|--:|
| 库存存货 | 50.00 | |
| 应付帐款 | | 50.00 |

此时还没有费用。

## 售出存货

在销售发票的行中选择该物品（现金销售则在收据的行中选择）。输入数量和售价。

以 12.00 的单价售出 4 件，每件成本 5.00：

| 账户 | 借方 | 贷方 |
|---|--:|--:|
| 应收帐款 | 48.00 | |
| 库存-销售 | | 48.00 |
| 库存-成本 | 20.00 | |
| 库存存货 | | 20.00 |

毛利：28.00。后两行不需要您录入。Manager 会按销售当日该物品的单位成本自动添加。

::: warning 要让这一切正常运作，您必须做两件事
**1. 告诉 Manager 货物实际何时到达、何时离开**。发票改变的是货物归谁所有。它不会让货物上架或下架，除非您勾选`Also acts as goods receipt`（购货发票）或`Also acts as delivery note`（销售发票），或者另行录入收货单和交货单。参见 [Manager 跟踪的各种数量](/inventory/quantities/)。

**2. 保持单位成本为最新**。销售成本取自物品的单位成本，而单位成本要在您运行`Inventory Cost Correction`时才会更新。如果物品没有单位成本，它的销售将按零成本入账。参见[库存成本核算](/inventory/costing/)。
:::

## 退货与换货

客户退回已开票的货物，用[贷记单据](/sales/credit-notes/)记录。您把货物退给已向您开票的供应商，用[借记单据](/purchases/debit-notes/)记录。

如果货物是当场付款的，不涉及发票，可以用一张单据记录换货。每个物品各占一行，被退回的物品输入**负数**数量。

| 谁 | 单据 | 正数数量 | 负数数量 |
|---|---|---|---|
| 客户换货 | 收据 | 客户拿走的物品 | 客户退回的物品 |
| 您向供应商换货 | 付款 | 您拿到的物品 | 您退回的物品 |

退回物品的价格和税务代码要与原来的销售或采购相同。合计就是差价。合计为负数表示钱往相反方向走：在收据上，就是您向客户退款。

::: example
一位客户用现金 195 买了一盏灯，后来把灯退回，换走一套标价 87 的灯具套装。录入一张有两行的收据：灯具套装，数量 1，价格 87；灯，数量 −1，价格 195。合计为 −108，即您退还的金额。灯增加一盏，灯具套装减少一套。
:::

对客户用收据，对供应商用付款，不要反过来。收据把各行视为销售，因此退回的物品会冲回收入和销售成本。付款把各行视为采购，因此退回的物品会按您输入的价格从`Inventory on hand`中转出。

## 看懂库存物品标签页

列表开头是这几列：

| 列 | 含义 |
|---|---|
| `Item name` | |
| `Qty owned` | 您拥有多少 |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | 您拥有的存货花了您多少钱。这一列的合计就是您的`Inventory on hand` |

还有很多数量列。用`Edit columns`添加。它们都在 [Manager 跟踪的各种数量](/inventory/quantities/)中有说明。

点击任何数字，都可以查看其背后的交易。

## 一套简单可行的设置

适用于不需要交货单和收货单的小店铺或贸易商：

1. 启用`Inventory Items`、`Suppliers`、`Purchase Invoices`，如果您赊销，再启用`Customers`和`Sales Invoices`。
2. 在购货发票的`Form Defaults`中勾选`Also acts as goods receipt`。在销售发票的`Form Defaults`中勾选`Also acts as delivery note`。
3. 创建物品并填写售价。
4. 采购和销售发生时随即录入。
5. 每月一次，或在查看利润之前，运行`Inventory Cost Correction`。
6. 不时盘点存货，并把差额注销。参见[地址、转移与注销](/inventory/locations-and-write-offs/)。

## 报表

| 报表 | 显示内容 |
|---|---|
| `Inventory Value Summary` | 每个物品在一段期间内的期初价值、采购、生产、调整、销售成本和期末价值 |
| `Inventory Quantity Summary` | 同上，按数量显示 |
| `Inventory Profit Margin` | 每个物品的销售额、销售成本、利润和利润率 |
| `Inventory Price List` | 您的售价 |
| `Inventory Quantity by Location` | 每个地址的现有数量 |
