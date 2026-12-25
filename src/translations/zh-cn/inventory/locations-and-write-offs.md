---
title: "地址、转移与注销"
description: "在多个地点跟踪存货，在它们之间调拨，并记录丢失、损坏或自用的存货。"
sourceHash: "83c1ffe0bb75"
---
## 库存地址

如果您把存货放在不止一个地方，例如一个仓库和一家店铺，或者两个仓库，或者一辆货车，Manager 可以跟踪每个地方的现有数量。

### 设置地址

进入`Settings` → `Inventory Locations`。系统始终有一个内置地址，即默认地址，您可以给它改名。点击`New Inventory Location`添加其他地址。每个地址有一个`Name`和一个可选的`Code`。

添加最初几个地址时，您已持有的全部存货都在默认地址。先清点什么东西在哪里，再用[库存转移](#inventory-transfers)把它们移过去。

不再使用某个地址时，编辑它并勾选`Inactive`。它会从列表中消失，历史记录仍然保留。

### 使用地址

一旦有了不止一个地址，实际移动货物的单据就会询问地点：

| 单据 | 字段 |
|---|---|
| 收货单 | `To` |
| 交货单 | `From` |
| 勾选了`Also acts as delivery note`的销售发票 | `Inventory Location` |
| 勾选了`Also acts as goods receipt`的购货发票 | `Inventory Location` |
| 含库存物品的收据、付款或费用报销 | `Inventory Location` |
| 库存注销、生产订单 | `Inventory Location` |

如果留空，则使用默认地址。

### 按地址查看数量

- 在`Inventory Items`标签页中点击物品的`Qty on hand`。
- `Reports` → `Inventory Quantity by Location`。

地址只适用于`Qty on hand`。所有权和成本是针对整个物品跟踪的：无论物品在哪里，平均成本都相同。

## 库存转移

转移把存货从一个地址移到另一个地址。它不改变您拥有的数量及其价值，也不影响您的账目。

在`Customize`中启用`Inventory Transfers`。点击`New Inventory Transfer`。

| 字段 | 填写内容 |
|---|---|
| `Date` | 货物移动的日期 |
| `Reference` | 可选 |
| `From` | 货物离开的地址 |
| `To` | 货物到达的地址 |
| 行 | `Item`、`Qty` |

`Qty on hand`在一个地址减少，在另一个地址增加。总数不变。

转移移动的是实际在那里的货物，不论它仍归您所有，还是已经开票给客户。

## 库存注销

注销用来减去因销售以外的原因而不复存在的存货：

- 损坏、过期或被盗的货物，
- 盘点中发现的短缺，
- 企业自用或作为样品送出的货物。

启用`Inventory Write-offs`。点击`New Write-off`。

| 字段 | 填写内容 |
|---|---|
| `Date` | 损失发生或被发现的日期 |
| `Reference` | 可选 |
| `Inventory Location` | 存货原来所在的地址 |
| `Description` | 原因 |
| 行 | `Inventory Item`、`Qty` |
| `Account` | 承担成本的费用账户。普通损失保留默认值即可 |
| `Tax Code` | 如果您的税务规定要求对自用货物计税 |
| `Project`、`Division` | 如果您使用它们 |

### 它的作用

`Qty on hand`和`Qty owned`减少。这些物品按当日单位成本计算的成本，从`Inventory on hand`中转出。

注销 3 件单位成本为 6.00 的物品：

| 账户 | 借方 | 贷方 |
|---|--:|--:|
| 库存注销 | 18.00 | |
| 库存存货 | | 18.00 |

### 选择其他账户

| 情况 | 账户 |
|---|---|
| 送出的样品 | 营销费用账户 |
| 办公室自用的货物 | 相应的费用账户 |
| 存货转为企业自用的设备 | `Fixed assets, at cost`，然后选择该资产 |
| 所有者拿走的货物 | `Capital Accounts` → 该所有者，作为提款 |

## 多出来的存货：盘盈入账

有时您的实际存货比账上多：盘点时发现多出几件，供应商送来的货比开票的多，或者已注销的货物又找到了。没有专门的盘盈标签页。请使用会计分录。

1. `Journal Entries` → `New Journal Entry`。
2. 勾选`Column` → `Item`和`Column` → `Qty`。
3. 在第一行选择库存物品。账户变为`Inventory on hand`。输入找到的`Qty`，并把这些数量的价值填为`Debit`。
4. 在第二行，把相同金额贷记到您用于存货调整的账户。通常选择注销所用的账户，这样盘点的盈亏就在同一处相抵。

Manager 不会替您算出价值。由您来定：

| 情况 | 采用的价值 |
|---|---|
| 盘点中发现多出的数量 | 数量 × 该物品当前的`Average cost`。平均值保持不变 |
| 以前注销的货物又找到了 | 原注销的金额，这样正好把它冲回 |
| 很久没有采购过的物品 | 数量 × 供应商当前的价格，如果您的会计规定允许 |

按平均成本 196.06 盘盈入账 2 盏灯：

| 账户 | 借方 | 贷方 |
|---|--:|--:|
| 库存存货（台灯，数量 2） | 392.12 | |
| 库存注销 | | 392.12 |

一笔会计分录可以为多个物品盘盈入账：每个物品添加一行借方，再添加一行贷方记合计。

## 存货盘点

定期盘点存货：至少在年末盘点一次。

1. 在`Inventory Items`列表中添加`Qty on hand`列，点击`Copy to clipboard`，把它粘贴到电子表格中作为盘点表。
2. 盘点。
3. 对于盘点数**低于** Manager 数字的每个物品，按差额录入注销。
4. 对于盘点数**高于** Manager 数字的每个物品，先查明原因。通常是某笔采购或收货单没有录入，或者某笔销售录入了两次。把它改正。如果找不到原因，就把多出的部分盘盈入账。参见[多出来的存货：盘盈入账](#stock-you-find-writing-on)。
5. 运行`Inventory Cost Correction`。

要一次录入很多注销行，请使用`Batch Create`。参见[列表和批量工具](/customize/lists-and-bulk-tools/)。
