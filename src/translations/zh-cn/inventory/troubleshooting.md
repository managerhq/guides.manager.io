---
title: "库存问题及解决方法"
navTitle: "库存问题"
description: "数量为负、销售成本为零、负库存清算中有余额，以及数量始终不减少。"
sourceHash: "2d39c5898243"
---
大多数库存问题出自三个原因之一：单据录入顺序不对、“也可作为”复选框，或者单位成本已经过时。本页列出各种症状及相应的解决方法。

## 现有数量始终不减少（或始终不增加）

**症状**：您已经销售了好几个月，`Qty on hand`却没有变化。`Qty to deliver`很大。

**原因**：您的销售发票没有勾选`Also acts as delivery note`，而您也没有录入交货单。采购一侧的同类情况：`Qty to receive`很大，因为购货发票没有勾选`Also acts as goods receipt`。

**解决方法**：

1. 对于今后的单据，在`Sales Invoices`和`Purchase Invoices`标签页的`Form Defaults`中勾选该复选框。
2. 对于已有的发票，在这两个标签页中使用`Batch Update`，一次为所有发票勾选该复选框。参见[列表和批量工具](/customize/lists-and-bulk-tools/)。

参见 [Manager 跟踪的各种数量](/inventory/quantities/)。

## 销售成本为零，或利润看起来过高

**症状**：`Inventory - cost`为零或低得离谱。`Inventory Profit Margin`显示的利润率接近 100%。

**原因**：物品没有单位成本，或者单位成本已经过时。

**解决方法**：运行`Inventory Cost Correction`：`Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`，然后点击`Apply Changes`。参见[库存成本核算](/inventory/costing/)。

## 库存数量或现有数量为负

**症状**：某个数量低于零，用红色显示。

**原因**：按照您的记录，您售出或交付的数量超过了购入或收到的数量。Manager 允许这种情况，因为现实中销售常常先于采购录入。常见原因：

| 原因 | 解决方法 |
|---|---|
| 采购尚未录入 | 录入它 |
| 采购的日期在销售之后 | 更正日期 |
| 采购录入到了另一个物品名下 | 编辑该采购，选择正确的物品 |
| 一笔销售录入了两次 | 删除重复的那笔 |
| 开始使用 Manager 之前就有存货 | 为该物品录入期初余额 |
| 单位不一致：按箱购入，按件售出 | 始终使用同一个单位，或者用生产订单换算 |

点击该数量，按日期顺序查看交易，找出它最初变为负数的地方。

::: note 现金销售尚未到手的货物
收据总是立即把货物从货架上减去。如果您为缺货的商品收了款，该物品就会变为负数，而`Qty to deliver`中不会出现任何内容来提醒您客户还在等货。请自行记下还欠着什么。或者把这笔销售记为不勾选`Also acts as delivery note`的销售发票，再针对该发票录入一张收据：这样货物会显示在`Qty to deliver`中，直到您把货交出。
:::

## 负库存清算中有余额

**症状**：一个名为`Negative inventory clearing`的账户在`Summary`标签页中显示有余额。

**这是什么**：当一个物品的库存数量为零或负数时，货架上没有东西可供`Inventory on hand`计价。仍挂在该物品上的成本金额改为显示在`Negative inventory clearing`中，这样`Inventory on hand`始终只显示您实际拥有的存货的价值。

那里有余额表示：这些物品的数量为零或更少，而它们的成本尚未结平。

**解决方法**：

1. 点击该余额。Manager 会列出涉及的物品。
2. 处理原因：通常是采购漏录或晚录，如上表所示。
3. 点击`Recalculate`运行`Inventory Cost Correction`。

一旦该物品重新有了存货并重新计算了成本，余额会自行清零。

如果某个您不再备货的物品还剩一小笔金额，同一屏幕上有一个`New Journal Entry`按钮。它会准备一笔分录，把选中的余额转入`Inventory - cost`。

## 库存物品标签页上的总成本与资产负债表不一致

**检查以下各项**：

- `Negative inventory clearing`：那里的金额不在`Inventory on hand`中。
- 自定义控制账户：分配到其他控制账户的物品位于资产负债表的另一行。
- 日期：该标签页显示的是今天的状况；您的资产负债表可能是另一个日期的。

`Reports` → `Inventory Value Summary`会核对每个物品的期初价值、变动和期末价值。

## 某个物品的平均成本看起来不对

点击该物品的`Total cost`或`Qty owned`，列出每一笔交易及其金额。

| 您看到的 | 含义 |
|---|---|
| 一笔采购有数量没有金额，或者有金额没有数量 | 某一行录入有误。编辑该单据 |
| 一笔外币采购的价值很奇怪 | 该发票上的汇率有误 |
| 一张购货发票的价格含税，却没有税务代码 | 税被计入了成本 |
| 日期相近的销售按相差很大的单位成本计价 | 单位成本是手动输入的，或者早该做一次更正了。运行`Inventory Cost Correction` |

## 我修改了一笔旧的采购，销售成本却没有任何变化

单位成本只在您运行`Inventory Cost Correction`时才更新。请运行它。

如果该期间已锁定，其中的单位成本不会被更改。参见[锁定日期](/accountants/lock-date/)。

## 我无法删除某个库存物品

它至少在一张单据上被使用。Manager 会列出这些单据。请改为在该物品上勾选`Inactive`：它会从列表中消失，历史记录仍然保留。
