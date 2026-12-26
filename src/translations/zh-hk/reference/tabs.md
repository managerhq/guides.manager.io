---
title: "所有標籤頁"
description: "參考資料：按出現次序列出所有標籤頁，說明各自的用途、需要甚麼，以及相關的指南。"
sourceHash: "befda6fa3c38"
---
標籤頁可用標籤頁清單下方的`Customize`開啟或關閉。其中四個永遠開啟。存有記錄的標籤頁即使取消剔選，仍會繼續顯示。請參閱[選擇標籤頁](/start/tabs/)。

| 標籤頁 | 記錄甚麼 | 影響賬目 | 需要 | 指南 |
|---|---|---|---|---|
| `Summary` | – | – | 永遠開啟 | [「總結」標籤頁](/reports/summary/) |
| `Bank and Cash Accounts` | 銀行賬戶、現金錢箱、信用卡 | – | | [銀行及現金賬戶](/banking/bank-accounts/) |
| `Receipts` | 收到的款項 | 是 | `Bank and Cash Accounts` | [收款及付款](/banking/receipts-and-payments/) |
| `Payments` | 付出的款項 | 是 | `Bank and Cash Accounts` | [收款及付款](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | 在你的賬戶之間調動的款項 | 是 | `Bank and Cash Accounts` | [賬戶之間的轉賬](/banking/transfers/) |
| `Bank Reconciliations` | 用來核對的月結單結餘 | 否 | `Bank and Cash Accounts` | [銀行對賬](/banking/reconciliation/) |
| `Expense Claims` | 由某人自掏腰包支付的成本 | 是 | | [開支報銷](/purchases/expense-claims/) |
| `Customers` | 你賒銷的對象 | – | | [客戶](/sales/customers/) |
| `Sales Quotes` | 給客戶的報價 | 否 | `Customers` | [報價單及訂單](/sales/quotes-and-orders/) |
| `Sales Orders` | 客戶的訂單 | 否 | `Customers` | [報價單及訂單](/sales/quotes-and-orders/) |
| `Sales Invoices` | 發給客戶的賬單 | 是 | `Customers` | [銷售發票](/sales/sales-invoices/) |
| `Credit Notes`（即發給客戶的貸項通知單） | 客戶欠款的扣減 | 是 | `Sales Invoices` | [應付折讓通知書及退款](/sales/credit-notes/) |
| `Late Payment Fees` | 逾期發票的收費 | 是 | `Sales Invoices` | [過期付款手續費及折扣](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | 交給客戶的貨物 | 否 | `Customers` | [送貨單](/sales/delivery-notes/) |
| `Billable Time` | 待開立發票的工時 | 是 | `Sales Invoices` | [計費時間及開支](/sales/billable-time/) |
| `Withholding Tax Receipts` | 客戶提供的稅款證明書 | 是 | `Sales Invoices` | [預扣稅](/tax/withholding-tax/) |
| `Suppliers` | 你賒購的對象 | – | | [供應商](/purchases/suppliers/) |
| `Purchase Quotes` | 供應商的報價 | 否 | `Suppliers` | [訂單及貨物收據](/purchases/purchase-orders/) |
| `Purchase Orders` | 你向供應商發出的訂單 | 否 | `Suppliers` | [訂單及貨物收據](/purchases/purchase-orders/) |
| `Purchase Invoices` | 供應商發出的賬單 | 是 | `Suppliers` | [購貨發票](/purchases/purchase-invoices/) |
| `Debit Notes`（即發給供應商的借項通知單） | 你所欠款項的扣減 | 是 | `Purchase Invoices` | [應收折讓通知書](/purchases/debit-notes/) |
| `Goods Receipts` | 已送抵的貨物 | 否 | `Suppliers` | [訂單及貨物收據](/purchases/purchase-orders/) |
| `Inventory Items` | 你備存的貨品 | – | | [存貨基礎](/inventory/basics/) |
| `Inventory Transfers` | 在不同地點之間調動的存貨 | 否 | `Inventory Items` | [地點、轉移及銷賬](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | 遺失或耗用的存貨 | 是 | `Inventory Items` | [地點、轉移及銷賬](/inventory/locations-and-write-offs/) |
| `Production Orders` | 製造的貨品 | 是 | `Inventory Items` | [存貨組合及生產](/inventory/kits-and-production/) |
| `Projects` | 要衡量盈利的工作 | – | | [部門及項目](/accountants/divisions-and-projects/) |
| `Employees` | 你支薪的人 | – | | [員工](/payroll/employees/) |
| `Payslips` | 某一期間的薪酬 | 是 | `Employees` | [糧單](/payroll/payslips/) |
| `Investments` | 持有的證券 | – | | [投資](/assets/investments/) |
| `Fixed Assets` | 設備、車輛、樓宇 | – | | [固定資產](/assets/fixed-assets/) |
| `Depreciation Entries` | 已計提的折舊 | 是 | `Fixed Assets` | [固定資產](/assets/fixed-assets/) |
| `Intangible Assets` | 軟件、牌照、商譽 | – | | [無形資產](/assets/intangible-assets/) |
| `Amortization Entries` | 已計提的攤銷 | 是 | `Intangible Assets` | [無形資產](/assets/intangible-assets/) |
| `Capital Accounts` | 東主的權益 | – | | [資本賬戶](/assets/capital-accounts/) |
| `Special Accounts` | 貸款、按金及類似項目 | – | | [特別賬戶](/assets/special-accounts/) |
| `Journal Entries` | 手動輸入的借方和貸方 | 是 | 永遠開啟 | [日記分錄](/accountants/journal-entries/) |
| `Folders` | 用來附加不屬於某一筆交易的檔案的地方 | 否 | | [清單及批次工具](/customize/lists-and-bulk-tools/) |
| `Reports` | 已儲存的報告 | – | 永遠開啟 | [所有報告](/reports/all-reports/) |
| `Settings` | 設定 | – | 永遠開啟 | [所有設定](/reference/settings/) |

「影響賬目」說明該標籤頁上的記錄會否改變財務報表上的結餘。標示為「–」的標籤頁存放的是主檔記錄（客戶、存貨項目、資產）或畫面，而不是交易。

## 並非標籤頁的項目

有些東西，人們以為是標籤頁，其實是設定或賬目：

| 想找的東西 | 其實是 |
|---|---|
| 計費開支 | 一個賬目，在`Settings` → `Billable Expenses`開啟 |
| 非存貨項目、存貨組合 | `Settings` |
| 重覆交易 | `Settings` → `Recurring Transactions` |
| 稅務編碼、貨幣、賬目表 | `Settings` |
| 銀行規則 | `Settings` → `Bank Rules` |
| 用戶 | 頂部列，適用於伺服器版及雲端版 |
