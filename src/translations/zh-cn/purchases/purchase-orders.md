---
title: "采购报价、采购订单和收货单"
description: "向供应商询价、下订单，并在发票之外单独记录货物的到达。"
navTitle: "订单和收货单"
sourceHash: "5aa6aea78fda"
---
这三种单据围绕着购货发票。它们都不会影响您的账户。

| 单据 | 表达的意思 | 影响账户 | 影响库存数量 |
|---|---|---|---|
| 采购报价 | “这要多少钱？”或“这是供应商给出的报价” | 否 | 否 |
| 采购订单 | “我们要订购这些” | 否 | `Qty on order` |
| 购货发票 | “我们欠供应商钱” | 是 | 是 |
| 收货单 | “货物已到达” | 否 | 是 |

只用您需要的那些。直接在柜台现买现付的企业一种都不需要。

## 单据链

每种单据都可以用`Copy to`复制为下一种：

1. 采购报价 → `New Purchase Order`
2. 采购订单 → `New Goods Receipt`（货物到达时）
3. 采购订单 → `New Purchase Invoice`（账单到达时）

新单据会与它的来源单据关联起来。

`Copy to`还可以从销售跨到采购。如果您只在客户下单之后才进货，请打开销售报价、销售订单或销售发票，使用`Copy to` → `New Purchase Order`。各明细行会带过来，供应商由您选择。如果这些明细行来自多家供应商，请为每家供应商各复制一次，并删除与其无关的行。

## 采购报价

启用`Purchase Quotes`。用它来记录供应商的报价，或发出询价。

勾选`Request for quotation`，可以生成一份只列出所需物品而不带价格的单据，用来发给供应商。

供应商答复后，您可以编辑这份询价单，取消勾选`Request for quotation`并填入对方的价格；也可以让询价单保持原样，把对方的报价录入为第二张采购报价。第二种做法可以把两者都记录在案。

| 状态 | 何时出现 |
|---|---|
| `Active` | 未结 |
| `Accepted` | 已据此创建了采购订单或购货发票 |
| `Cancelled` | 您勾选了`Cancelled` |

## 采购订单

启用`Purchase Orders`。点击`New Purchase Order`，输入供应商和明细行，然后用`Email`、`PDF` 或`Print`发给供应商。

| 列 | 含义 |
|---|---|
| `Order Amount` | 订单的金额 |
| `Invoice Amount` | 与之关联的购货发票的合计 |
| `Invoice Status` | `Uninvoiced`、`Partially Invoiced`或`Invoiced` |
| `Qty on order` | 用于库存物品：既未开票也未收货的数量 |
| `Status` | `Pending`、`Completed`或`Cancelled` |

库存物品的采购订单会增加这些物品的`Qty on order`，让您知道已有货物在途，以免误操作重复订货。

`Status`告诉您订单是否还需要关注：

- 只要订单上还有库存物品既未开票也未收货，就是`Pending`。
- 订单上的每个库存物品都已开票或已收货（以先发生者为准）之后，就是`Completed`。
- 如果您勾选了`Cancelled`，就是`Cancelled`。

两者之一就足够，因为从那时起 Manager 按供应商而不是按订单跟踪货物。已开票但尚未收到的货物显示在`Qty to receive`中。已收到但尚未开票的货物显示在`Qty awaiting invoice`中。两者都是`Suppliers`和`Inventory Items`标签页上的列。所以`Completed`的订单仍可能有货物或发票未到，而那里就是查找它们的地方。其中的原因，参见[为什么这样设计](/inventory/quantities/#why-it-works-this-way)。

不含库存物品的订单，在与它关联的发票合计达到`Order Amount`之后就是`Completed`。如果订单既有库存物品又有其他明细行，`Status`只看库存物品，所以还要查看`Invoice Status`。

采购订单的明细行可以带有`Project`。[项目](/accountants/divisions-and-projects/)标签页会把未开票的采购订单显示为已承诺成本。

对于不会再履行的订单，请勾选`Cancelled`。

## 收货单

收货单记录货物已经实际到达。它只有数量，没有价格。

### 我需要收货单吗？

| 您的情况 | 是否使用收货单？ |
|---|---|
| 您不持有库存 | 否 |
| 货物和发票同时到达，或者相差无几 | 否。在购货发票上勾选`Also acts as goods receipt` |
| 货物在发票之前或之后到达，而您需要知道哪些货还没到 | 是 |
| 您有多个库存地址，需要记录货物放到了哪里 | 是 |

::: warning 如果您购买库存物品，请在两种做法中选择一种
库存物品的购货发票会让货物在 Manager 中归您所有，但不会把它们放上您的货架。在录入收货单之前，或者在发票勾选`Also acts as goods receipt`之前，它们会一直停留在`Qty to receive`中。

如果您不想使用收货单，请在购货发票的`Form Defaults`中勾选`Also acts as goods receipt`。
:::

### 创建收货单

启用`Goods Receipts`。从采购订单或发票复制，或者点击`New Goods Receipt`。

| 字段 | 填写内容 |
|---|---|
| `Date` | 货物到达的时间 |
| `Reference` | 您自己的编号，或供应商的送货单号 |
| `From` | 供应商 |
| `To` | 货物存入的库存地址 |
| 订单和发票关联 | 采购订单和购货发票 |
| 明细行 | `Item`、`Qty` |

它会增加`Qty on hand`。如果供应商已经为这些货物开具发票，它会减少`Qty to receive`。如果没有，它会增加`Qty awaiting invoice`，等您录入购货发票时这个数量再减少。参见[Manager 跟踪的各种数量](/inventory/quantities/)。

## 到货不足

订购了 100 件，供应商只发来 80 件。

1. 录入 80 件的收货单。`Qty on hand`增加 80，`Qty awaiting invoice`显示 80，直到录入发票。
2. 如果对方按全部 100 件开具发票，`Qty to receive`会显示 20，直到其余货物到达。
3. 如果对方只按 80 件开具发票，订单会显示`Partially Invoiced`，`Qty on order`显示 20。
