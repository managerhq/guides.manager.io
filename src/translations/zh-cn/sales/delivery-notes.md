---
title: "交货单"
description: "把货物离开您的场所与开具发票分开记录。"
sourceHash: "e7ca13e9f2eb"
---
交货单列出交给客户的货物。上面有数量，没有价格。它随货同行，由客户签收。

在 Manager 中，交货单只改变库存数量，从不影响您的账目。

## 我需要交货单吗？

| 您的情况 | 是否使用交货单 |
|---|---|
| 您销售的是服务 | 不需要 |
| 开票时货物即发出，或时间相差无几 | 不需要。改为在发票上勾选`Also acts as delivery note` |
| 您在开票之前或之后发货，并且需要知道还有哪些货物待交付 | 需要 |
| 您有多个仓库，需要记录货物从哪一个仓库发出 | 需要 |

::: warning 销售库存物品时，二者必选其一
在 Manager 中，库存物品的发票本身不会把货物从您的货架上减掉。它记录的是您欠客户货物（`Qty to deliver`）。只有在您录入交货单，或者发票勾选了`Also acts as delivery note`时，货物才会从`Qty on hand`中减去。

如果两样都不做，`Qty on hand`永远不会减少。如果您不想使用交货单，请在销售发票的`Form Defaults`中勾选`Also acts as delivery note`，这样每张新发票都会默认勾选。
:::

## 创建交货单

启用`Delivery Notes`。通常的做法是从发票或销售订单开始：打开它，`Copy to` → `New Delivery Note`。

| 字段 | 填写内容 |
|---|---|
| `Delivery date` | 货物发出的时间 |
| `Reference` | 交货单编号 |
| `From` | 货物发出的库存地址 |
| `To` | 客户 |
| `Order number`、`Invoice number` | 与销售订单和销售发票的关联 |
| `Delivery address` | 取自客户记录 |
| 行 | `Item`、`Description`、`Qty` |

关于这张表单需要了解的几点：

- 只有客户记录中有`Delivery address`时，`Delivery address`才会自动填入。Manager 不会改用账单寄送地址，所以该字段为空时请手工输入地址。
- 一张交货单只能从一个库存地址发货。从两个地址发出的货物需要两张交货单。
- Manager 正是靠与销售订单的关联来释放订单的`Qty reserved`并确定它的`Status`。`Copy to`会替您填好这些关联。如果您从头输入交货单，请自行选择订单和发票。
- `Custom title`可以给单据改名，例如改为“装箱单”。
- 客户退回的货物：录入一张`Qty`为负数的交货单，与[贷记单据](/sales/credit-notes/)配套，除非贷记单据已勾选`Also acts as delivery note`。

## 它的作用

对交货单上的每个库存物品：

- `Qty on hand`减少。
- 如果已经为这些货物向客户开票，`Qty to deliver`减少。
- 如果还没有，`Qty to invoice`增加。等您向客户开票时它再减少。

`Qty owned`不变：所有权随发票转移给客户，而不是随交货转移。[Manager 跟踪的各种数量](/inventory/quantities/)中有一个可以动手操作的示例对此作了说明。

## 查看还有哪些货物待交付

- `Customers`标签页的`Qty to deliver`列：点击数字查看物品。
- `Inventory Items`标签页的`Qty to deliver`列：点击数字查看客户。
- `Sales Orders`标签页的`Qty reserved`列：订单上既未开票也未交货的货物。

## 查看还有哪些货物待开票

先交货后开票的货物很容易被忘记。Manager 让它们始终看得见：

- `Customers`标签页的`Qty to invoice`列：点击数字查看物品。
- `Inventory Items`标签页的`Qty to invoice`列：点击数字查看客户。
