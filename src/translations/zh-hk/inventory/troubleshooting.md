---
title: "存貨問題及解決方法"
navTitle: "存貨問題"
description: "負數數量、銷售成本為零、負存貨清算有結餘，以及永遠不會減少的數量。"
sourceHash: "2d39c5898243"
---
大部分存貨問題都出於以下三個原因之一：文件輸入的次序不對、「也可作為」方格，或者單位成本已經過時。本頁列出各種徵狀及其解決方法。

## 現有數量永遠不減少（或永遠不增加）

**徵狀**：你已經賣了幾個月貨，`Qty on hand`卻沒有變。`Qty to deliver`很大。

**原因**：你的銷售發票沒有剔選`Also acts as delivery note`，而你又沒有輸入送貨單。購貨方面的情況也一樣：`Qty to receive`很大，是因為購貨發票沒有剔選`Also acts as goods receipt`。

**解決方法**：

1. 為了日後着想，在`Sales Invoices`和`Purchase Invoices`標籤頁的`Form Defaults`中剔選這個方格。
2. 至於現有的發票，在這兩個標籤頁中使用`Batch Update`，一次過為所有發票剔選這個方格。參閱[清單及批次工具](/customize/lists-and-bulk-tools/)。

參閱 [Manager 記錄的各種數量](/inventory/quantities/)。

## 銷售成本是零，或盈利看來太高

**徵狀**：`Inventory - cost`是零或者低得不合理。`Inventory Profit Margin`顯示的毛利率接近 100%。

**原因**：項目沒有單位成本，或者單位成本已經過時。

**解決方法**：執行`Inventory Cost Correction`：`Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`，然後按`Apply Changes`。參閱[存貨成本計算](/inventory/costing/)。

## 擁有數量或現有數量是負數

**徵狀**：某個數量低於零，以紅色顯示。

**原因**：根據你的記錄，你賣出或送出的數量比你買入或收到的多。Manager 容許這種情況，因為現實中銷售往往比購貨先輸入。常見原因：

| 原因 | 解決方法 |
|---|---|
| 購貨尚未輸入 | 輸入它 |
| 購貨的日期在銷售之後 | 更正日期 |
| 購貨輸入到另一個項目之下 | 編輯該宗購貨，選擇正確的項目 |
| 一宗銷售輸入了兩次 | 刪除重複的一筆 |
| 你開始使用 Manager 之前已有存貨 | 為該項目輸入開始結餘 |
| 單位不一致：以箱買入，逐件賣出 | 統一使用一個單位，或用生產訂單轉換 |

按一下該數量，就可以按日期順序查看交易，找出它最初在哪裏變成負數。

::: note 以現金銷售你還沒有的貨品
收款一定會即時把貨品從貨架取走。如果你為缺貨的貨品收了款，該項目就會變成負數，而`Qty to deliver`中不會有任何顯示來提醒你客戶仍在等候。請自行記下欠客戶甚麼貨品。或者把這宗銷售記錄為一張沒有剔選`Also acts as delivery note`的銷售發票，再為該發票輸入一筆收款：這樣貨品就會顯示在`Qty to deliver`中，直至你交貨為止。
:::

## 負存貨清算有結餘

**徵狀**：一個名為`Negative inventory clearing`的賬目在`Summary`標籤頁中有結餘。

**這是甚麼**：當項目的擁有數量是零或負數時，貨架上就沒有東西可讓`Inventory on hand`估值。仍然附在該項目上的任何成本金額，會改為顯示在`Negative inventory clearing`中，這樣`Inventory on hand`就只會顯示你實際擁有的存貨的價值。

那裏有結餘，意思是：這些項目的數量是零或以下，而它們的成本尚未結清。

**解決方法**：

1. 按一下結餘。Manager 會列出有關的項目。
2. 處理成因：通常是有購貨漏了輸入或輸入得太遲，如上表所述。
3. 按`Recalculate`以執行`Inventory Cost Correction`。

項目重新有存貨，而成本又重新計算之後，結餘就會自動清零。

如果一個你不再存貨的項目仍有少量餘額，同一畫面上有`New Journal Entry`按鈕。它會準備一筆分錄，把所選的結餘轉到`Inventory - cost`。

## 「存貨品項」標籤頁的總成本與資產負債表不符

**檢查**：

- `Negative inventory clearing`：那裏的金額不在`Inventory on hand`內。
- 自訂統制賬目：指派到另一個統制賬目的項目，會在資產負債表的另一行。
- 日期：標籤頁顯示的是今天的狀況；你的資產負債表可能是另一個日期的。

`Reports` → `Inventory Value Summary`會為每個項目核對期初價值、變動和期末價值。

## 項目的平均成本看來不對

按一下該項目的`Total cost`或`Qty owned`，就可以列出每宗交易及其金額。

| 你看到 | 意思 |
|---|---|
| 一宗購貨有數量但沒有金額，或者有金額但沒有數量 | 該行輸入錯誤。編輯該文件 |
| 一宗外幣購貨的價值很奇怪 | 該發票的匯率不對 |
| 一張購貨發票的價格已含稅，卻沒有稅務編碼 | 稅款被計入了成本 |
| 日期相近的銷售，單位成本卻相差很遠 | 單位成本是手動輸入的，或者早就應該執行更正。執行`Inventory Cost Correction` |

## 我更改了一宗舊購貨，銷售成本卻沒有變

單位成本只會在你執行`Inventory Cost Correction`時更新。請執行它。

如果該期間已鎖定，期內的單位成本不會被更改。參閱[鎖定日期](/accountants/lock-date/)。

## 我無法刪除存貨項目

它最少在一份文件上使用過。Manager 會列出這些文件。請改為在該項目上剔選`Inactive`：它會從清單中消失，但歷史記錄會保留。
