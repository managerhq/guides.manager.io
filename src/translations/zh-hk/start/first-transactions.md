---
title: "你的第一批交易"
description: "半小時的逐步示範。加入銀行賬戶，記錄一筆付款和一筆收款，向客戶開發票，收取款項，然後在「總結」標籤頁閱讀結果。"
sourceHash: "a1d2e2c4a81c"
---
這個逐步示範會帶着一個全新、空白的業務，做一遍大部分業務每星期都會做的事。你可以使用測試業務：在`Businesses`畫面建立一個名為「練習」的業務，完成後再把它移除。參閱[在測試業務中練習](/start/practice-business/)。

## 1. 啟用標籤頁

按一下`Customize`，剔選`Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`和`Sales Invoices`。按一下`Update`。

## 2. 加入銀行賬戶

1. 開啟`Bank and Cash Accounts`，按一下`New Bank or Cash Account`。
2. 在`Name`輸入你對這個賬戶的稱呼，例如「公司支票戶口」。
3. 按一下`Create`。

賬戶由零開始。如果你真實的賬戶已經有錢，就在`Settings` → `Starting Balances`之下告訴 Manager。參閱[開始結餘](/accountants/starting-balances/)。在這個示範中，就讓它保持為零。

現在看看`Summary`標籤頁。`Assets`之下多了一行：`Cash & cash equivalents`。這個賬目是 Manager 替你加入的。

## 3. 記錄東主投入的資金

空的賬戶無錢可花，所以先記錄東主的資金。

1. 用`Customize`啟用`Capital Accounts`標籤頁，開啟它，按一下`New Capital Account`，輸入東主的姓名，然後按`Create`。
2. 開啟`Receipts`，按一下`New Receipt`。
3. 設定`Date`。在`Received in`選擇你的銀行賬戶。
4. 在第一行的`Account`選擇`Capital Accounts`，然後選擇東主。
5. 輸入金額 5,000。按一下`Create`。

在`Summary`上，`Cash & cash equivalents`是 5,000.00，`Equity`之下的`Capital Accounts`也是 5,000.00。盈利仍然是零：東主的資金不是收入。

## 4. 建立開支賬目並支付賬單

Manager 並沒有預設一份收入和開支賬目的清單。你要按業務的需要自行建立。

1. 前往`Settings` → `Chart of Accounts`。
2. 在`Profit and Loss Statement`那一邊按一下`New Account`。
3. 把它命名為「租金」，然後按`Create`。用同樣方法建立「銷售」和「辦公室用品」。

現在支付租金：

1. 開啟`Payments`，按一下`New Payment`。
2. 設定`Date`，並在`Paid from`選擇銀行賬戶。
3. 在`Payee`選擇`Other`，然後輸入業主的姓名。
4. 在該行的`Account`選擇`Rent`，並輸入 800。
5. 按一下`Create`。

`Summary`現在顯示開支之下有`Rent` 800.00，淨虧損為 800.00，銀行存款為 4,200.00。

## 5. 向客戶開發票

1. 開啟`Customers`，按一下`New Customer`，輸入名稱，然後按`Create`。
2. 開啟`Sales Invoices`，按一下`New Sales Invoice`。
3. 設定`Issue date`，並選擇`Customer`。
4. 在該行輸入`Description`，在`Account`選擇`Sales`，在`Qty`輸入 1，在`Unit price`輸入 1,500。
5. 按一下`Create`。

你現在看到的，就是客戶將會看到的發票。用`Print`、`PDF`或`Email`把它發出。

查看`Summary`：`Accounts receivable`是 1,500.00，`Sales`是 1,500.00。你有 700.00 的盈利，而銀行結餘沒有變動。不論你是否已經收到款項，這筆銷售都由發票日期起計算。

在`Sales Invoices`清單中，這張發票顯示`Balance due`為 1,500.00。

## 6. 收取款項

1. 用`View`開啟該發票。
2. 按一下`Copy to`，再按`New Receipt`。
3. Manager 會填上客戶、`Accounts receivable`這個賬目、該發票，以及尚欠的金額。在`Received in`選擇銀行賬戶，並設定`Date`。
4. 按一下`Create`。

發票的狀況現在是`Paid in full`。在`Summary`上，`Accounts receivable`回到零，銀行存款為 5,700.00。盈利仍然是 700.00，因為這筆收款只是把一項資產（別人欠你的款項）變成另一項資產（現金）。

## 7. 閱讀結果

你的`Summary`標籤頁應該顯示：

| 資產負債表 | | 收益表 | |
|---|--:|---|--:|
| 現金及現金等價物 | 5,700.00 | 銷售 | 1,500.00 |
| 資本賬戶 | 5,000.00 | 租金 | 800.00 |
| 營業盈餘 | 700.00 | 盈利 (虧蝕) | 700.00 |

`Retained earnings`是 Manager 對企業所保留盈利的稱呼。它永遠等於至今的全部盈利，所以資產負債表是平衡的：資產 5,700，來自東主的 5,000 加上賺取的 700。

按一下任何一個數字。每個數字都會開啟背後的交易。

## 你學到了甚麼

- 流入的金錢是**收款**。流出的金錢是**付款**。兩者都需要一個銀行或現金賬戶，以及一個說明款項用途的賬目。
- **銷售發票**在你開單當日記錄收入，同時記錄客戶欠你的一筆款項。記入`Accounts receivable`的**收款**會清除這筆欠款。
- 有些賬目由 Manager 建立。收入和開支賬目則由你建立。
- `Summary`永遠顯示當前的狀況。無須過賬，也無須結賬。

## 接下來看甚麼

- [正式設定](/start/setup-checklist/)
- [銀行及現金賬戶](/banking/bank-accounts/)
- [銷售發票](/sales/sales-invoices/)
- 如果上面的用語對你來說是新的，請閱讀[十分鐘認識會計](/concepts/the-big-picture/)
