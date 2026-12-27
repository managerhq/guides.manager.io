---
title: "销售报价和销售订单"
navTitle: "报价和订单"
description: "发出报价，把它转为订单，再转为发票。每种单据的用途及其状态的含义。"
sourceHash: "543675053929"
---
报价和订单都在发票之前。两者都不影响您的账目：它们记录的是意向，不是销售。

| 单据 | 表示 | 影响账目 | 影响库存数量 |
|---|---|---|---|
| 销售报价 | “这要花这么多钱” | 否 | 否 |
| 销售订单 | “客户已同意购买” | 否 | 预留库存 |
| 销售发票 | “客户欠我们钱” | 是 | 是 |
| 交货单 | “货物已经交付” | 否 | 是 |

只用您需要的那几种。许多企业直接开发票。

## 单据链

每种单据都可以在其查看界面上用`Copy to`转为下一种。Manager 会复制客户和各行，并把新单据与原单据关联起来。

1. 创建报价并发出。
2. 客户接受：打开报价，`Copy to` → `New Sales Order`。
3. 您准备开票：打开订单，`Copy to` → `New Sales Invoice`。
4. 您发货：打开发票或订单，`Copy to` → `New Delivery Note`。

日期和参考编号不会被复制，因此每份单据都有自己的日期和编号。您也可以跳过某些步骤：报价可以直接复制为发票。

## 销售报价

启用`Sales Quotes`。点击`New Sales Quote`。

表单与发票类似，区别如下：

| 字段 | 含义 |
|---|---|
| `Valid for` … `Days` | 报价的有效时间。过期后，报价显示为已过期 |
| `Cancelled` | 勾选它，标记客户已拒绝或您已撤回的报价 |
| `Hide total amount` | 用于只列单价、不列总计的报价 |

除了单纯报价之外的用途：

- **给尚未成为客户的人报价**。把`Customer`留空，在`Billing address`中输入名称和地址。它们会打印在通常的位置。如果报价带来了生意，到那时再创建客户。在此之前，把报价复制为订单或发票时不会带上这个名称。
- **多个方案供选择**。每个方案单独列一行，并勾选`Hide total amount`，这样报价就不会把客户只会选其一的各个方案加在一起。
- **形式发票、方案书或价目表**。勾选`Custom title`，输入单据应使用的名称。
- **为重复订单更新价格**。打开以前的发票，`Copy to` → `New Sales Quote`。

### 报价状态

状态由 Manager 判定，不需要您设置。

| 状态 | 何时出现 |
|---|---|
| `Active` | 报价尚未结束，且在有效期内 |
| `Accepted` | 已根据它创建了销售订单或销售发票 |
| `Expired` | 有效期已过，没有订单或发票 |
| `Cancelled` | 您勾选了`Cancelled` |

报价只有通过与订单或发票的关联才会变为`Accepted`。`Copy to`会建立这种关联。如果您自己输入订单或发票，请在其`Sales Quote`字段中选择该报价。

`Active`和`Expired`的报价是等待决定的报价。请让列表如实反映情况：客户拒绝时，勾选`Cancelled`而不要删除报价，这样您可以保留当初报价的记录。

## 销售订单

启用`Sales Orders`。点击`New Sales Order`，或从报价复制。

销售订单记录客户已经作出承诺。当订单和发票之间有时间间隔时，它最有用：货物需要生产或采购，或者分批交货。

### 订单的列

| 列 | 含义 |
|---|---|
| `Order Amount` | 订单的金额 |
| `Invoice Amount` | 与它关联的发票的合计 |
| `Invoice Status` | `Uninvoiced`、`Partially Invoiced`或`Invoiced` |
| `Qty reserved` | 用于库存物品：既未开票也未交货的数量 |
| `Status` | `Pending`、`Completed`或`Cancelled` |

`Status`告诉您订单是否还需要关注：

- 只要订单上还有库存物品既未开票也未交货，就是`Pending`。
- 订单上的每个库存物品都已开票或已交货（以先发生者为准）之后，就是`Completed`。
- 如果您勾选了`Cancelled`，就是`Cancelled`。

两者之一就足够，因为从那时起 Manager 按客户而不是按订单跟踪货物。已开票但尚未交货的货物显示在`Qty to deliver`中。已交货但尚未开票的货物显示在`Qty to invoice`中。两者都是`Customers`和`Inventory Items`标签页上的列。所以`Completed`的订单仍可能有交货或发票未完成，而那里就是查找它们的地方。其中的原因，参见[为什么这样设计](/inventory/quantities/#why-it-works-this-way)。

不含库存物品的订单，在与它关联的发票合计达到`Order Amount`之后就是`Completed`。如果订单既有库存物品又有其他行，`Status`只看库存物品，所以还要查看`Invoice Status`。

订单状态不反映付款情况：付款在发票上跟踪。

对不再执行的订单，请勾选`Cancelled`。

### 订单和库存

含库存物品的销售订单会预留这些物品。该物品的`Qty reserved`增加，`Qty available`减少，这样您就能看出货架上的库存已经许给了别人。您针对订单开票或交货时，预留即被释放，货物转到`Qty to deliver`或`Qty to invoice`。参见[Manager 跟踪的各种数量](/inventory/quantities/)。

### 为订单的一部分开票

把订单复制为发票，删除或减少暂不开票的行。订单显示`Partially Invoiced`。以后对其余部分重复这一操作。每张发票都必须保留与订单的关联：即发票上的`Sales Order`字段。

`Invoice Status`比较的是金额，不是行。只要关联发票的合计达到或超过`Order Amount`，订单就是`Invoiced`。如果您最终开票的金额低于订单金额，例如价格有了变动，订单会一直是`Partially Invoiced`，直到您把订单修改得与之相符。从头输入且未与订单关联的发票完全不计入。

### 分批交货

把订单复制为交货单，只保留这次发出的货物。以后可以把每张交货单复制为发票，也可以在最后为整个订单开票。在此之前，您已交货的数量显示在该客户的`Qty to invoice`中。

## 提示

- 让报价、订单和发票各有自己的编号序列。在每个标签页的`Form Defaults`中启用`Automatic reference`。
- 想修改某份报价时：用`Clone`复制它，修改副本，并在原报价上勾选`Cancelled`。
- 报价和订单可以定期重复。参见[定期交易](/customize/recurring-transactions/)。
