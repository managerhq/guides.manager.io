---
title: "客戶"
description: "新增賒銷往來的個人與公司，查看每位客戶的欠款，並寄送對帳單。"
sourceHash: "810b109ce1fd"
---
在 Manager 中，客戶是指您向其開立帳單、對方日後才付款的對象。當場付款的人不需要建立客戶資料：只要記錄一筆[收款](/banking/receipts-and-payments/)並輸入對方的名稱即可。

請用`Customize`開啟`Customers`標籤。

## 新增客戶

開啟`Customers`，按一下`New Customer`，填寫表單後按一下`Create`。

| 欄位 | 作用 |
|---|---|
| `Name` | 客戶名稱，會列印在單據上 |
| `Code` | 選填。選擇客戶時，可以輸入編碼來代替名稱 |
| `Credit limit` | 您願意讓對方賒欠的最高金額。Manager 會顯示還剩多少額度，但不會阻止您開立超過額度的帳單 |
| `Currency` | 有使用外幣時才會顯示。這位客戶的每一張報價單、訂單、帳單和信用票據都會採用該貨幣 |
| `Billing address` | 會自動填入報價單、訂單、帳單和信用票據 |
| `Delivery address` | 會填入出貨單。有使用`Delivery Notes`標籤時才會顯示 |
| `Email` | 以電子郵件寄送單據給客戶時使用 |
| `Division` | 有使用部門時才會顯示 |
| `Control account` | 已為客戶建立自訂統制帳戶時才會顯示 |
| `Autofill` → `Sales Invoice` → `Due date` | 您給這位客戶的付款條件，例如`Net` 30 `Days`。這位客戶的新帳單一開始就會帶入這些條件 |
| `Autofill` → `Billable Time` → `Hourly rate` | 有使用計費時間時才會顯示 |
| `Inactive` | 讓客戶不再出現在清單中，歷史記錄仍會保留 |

::: tip 編碼的用處
`Code`可以區分兩位同名的客戶。您也可以藉此把一家大客戶的每個部門或分公司各自設為一位客戶，各有自己的帳單和餘額。
:::

如果還想記錄客戶的其他資料，例如送貨路線或銷售區域，請新增[自訂欄位](/customize/custom-fields/)（Manager 畫面上稱為「自訂項目」）。

新客戶沒有任何欠款。如果您開始使用 Manager 時客戶已經欠您款項，請輸入對方尚未付清的帳單：請參閱[起始餘額](/accountants/starting-balances/)。

## 移除客戶

只有在沒有任何資料參照到某位客戶時才能將其刪除：先按`Edit`，再按`Delete`。客戶一旦有了帳單或其他交易，Manager 就會拒絕刪除，並列出參照到該客戶的資料。這時請改為勾選`Inactive`。客戶如果又回來往來，取消勾選即可。

## 解讀清單

用`Edit columns`選擇要顯示的欄。最實用的有：

| 欄 | 意義 |
|---|---|
| `Accounts receivable` | 客戶目前欠您的金額，以客戶的貨幣表示。按一下可查看構成這個金額的交易 |
| `Status` | 餘額為零時顯示`Paid`，客戶欠您款項時顯示`Unpaid`，您欠客戶款項時顯示`Overpaid` |
| `Available credit` | `Credit limit`減去`Accounts receivable`。未設定上限時為空白 |
| `Uninvoiced` | 這位客戶尚未開立帳單的計費時間和可收費開支。按一下即可為其開立帳單 |
| `Qty to deliver` | 已開立帳單給客戶但尚未出貨的貨品 |
| `Qty to invoice` | 已出貨給客戶但尚未開立帳單的貨品 |
| `Withholding tax receivable` | 客戶付款時已預扣、而您還在等待扣繳憑單的稅款 |
| `Sales Invoices`、`Sales Orders`、`Sales Quotes`、`Credit Notes`、`Delivery Notes`、`Receipts` | 客戶各類單據的數量。按一下數字即可查看 |

`Accounts receivable`欄的合計，就是資產負債表上`Accounts receivable`這一行的金額。

## 有貸方餘額的客戶

`Overpaid`以及負數的`Accounts receivable`表示您欠客戶款項。發生這種情況的原因有：

- 客戶在您開立帳單之前先付了訂金；
- 客戶重複付款或付多了；或
- 客戶付款之後，您又開立了信用票據。

客戶的下一張帳單會自動抵用這筆貸方餘額。如果要改為把錢退還給客戶，請參閱[信用票據與退款](/sales/credit-notes/)。

## 對帳單

對帳單是您寄給客戶、提醒對方欠款金額的彙總表。共有兩種，都在`Reports`底下：

| 報表 | 顯示內容 | 用途 |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | 每張未付帳單及其到期日和餘額 | 催收款項 |
| `Customer Statements (Transactions)` | 某段期間內的每一張帳單、信用票據和每一筆付款，並附累計餘額 | 客戶想把自己的記錄與您的記錄核對時 |

按一下該報表，再按`New Report`，選擇客戶和日期，然後按`Create`。在對帳單上，您可以按`Print`列印、按 `PDF` 產生 PDF，或按`Email`用電子郵件寄出。

對帳單不會影響您的帳務。在交易對帳單上，帳單記在借方（客戶欠款增加），付款記在貸方（客戶欠款減少）。

::: note 現金銷售不會出現在對帳單上
對帳單顯示的是經過客戶`Accounts receivable`餘額的交易。只以收款記入收益帳戶的銷售從未動到這個餘額，所以不會出現，即使您在`Paid by`選了這位客戶也一樣。
:::

## 誰欠您錢，逾期多久

`Reports` → `Aged Receivables`會依逾期時間長短列出未付帳單。請每週查看一次。請參閱[所有報表](/reports/all-reports/)。

## 客戶入口網站

在伺服器版和雲端版中，您可以讓客戶在線上查看自己的單據。

### 建立入口網站

前往`Settings` → `Customer Portals`，按一下`New Customer Portal`，選擇客戶，並勾選對方可以查看的內容：報價單、銷售訂單、銷售帳單、信用票據、出貨單。

### 讓客戶取得存取權

入口網站沒有使用者名稱，也沒有密碼。它是一個含有一長串隨機識別碼的網址，任何人只要有這個網址就能開啟。

1. 在`Settings` → `Customer Portals`中，按一下該入口網站的`View`。
2. `Customer Portal`欄位會顯示一個連結 `Go to Customer Portal`。複製這個連結的網址。
3. 把網址寄給客戶。

### 客戶看到的內容

- `Summary`頁面，上面有您所建檔的客戶名稱、帳單地址、收貨地址和電子郵件。
- 您勾選的每一種單據各有一份清單。帳單清單會顯示每張帳單的總額、待繳餘額以及是否已付款。
- 每張單據都可以開啟並列印。

入口網站是唯讀的。客戶無法變更任何內容，也看不到收款、對帳單或報表。入口網站讀取的是您的即時資料，所以新增或修改過的帳單，客戶下次查看時就會看到。

### 注意事項

- 客戶的瀏覽器必須能連線到您的 Manager。雲端版一定連得到。伺服器版則必須讓您的伺服器可以從網際網路連入。桌面版的連結只能在您自己的電腦上開啟。
- 要變更客戶可以看到的內容，請編輯入口網站，勾選或取消勾選單據類型。
- 要關閉入口網站，請編輯它並按一下`Delete`。網址會立即失效。

::: warning 把連結當成鑰匙看待
任何人只要拿到這個網址，就能看到同樣的單據，上面還有您的價格。網址無法被猜出來，卻可以被轉寄。請只勾選客戶需要的單據類型；網址如果落入不該看到的人手中，請刪除入口網站。
:::

## 同時也是客戶的供應商

請在兩個標籤上各建立一次。在客戶的`View`畫面上，`Copy to` → `New Supplier`會把詳細資料複製過去。兩邊的餘額分開記錄。如果要將兩者互相抵銷，請參閱[付款給供應商](/purchases/paying-suppliers/)。
