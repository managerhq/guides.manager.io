---
title: "客戶"
description: "新增以賒賬方式向你購買的個人和公司，查看每位客戶的欠款，並寄發月結單。"
sourceHash: "810b109ce1fd"
---
在 Manager 中，客戶是指你向其開出發票、對方稍後才付款的人。即時付款的人不需要建立客戶記錄：記錄一筆[收款](/banking/receipts-and-payments/)，並輸入對方的名稱即可。

用`Customize`開啟`Customers`標籤頁。

## 新增客戶

打開`Customers`，按`New Customer`，填妥表格後按`Create`。

| 欄位 | 用途 |
|---|---|
| `Name` | 客戶的名稱，會印在文件上 |
| `Code` | 可選。選擇客戶時，可以輸入編碼代替名稱 |
| `Credit limit` | 你願意讓客戶欠款的最高金額。Manager 會顯示尚餘多少信貸額，但不會阻止你開出超過上限的發票 |
| `Currency` | 設有外幣時才會顯示。此客戶的所有報價單、訂單、發票和應付折讓通知書（即發給客戶的貸項通知單）都會以該貨幣計值 |
| `Billing address` | 會自動填入報價單、訂單、發票和應付折讓通知書 |
| `Delivery address` | 會填入送貨單。使用`Delivery Notes`標籤頁時才會顯示 |
| `Email` | 以電郵向客戶發送文件時使用 |
| `Division` | 使用部門時才會顯示 |
| `Control account` | 已為客戶建立自訂統制賬目時才會顯示 |
| `Autofill` → `Sales Invoice` → `Due date` | 你給此客戶的付款條款，例如`Net` 30 `Days`。此客戶的新發票會預設採用這些條款 |
| `Autofill` → `Billable Time` → `Hourly rate` | 使用計費時間時才會顯示 |
| `Inactive` | 在清單中隱藏此客戶，過往記錄會保留 |

::: tip 編碼有甚麼用
`Code`可用來區分兩位同名的客戶。你亦可以藉此把一位大客戶的每個部門或分行各自設定為一位客戶，各有自己的發票和結餘。
:::

如果還想記錄客戶的其他資料，例如送貨路線或銷售地區，可新增[自定項目](/customize/custom-fields/)。

新客戶沒有任何欠款。如果客戶在你開始使用 Manager 時已經欠你款項，請輸入他們尚未付款的發票：參閱[開始結餘](/accountants/starting-balances/)。

## 移除客戶

只有在沒有任何記錄引用客戶時才可以刪除：先按`Edit`，再按`Delete`。客戶一旦有發票或其他交易，Manager 便會拒絕刪除，並列出引用該客戶的記錄。這時請改為剔選`Inactive`。如果客戶日後再來光顧，取消剔選即可。

## 閱讀清單

用`Edit columns`選擇要顯示的欄。最有用的是：

| 欄 | 含義 |
|---|---|
| `Accounts receivable` | 客戶現時欠你的金額，以客戶的貨幣顯示。按一下可查看構成此金額的交易 |
| `Status` | 結餘為零時是`Paid`，客戶欠你款項時是`Unpaid`，你欠客戶款項時是`Overpaid` |
| `Available credit` | `Credit limit`減去`Accounts receivable`。沒有設定上限時留空 |
| `Uninvoiced` | 此客戶尚未開出發票的計費時間和計費開支。按一下可為它們開出發票 |
| `Qty to deliver` | 已向客戶開出發票但尚未送出的貨品 |
| `Qty to invoice` | 已送交客戶但尚未開出發票的貨品 |
| `Withholding tax receivable` | 客戶付款時預扣的稅款，你仍在等候有關證明書 |
| `Sales Invoices`、`Sales Orders`、`Sales Quotes`、`Credit Notes`、`Delivery Notes`、`Receipts` | 客戶各類文件的數目。按一下數字可查看這些文件 |

`Accounts receivable`一欄的總計，就是資產負債表上`Accounts receivable`一行的金額。

## 有貸方結餘的客戶

`Overpaid`和負數的`Accounts receivable`表示你欠客戶款項。以下情況會出現這種結果：

- 客戶在你開出發票前已支付訂金；
- 客戶重複付款或多付了款項；或
- 客戶付款後，你才開出應付折讓通知書。

這筆貸方結餘會自動用於客戶的下一張發票。如果想把款項退還給客戶，請參閱[應付折讓通知書及退款](/sales/credit-notes/)。

## 月結單

月結單是寄給客戶的摘要，用來提醒對方尚欠多少款項。月結單有兩種，都在`Reports`之下：

| 報告 | 顯示內容 | 用途 |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | 每張未付款的發票，連同到期日和結餘 | 追收款項 |
| `Customer Statements (Transactions)` | 某段期間內的每張發票、應付折讓通知書和每筆付款，並附有累計結餘 | 客戶想把自己的記錄與你的記錄核對時 |

按一下該報告，再按`New Report`，選擇客戶和日期，然後按`Create`。在月結單上，你可以按`Print`、製作`PDF`，或按`Email`把它寄給客戶。

月結單不會影響你的賬目。在交易月結單上，發票是借方（客戶的欠款增加），付款是貸方（客戶的欠款減少）。

::: note 現金銷售不會出現在月結單上
月結單顯示的是經過客戶`Accounts receivable`結餘的交易。只以收款記入收入賬目的銷售從未經過該結餘，因此不會出現，即使你在`Paid by`選擇了該客戶也一樣。
:::

## 誰欠你款項，逾期多久

`Reports` → `Aged Receivables`會按逾期時間列出未付款的發票。請每星期查看一次。參閱[所有報告](/reports/all-reports/)。

## 客戶平台

在伺服器版和雲端版中，你可以讓客戶在網上查看自己的文件。

### 設定客戶平台

前往`Settings` → `Customer Portals`，按`New Customer Portal`，選擇客戶，並剔選對方可以查看的文件：報價單、銷售訂單、銷售發票、應付折讓通知書、送貨單。

### 讓客戶存取

客戶平台不設用戶名稱或密碼。它是一個網址，當中包含一長串隨機識別碼，任何人只要有這個網址便可以打開。

1. 在`Settings` → `Customer Portals`中，按該平台的`View`。
2. `Customer Portal`欄位會顯示一條連結`Go to Customer Portal`。複製這條連結的網址。
3. 把網址發送給客戶。

### 客戶會看到甚麼

- `Summary`頁面，列出你存檔的客戶名稱、賬單地址、送貨地址和電郵。
- 你剔選的每類文件各有一份清單。發票清單會顯示每張發票的總額、待付結餘，以及是否已付款。
- 每份文件都可以打開和列印。

客戶平台只供查閱。客戶不能更改任何內容，也看不到收款、月結單或報告。平台讀取的是你的即時資料，因此新增或修改過的發票會在客戶下次查看時顯示。

### 注意事項

- 客戶的瀏覽器必須能夠連接到你的 Manager。雲端版一定可以。使用伺服器版時，你的伺服器必須可以從互聯網連接。使用桌面版時，連結只能在你自己的電腦上打開。
- 要更改客戶可以查看的內容，請編輯該平台，然後剔選或取消剔選文件類型。
- 要關閉平台，請編輯該平台，然後按`Delete`。網址會即時失效。

::: warning 把連結當作鑰匙看待
任何人取得這個網址，都會看到同樣的文件，上面還有你的價格。網址無法猜中，但可以被轉寄。只剔選客戶需要的文件類型；如果網址落入不當的人手中，請刪除該平台。
:::

## 同時是客戶的供應商

請在兩個標籤頁各建立一次。在客戶的`View`畫面，按`Copy to` → `New Supplier`可把資料複製過去。兩者的結餘會分開記錄。如要把兩筆結餘互相抵銷，請參閱[向供應商付款](/purchases/paying-suppliers/)。
