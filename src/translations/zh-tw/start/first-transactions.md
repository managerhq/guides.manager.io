---
title: "您的第一批交易"
description: "半小時的實作演練。新增銀行帳戶、記錄一筆付款和一筆收款、向客戶開立帳單、收到款項，然後在「概要」標籤上解讀結果。"
sourceHash: "a1d2e2c4a81c"
---
這份演練會帶著一個全新、空白的企業，走過大多數企業每週都會做的事。您也可以使用測試企業：在`Businesses`畫面上建立一個名為「練習」的企業，用完後再把它移除。請參閱[在測試企業中練習](/start/practice-business/)。

## 1. 啟用標籤

按一下`Customize`，勾選`Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`和`Sales Invoices`。按一下`Update`。

## 2. 新增銀行帳戶

1. 開啟`Bank and Cash Accounts`，按一下`New Bank or Cash Account`。
2. 在`Name`中輸入您對這個帳戶的稱呼，例如「公司支票帳戶」。
3. 按一下`Create`。

帳戶的餘額從零開始。如果您實際的帳戶裡已經有錢，請在`Settings` → `Starting Balances`下告訴 Manager。請參閱[起始餘額](/accountants/starting-balances/)。在這份演練中，請讓它保持為零。

現在看一下`Summary`標籤。`Assets`下多了一行：`Cash & cash equivalents`。這個帳戶是 Manager 替您加上的。

## 3. 記錄業主投入的資金

空的帳戶裡沒有錢可以花，所以要先記錄業主投入的資金。

1. 用`Customize`啟用`Capital Accounts`標籤，開啟它，按一下`New Capital Account`，輸入業主的姓名，然後按一下`Create`。
2. 開啟`Receipts`，按一下`New Receipt`。
3. 設定`Date`。在`Received in`中選擇您的銀行帳戶。
4. 在第一行的`Account`中選擇`Capital Accounts`，然後選擇該業主。
5. 輸入金額 5,000。按一下`Create`。

在`Summary`上，`Cash & cash equivalents`是 5,000.00，`Equity`下的`Capital Accounts`也是 5,000.00。利潤仍然是零：業主投入的錢不是收益。

## 4. 建立費用帳戶並支付一筆帳款

Manager 並沒有內建一份收益與費用帳戶的清單。您要自行建立企業需要的帳戶。

1. 前往`Settings` → `Chart of Accounts`。
2. 在`Profit and Loss Statement`這一側按一下`New Account`。
3. 將它命名為「租金」，然後按一下`Create`。用同樣的方式建立「銷售」和「辦公用品」。

現在支付租金：

1. 開啟`Payments`，按一下`New Payment`。
2. 設定`Date`，並在`Paid from`中選擇銀行帳戶。
3. 在`Payee`中選擇`Other`，然後輸入房東的姓名。
4. 在明細行的`Account`中選擇`Rent`，並輸入 800。
5. 按一下`Create`。

`Summary`現在會在費用下顯示`Rent` 800.00、淨損 800.00，銀行裡則有 4,200.00。

## 5. 向客戶開立帳單

1. 開啟`Customers`，按一下`New Customer`，輸入名稱，然後按一下`Create`。
2. 開啟`Sales Invoices`，按一下`New Sales Invoice`。
3. 設定`Issue date`並選擇`Customer`。
4. 在明細行輸入`Description`，在`Account`中選擇`Sales`，`Qty`輸入 1，`Unit price`輸入 1,500。
5. 按一下`Create`。

您現在看到的帳單，就是客戶將會看到的樣子。請用`Print`、`PDF` 或`Email`把它送出。

查看`Summary`：`Accounts receivable`是 1,500.00，`Sales`是 1,500.00。您有 700.00 的利潤，而銀行餘額沒有變動。不論您是否已經收到款項，這筆銷售都從帳單日期起計入。

在`Sales Invoices`清單中，這張帳單顯示的`Balance due`是 1,500.00。

## 6. 收到款項

1. 用`View`開啟這張帳單。
2. 按一下`Copy to`，再按一下`New Receipt`。
3. Manager 會填好客戶、`Accounts receivable`帳戶、帳單以及尚未收到的金額。請在`Received in`中選擇銀行帳戶，並設定`Date`。
4. 按一下`Create`。

帳單的狀態現在是`Paid in full`。在`Summary`上，`Accounts receivable`回到零，銀行裡有 5,700.00。利潤仍然是 700.00，因為這筆款項只是把一項資產（別人欠您的債權）變成另一項資產（現金）。

## 7. 解讀結果

您的`Summary`標籤應該顯示：

| 資產負債表 | | 損益表 | |
|---|--:|---|--:|
| 現金帳戸 | 5,700.00 | 銷售 | 1,500.00 |
| 資本帳戶 | 5,000.00 | 租金 | 800.00 |
| 保留盈餘 | 700.00 | 盈利 (虧損) | 700.00 |

`Retained earnings`是 Manager 對企業留存利潤的稱呼。它永遠等於到目前為止的全部利潤，所以資產負債表會平衡：資產 5,700，其中 5,000 來自業主，另外 700 是賺來的。

按一下任何一個數字。每個數字都會開啟它背後的交易。

## 您學到了什麼

- 進來的錢是**收款**。出去的錢是**付款**。每一筆都需要一個銀行或現金帳戶，以及一個說明用途的帳戶。
- **銷售帳單**會在您開立帳單當天記錄收益，同時記錄客戶欠您的款項。以`Accounts receivable`為對象的**收款**會沖銷這筆欠款。
- 有些帳戶是 Manager 建立的。收益與費用帳戶則由您建立。
- `Summary`隨時顯示目前的狀況。不需要過帳，也不需要結帳。

## 接下來看什麼

- [正式設定](/start/setup-checklist/)
- [銀行及現金帳戶](/banking/bank-accounts/)
- [銷售帳單](/sales/sales-invoices/)
- [十分鐘學會計](/concepts/the-big-picture/)，如果上面的用語對您來說還很陌生
