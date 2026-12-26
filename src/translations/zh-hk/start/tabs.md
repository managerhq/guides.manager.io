---
title: "選擇標籤頁"
description: "新業務有四個標籤頁。其餘的在有需要時才啟用。常見企業類型應該選哪些標籤頁。"
sourceHash: "6e2cf40a48ff"
---
Manager 的功能很多，而大部分企業只需要其中一部分。因此，新業務只顯示四個永遠存在的標籤頁：

- `Summary`：財務狀況和盈利一目了然。
- `Journal Entries`：用於會計調整。
- `Reports`：所有報告。
- `Settings`：業務的設定方式。

其餘的全部用`Customize`啟用。

## 啟用和停用標籤頁

1. 按一下左邊標籤頁下方的`Customize`。
2. 剔選你想要的標籤頁。
3. 按一下`Update`。

有些標籤頁要在你剔選了它所依賴的標籤頁之後，才會在清單中出現。`Receipts`和`Payments`需要`Bank and Cash Accounts`。`Sales Invoices`需要`Customers`。`Credit Notes`（即發給客戶的貸項通知單）需要`Sales Invoices`。

停用標籤頁絕不會刪除任何資料。載有記錄的標籤頁，即使取消剔選，仍然會繼續顯示。

## 按企業類型提供的建議

| 你是 | 先啟用這些標籤頁 |
|---|---|
| 自由工作者或顧問 | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`、`Sales Invoices`。參閱[一人服務企業](/start/service-business/) |
| 以現金交易的店舖 | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Inventory Items`、`Suppliers`、`Purchase Invoices` |
| 貿易或批發企業 | 以上各項，另加`Customers`、`Sales Invoices`、`Sales Orders`、`Purchase Orders`、`Delivery Notes`、`Goods Receipts` |
| 聘有員工的企業 | 加上`Employees`和`Payslips` |
| 擁有設備或車輛的企業 | 加上`Fixed Assets`和`Depreciation Entries` |
| 合夥企業，或會把資金注入和提取的獨資東主 | 加上`Capital Accounts` |

由簡單開始。你隨時可以加入標籤頁，之前的記錄不受影響。

標籤頁越少，程式的其他部分也越簡單。屬於某個標籤頁的賬目、報告、設定和表格欄位，要在該標籤頁啟用之後才會出現。

## 你未必需要的標籤頁

| 標籤頁 | 在以下情況可以不用 |
|---|---|
| `Customers`、`Sales Invoices` | 人人都即時付款給你。記錄一筆收款，並輸入買家的名稱 |
| `Suppliers`、`Purchase Invoices` | 你每次購買都即時付款，即使賣方給你一張發票。記錄一筆付款 |
| `Sales Quotes`、`Sales Orders`、`Purchase Quotes`、`Purchase Orders` | 你不需要這些文書。它們全都不會改變你的賬目 |
| `Inter Account Transfers` | 你只有一個銀行或現金賬戶 |
| `Inventory Transfers` | 所有存貨都放在同一個地點 |
| `Production Orders` | 你出售的所有貨品都是買回來的現成品 |
| `Employees`、`Payslips` | 薪酬由別人代你計算，你只記錄總額 |
| `Capital Accounts` | 企業是一間有股東的公司。參閱[資本賬戶](/assets/capital-accounts/) |

## 所有標籤頁

| 標籤頁 | 用途 | 需要 |
|---|---|---|
| `Summary` | 資產負債表和收益表顯示在同一個畫面 | 永遠啟用 |
| `Bank and Cash Accounts` | 你的銀行賬戶、收銀機現金、信用卡 | |
| `Receipts` | 收到的款項 | `Bank and Cash Accounts` |
| `Payments` | 付出的款項 | `Bank and Cash Accounts` |
| `Inter Account Transfers` | 在你自己的賬戶之間調動的款項 | `Bank and Cash Accounts` |
| `Bank Reconciliations` | 把你的記錄與銀行月結單核對 | `Bank and Cash Accounts` |
| `Expense Claims` | 有人自掏腰包墊支的業務開支 | |
| `Customers` | 你賒銷的對象，包括個人和企業 | |
| `Sales Quotes` | 你發給客戶的報價 | `Customers` |
| `Sales Orders` | 客戶落的訂單 | `Customers` |
| `Sales Invoices` | 你發給客戶的賬單 | `Customers` |
| `Credit Notes` | 扣減客戶的欠款 | `Sales Invoices` |
| `Late Payment Fees` | 逾期發票的收費 | `Sales Invoices` |
| `Delivery Notes` | 交付給客戶的貨物 | `Customers` |
| `Billable Time` | 為客戶工作的時數，留待日後開發票 | `Sales Invoices` |
| `Withholding Tax Receipts` | 客戶從付款中預扣稅款的證明書 | `Sales Invoices` |
| `Suppliers` | 你賒購的對象，包括個人和企業 | |
| `Purchase Quotes` | 你從供應商收到或向供應商索取的報價 | `Suppliers` |
| `Purchase Orders` | 你向供應商落的訂單 | `Suppliers` |
| `Purchase Invoices` | 你從供應商收到的賬單 | `Suppliers` |
| `Debit Notes`（即發給供應商的借項通知單） | 扣減你欠供應商的款項 | `Purchase Invoices` |
| `Goods Receipts` | 供應商送抵的貨物 | `Suppliers` |
| `Inventory Items` | 你購入、製造和出售的貨品 | |
| `Inventory Transfers` | 在不同地點之間調動的存貨 | `Inventory Items` |
| `Inventory Write-offs` | 遺失、損壞或耗用的存貨 | `Inventory Items` |
| `Production Orders` | 把物料製成製成品 | `Inventory Items` |
| `Projects` | 個別工作項目的收入和成本 | |
| `Employees` | 你支付薪酬的人 | |
| `Payslips` | 每名員工在一個糧期內賺取的薪酬 | `Employees` |
| `Investments` | 企業持有的股票及其他證券 | |
| `Fixed Assets` | 設備、車輛、樓宇 | |
| `Depreciation Entries` | 固定資產每年的損耗 | `Fixed Assets` |
| `Intangible Assets` | 軟件、特許權、專利 | |
| `Amortization Entries` | 無形資產每年的耗用 | `Intangible Assets` |
| `Capital Accounts` | 每位東主在企業中所佔的權益 | |
| `Special Accounts` | 貸款、按金，以及其他需要開設多個的賬戶 | |
| `Journal Entries` | 手動輸入的借方和貸方 | 永遠啟用 |
| `Folders` | 把相關的記錄歸在一起 | |
| `Reports` | 所有報告 | 永遠啟用 |
| `Settings` | 設定 | 永遠啟用 |

每個標籤頁都有專屬的指南說明。連結見[所有標籤頁](/reference/tabs/)。
