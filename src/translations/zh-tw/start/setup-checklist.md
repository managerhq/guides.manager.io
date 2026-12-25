---
title: "正式設定"
navTitle: "設定檢查清單"
description: "在 Manager 中設定真實企業的檢查清單，依照最不容易重做的順序排列。"
sourceHash: "f716d3b98d47"
---
請把這份清單從頭到尾做一遍。大多數步驟只需要一分鐘。每個步驟都連結到說明它的指南。

## 輸入任何資料之前

| 步驟 | 位置 | 指南 |
|---|---|---|
| 輸入企業名稱、地址和標誌 | `Settings` → `Business Details` | [安裝並建立企業](/start/install/) |
| 設定基準貨幣 | `Settings` → `Currencies` → `Base Currency` | [設定貨幣](/currencies/setup/) |
| 設定日期與數字格式 | `Settings` → `Date & Number Format` | |
| 啟用您需要的標籤 | `Customize` | [選擇您的標籤](/start/tabs/) |
| 安裝您所在國家的稅務設定（如果有的話） | 頂端列上的`Extensions` | [擴充功能](/customize/extensions/) |

## 建立架構

| 步驟 | 位置 | 指南 |
|---|---|---|
| 建立收益與費用帳戶 | `Settings` → `Chart of Accounts` | [會計科目表](/accountants/chart-of-accounts/) |
| 如果您要收取或申報扣抵稅款，請建立稅項 | `Settings` → `Tax Codes` | [稅項](/tax/tax-codes/) |
| 新增銀行及現金帳戶 | `Bank and Cash Accounts` | [銀行及現金帳戶](/banking/bank-accounts/) |
| 新增業主 | `Capital Accounts` | [資本帳戶](/assets/capital-accounts/) |
| 新增客戶與供應商 | `Customers`、`Suppliers` | [客戶](/sales/customers/)、[供應商](/purchases/suppliers/) |
| 如果您持有庫存，請新增庫存品項 | `Inventory Items` | [庫存基礎](/inventory/basics/) |
| 如果您有員工，請新增員工與薪資項目 | `Employees`、`Settings` → `Payslip Items` | [員工](/payroll/employees/) |
| 新增固定資產 | `Fixed Assets` | [固定資產](/assets/fixed-assets/) |

## 帶入您的期初狀況

如果企業是全新的，請跳過這一節。

選擇一個開始日期，通常是會計年度或某個月份的第一天。然後輸入企業在前一天擁有的資產和積欠的債務。

| 步驟 | 位置 |
|---|---|
| 銀行餘額 | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| 客戶尚未付款的帳單 | 在`Sales Invoices`中逐一輸入，並使用原始日期 |
| 尚未支付的供應商帳單 | 在`Purchase Invoices`中逐一輸入，並使用原始日期 |
| 庫存數量與成本 | `Settings` → `Starting Balances` → `Inventory Items` |
| 固定資產：成本與截至目前的折舊 | `Settings` → `Starting Balances` → `Fixed Assets` |
| 借款、業主餘額及其他資產負債表帳戶 | `Settings` → `Starting Balances` |

完整的說明請見[起始餘額](/accountants/starting-balances/)。

## 讓單據看起來得體

| 步驟 | 位置 | 指南 |
|---|---|---|
| 開啟自動帳單編號與預設付款條件 | `Sales Invoices`標籤上的`Form Defaults` | [清單與批次工具](/customize/lists-and-bulk-tools/) |
| 在帳單上加入付款說明 | `Settings` → `Footers` | [主題與頁尾](/customize/themes-and-footers/) |
| 設定電子郵件 | `Settings` → `Email Settings` | [電子郵件](/customize/email/) |

## 保護您的成果

| 步驟 | 指南 |
|---|---|
| 製作備份，並決定多久備份一次 | [備份與還原](/admin/backup/) |
| 在伺服器版或雲端版上，新增使用者並設定每個人可以做什麼 | [使用者與權限](/admin/users-and-permissions/) |

## 檢查

開啟`Summary`標籤。

- `Cash & cash equivalents`是否等於開始日期當天您實際銀行餘額的合計，再加減您之後輸入的金額？
- `Accounts receivable`和`Accounts payable`是否與客戶欠您的金額、您欠供應商的金額相符？
- 有沒有`Suspense`這一行？如果有，請按一下它，並修正裡面的項目。請參閱[「暫計帳簿」帳戶](/accountants/suspense/)。
