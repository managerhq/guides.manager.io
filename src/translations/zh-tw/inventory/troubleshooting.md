---
title: "庫存問題與解決方法"
navTitle: "庫存問題"
description: "數量為負、銷售成本為零、「負庫存清算」有餘額，以及數量始終不減少。"
sourceHash: "2d39c5898243"
---
大多數庫存問題都出於以下三個原因之一：單據輸入的順序不對、「也作為」核取方塊，或單位成本過時。本頁列出各種症狀及其解決方法。

## 現有數量始終不減少（或始終不增加）

**症狀**：您已經銷售了好幾個月，`Qty on hand`卻沒有變動。`Qty to deliver`很大。

**原因**：您的銷售帳單沒有勾選`Also acts as delivery note`，您也沒有輸入出貨單。採購這一邊的情況則是：`Qty to receive`很大，因為採購帳單沒有勾選`Also acts as goods receipt`。

**解決方法**：

1. 往後的單據：在`Sales Invoices`和`Purchase Invoices`標籤的`Form Defaults`中勾選該方塊。
2. 現有的帳單：在這些標籤中使用`Batch Update`，一次為所有帳單勾選該方塊。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。

請參閱[Manager 追蹤的各種數量](/inventory/quantities/)。

## 銷售成本為零，或利潤看起來太高

**症狀**：`Inventory - cost`為零或低得離譜。`Inventory Profit Margin` 顯示的毛利率接近 100%。

**原因**：品項沒有單位成本，或單位成本已經過時。

**解決方法**：執行`Inventory Cost Correction`：`Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`，然後按`Apply Changes`。請參閱[庫存成本計算](/inventory/costing/)。

## 持有數量或現有數量為負

**症狀**：某個數量低於零，以紅色顯示。

**原因**：依照您的記錄，您賣出或送出的數量比買進或收到的還多。Manager 允許這種情況，因為實務上銷售常常比採購先輸入。常見的原因：

| 原因 | 解決方法 |
|---|---|
| 採購尚未輸入 | 輸入採購 |
| 採購的日期晚於銷售 | 更正日期 |
| 採購記到了別的品項 | 編輯該採購，選擇正確的品項 |
| 某筆銷售輸入了兩次 | 刪除重複的那一筆 |
| 開始使用 Manager 之前就已有庫存 | 為該品項輸入起始餘額 |
| 單位不一致：整箱買進、單件賣出 | 統一使用同一個單位，或用生產訂單轉換 |

按一下該數量，即可依日期順序查看交易，找出它從哪裡開始變成負數。

::: note 現金銷售尚未到貨的貨品
收款一定會立即把貨品從架上取走。如果您為缺貨的東西收了款，該品項會變成負數，而且`Qty to deliver`中不會出現任何提醒，告訴您客戶還在等貨。請自行記下尚欠的貨品。或者把這筆銷售記錄成不勾選`Also acts as delivery note`的銷售帳單，再針對該帳單輸入一筆收款：這樣在您交貨之前，貨品都會顯示在`Qty to deliver`中。
:::

## 「負庫存清算」有餘額

**症狀**：`Summary`標籤中，一個名為`Negative inventory clearing`的帳戶顯示有餘額。

**這是什麼**：當品項的持有數量為零或負數時，架上沒有任何東西可供`Inventory on hand`評價。仍附在該品項上的成本金額會改為顯示在`Negative inventory clearing`中，讓`Inventory on hand`始終只顯示您實際擁有的庫存價值。

這裡有餘額表示：這些品項的數量為零或更少，而它們的成本尚未結清。

**解決方法**：

1. 按一下該餘額。Manager 會列出相關的品項。
2. 處理原因：通常是採購漏記或太晚輸入，如上表所示。
3. 按一下`Recalculate`以執行`Inventory Cost Correction`。

一旦該品項重新有了庫存，且成本重新計算，餘額就會自行清除。

如果某個您已不再備貨的品項還留有小額餘額，同一個畫面上有`New Journal Entry`按鈕。它會準備一筆分錄，把選擇的餘額轉到`Inventory - cost`。

## 「庫存品項」標籤的總成本與資產負債表不符

**請檢查**：

- `Negative inventory clearing`：這裡的金額不包含在`Inventory on hand`中。
- 自訂統制帳戶：指定到其他統制帳戶的品項，會列在資產負債表的另一行。
- 日期：此標籤顯示的是今天的狀況；您的資產負債表可能是另一個日期的。

`Reports` → `Inventory Value Summary`會為每個品項核對期初價值、異動和期末價值。

## 品項的平均成本看起來不對

按一下品項的`Total cost`或`Qty owned`，即可列出每筆交易及其金額。

| 您看到的情況 | 意義 |
|---|---|
| 某筆採購有數量卻沒有金額，或有金額卻沒有數量 | 明細行輸入錯誤。請編輯該單據 |
| 某筆外幣採購的價值很奇怪 | 該帳單上的匯率有誤 |
| 採購帳單的價格含稅卻沒有稅項 | 稅額被計入成本 |
| 相近日期的銷售以差異極大的單位成本計算 | 單位成本是手動輸入的，或早該執行更正了。請執行`Inventory Cost Correction` |

## 我改了一筆舊的採購，銷售成本卻沒有變化

單位成本只有在您執行`Inventory Cost Correction`時才會更新。請執行它。

如果該期間已鎖定，其中的單位成本不會被變更。請參閱[鎖定日期](/accountants/lock-date/)。

## 我無法刪除庫存品項

它至少用在一張單據上。Manager 會列出這些單據。請改為在該品項上勾選`Inactive`：它會從清單中消失，但歷史記錄會保留。
