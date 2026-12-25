---
title: "「概要」標籤"
description: "如何解讀每個企業的第一個畫面、設定它涵蓋的期間，並用它來找出問題。"
sourceHash: "8e867a6b164a"
---
`Summary`是每個企業的第一個標籤。它並排顯示您的兩份主要財務報表，而且隨時保持最新：

| 左邊：`Balance Sheet` | 右邊：`Profit and Loss Statement` |
|---|---|
| 企業擁有什麼、欠了什麼 | 企業賺了多少、花了多少 |
| `Assets`、`Liabilities`、`Equity` | 收益、費用、`Net profit (loss)` |
| 某一日期的狀況 | 某一期間的合計 |

帳戶及其順序來自您的[會計科目表](/accountants/chart-of-accounts/)。

## 如何解讀

先看五個數字。

| 查看 | 它告訴您 |
|---|---|
| `Net profit (loss)` | 企業在這段期間是賺錢還是虧錢 |
| `Cash & cash equivalents` | 您有多少錢 |
| `Accounts receivable` | 客戶欠您多少 |
| `Accounts payable` | 您欠供應商多少 |
| `Equity`的總計 | 如果一切都按帳面價值賣掉、所有債務都還清，還能留給業主多少 |

有兩項檢查可以確認帳簿是否正常：

- 資產 = 負債 + 權益。在 Manager 中這永遠成立。
- 沒有`Suspense`這一行。如果有，表示有資料尚未完成：請參閱[「暫計帳簿」帳戶](/accountants/suspense/)。

如果這些用語對您來說很陌生，請閱讀[十分鐘學會計](/concepts/the-big-picture/)。

## 每個數字都是連結

按一下任何餘額，就能看到它是由什麼組成的。

- `Accounts receivable` → 有餘額的客戶清單 → 某一位客戶的帳單和付款 → 單據。
- 某個費用帳戶 → 過入該帳戶的每一筆交易。
- `Retained earnings` → 它背後的收益和費用過帳。

`Transactions`按鈕會列出企業中的每一筆過帳。

## 設定期間

新的企業會顯示曾經輸入的全部資料。第一年這樣沒有問題。之後，損益表那一邊會把所有年度加在一起顯示，所以要設定期間。

1. 在`Summary`標籤上，按一下標題旁邊的`Edit`。
2. 勾選`Show balances for specified period`。
3. 輸入`From`：您目前會計年度的第一天。
4. 讓`To`保持為今天，或選擇一個日期。設為今天時，畫面永遠是最新的，日期在未來的交易要等到那一天才會納入。
5. 按一下`Update`。

之後，資產負債表會顯示`To`日期當天的狀況，損益表則涵蓋`From`到`To`的期間。

每個會計年度開始時，請回來把`From`日期往後移。在 Manager 中開始新的年度就只需要這樣做：請參閱[年終](/accountants/year-end/)。

::: tip 從其他系統轉換過來？
如果您輸入了日期早於啟用日期的舊未付帳單，請立刻設定期間。否則這些舊帳單上的收益會計入畫面顯示的利潤。
:::

## 編輯表單中的其他選項

| 選項 | 作用 |
|---|---|
| `Show balances on cash basis` | 略去未付的帳單，讓收益和費用在付款時才計入。僅供顯示之用。請參閱[利潤不等於現金](/concepts/profit-vs-cash/) |
| `Show account codes` | 在每個帳戶的名稱旁顯示編碼 |
| `Exclude zero balances` | 隱藏沒有餘額的帳戶 |
| `Groups to collapse` | 把所選的群組各顯示為一行，讓畫面更簡短 |

## 保留盈餘與淨利

左邊的`Retained earnings`已經包含右邊顯示的`Net profit (loss)`。利潤屬於業主，所以從賺得的那一刻起，它就是權益的一部分。Manager 沒有在年底把它「結轉」過去的步驟。

## 「概要」不是用來寄送的報表

它是工作用的畫面。要列印、用電子郵件寄出或交給銀行的報表，請使用`Reports`標籤：請參閱[財務報表](/reports/financial-statements/)。

## 隱藏數字

工作區頂端附近有兩個小圖示，在有人從您背後看螢幕或您正在分享畫面時很有用：一個會收合標籤清單，另一個會遮蔽財務數字。
