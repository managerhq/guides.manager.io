---
title: "常见问题与故障"
navTitle: "常见问题"
description: "对人们最常问的问题的简短回答，每条都附有完整指南的链接。"
sourceHash: "2faf14128f93"
---
## 入门

**桌面版真的免费吗？** 是的。它包含全部功能，没有时间限制，也无需注册。请参阅[Manager 是什么？](/start/what-is-manager/)。

**我的数据在哪里？** 每个企业一个文件，保存在“文档”文件夹内的 `Manager.io` 文件夹中。请参阅[迁移企业](/admin/moving-data/)。

**“保存”按钮在哪里？** 企业本身没有保存按钮。每个表单在您点击`Create`或`Update`时保存。

**我只看到四个标签页。** 点击标签页下方的`Customize`，勾选您需要的标签页。请参阅[选择您的标签页](/start/tabs/)。

**我找不到指南中提到的某个字段。** 字段只在可以使用时才出现。`Tax Code`需要先有税务代码；`Currency`需要先有外币；`Division`需要先有部门；`Control account`需要先有自定义控制账户。还有一些字段要勾选表单上的复选框才会出现。

**两个人可以同时使用桌面版吗？** 不可以。请使用服务器版或云端版。请参阅[用户与权限](/admin/users-and-permissions/)。

## “汇总”标签页

**出现了一个叫“暂记”的账户。** 说明有内容没有填完整。点击余额，逐笔修正交易。请参阅[暂记账户](/accountants/suspense/)。

**利润高得离谱。** 请依次检查：“汇总”的期间超过了一年（[“汇总”标签页](/reports/summary/)）；贷款或所有者投入的资金被记成了收入（[不是收入，也不是费用](/concepts/not-income-not-expense/)）；客户的付款除了发票之外又被记了一次销售（[收取货款](/sales/getting-paid/)）；库存物品没有单位成本（[库存成本核算](/inventory/costing/)）。

**利润低得离谱。** 设备或存货被记成了费用；付给供应商的款项除了购货发票之外又被记了一次费用；工资付款除了工资单之外又被记了一次费用。

**银行余额是对的，但利润和我银行里的钱对不上。** 这是两回事。请参阅[利润不等于现金](/concepts/profit-vs-cash/)。

**如何开始新的会计年度？** 修改`Summary`标签页上的`From`日期即可，不需要做其他任何事。请参阅[年终](/accountants/year-end/)。

**留存收益每天都在变。** 它包含截至目前的利润。Manager 就是这样设计的。请参阅[年终](/accountants/year-end/)。

**“账目内转移”有余额。** 转账缺少了一方。请参阅[账户之间的转账](/banking/transfers/)。

## 银行

**Manager 中的余额与银行的余额不一致。** 请用`Cleared balance`而不是`Actual balance`与对账单比较，然后进行对账。请参阅[银行对账](/banking/reconciliation/)。

**我把同一份对账单导入了两次。** 与已结算交易的日期和金额相同的行会被跳过，所以通常不会产生重复。请参阅[导入银行对账单](/banking/import-bank-statements/)。

**信用卡怎么记？** 把它作为一个银行账户，挂在一个负债类控制账户下。请参阅[银行和现金账户](/banking/bank-accounts/)。

**贷款怎么记？** 收到的款项记入负债账户，而不是收入。请参阅[特殊账目](/assets/special-accounts/)。

## 销售与采购

**我已记录了付款，发票却仍显示未付。** 这张收据很可能记到了收入账户。它应该记到`Accounts receivable` → 该客户。请参阅[收取货款](/sales/getting-paid/)。

**客户预付了款项。** 把收据记到`Accounts receivable` → 该客户。这笔款项会用于抵付客户的下一张发票。请参阅[收取货款](/sales/getting-paid/)。

**如何给客户退款？** 对于已开发票的销售：先开贷记单据，再向`Accounts receivable`记一笔付款。对于以收据记录的现金销售：记一张负数收据。请参阅[贷记单据和退款](/sales/credit-notes/)。

**如何自动生成发票号码？** 勾选`Automatic reference`，并在`Form Defaults`中设置，使它始终开启。请参阅[销售发票](/sales/sales-invoices/)。

**自动发票号码突然跳到了一个很大的数字。** 之前的某张发票的编号中含有字母或标点，例如“INV2018-45”。Manager 只读取其中的数字，于是把它当作 201845。请把那个编号改成纯数字。请参阅[列表和批量工具](/customize/lists-and-bulk-tools/)。

**如何把我的银行信息放到发票上？** 使用页脚。请参阅[主题和页脚](/customize/themes-and-footers/)。

**用电子邮件发送发票时，可以附带其他文件吗？** 可以。先把文件附加到发票上，然后在电子邮件界面勾选它们。请参阅[电子邮件](/customize/email/)。

**能看到客户是否打开了我的邮件吗？** 不能。`Emails`显示的是发送了什么、发给了谁以及何时发送。

**能在电子邮件模板中插入客户名称吗？** 不能。唯一的占位符是 `{{reference}}`，即单据的编号。请参阅[电子邮件](/customize/email/)。

**如何核销坏账？** 请参阅[会计分录](/accountants/journal-entries/)。

**如何记录折扣？** 在发票上打开折扣列。开票之后，则开具贷记单据。

## 库存

**现有数量始终不变。** 在销售发票上勾选`Also acts as delivery note`，在购货发票上勾选`Also acts as goods receipt`，或者使用交货单和收货单。请参阅[Manager 跟踪的各种数量](/inventory/quantities/)。

**销售成本为零。** 运行`Inventory Cost Correction`。请参阅[库存成本核算](/inventory/costing/)。

**“负库存清算”有余额。** 请参阅[库存问题](/inventory/troubleshooting/)。

**现有数量和库存数量有什么区别？** 现有数量是实际在您手上的数量。库存数量是归您所有的数量。请参阅[Manager 跟踪的各种数量](/inventory/quantities/)。

## 税务

**我的价格已经含税，却又被加了一次税。** 在发票上勾选`Amounts are tax inclusive`。请参阅[交易中的税](/tax/tax-on-transactions/)。

**缴纳税款怎么记？** 向`Tax payable`记一笔付款，不选税务代码。请参阅[税务报表](/tax/tax-reports/)。

**税率变了。** 新建一个税务代码。不要修改旧的。请参阅[税务代码](/tax/tax-codes/)。

**一笔费用中有一部分属于私人开支。** 把它拆成两行：业务部分选用税务代码，私人部分不选税务代码并记到所有者名下。请参阅[交易中的税](/tax/tax-on-transactions/)。

**我从国外采购，必须自行申报税款。** 使用勾选了`Reverse charged`的税务代码。请参阅[税务代码](/tax/tax-codes/)。

**客户因为预扣了税款而少付了钱。** 把预扣税记在销售发票上，而不是收据上。请参阅[预扣税](/tax/withholding-tax/)。

## 工资

**员工清算账户的余额不断增加。** 工资付款很可能记到了费用账户。它们应该记到`Employee clearing account` → 该员工。请参阅[工资单](/payroll/payslips/)。

**Manager 会计算工资税吗？** 不会。金额由您输入。请参阅[工资单](/payroll/payslips/)。

## 货币

**某个外币余额显示出巨额的收益或损失。** 汇率缺失或者填反了。请参阅[汇兑损益](/currencies/gains-and-losses/)。

**如何用其他货币开发票？** 设置客户的`Currency`。请参阅[设置货币](/currencies/setup/)。

## 数据

**如何备份？** 使用企业右上角的`Backup`。请参阅[备份与恢复](/admin/backup/)。

**我误删了内容。** 请到`History`中查找。请参阅[历史与更新](/admin/history-and-updates/)。

**如何把账簿发给我的会计师？** 发送备份文件，或者把会计师添加为用户。请参阅[迁移企业](/admin/moving-data/)。

**可以从电子表格导入数据吗？** 可以，使用`Batch Create`。请参阅[列表和批量工具](/customize/lists-and-bulk-tools/)。

**可以导出到电子表格吗？** 可以：任何列表或报表上都有`Copy to clipboard`。

**可以在金额字段中输入算式吗？** 可以。输入 `1200/12` 或 `(40+25)*2`，Manager 会使用计算结果。请参阅[列表和批量工具](/customize/lists-and-bulk-tools/)。

**搜索不到任何结果，但我知道那条记录确实存在。** 搜索只在已显示的列中查找。请用`Edit columns`添加相应的列。请参阅[列表和批量工具](/customize/lists-and-bulk-tools/)。


**Manager 提示需要更新的版本。** 该文件是由更新的版本保存的。请更新程序。请参阅[历史与更新](/admin/history-and-updates/)。

## 仍未解决？

请用页面顶部的搜索框搜索这些指南，或者到[论坛](https://forum.manager.io)提问。
