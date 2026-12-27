---
title: "送貨單"
description: "把貨品離開你處所的記錄與開出發票分開處理。"
sourceHash: "e7ca13e9f2eb"
---
送貨單列出交給客戶的貨品。上面有數量，沒有價格。它隨貨品一併送出，由客戶簽收。

在 Manager 中，送貨單只會改變存貨數量，絕不會影響你的賬目。

## 我需要送貨單嗎？

| 你的情況 | 要用送貨單嗎？ |
|---|---|
| 你銷售的是服務 | 不用 |
| 貨品在開出發票時送出，或時間相差無幾 | 不用。改為在發票上剔選`Also acts as delivery note` |
| 你在開出發票之前或之後才付運，並需要知道還有甚麼尚未送出 | 要 |
| 你有多個貨倉，並需要記錄貨品由哪一個貨倉送出 | 要 |

::: warning 如果你銷售存貨項目，兩者必須選其一
在 Manager 中，存貨項目的發票本身不會把貨品從你的貨架上扣除。它記錄的是你欠客戶貨品（`Qty to deliver`）。當你輸入送貨單，或發票已剔選`Also acts as delivery note`時，貨品才會從`Qty on hand`中扣除。

如果兩者都不做，`Qty on hand`永遠不會減少。如果你不想使用送貨單，請在銷售發票的`Form Defaults`中剔選`Also acts as delivery note`，讓每張新發票都預設啟用這個選項。
:::

## 建立送貨單

開啟`Delivery Notes`。通常的做法是由發票或銷售訂單開始：打開該文件，按`Copy to` → `New Delivery Note`。

| 欄位 | 輸入內容 |
|---|---|
| `Delivery date` | 貨品送出的日期 |
| `Reference` | 送貨單的編號 |
| `From` | 貨品送出的存貨位置 |
| `To` | 客戶 |
| `Order number`、`Invoice number` | 連結到銷售訂單和銷售發票 |
| `Delivery address` | 取自客戶記錄 |
| 各行 | `Item`、`Description`、`Qty` |

關於這份表格，有幾點需要知道：

- 只有在客戶記錄中填有`Delivery address`時，`Delivery address`才會自動填入。Manager 不會改用賬單地址代替，所以如果欄位是空白的，請自行輸入地址。
- 一張送貨單只能從一個存貨位置取貨。貨品由兩個位置送出，便需要兩張送貨單。
- Manager 是靠與銷售訂單的連結來解除訂單的`Qty reserved`，並得出訂單的`Status`的。`Copy to`會替你填好這些連結。如果你從頭輸入一張送貨單，請自行選擇訂單和發票。
- `Custom title`可為文件改名，例如改為「裝箱單」。
- 客戶退回貨品時：輸入一張`Qty`為負數的送貨單，配合[應付折讓通知書](/sales/credit-notes/)（即發給客戶的貸項通知單）使用；如果應付折讓通知書已剔選`Also acts as delivery note`，則不用這樣做。

## 它的作用

送貨單上的每個存貨項目：

- `Qty on hand`減少。
- `Qty to deliver`減少，如果已就這些貨品向客戶開出發票。
- `Qty to invoice`增加，如果還未開出。到你向客戶開出發票時，它會再減少。

`Qty owned`不變：擁有權是隨發票轉移給客戶的，不是隨送貨轉移。[Manager 記錄的各種數量](/inventory/quantities/)用一個可以親手試用的例子解釋了這一點。

## 查看還有甚麼尚未送出

- `Customers`標籤頁的`Qty to deliver`欄：按一下數字可查看有關項目。
- `Inventory Items`標籤頁的`Qty to deliver`欄：按一下數字可查看有關客戶。
- `Sales Orders`標籤頁的`Qty reserved`欄：訂單上既未開出發票又未送貨的貨品。

## 查看還有甚麼尚未開出發票

未開發票就先送出的貨品很容易忘記。Manager 會讓你一直看到它們：

- `Customers`標籤頁的`Qty to invoice`欄：按一下數字可查看有關項目。
- `Inventory Items`標籤頁的`Qty to invoice`欄：按一下數字可查看有關客戶。
