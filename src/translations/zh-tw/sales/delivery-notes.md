---
title: "出貨單"
description: "把貨品離開營業場所與開立帳單分開記錄。"
sourceHash: "e7ca13e9f2eb"
---
出貨單列出交給客戶的貨品。上面有數量，沒有價格。它隨貨品一起送出，由客戶簽收。

在 Manager 中，出貨單只會改變庫存數量，絕不會動到您的帳務。

## 我需要出貨單嗎？

| 您的情況 | 要用出貨單嗎？ |
|---|---|
| 您銷售的是服務 | 不用 |
| 貨品在開立帳單時出貨，或時間相差無幾 | 不用。改為在帳單上勾選`Also acts as delivery note` |
| 您在開立帳單之前或之後出貨，而且需要知道還有哪些尚未出貨 | 要 |
| 您有多個倉庫，而且需要記錄貨品從哪一個倉庫出貨 | 要 |

::: warning 如果您銷售庫存品項，請在兩者之中擇一
在 Manager 中，庫存品項的帳單本身不會把貨品從您的貨架上扣除。它記錄的是您欠客戶貨品（`Qty to deliver`）。當您輸入出貨單，或帳單勾選了`Also acts as delivery note`時，貨品才會從`Qty on hand`中扣除。

如果兩者都不做，`Qty on hand`永遠不會減少。如果您不想使用出貨單，請在銷售帳單的`Form Defaults`中勾選`Also acts as delivery note`，讓每一張新帳單都預設勾選。
:::

## 建立出貨單

開啟`Delivery Notes`。一般的做法是從帳單或銷售訂單著手：開啟該單據，選擇`Copy to` → `New Delivery Note`。

| 欄位 | 輸入內容 |
|---|---|
| `Delivery date` | 貨品出貨的時間 |
| `Reference` | 出貨單號碼 |
| `From` | 貨品出貨的庫存地點 |
| `To` | 客戶 |
| `Order number`、`Invoice number` | 連結到銷售訂單和銷售帳單 |
| `Delivery address` | 取自客戶資料 |
| 明細行 | `Item`、`Description`、`Qty` |

關於這張表單的注意事項：

- 只有客戶資料中有`Delivery address`時，`Delivery address`才會自動填入。Manager 不會改用帳單地址，所以欄位空白時請自行輸入地址。
- 一張出貨單只能從一個庫存地點出貨。從兩個地點出貨的貨品需要兩張出貨單。
- Manager 靠著與銷售訂單的連結，才能解除訂單的`Qty reserved`並算出它的`Status`。`Copy to`會替您填好這些連結。如果您從頭輸入出貨單，請自行選擇訂單和帳單。
- `Custom title`可以替單據改名，例如改為「裝箱單」。
- 客戶退回的貨品：請輸入一張`Qty`為負數的出貨單來搭配[信用票據](/sales/credit-notes/)，除非信用票據已勾選`Also acts as delivery note`。

## 出貨單的作用

對出貨單上的每一個庫存品項：

- `Qty on hand`減少。
- `Qty to deliver`減少，如果已經為這些貨品向客戶開立帳單。
- `Qty to invoice`增加，如果還沒有。等您向客戶開立帳單時，它會再減回來。

`Qty owned`不會改變：所有權是隨帳單移轉給客戶的，不是隨交貨移轉。[Manager 追蹤的各種數量](/inventory/quantities/)中有一個可以實際操作的範例說明這一點。

## 查看還有哪些尚未出貨

- `Customers`標籤的`Qty to deliver`欄：按一下數字即可查看品項。
- `Inventory Items`標籤的`Qty to deliver`欄：按一下數字即可查看客戶。
- `Sales Orders`標籤的`Qty reserved`欄：訂單上既未開立帳單、也未出貨的貨品。

## 查看還有哪些尚未開立帳單

開立帳單之前就已出貨的貨品很容易被忘記。Manager 會讓您一直看得到它們：

- `Customers`標籤的`Qty to invoice`欄：按一下數字即可查看品項。
- `Inventory Items`標籤的`Qty to invoice`欄：按一下數字即可查看客戶。
