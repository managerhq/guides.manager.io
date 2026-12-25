---
title: "银行规则"
description: "让 Manager 学会根据交易描述中的字词，替您对导入的银行交易进行分类。"
sourceHash: "aab639849be3"
---
一条银行规则的意思是：“当导入的交易是这个样子时，就这样分类”。积累几个月的规则之后，每次导入的大部分交易都能自动分类。

规则只适用于导入的、尚未分类的交易。它们绝不会改动您手工录入或已经分类的交易。

## 创建规则

最简单的方法是从未分类列表中创建：在没有匹配规则的交易旁边，使用按钮创建规则。Manager 会替您填好描述。

您也可以前往`Settings` → `Bank Rules`。那里有两个列表：`Receipt Rules`用于收据，`Payment Rules`用于付款。点击`New Receipt Rule`或`New Payment Rule`。

### 条件

所有条件都成立，规则才算匹配。

| 条件 | 含义 |
|---|---|
| `If bank account is:` | 规则只适用于该账户。留空则适用于任何账户 |
| `... and amount is` | `Any amount`、`Exactly`、`More than`或`Less than`某个数字 |
| `... and description contains` | 一个或多个字词或短语。交易的描述必须包含其中每一个。不区分大小写 |

规则至少需要一个描述字词。没有描述字词的规则永远不会匹配。

### 结果

| 字段 | 含义 |
|---|---|
| `Paid by`或`Payee` | 要填在交易上的客户、供应商或其他名称 |
| 行 | 一行或多行，每行有一个`Account`或`Item`，还可以有`Description`、`Tax Code`和`Division` |

要拆分一笔交易，请添加多行。每一行要么填`Exact amount`，要么填`Percentage`。百分比针对的是扣除定额之后的余额。

## 示例

**付给房东的租金**

- 描述包含：`ACME PROPERTY`
- 行：账户`Rent`

**银行手续费，金额总是很小**

- 描述包含：`FEE`
- 金额：`Less than` 50
- 行：账户`Bank charges`

**有 30% 属于私人用途的电话费**

- 描述包含：`TELCO MOBILE`
- 第 1 行：账户 `Telephone`，`Percentage` 70
- 第 2 行：账户`Capital Accounts` → 所有者 → 提款，`Percentage` 30

**通过转账付款的老客户**

- 描述包含：`BLUE HARBOUR CAFE`
- 付款人：客户 Blue Harbour Café
- 行：账户`Accounts receivable` → Blue Harbour Café

随后 Manager 会把这笔钱用于该客户最早的未付发票。参见[收取货款](/sales/getting-paid/)。

## 多条规则同时匹配时

Manager 采用最具体的那一条：描述字词总长度最长的规则。因此，针对 `FUEL STATION MAIN ST` 的规则优先于针对 `FUEL` 的规则。

## 应用规则

1. 在`Bank and Cash Accounts`上，点击`Uncategorized Receipts`或`Uncategorized Payments`下的数字。
2. 有匹配规则的行会显示建议的账户。
3. 如果因为规则有误而导致建议不对，请点击该行的`Edit Bank Rule`并修正规则。
4. 勾选您认可的行，或全部勾选。
5. 点击`Batch Update`。

您用`Edit`手工分类的交易会立即从列表中消失，因此您勾选的通常只是规则匹配到的交易。

## 写好规则的技巧

- **使用最短且唯一的文字**。银行的描述中常常含有会变化的日期和参考号。应匹配 `NETFLIX`，而不是 `NETFLIX.COM 0412 REF 88213`。
- **用金额条件来区分**同一收款人的两种款项，例如月度订阅和年度订阅。
- **把名称写进规则**。导入的交易不带客户或供应商。规则是填写`Paid by`或`Payee`最简便的方法。
- **一次性交易不要建规则**。不会再出现的交易，用`Edit`分类比建一条再也用不上的规则更快。
- **应用之前先检查建议**。匹配 `SHELL` 的规则也会匹配“SHELLEY CONSULTING”。
- **及时清理**。对于不再往来的供应商，把相应规则标记为未激活。
