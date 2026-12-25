---
title: "正式设置"
navTitle: "设置清单"
description: "在 Manager 中设置真实企业的清单，按返工最少的顺序排列。"
sourceHash: "f716d3b98d47"
---
请把这份清单从头到尾过一遍。大多数步骤只需一分钟。每一步都附有讲解该步骤的指南链接。

## 在录入任何内容之前

| 步骤 | 位置 | 指南 |
|---|---|---|
| 输入企业名称、地址和徽标 | `Settings` → `Business Details` | [安装并创建企业](/start/install/) |
| 设置基础货币 | `Settings` → `Currencies` → `Base Currency` | [设置货币](/currencies/setup/) |
| 设置日期和数字格式 | `Settings` → `Date & Number Format` | |
| 启用您需要的标签页 | `Customize` | [选择您的标签页](/start/tabs/) |
| 安装您所在国家的税务设置（如果有） | 顶部栏上的`Extensions` | [扩展](/customize/extensions/) |

## 搭建框架

| 步骤 | 位置 | 指南 |
|---|---|---|
| 创建收入和费用账户 | `Settings` → `Chart of Accounts` | [会计科目表](/accountants/chart-of-accounts/) |
| 创建税务代码（如果您收取或抵扣税款） | `Settings` → `Tax Codes` | [税务代码](/tax/tax-codes/) |
| 添加银行和现金账户 | `Bank and Cash Accounts` | [银行和现金账户](/banking/bank-accounts/) |
| 添加所有者 | `Capital Accounts` | [资本账户](/assets/capital-accounts/) |
| 添加客户和供应商 | `Customers`、`Suppliers` | [客户](/sales/customers/)、[供应商](/purchases/suppliers/) |
| 添加库存物品（如果您有库存） | `Inventory Items` | [库存基础](/inventory/basics/) |
| 添加员工和工资条项目（如果您有员工） | `Employees`、`Settings` → `Payslip Items` | [员工](/payroll/employees/) |
| 添加固定资产 | `Fixed Assets` | [固定资产](/assets/fixed-assets/) |

## 录入期初状况

如果企业是全新的，请跳过这一部分。

选择一个起始日期，通常是某个会计年度或某个月份的第一天。然后录入企业在前一天拥有什么、欠下什么。

| 步骤 | 位置 |
|---|---|
| 银行余额 | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| 未收款的客户发票 | 在`Sales Invoices`中按原始日期逐张录入 |
| 未付款的供应商发票 | 在`Purchase Invoices`中按原始日期逐张录入 |
| 库存数量和成本 | `Settings` → `Starting Balances` → `Inventory Items` |
| 固定资产：成本和截至目前的折旧 | `Settings` → `Starting Balances` → `Fixed Assets` |
| 贷款、所有者余额和其他资产负债表账户 | `Settings` → `Starting Balances` |

完整的说明见[期初余额](/accountants/starting-balances/)。

## 让单据美观得体

| 步骤 | 位置 | 指南 |
|---|---|---|
| 开启发票自动编号和默认付款条件 | `Sales Invoices`标签页上的`Form Defaults` | [列表和批量工具](/customize/lists-and-bulk-tools/) |
| 在发票上添加付款说明 | `Settings` → `Footers` | [主题和页脚](/customize/themes-and-footers/) |
| 设置电子邮件 | `Settings` → `Email Settings` | [电子邮件](/customize/email/) |

## 保护您的成果

| 步骤 | 指南 |
|---|---|
| 做一次备份，并确定今后多久备份一次 | [备份与恢复](/admin/backup/) |
| 在服务器版或云端版中，添加用户并设置每个人可以做什么 | [用户与权限](/admin/users-and-permissions/) |

## 检查

打开`Summary`标签页。

- `Cash & cash equivalents`是否等于起始日期您真实银行余额的合计，再加上或减去此后录入的金额？
- `Accounts receivable`和`Accounts payable`是否与客户欠您的金额以及您欠供应商的金额相符？
- 是否有`Suspense`一行？如果有，请点击它并修正其中的内容。请参阅[暂记账户](/accountants/suspense/)。
