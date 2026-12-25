---
title: "年終與保留盈餘"
navTitle: "年終"
description: "Manager 沒有結帳分錄。保留盈餘如何運作、會計年度結束時該做什麼，以及一份檢查清單。"
sourceHash: "44fa56712d7b"
---
在許多會計系統裡，您要「結轉年度」：由一道程序把當年度的利潤轉入保留盈餘，並把收益和費用帳戶歸零。Manager 沒有這道程序，因為它不需要。

## 運作方式

過帳到收益或費用帳戶的每一筆金額，也在同一時刻計入資產負債表上的`Retained earnings`。

所以：

- **資產負債表永遠包含截至當日的利潤**。在任何一天，`Retained earnings`都是截至該日所記錄的全部損益，再加上直接過帳到`Retained earnings`的金額。
- **損益表只是把某段日期範圍加總起來**。以 1 月 1 日至 12 月 31 日為範圍，它顯示的就是那一年。新的一年從零開始，是因為您要求的是不同的日期。

::: owner
想像一輛汽車。總里程表顯示這輛車行駛過的全部公里數：那就是保留盈餘。單次里程表顯示從您上次選擇歸零以來的公里數：那就是損益表。開始新的一年，就是按下單次里程表的按鈕。總里程表不受任何影響。
:::

在`Summary`標籤上，右側的`Net profit (loss)` 已經包含在左側的`Retained earnings`裡。

## 在 Manager 裡「結轉到下一年」是什麼意思

只有一件事：變更您查看的日期。

1. 在`Summary`標籤上按一下`Edit`。
2. 勾選`Show balances for specified period`。
3. 把`From`設為新會計年度的第一天。
4. 按一下`Update`。

至於報表，請建立新的報表，或複製去年的報表並變更日期。

## 把本年度利潤與以前年度分開來看

資產負債表只顯示一個`Retained earnings`數字。若要查看它的組成，請使用`Reports` → `Statement of Changes in Equity`。就保留盈餘而言，它會顯示期初餘額、本期損益、其他變動和期末餘額。

## 把利潤轉給業主

利潤如何處理，取決於企業的型態。這些都不是自動進行的。

| 企業型態 | 通常的做法 | 方式 |
|---|---|---|
| 獨資 | 利潤屬於業主。許多人把它留在`Retained earnings`；有些人則轉入業主的資本帳戶 | 日記分錄：借記`Retained earnings`，貸記`Capital Accounts` → 業主 |
| 合夥 | 利潤依合夥契約在合夥人之間分配 | 日記分錄：借記`Retained earnings`，貸記每位合夥人的資本帳戶 |
| 公司 | 利潤留在`Retained earnings`，直到宣告發放股利 | 日記分錄：借記`Retained earnings`，貸記「應付股利」帳戶 |

實例請見[日記分錄](/accountants/journal-entries/)。

## 適合獨資業主的簡易做法

如果您是唯一的業主，全部利潤都是您的，`Retained earnings`裡的一切也都是您的。這樣您就完全不需要資本帳戶，也不需要年終轉帳。

1. 前往`Settings` → `Chart of Accounts`，按一下`Retained earnings`旁邊的`Edit`，替它重新命名，例如改為「業主權益」。
2. 您把錢投入企業時，把收款記到這個帳戶。您把錢取出時，把付款記到這個帳戶。
3. 為這些明細行填上一致的說明，例如「業主提取」和「業主投入資金」。

這樣資產負債表上就只有一行權益。若要查看您今年提取了多少，請建立該年度的`Statement of Changes in Equity`：帳戶的變動會按說明加總，所以所有說明為「業主提取」的明細行會合併成一個數字，顯示在當年度利潤旁邊。

這種做法只適合單一業主的企業。有合夥人或股東時，您需要知道每個人的份額，而這正是[資本帳戶](/assets/capital-accounts/)的用途。

## 年終檢查清單

| 步驟 | 指南 |
|---|---|
| 把每個銀行帳戶與年終日的銀行對帳單核對 | [銀行對帳](/banking/reconciliation/) |
| 清空`Suspense`和未分類的銀行交易 | [「暫計帳簿」帳戶](/accountants/suspense/) |
| 檢視`Aged Receivables`。沖銷收不回來的欠款 | [客戶](/sales/customers/) |
| 檢視`Aged Payables`。確認有沒有尚未輸入的供應商帳單 | [供應商](/purchases/suppliers/) |
| 盤點庫存。沖銷短缺的數量。執行`Inventory Cost Correction` | [庫存成本計算](/inventory/costing/) |
| 輸入當年度的折舊 | [固定資產與折舊](/assets/fixed-assets/) |
| 輸入應計項目和預付項目 | [日記分錄](/accountants/journal-entries/) |
| 如果您有外幣，輸入年終日的匯率 | [設定貨幣](/currencies/setup/) |
| 把`Tax payable`與您的稅務申報書核對 | [稅務報表](/tax/tax-reports/) |
| 產生損益表、資產負債表和試算表 | [財務報表](/reports/financial-statements/) |
| 製作備份並妥善保存 | [備份與還原](/admin/backup/) |
| 把鎖定日期設為年終日 | [鎖定日期](/accountants/lock-date/) |
| 把`Summary`的期間移到新的年度 | 見上文 |
