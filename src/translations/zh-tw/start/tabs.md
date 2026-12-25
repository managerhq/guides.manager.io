---
title: "選擇您的標籤"
description: "新企業有四個標籤。其他標籤等需要時再啟用。常見的企業類型該選哪些。"
sourceHash: "6e2cf40a48ff"
---
Manager 能做的事很多，而大多數企業只需要其中一部分。因此，新企業只顯示四個永遠存在的標籤：

- `Summary`：財務狀況與利潤一目了然。
- `Journal Entries`：用於會計調整。
- `Reports`：所有報表。
- `Settings`：企業的各項設定。

其餘的一切都用`Customize`啟用。

## 啟用與停用標籤

1. 按一下左側標籤下方的`Customize`。
2. 勾選您想要的標籤。
3. 按一下`Update`。

有些標籤要等您勾選了它所依賴的標籤之後，才會出現在清單中。`Receipts`和`Payments`需要`Bank and Cash Accounts`。`Sales Invoices`需要`Customers`。`Credit Notes`需要`Sales Invoices`。

停用標籤絕不會刪除任何資料。含有記錄的標籤即使取消勾選，也仍然會顯示。

## 依企業類型的建議

| 您是 | 從這些標籤開始 |
|---|---|
| 自由工作者或顧問 | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`、`Sales Invoices`。請參閱[一人服務業](/start/service-business/) |
| 以現金交易的商店 | `Bank and Cash Accounts`、`Receipts`、`Payments`、`Inventory Items`、`Suppliers`、`Purchase Invoices` |
| 貿易或批發企業 | 以上各項，再加上`Customers`、`Sales Invoices`、`Sales Orders`、`Purchase Orders`、`Delivery Notes`、`Goods Receipts` |
| 有員工的企業 | 加上`Employees`和`Payslips` |
| 有設備或車輛的企業 | 加上`Fixed Assets`和`Depreciation Entries` |
| 合夥企業，或會投入、提取資金的獨資業主 | 加上`Capital Accounts` |

從少量開始。您隨時可以加入標籤，先前的記錄不會受到影響。

標籤越少，程式的其他部分也越簡單。屬於某個標籤的帳戶、報表、設定和表單欄位，只有在該標籤啟用後才會出現。

## 您可能不需要的標籤

| 標籤 | 在以下情況可以不用 |
|---|---|
| `Customers`、`Sales Invoices` | 每個人都當場付款給您。記錄一筆收款，並輸入買方的名稱即可 |
| `Suppliers`、`Purchase Invoices` | 您買任何東西都當場付款，即使賣方交給您一張帳單。記錄一筆付款即可 |
| `Sales Quotes`、`Sales Orders`、`Purchase Quotes`、`Purchase Orders` | 您不需要這些書面文件。它們都不會改變您的帳目 |
| `Inter Account Transfers` | 您只有一個銀行或現金帳戶 |
| `Inventory Transfers` | 所有庫存都放在同一個地方 |
| `Production Orders` | 您賣的東西全都是買來的現成品 |
| `Employees`、`Payslips` | 薪資由別人替您處理，您只記錄總額 |
| `Capital Accounts` | 企業是有股東的公司。請參閱[資本帳戶](/assets/capital-accounts/) |

## 所有標籤

| 標籤 | 用途 | 需要 |
|---|---|---|
| `Summary` | 在同一個畫面上顯示資產負債表與損益表 | 永遠啟用 |
| `Bank and Cash Accounts` | 您的銀行帳戶、收銀機現金、信用卡 | |
| `Receipts` | 收到的款項 | `Bank and Cash Accounts` |
| `Payments` | 付出的款項 | `Bank and Cash Accounts` |
| `Inter Account Transfers` | 在您自己的帳戶之間轉移的款項 | `Bank and Cash Accounts` |
| `Bank Reconciliations` | 將您的記錄與銀行對帳單核對 | `Bank and Cash Accounts` |
| `Expense Claims` | 某人自掏腰包支付的業務成本 | |
| `Customers` | 您賒銷的對象，包括個人和企業 | |
| `Sales Quotes` | 您發給客戶的報價 | `Customers` |
| `Sales Orders` | 客戶下的訂單 | `Customers` |
| `Sales Invoices` | 您發給客戶的帳單 | `Customers` |
| `Credit Notes` | 減少客戶欠款的單據 | `Sales Invoices` |
| `Late Payment Fees` | 對逾期帳單收取的費用 | `Sales Invoices` |
| `Delivery Notes` | 交付給客戶的貨品 | `Customers` |
| `Billable Time` | 為客戶工作的時數，日後再開立帳單 | `Sales Invoices` |
| `Withholding Tax Receipts` | 客戶從付款中預扣稅款的憑證 | `Sales Invoices` |
| `Suppliers` | 您賒購的對象，包括個人和企業 | |
| `Purchase Quotes` | 您從供應商收到或向供應商索取的報價 | `Suppliers` |
| `Purchase Orders` | 您向供應商下的訂單 | `Suppliers` |
| `Purchase Invoices` | 您從供應商收到的帳單 | `Suppliers` |
| `Debit Notes` | 減少您欠供應商款項的單據 | `Purchase Invoices` |
| `Goods Receipts` | 供應商送達的貨品 | `Suppliers` |
| `Inventory Items` | 您購買、製造和銷售的貨品 | |
| `Inventory Transfers` | 在庫存地點之間移動的庫存 | `Inventory Items` |
| `Inventory Write-offs` | 遺失、損壞或耗用的庫存 | `Inventory Items` |
| `Production Orders` | 把材料製成成品 | `Inventory Items` |
| `Projects` | 個別案件的收益與成本 | |
| `Employees` | 您支付薪資的人 | |
| `Payslips` | 每位員工在一個薪資期間賺得的金額 | `Employees` |
| `Investments` | 企業持有的股票和其他有價證券 | |
| `Fixed Assets` | 設備、車輛、建築物 | |
| `Depreciation Entries` | 固定資產每年的耗損 | `Fixed Assets` |
| `Intangible Assets` | 軟體、授權、專利 | |
| `Amortization Entries` | 無形資產每年的耗用 | `Intangible Assets` |
| `Capital Accounts` | 每位業主在企業中的權益 | |
| `Special Accounts` | 借款、押金以及其他需要建立許多個的帳戶 | |
| `Journal Entries` | 手動輸入的借方與貸方 | 永遠啟用 |
| `Folders` | 將相關記錄分組 | |
| `Reports` | 所有報表 | 永遠啟用 |
| `Settings` | 設定 | 永遠啟用 |

每個標籤都有專屬的指南說明。連結請參閱[所有標籤](/reference/tabs/)。
