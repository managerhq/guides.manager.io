---
title: "正式設定"
navTitle: "設定清單"
description: "在 Manager 中為真實業務進行設定的清單，按照最少返工的次序排列。"
sourceHash: "f716d3b98d47"
---
把這份清單由頭到尾做一次。大部分步驟只需一分鐘。每個步驟都連結到說明該步驟的指南。

## 輸入任何資料之前

| 步驟 | 位置 | 指南 |
|---|---|---|
| 輸入業務名稱、地址和標誌 | `Settings` → `Business Details` | [安裝並建立業務](/start/install/) |
| 設定基礎貨幣 | `Settings` → `Currencies` → `Base Currency` | [設定貨幣](/currencies/setup/) |
| 設定日期及數字格式 | `Settings` → `Date & Number Format` | |
| 啟用你需要的標籤頁 | `Customize` | [選擇標籤頁](/start/tabs/) |
| 安裝你所在國家的稅務設定（如有） | 頂部橫列的`Extensions` | [擴充功能](/customize/extensions/) |

## 建立框架

| 步驟 | 位置 | 指南 |
|---|---|---|
| 建立收入和開支賬目 | `Settings` → `Chart of Accounts` | [賬目表](/accountants/chart-of-accounts/) |
| 如果你要收取或申索稅款，建立稅務編碼 | `Settings` → `Tax Codes` | [稅務編碼](/tax/tax-codes/) |
| 加入銀行及現金賬戶 | `Bank and Cash Accounts` | [銀行及現金賬戶](/banking/bank-accounts/) |
| 加入東主 | `Capital Accounts` | [資本賬戶](/assets/capital-accounts/) |
| 加入客戶和供應商 | `Customers`、`Suppliers` | [客戶](/sales/customers/)、[供應商](/purchases/suppliers/) |
| 如果你持有存貨，加入存貨項目 | `Inventory Items` | [存貨基礎](/inventory/basics/) |
| 如果你有員工，加入員工和糧單項目 | `Employees`、`Settings` → `Payslip Items` | [員工](/payroll/employees/) |
| 加入固定資產 | `Fixed Assets` | [固定資產](/assets/fixed-assets/) |

## 帶入期初狀況

如果企業是全新的，可以跳過這部分。

選定一個開始日期，通常是財政年度或某個月份的第一天。然後輸入企業在前一天擁有甚麼、欠下甚麼。

| 步驟 | 位置 |
|---|---|
| 銀行結餘 | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| 尚未收款的客戶發票 | 在`Sales Invoices`中逐張輸入，並填上原來的日期 |
| 尚未付款的供應商發票 | 在`Purchase Invoices`中逐張輸入，並填上原來的日期 |
| 存貨數量及成本 | `Settings` → `Starting Balances` → `Inventory Items` |
| 固定資產：成本及至今的折舊 | `Settings` → `Starting Balances` → `Fixed Assets` |
| 貸款、東主結餘及其他資產負債表賬目 | `Settings` → `Starting Balances` |

完整的說明載於[開始結餘](/accountants/starting-balances/)。

## 令文件美觀得體

| 步驟 | 位置 | 指南 |
|---|---|---|
| 啟用自動發票編號和預設付款期限 | `Sales Invoices`標籤頁的`Form Defaults` | [清單及批次工具](/customize/lists-and-bulk-tools/) |
| 在發票上加入付款指示 | `Settings` → `Footers` | [主題及頁腳](/customize/themes-and-footers/) |
| 設定電郵 | `Settings` → `Email Settings` | [電郵](/customize/email/) |

## 保護你的工作成果

| 步驟 | 指南 |
|---|---|
| 製作備份，並決定每隔多久備份一次 | [備份及還原](/admin/backup/) |
| 在伺服器版或雲端版，加入用戶並設定每人可以做甚麼 | [用戶及權限](/admin/users-and-permissions/) |

## 檢查

開啟`Summary`標籤頁。

- `Cash & cash equivalents`是否等於你在開始日期的實際銀行結餘總和，再加上或減去其後輸入的款項？
- `Accounts receivable`和`Accounts payable`是否與客戶欠你的金額和你欠供應商的金額相符？
- 有沒有`Suspense`這一行？如有，按一下它，把其中的項目修正。參閱[暫記賬](/accountants/suspense/)。
