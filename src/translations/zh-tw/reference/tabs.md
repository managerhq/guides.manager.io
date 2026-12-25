---
title: "所有標籤"
description: "參考：按出現順序列出全部標籤，說明每個標籤的用途、它需要什麼，以及對應的指南。"
sourceHash: "befda6fa3c38"
---
標籤用標籤清單下方的`Customize`來開啟和關閉。有四個標籤一律開啟。存有記錄的標籤即使取消勾選，仍會繼續顯示。請參閱[選擇您的標籤](/start/tabs/)。

| 標籤 | 記錄的內容 | 影響帳戶 | 需要 | 指南 |
|---|---|---|---|---|
| `Summary` | – | – | 一律開啟 | [「概要」標籤](/reports/summary/) |
| `Bank and Cash Accounts` | 銀行帳戶、收銀現金、卡片 | – | | [銀行及現金帳戶](/banking/bank-accounts/) |
| `Receipts` | 收到的款項 | 是 | `Bank and Cash Accounts` | [收款與付款](/banking/receipts-and-payments/) |
| `Payments` | 付出的款項 | 是 | `Bank and Cash Accounts` | [收款與付款](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | 在您自己的帳戶之間移動的款項 | 是 | `Bank and Cash Accounts` | [帳戶之間的轉帳](/banking/transfers/) |
| `Bank Reconciliations` | 用來核對的對帳單餘額 | 否 | `Bank and Cash Accounts` | [銀行對帳](/banking/reconciliation/) |
| `Expense Claims` | 某人自掏腰包支付的成本 | 是 | | [費用報銷](/purchases/expense-claims/) |
| `Customers` | 向您賒購的對象 | – | | [客戶](/sales/customers/) |
| `Sales Quotes` | 給客戶的報價 | 否 | `Customers` | [報價單與訂單](/sales/quotes-and-orders/) |
| `Sales Orders` | 客戶的訂單 | 否 | `Customers` | [報價單與訂單](/sales/quotes-and-orders/) |
| `Sales Invoices` | 開給客戶的帳單 | 是 | `Customers` | [銷售帳單](/sales/sales-invoices/) |
| `Credit Notes` | 客戶欠款的減少 | 是 | `Sales Invoices` | [信用票據與退款](/sales/credit-notes/) |
| `Late Payment Fees` | 對逾期帳單收取的費用 | 是 | `Sales Invoices` | [逾期付款手續費與提前付款折扣](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | 交給客戶的貨品 | 否 | `Customers` | [出貨單](/sales/delivery-notes/) |
| `Billable Time` | 要開立帳單的工時 | 是 | `Sales Invoices` | [計費時間與可收費開支](/sales/billable-time/) |
| `Withholding Tax Receipts` | 客戶提供的扣繳憑單 | 是 | `Sales Invoices` | [預扣稅](/tax/withholding-tax/) |
| `Suppliers` | 您向其賒購的對象 | – | | [供應商](/purchases/suppliers/) |
| `Purchase Quotes` | 供應商的報價 | 否 | `Suppliers` | [訂單與貨品入庫](/purchases/purchase-orders/) |
| `Purchase Orders` | 您向供應商下的訂單 | 否 | `Suppliers` | [訂單與貨品入庫](/purchases/purchase-orders/) |
| `Purchase Invoices` | 供應商開來的帳單 | 是 | `Suppliers` | [採購帳單](/purchases/purchase-invoices/) |
| `Debit Notes` | 您欠款的減少 | 是 | `Purchase Invoices` | [折讓單](/purchases/debit-notes/) |
| `Goods Receipts` | 已到貨的貨品 | 否 | `Suppliers` | [訂單與貨品入庫](/purchases/purchase-orders/) |
| `Inventory Items` | 您備有庫存的貨品 | – | | [庫存基礎](/inventory/basics/) |
| `Inventory Transfers` | 在地點之間移動的庫存 | 否 | `Inventory Items` | [地點、異動與銷帳](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | 遺失或耗用的庫存 | 是 | `Inventory Items` | [地點、異動與銷帳](/inventory/locations-and-write-offs/) |
| `Production Orders` | 製造出來的貨品 | 是 | `Inventory Items` | [組合與生產](/inventory/kits-and-production/) |
| `Projects` | 要衡量利潤的工作 | – | | [部門與專案](/accountants/divisions-and-projects/) |
| `Employees` | 您支付薪資的人 | – | | [員工](/payroll/employees/) |
| `Payslips` | 某一期間的薪資 | 是 | `Employees` | [薪資單](/payroll/payslips/) |
| `Investments` | 持有的有價證券 | – | | [投資](/assets/investments/) |
| `Fixed Assets` | 設備、車輛、建築物 | – | | [固定資產](/assets/fixed-assets/) |
| `Depreciation Entries` | 已提列的折舊 | 是 | `Fixed Assets` | [固定資產](/assets/fixed-assets/) |
| `Intangible Assets` | 軟體、授權、商譽 | – | | [無形資產](/assets/intangible-assets/) |
| `Amortization Entries` | 已提列的攤銷 | 是 | `Intangible Assets` | [無形資產](/assets/intangible-assets/) |
| `Capital Accounts` | 業主的權益 | – | | [資本帳戶](/assets/capital-accounts/) |
| `Special Accounts` | 借款、押金及類似項目 | – | | [特別帳戶](/assets/special-accounts/) |
| `Journal Entries` | 手動輸入的借方和貸方 | 是 | 一律開啟 | [日記分錄](/accountants/journal-entries/) |
| `Folders` | 用來附加不屬於單一交易的檔案的地方 | 否 | | [清單與批次工具](/customize/lists-and-bulk-tools/) |
| `Reports` | 已儲存的報表 | – | 一律開啟 | [所有報表](/reports/all-reports/) |
| `Settings` | 設定 | – | 一律開啟 | [所有設定](/reference/settings/) |

「影響帳戶」表示該標籤上的記錄是否會改變財務報表上的餘額。標示「–」的標籤存放的是主檔記錄（客戶、品項、資產）或畫面，而不是交易。

## 不是標籤的「標籤」

有些東西大家會當成標籤來找，其實是設定或帳戶：

| 要找的東西 | 其實是 |
|---|---|
| 可收費開支 | 一個帳戶，在`Settings` → `Billable Expenses`中開啟 |
| 非庫存項目、庫存組合 | `Settings` |
| 定期交易 | `Settings` → `Recurring Transactions` |
| 稅項、貨幣、會計科目表 | `Settings` |
| 銀行規則 | `Settings` → `Bank Rules` |
| 使用者 | 頂端列，僅限伺服器版和雲端版 |
