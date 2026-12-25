---
title: "控制账户"
description: "资产负债表上汇总客户、供应商、银行账户及其他明细账的那些行，以及如何把它们拆分开来。"
sourceHash: "9ddcd3f29660"
---
控制账户是资产负债表上的一行，它代表着许多个单独的余额。

::: owner
资产负债表上的`Accounts receivable`告诉您，客户总共欠您 12,400。但它没有说是谁欠的。`Customers`标签页会告诉您：每个客户都有自己的余额，这些余额加起来就是 12,400。资产负债表上的那一行就是控制账户。它背后的客户清单称为明细账。
:::

## Manager 创建的控制账户

| 明细账（标签页） | 默认控制账户 | 所在位置 |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | 资产 |
| `Customers` | `Accounts receivable` | 资产 |
| `Suppliers` | `Accounts payable` | 负债 |
| `Inventory Items` | `Inventory on hand` | 资产 |
| `Fixed Assets` | `Fixed assets, at cost`和`Fixed assets, accumulated depreciation` | 资产 |
| `Intangible Assets` | `Intangible assets, at cost`和`Intangible assets, accumulated amortization` | 资产 |
| `Investments` | `Investments` | 资产 |
| `Employees` | `Employee clearing account` | 负债 |
| `Capital Accounts` | `Capital Accounts` | 所有者权益 |
| `Special Accounts` | `Special Accounts` | 资产 |

当您在相应的标签页上添加第一条记录时，对应的控制账户就会出现。

## 在交易中使用控制账户

当您在某一行上选择控制账户时，Manager 会询问您指的是哪个明细账户：

- `Accounts receivable`要求选择`Customer`，还可以选择`Invoice`。
- `Accounts payable`要求选择`Supplier`，还可以选择`Invoice`。
- `Fixed assets, at cost`要求选择`Fixed asset`。
- `Capital Accounts`要求选择资本账户。
- `Employee clearing account`要求选择`Employee`。

如果明细账户留空，Manager 无法判断应该改变谁的余额，就会把金额记入`Suspense`。

## 为什么可能需要不止一个

默认情况下，每种明细账只有一行。有时这并不够：

| 情况 | 需要创建的自定义控制账户 |
|---|---|
| 信用卡是债务，而不是资产 | 为银行账户建立一个负债类控制账户“信用卡” |
| 您希望每家银行单独显示一行 | 每家银行一个控制账户 |
| 与关联方之间的借出款和借入款，作为特殊账目管理 | 资产下的“应收贷款”和负债下的“应付贷款” |
| 车辆和机器设备分开显示 | “车辆，成本价”、“机器设备，成本价”，以及相应的累计折旧账户 |
| 原材料和产成品分开显示 | 两个库存控制账户 |
| 贸易应收款和非贸易应收款 | 两个客户控制账户 |
| 应付工资和员工借款 | 两个员工控制账户 |

## 创建自定义控制账户

1. 进入`Settings` → `Control Accounts`。
2. 选择它所对应的明细账种类。
3. 点击`New Control Account`。
4. 输入`Name`，可选填`Code`，并在`Group`中选择它在资产负债表上所属的组。点击`Create`。

## 把记录分配给它

某种明细账只要有了至少一个自定义控制账户，该明细账中每条记录的表单上就会出现`Control account`字段。

1. 用`Edit`打开记录：银行账户、客户、固定资产等等。
2. 在`Control account`中选择控制账户。
3. 点击`Update`。

该字段留空，记录就继续留在默认控制账户中。固定资产有两个字段，一个用于成本，一个用于累计折旧。

该记录的所有交易，无论过去的还是将来的，都会立即转到新的控制账户。如果已经没有任何记录使用默认控制账户，它就会从会计科目表中消失。但它仍然是默认账户：只要新建一条`Control account`字段为空的记录，它就会重新出现。

::: example 按类别列示固定资产
一家企业希望把土地和建筑物、机动车辆以及家具分别列在不同的行上，并且各自有自己的累计折旧。

1. 在`Settings` → `Control Accounts`下，为固定资产成本创建三个控制账户：“土地和建筑物”、“机动车辆”和“家具”。
2. 再为累计折旧创建三个：“土地和建筑物，累计折旧”，另外两类也照此办理。
3. 把这六个账户都放在资产负债表的同一个组里，使每个成本行与它的折旧行排在一起。
4. 在`Fixed Assets`标签页上编辑每项资产，为它选择两个控制账户。
:::

::: example 信用卡
1. `Settings` → `Control Accounts`，种类选银行账户，`New Control Account`，名称“信用卡”，组选`Liabilities`。
2. `Bank and Cash Accounts` → `New Bank or Cash Account`，名称“公司 Visa 卡”，`Control account`选“信用卡”。
3. 刷卡消费记为从“公司 Visa 卡”支出的付款。偿还信用卡欠款则记为从您的银行账户到“公司 Visa 卡”的账户间转账。

这张卡的余额现在显示在负债之下。
:::

## 不再需要时

用`Edit`打开该控制账户，勾选`Inactive`。它会从选择列表中隐藏，但保留其历史记录。只有您自己创建的控制账户才能设为未激活，内置的不行。
