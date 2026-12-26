---
title: "「總結」標籤頁"
description: "怎樣閱讀每個業務的第一個畫面、設定它涵蓋的期間，以及利用它找出問題。"
sourceHash: "8e867a6b164a"
---
`Summary`是每個業務的第一個標籤頁。它並排顯示兩份主要的財務報表，而且永遠是最新的：

| 左邊：`Balance Sheet` | 右邊：`Profit and Loss Statement` |
|---|---|
| 企業擁有甚麼、欠了甚麼 | 企業賺了多少、花了多少 |
| `Assets`、`Liabilities`、`Equity` | 收入、開支、`Net profit (loss)` |
| 某一日期的狀況 | 某一期間的總額 |

賬目及其次序取決於你的[賬目表](/accountants/chart-of-accounts/)。

## 怎樣閱讀

先看五個數字。

| 看這裏 | 它告訴你 |
|---|---|
| `Net profit (loss)` | 企業在該期間是賺錢還是虧蝕 |
| `Cash & cash equivalents` | 你有多少錢 |
| `Accounts receivable` | 客戶欠你多少 |
| `Accounts payable` | 你欠供應商多少 |
| `Equity`總額 | 假如所有東西都按賬面值出售、所有債項都按賬面值清還，剩下來屬於東主的金額 |

有兩項檢查可確定賬目是否妥當：

- 資產 = 負債 + 權益。這在 Manager 中永遠成立。
- 沒有`Suspense`這一行。如果有，即表示有些東西尚未完成：請參閱[暫記賬](/accountants/suspense/)。

如果你對這些用語感到陌生，請閱讀[十分鐘認識會計](/concepts/the-big-picture/)。

## 每個數字都是連結

按一下任何結餘，便可查看它由甚麼組成。

- `Accounts receivable` → 有結餘的客戶清單 → 某一位客戶的發票及付款 → 單據。
- 某個開支賬目 → 過賬至該賬目的每一筆交易。
- `Retained earnings` → 背後的收入及開支過賬。

`Transactions`按鈕會列出業務中的每一筆過賬。

## 設定期間

新業務會顯示歷來輸入的所有資料。第一年這樣沒有問題。之後，收益表的一邊會把所有年度加在一起，所以你要設定期間。

1. 在`Summary`標籤頁上，按標題旁邊的`Edit`。
2. 剔選`Show balances for specified period`。
3. 輸入`From`：你當前財政年度的第一天。
4. `To`（畫面上顯示為「致」，即結束日期）保留為今天，或者選擇一個日期。選用今天的話，畫面永遠是最新的，而日期在將來的交易則要到了當天才會計入。
5. 按`Update`。

之後，資產負債表會顯示截至`To`日期的狀況，而收益表則涵蓋`From`至`To`的期間。

每個財政年度開始時，請回來把`From`日期向前移。在 Manager 中開始新的一年，要做的就只有這一步：請參閱[年結](/accountants/year-end/)。

::: tip 從另一個系統轉過來？
如果你輸入了日期早於開始日期的舊未付發票，請立即設定期間。否則，這些舊發票的收入會計入所顯示的盈利之中。
:::

## 編輯表格中的其他選項

| 選項 | 作用 |
|---|---|
| `Show balances on cash basis` | 略去未付的發票，令收入和開支在付款時才計算。只影響顯示。請參閱[盈利不等於現金](/concepts/profit-vs-cash/) |
| `Show account codes` | 在每個賬目的名稱旁邊顯示其編碼 |
| `Exclude zero balances` | 隱藏沒有結餘的賬目 |
| `Groups to collapse` | 把所選的群組各自顯示為一行，令畫面較短 |

## 營業盈餘與淨盈利

左邊的`Retained earnings`已經包含右邊顯示的`Net profit (loss)`。盈利屬於東主，所以從賺取的一刻起，它就是權益的一部分。Manager 沒有在年結時把它「結轉」的步驟。

## 「總結」不是用來發送的報告

它是一個工作畫面。如需列印、以電郵發送或交給銀行的報表，請使用`Reports`標籤頁：請參閱[財務報表](/reports/financial-statements/)。

## 隱藏數字

工作區頂部附近有兩個小圖示，當有人從旁窺看或你正在分享畫面時很有用：一個可摺疊標籤頁清單，另一個可隱藏財務數字。
