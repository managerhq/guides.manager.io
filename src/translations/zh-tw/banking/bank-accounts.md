---
title: "銀行及現金帳戶"
description: "新增您的銀行帳戶、收銀機現金與信用卡，並了解 Manager 為每個帳戶顯示的各項餘額。"
sourceHash: "cf1b30d7cb99"
---
在 Manager 中，凡是企業存放資金的地方，都算是銀行或現金帳戶：活期存款帳戶、儲蓄帳戶、收銀機、零用金、PayPal 之類的支付服務，或是信用卡。Manager 對它們一視同仁。

如果尚未啟用`Bank and Cash Accounts`標籤，請用`Customize`開啟它。

## 新增帳戶

1. 開啟`Bank and Cash Accounts`，按一下`New Bank or Cash Account`。
2. 填寫表單，然後按一下`Create`。

| 欄位 | 填寫內容 |
|---|---|
| `Name` | 您對這個帳戶的稱呼，例如「ANZ 公司帳戶」或「店面收銀機」 |
| `Code` | 簡短的代碼，可不填 |
| `Currency` | 有外幣時才會顯示。使用基準貨幣時請留空 |
| `Division` | 使用部門時才會顯示 |
| `Control account` | 只有在您為銀行帳戶建立了自訂統制帳戶時才會顯示。可用它把信用卡列為負債，請參閱[統制帳戶](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | 勾選後可記錄 IBAN |
| `Can have pending transactions` | 如果這個帳戶的付款可能在銀行處理之前就先記錄，請勾選。說明見下文 |
| `Credit limit` | 勾選後可記錄透支額度或信用卡額度 |
| `Inactive` | 讓已結清的帳戶不再出現在清單中 |

新帳戶的餘額為零。若要輸入帳戶裡原有的金額，請前往`Settings` → `Starting Balances` → `Bank and Cash Accounts`。請參閱[起始餘額](/accountants/starting-balances/)。

::: note 只新增屬於企業的帳戶
只是偶爾用於業務的個人銀行帳戶或個人信用卡，請不要新增。用它購買的東西，請改記為[費用報銷](/purchases/expense-claims/)。
:::

新增第一個帳戶時，Manager 會在您的會計科目表（Manager 稱為「帳項」）中建立兩個帳戶：`Cash & cash equivalents`，它在資產負債表上彙總您所有銀行及現金帳戶的餘額；以及`Inter Account Transfers`，說明見[帳戶之間的轉帳](/banking/transfers/)。

## 資金進出

銀行或現金帳戶的資金變動由三個標籤記錄：

| 標籤 | 記錄內容 |
|---|---|
| `Receipts` | 收到的款項 |
| `Payments` | 付出的款項 |
| `Inter Account Transfers` | 在您自己的帳戶之間移轉的款項 |

請參閱[收款與付款](/banking/receipts-and-payments/)。

## 各個欄位

| 欄位 | 意義 |
|---|---|
| `Uncategorized Receipts`、`Uncategorized Payments` | 已匯入但尚未指定帳戶的交易。按一下數字即可處理 |
| `Cleared balance` | 銀行已處理的交易總額。這個數字應與您的銀行對帳單相符 |
| `Pending deposits` | 您已記錄為收到、但銀行尚未處理的款項 |
| `Pending withdrawals` | 您已記錄、但銀行尚未處理的付款 |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`。也就是所有交易都處理完畢後帳戶裡會有的金額。這是您帳簿上的餘額 |
| `Last Bank Reconciliation` | 這個帳戶最近一次對帳的日期 |

用`Edit columns`選擇要顯示哪些欄位。

## 未結與已結

有些交易需要時間。您在 28 日開出支票，供應商到 4 日才存入銀行。您在星期五收到刷卡付款，款項到星期一才進入您的帳戶。

如果帳戶勾選了`Can have pending transactions`，這個帳戶的每筆收款、付款和轉帳都會有`Cleared`欄位：

| 選項 | 意義 |
|---|---|
| `On the same date` | 銀行在交易日期當天就處理了 |
| `On a later date` | 輸入它出現在銀行對帳單上的日期。還在等待時請把日期留空，這筆交易就會是`Pending` |

在您的帳簿中，交易從它本身的日期起算。在與銀行對帳單核對時，則從它的結算日期起算。正是這個差別讓[銀行對帳](/banking/reconciliation/)得以進行。

收銀機這類現金帳戶請不要勾選`Can have pending transactions`。現金不會有未結的情形。只靠匯入對帳單來記錄的銀行帳戶也可以不勾選：匯入的交易一律在本身的日期結算。

### 未結的交易結算時

在`Bank and Cash Accounts`標籤中，按一下該帳戶在`Pending deposits`或`Pending withdrawals`下方的數字。Manager 會列出仍在等待的交易。找到銀行已處理的那一筆，按一下`Edit`，輸入對帳單上的日期。

## 現金帳戶

每個存放實體現金的地方都建立一個現金帳戶，例如「店面收銀機」、「零用金」。現金銷售記為存入收銀機的收款；把營業款存進銀行，則記為從收銀機到銀行帳戶的帳戶轉帳。

請定期清點現金，並與 Manager 中的餘額比較。如果兩者不同，請記錄一筆付款（現金短少）或收款（現金溢出），帳戶選擇「現金短溢」之類的帳戶。

## 信用卡

屬於企業的信用卡，就是一個餘額為負數的銀行帳戶。刷卡消費是從信用卡付出的付款，所以餘額會下降。退款和繳納卡費則讓餘額回升。

1. 把信用卡新增為銀行帳戶。勾選`Credit limit`以記錄信用卡額度。
2. 每筆消費都記錄為從信用卡付出的付款。
3. 繳納卡費時，記錄為從銀行帳戶到信用卡的帳戶轉帳。

如果開始使用 Manager 時信用卡上已有欠款，請把起始餘額輸入為負數。

信用卡在資產負債表上有兩種列示方式，兩種都正確。

| 信用卡列示的位置 | 做法 | 適合的情況 |
|---|---|---|
| 列在`Cash & cash equivalents`之內，使其減少 | 什麼都不用做。這是預設方式 | 一眼看出繳清卡費後還剩多少錢 |
| 列為負債 | 在負債下為銀行帳戶建立一個自訂統制帳戶，例如命名為「信用卡」，然後在信用卡的`Control account`中選擇它。請參閱[統制帳戶](/accountants/control-accounts/) | 把擁有的和欠下的分開來看。如果您不是每個月都繳清卡費，這樣比較好 |

無論採用哪一種方式，信用卡在`Bank and Cash Accounts`標籤中的餘額都是負數。在`Summary`標籤的負債下，同一筆餘額則顯示為正數的欠款。

## 匯入對帳單，不必逐筆輸入

如果您的銀行可以下載對帳單，您可以匯入對帳單再為各行分類，不必手動輸入每一筆收款和付款。請參閱[匯入銀行對帳單](/banking/import-bank-statements/)。
