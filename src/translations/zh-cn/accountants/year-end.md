---
title: "年终与留存收益"
description: "Manager 没有结账分录。留存收益是如何运作的，会计年度结束时该做什么，以及一份核对清单。"
navTitle: "年终"
sourceHash: "44fa56712d7b"
---
在许多会计系统中，您需要“结账”：通过一道程序把当年的利润转入留存收益，并把收入和费用账户清零。Manager 没有这样的程序，因为它不需要。

## 工作原理

记入收入或费用账户的每一笔金额，都在同一时刻计入资产负债表上的`Retained earnings`。

因此：

- **资产负债表始终包含截至当日的利润**。在任何日期，`Retained earnings`都等于截至该日记录过的全部损益，加上直接记入`Retained earnings`的金额。
- **损益表只是把一段日期范围内的金额加总**。日期范围为 1 月 1 日至 12 月 31 日时，它显示的就是那一年。新的一年从零开始，是因为您要求的是不同的日期。

::: owner
想象一辆汽车。总里程表显示的是这辆车行驶过的全部公里数：这就是留存收益。小计里程表显示的是从您上次选择重新计数以来的公里数：这就是损益表。开始新的一年，就是按下小计里程表的按钮。总里程表不受任何影响。
:::

在`Summary`标签页上，右侧的`Net profit (loss)` 已经包含在左侧的`Retained earnings`之中。

## 在 Manager 中“结转到下一年”意味着什么

只有一件事：更改您查看的日期。

1. 在`Summary`标签页上点击`Edit`。
2. 勾选`Show balances for specified period`。
3. 把`From`设为新会计年度的第一天。
4. 点击`Update`。

对于报表，可以创建一份新的报表，或者复制去年的报表并更改日期。

## 把当年利润与以前年度分开来看

资产负债表只显示一个`Retained earnings`数字。要了解它的构成，请使用`Reports` → `Statement of Changes in Equity`。对于留存收益，它显示期初余额、本期利润或亏损、其他变动以及期末余额。

## 把利润转给所有者

利润如何处理取决于企业的类型。这些都不是自动进行的。

| 企业 | 通常的做法 | 方法 |
|---|---|---|
| 个体经营者 | 利润归所有者。许多人把它留在`Retained earnings`中；有些人把它转入所有者的资本账户 | 会计分录：借记`Retained earnings`，贷记`Capital Accounts` → 所有者 |
| 合伙企业 | 利润按协议在合伙人之间分配 | 会计分录：借记`Retained earnings`，贷记每位合伙人的资本账户 |
| 公司 | 在宣告分派股利之前，利润留在`Retained earnings`中 | 会计分录：借记`Retained earnings`，贷记“应付股利”账户 |

实例见[会计分录](/accountants/journal-entries/)。

## 个体经营者的简化设置

如果您是唯一的所有者，全部利润都是您的，`Retained earnings`中的一切也都是您的。这样您就可以完全不用资本账户和年终结转。

1. 进入`Settings` → `Chart of Accounts`，点击`Retained earnings`旁边的`Edit`并给它改名，例如改为“所有者权益”。
2. 您向企业投入资金时，把收据记入该账户。您从企业取出资金时，把付款记入该账户。
3. 给这些行填写统一的描述，例如“提款”和“投入资金”。

这样资产负债表上就只有一行权益。要查看您今年提取了多少，请创建一份当年的`Statement of Changes in Equity`：该账户的变动按描述汇总，所以描述为“提款”的所有行会合并为一个数字，显示在当年利润旁边。

这只适合只有一位所有者的企业。有合伙人或股东时，您需要知道每个人的份额，而这正是[资本账户](/assets/capital-accounts/)的用途。

## 年终核对清单

| 步骤 | 指南 |
|---|---|
| 把每个银行账户与年终日期的对账单核对相符 | [银行对账](/banking/reconciliation/) |
| 清零`Suspense`和未分类的银行交易 | [暂记账户](/accountants/suspense/) |
| 检查`Aged Receivables`。核销收不回来的欠款 | [客户](/sales/customers/) |
| 检查`Aged Payables`。查看是否有尚未录入的供应商发票 | [供应商](/purchases/suppliers/) |
| 盘点存货。注销短缺的数量。运行`Inventory Cost Correction` | [库存成本核算](/inventory/costing/) |
| 录入当年的折旧 | [固定资产和折旧](/assets/fixed-assets/) |
| 录入应计项目和预付项目 | [会计分录](/accountants/journal-entries/) |
| 如果您有外币，录入年终日期的汇率 | [设置货币](/currencies/setup/) |
| 把`Tax payable`与您的纳税申报表核对 | [税务报表](/tax/tax-reports/) |
| 生成损益表、资产负债表和试算平衡表 | [财务报表](/reports/financial-statements/) |
| 做一份备份并妥善保存 | [备份与恢复](/admin/backup/) |
| 把锁定日期设为年终日期 | [锁定日期](/accountants/lock-date/) |
| 把`Summary`的期间移到新的一年 | 见上文 |
