---
title: "自定义字段"
description: "在表单中添加您自己的字段：发票上的采购订单号、客户的税号、明细行上的序列号。"
sourceHash: "5227818c96b7"
---
Manager 的表单包含了每家企业都需要的字段。自定义字段则让您添加只有自己企业才需要的字段。

例如：

- 销售发票上的“采购订单号”
- 客户和供应商的“税号”
- 销售发票上的“销售员”下拉列表，用于按人员统计销售额
- 发票每一行上的“序列号”
- 固定资产的“保修到期日”
- 库存物品的产品照片

## 创建自定义字段

转到`Settings` → `Custom Fields`。字段按种类分组：

| 种类 | 存放内容 | 示例 |
|---|---|---|
| `Text Custom Fields` | 单行文本、一段文字，或从下拉列表中选择的一项 | 采购订单号、备注、销售员 |
| `Number Custom Fields` | 数字 | 重量、工时 |
| `Date Custom Fields` | 日期 | 保修到期日 |
| `Checkbox Custom Fields` | 是或否 | “已收到签字合同” |
| `Multiple Value Custom Fields` | 从列表中选择的多项 | 标签 |
| `Image Custom Fields` | 图片 | 产品照片、签名 |

打开所需的种类，然后点击`New Custom Field`。

| 设置 | 作用 |
|---|---|
| `Name` | 表单上显示的字段名 |
| `Placement` | 字段出现在哪些表单上。一个字段可以放在多个表单上：例如“税号”字段同时放在客户和供应商上 |
| `Position` | 一个数字。数字较小的字段排在前面 |
| `Description` | 显示在字段下方的帮助文字 |
| `Show custom field on printed documents` | 在单据上打印该字段 |
| `Show at the top of printed documents` | 将其打印在靠近顶部的位置，而不是底部 |
| `Exclude from copying or cloning` | 克隆单据或将其复制为其他类型时，不带入该字段的值 |
| `Inactive` | 隐藏该字段，但不会丢失已输入的值 |

文本字段还可以选择类型（单行、段落、下拉列表）；如果是下拉列表，还要填写选项，每行一个。

## 字段可以放在哪里

可以放在企业详细信息上；放在银行账户、客户、供应商、员工、库存物品、非库存物品、固定资产和无形资产、资本账户和特殊账目、税务代码以及文件夹上；还可以放在几乎所有种类的单据上。

对于销售报价、销售订单、销售发票、贷记单据、交货单、借记单据、收货单和库存转移，字段既可以放在整张单据上，也可以放在**每一行**上。

## 自定义字段的用途

| 用途 | 方法 |
|---|---|
| 在列表中显示为一列 | 标签页上的`Edit columns` |
| 按它搜索 | `Search`框会搜索其中的内容 |
| 按它筛选和汇总 | 使用[高级查询](/reports/custom-reports/) |
| 打印在单据上 | 勾选`Show custom field on printed documents`，或把它放进[页脚或主题](/customize/themes-and-footers/) |
| 设置默认值 | 标签页上的`Form Defaults` |
| 按它统计销售额 | `Reports` → `Sales Invoice Totals by Custom Field` |
| 一次为多条记录填写 | `Batch Update`：参见[列表和批量工具](/customize/lists-and-bulk-tools/) |

## 客户的自定义字段会带到其单据上

客户上的字段（例如客户的税号）可以通过页脚或主题打印在该客户的发票上，因此只需输入一次。

## 明细行上的数字字段

放在明细行上的数字自定义字段，会在打印单据的该列底部显示合计。如果合计没有意义（例如“宽度”字段），请在该字段上勾选`Hide total amount`。

## 用自定义字段、项目、部门还是账户？

| 您想要 | 使用 |
|---|---|
| 记录额外信息，或许还要按它筛选 | 自定义字段 |
| 查看某项工作的利润 | [项目](/accountants/divisions-and-projects/) |
| 查看某个分支机构的损益表和资产负债表 | [部门](/accountants/divisions-and-projects/) |
| 在财务报表上看到一个合计数 | 账户 |

## 较早创建的企业

很久以前创建的企业，其字段可能位于`Settings` → `Obsolete Features` → `Classic Custom Fields`下。新字段应在`Custom Fields`下创建。
