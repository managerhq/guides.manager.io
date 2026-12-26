---
title: "銀行及現金賬戶"
description: "加入你的銀行賬戶、收銀機現金和信用卡，並了解 Manager 為每個賬戶顯示的各項結餘。"
sourceHash: "cf1b30d7cb99"
---
在 Manager 中，銀行或現金賬戶泛指企業存放款項的任何地方：往來賬戶、儲蓄賬戶、收銀機、零用現金、PayPal 之類的支付服務，或者信用卡。Manager 以同一方式處理它們。

如果尚未啟用`Bank and Cash Accounts`標籤頁，請用`Customize`把它開啟。

## 新增賬戶

1. 開啟`Bank and Cash Accounts`，然後按`New Bank or Cash Account`。
2. 填寫表格，然後按`Create`。

| 欄位 | 填寫內容 |
|---|---|
| `Name` | 你對這個賬戶的稱呼，例如「ANZ 公司賬戶」或「店舖收銀機」 |
| `Code` | 簡短的編碼，可不填 |
| `Currency` | 只在設有外幣時顯示。使用基礎貨幣則留空 |
| `Division` | 只在使用部門時顯示 |
| `Control account` | 只在你為銀行賬戶建立了自訂統制賬目時顯示。可用它把信用卡列為負債：請參閱[統制賬目](/accountants/control-accounts/) |
| `International Bank Account Number (IBAN)` | 剔選後可記錄 IBAN |
| `Can have pending transactions` | 如果這個賬戶的付款可以在銀行處理之前先行記錄，請剔選。詳見下文 |
| `Credit limit` | 剔選後可記錄透支額或信用卡的信用額 |
| `Inactive` | 把已結束的賬戶從清單中隱藏 |

新賬戶的結餘為零。要輸入賬戶內原有的款項，請前往`Settings` → `Starting Balances` → `Bank and Cash Accounts`。請參閱[開始結餘](/accountants/starting-balances/)。

::: note 只加入屬於企業的賬戶
只是偶爾用於企業的私人銀行賬戶或私人信用卡，不要加入。用它購買的東西，應改為記錄成[開支報銷](/purchases/expense-claims/)。
:::

加入第一個賬戶時，賬目表會多出兩個賬目：`Cash & cash equivalents`，它在資產負債表上合計你所有的銀行及現金賬戶；以及`Inter Account Transfers`，說明見[賬戶之間的轉賬](/banking/transfers/)。

## 款項的收與付

有三個標籤頁用來記錄銀行或現金賬戶的款項變動：

| 標籤頁 | 記錄內容 |
|---|---|
| `Receipts` | 收到的款項 |
| `Payments` | 付出的款項 |
| `Inter Account Transfers` | 由你的一個賬戶轉到另一個賬戶的款項 |

請參閱[收款及付款](/banking/receipts-and-payments/)。

## 各欄

| 欄 | 含義 |
|---|---|
| `Uncategorized Receipts`、`Uncategorized Payments` | 匯入後仍未選定賬目的交易。按一下數字便可處理 |
| `Cleared balance` | 銀行已處理的交易的總數。這個數字應與銀行月結單相符 |
| `Pending deposits` | 你已記錄為收到、但銀行尚未處理的款項 |
| `Pending withdrawals` | 你已記錄、但銀行尚未處理的付款 |
| `Actual balance` | `Cleared balance` + `Pending deposits` − `Pending withdrawals`。即所有交易都過賬後賬戶內會有的金額，也就是你賬簿上的結餘 |
| `Last Bank Reconciliation` | 這個賬戶最近一次對賬的日期 |

用`Edit columns`選擇要顯示哪些欄。

## 待定與已結算

有些交易需要時間。你在 28 日開出支票，供應商到 4 日才存入銀行。你在星期五收取信用卡付款，款項到星期一才存入你的賬戶。

如果賬戶剔選了`Can have pending transactions`，這個賬戶的每筆收款、付款和轉戶都會有`Cleared`欄位：

| 選項 | 含義 |
|---|---|
| `On the same date` | 銀行在交易當日已處理 |
| `On a later date` | 輸入交易在銀行月結單上出現的日期。仍在等候時把日期留空：這筆交易便是`Pending` |

在你的賬簿上，交易由它本身的日期起計算。與銀行月結單核對時，則由結算日期起計算。正是這個差別，令[銀行對賬](/banking/reconciliation/)得以進行。

收銀機的現金賬戶不要剔選`Can have pending transactions`。現金從來不會待定。只靠匯入月結單來記錄交易的銀行賬戶也可以不剔選：匯入的交易一律在本身的日期結算。

### 待定交易結算之後

在`Bank and Cash Accounts`標籤頁，按一下該賬戶在`Pending deposits`或`Pending withdrawals`下的數字。Manager 會列出仍在等候的交易。在已到達銀行的那一筆按`Edit`，然後輸入月結單上的日期。

## 現金賬戶

每個存放實體現金的地方都建立一個現金賬戶：「店舖收銀機」、「零用現金」。現金銷售記錄為存入收銀機的收款；把營業款項存入銀行，則記錄為由收銀機轉到銀行賬戶的轉戶。

定期點算現金，並與 Manager 內的結餘比較。如有差異，就記錄一筆付款（現金短缺）或收款（現金盈餘），賬目選「現金溢缺」之類的賬目。

## 信用卡

屬於企業的信用卡，是一個結餘為負數的銀行賬戶。購物是由信用卡付款，所以結餘下降。退款和繳付卡數則令結餘回升。

1. 把信用卡加入為銀行賬戶。剔選`Credit limit`以記錄信用卡的信用額。
2. 每次購物都記錄為由信用卡支付的付款。
3. 繳付卡數時，記錄為由你的銀行賬戶轉到信用卡的轉戶。

如果你開始使用 Manager 時信用卡已有欠款，請把它的開始結餘輸入為負數。

信用卡在資產負債表上有兩種列示方法，兩種都正確。

| 信用卡列示的位置 | 做法 | 適用情況 |
|---|---|---|
| 包括在`Cash & cash equivalents`之內，並把它減少 | 甚麼都不用做。這是預設方式 | 一眼看出清還卡數後還剩多少錢 |
| 列為負債 | 在負債之下為銀行賬戶建立一個自訂統制賬目，例如稱為「信用卡」，然後在信用卡的`Control account`選擇它。請參閱[統制賬目](/accountants/control-accounts/) | 把你擁有的和你欠下的分開來看。如果你不是每月清還卡數，這個方法較好 |

在`Bank and Cash Accounts`標籤頁，無論採用哪種方法，信用卡的結餘都是負數。在`Summary`標籤頁的負債之下，同一結餘則顯示為正數的欠款。

## 匯入月結單，不必逐筆輸入

如果你的銀行可讓你下載月結單，你可以把它匯入，再為各行分類，而不必逐筆手動輸入收款和付款。請參閱[匯入銀行月結單](/banking/import-bank-statements/)。
