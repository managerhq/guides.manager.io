---
title: "年結及保留盈利"
navTitle: "年結"
description: "Manager 沒有結賬分錄。保留盈利如何運作，財政年度結束時要做甚麼，以及一份核對清單。"
sourceHash: "44fa56712d7b"
---
在許多會計系統中，你要「結賬」：有一個程序把該年度的盈利轉入保留盈利，並把收入和開支賬目重設為零。Manager 沒有這樣的程序，因為它並不需要。

## 運作原理

每一筆記入收入或開支賬目的金額，都會同時計入資產負債表上的`Retained earnings`（即保留盈利，Manager 畫面上稱為「營業盈餘」）。

因此：

- **資產負債表必定包括至今的盈利**。在任何日期，`Retained earnings`都是截至當日所記錄的全部損益，再加上直接記入`Retained earnings`的金額。
- **收益表只是把一段日期範圍內的金額加起來**。由 1 月 1 日至 12 月 31 日，它顯示的就是那一年。新一年由零開始，是因為你查詢的是另一段日期。

::: owner
以汽車為例。里程錶顯示車輛至今行駛過的每一公里：那就是保留盈利。行程錶顯示自你上次選擇重新計算以來的公里數：那就是收益表。開始新的一年，就是按下行程錶的按鈕。里程錶絲毫不受影響。
:::

在`Summary`標籤頁上，右邊的`Net profit (loss)`已包含在左邊的`Retained earnings`之內。

## 「跨年結轉」在 Manager 中的意思

只有一件事：更改你查看的日期。

1. 在`Summary`標籤頁上按`Edit`。
2. 剔選`Show balances for specified period`。
3. 把`From`設為新財政年度的第一天。
4. 按`Update`。

至於報告，可建立新報告，或複製去年的報告並更改日期。

## 把本年度盈利與以往年度分開查看

資產負債表只顯示一個`Retained earnings`數字。如要查看它的組成，請使用`Reports` → `Statement of Changes in Equity`。就保留盈利而言，它會顯示期初結餘、期內盈利或虧損、其他變動，以及期末結餘。

## 把盈利轉給東主

盈利如何處理，視乎企業的類型而定。以下各項都不會自動進行。

| 企業 | 通常的做法 | 方法 |
|---|---|---|
| 獨資經營者 | 盈利屬於東主。許多人把它留在`Retained earnings`；有些人把它轉到東主的資本賬戶 | 日記分錄：借記`Retained earnings`，貸記`Capital Accounts` → 東主 |
| 合夥 | 盈利按協議由合夥人攤分 | 日記分錄：借記`Retained earnings`，貸記每位合夥人的資本賬戶 |
| 公司 | 盈利留在`Retained earnings`，直至宣派股息 | 日記分錄：借記`Retained earnings`，貸記「應付股息」賬目 |

實例見[日記分錄](/accountants/journal-entries/)。

## 獨資經營者的簡化設定

如果你是唯一的東主，全部盈利都屬於你，`Retained earnings`內的一切也屬於你。這樣你可以完全不用資本賬戶和年結轉賬。

1. 前往`Settings` → `Chart of Accounts`，按`Retained earnings`旁邊的`Edit`並把它改名，例如改為「東主權益」。
2. 當你把資金投入企業時，把收款記入該賬目。當你提取資金時，把付款記入該賬目。
3. 為這些行填寫一致的敘述，例如「提用」和「投入資金」。

資產負債表上便只有一行權益。如要查看你今年提取了多少，請建立該年度的`Statement of Changes in Equity`：該賬目的變動會按敘述彙總，所以所有敘述為「提用」的行會合成一個數字，顯示在年度盈利旁邊。

這種做法只適合只有一位東主的企業。如有合夥人或股東，你需要知道每個人所佔的份額，這正是[資本賬戶](/assets/capital-accounts/)的用途。

## 年結核對清單

| 步驟 | 指南 |
|---|---|
| 把每個銀行賬戶與年結日的月結單對賬 | [銀行對賬](/banking/reconciliation/) |
| 清空`Suspense`和未分類的銀行交易 | [暫記賬](/accountants/suspense/) |
| 檢視`Aged Receivables`。把不會收回的欠款銷賬 | [客戶](/sales/customers/) |
| 檢視`Aged Payables`。查看有沒有尚未輸入的供應商發票 | [供應商](/purchases/suppliers/) |
| 盤點存貨。把短缺的數量銷賬。執行`Inventory Cost Correction` | [存貨成本計算](/inventory/costing/) |
| 輸入該年度的折舊 | [固定資產及折舊](/assets/fixed-assets/) |
| 輸入應計項目和預付款項 | [日記分錄](/accountants/journal-entries/) |
| 如有外幣，輸入年結日的匯率 | [設定貨幣](/currencies/setup/) |
| 把`Tax payable`與你的報稅表核對 | [稅務報告](/tax/tax-reports/) |
| 編製收益表、資產負債表和試算表 | [財務報表](/reports/financial-statements/) |
| 製作備份並妥善保存 | [備份及還原](/admin/backup/) |
| 把鎖定日期設為年結日 | [鎖定日期](/accountants/lock-date/) |
| 把`Summary`的期間移到新年度 | 見上文 |
