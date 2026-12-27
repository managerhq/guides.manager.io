---
title: "採購詢價單、採購訂單與貨品入庫單"
navTitle: "訂單與貨品入庫"
description: "向供應商詢價、下訂單，並在帳單之外另行記錄貨品到貨。"
sourceHash: "5aa6aea78fda"
---
這三種單據圍繞著採購帳單。它們都不會影響您的帳戶。

| 單據 | 表達的意思 | 影響帳戶 | 影響庫存數量 |
|---|---|---|---|
| 採購詢價單 | 「這個要多少錢？」或「這是供應商的報價」 | 否 | 否 |
| 採購訂單 | 「我們要訂購這些」 | 否 | `Qty on order` |
| 採購帳單 | 「我們欠供應商錢」 | 是 | 是 |
| 貨品入庫單 | 「貨品已經到了」 | 否 | 是 |

只使用您需要的單據。直接在櫃檯現買的企業，一種都用不到。

## 單據鏈

每一種單據都可以用`Copy to`複製成下一種：

1. 採購詢價單 → `New Purchase Order`
2. 採購訂單 → `New Goods Receipt`，在貨品到貨時
3. 採購訂單 → `New Purchase Invoice`，在帳單寄到時

新的單據會連結到它的來源單據。

`Copy to`也可以從銷售跨到採購。如果您等客戶下單之後才進貨，請開啟報價單、銷售訂單或銷售帳單，並使用`Copy to` → `New Purchase Order`。各行會帶過來，再由您選擇供應商。如果各行來自多家供應商，請為每一家各複製一次，並刪除不相關的行。

## 採購詢價單

啟用`Purchase Quotes`。用它來記錄供應商的報價，或寄出詢價。

勾選`Request for quotation`，可以產生一份只列出您需要的東西、不含價格的單據，用來寄給供應商。

供應商回覆後，可以編輯這份詢價、取消勾選`Request for quotation`並填入他們的價格；也可以讓詢價維持原狀，把他們的報價輸入為第二張採購詢價單。第二種做法會把兩者都留下記錄。

| 狀態 | 何時 |
|---|---|
| `Active` | 尚未結案 |
| `Accepted` | 已經由它建立了採購訂單或採購帳單 |
| `Cancelled` | 您勾選了`Cancelled` |

## 採購訂單

啟用`Purchase Orders`。按一下`New Purchase Order`，輸入供應商和各行，再用`Email`、`PDF` 或`Print`把它寄給供應商。

| 欄 | 意義 |
|---|---|
| `Order Amount` | 訂單的金額 |
| `Invoice Amount` | 連結到它的採購帳單合計 |
| `Invoice Status` | `Uninvoiced`、`Partially Invoiced`或`Invoiced` |
| `Qty on order` | 用於庫存品項：既還沒開帳單、也還沒收貨的數量 |
| `Status` | `Pending`、`Completed`或`Cancelled` |

庫存品項的採購訂單會增加這些品項的`Qty on order`，讓您知道貨已經在路上，不會不小心重複訂購。

`Status`告訴您訂單是否還需要處理：

- `Pending`：訂單上還有任何庫存品項既沒開帳單、也沒收貨。
- `Completed`：訂單上的每個庫存品項都已經開帳單或已經收貨，以先發生者為準。
- `Cancelled`：您勾選了`Cancelled`。

兩者之一就夠了，因為從那時起 Manager 是按供應商追蹤貨品，而不是按訂單追蹤。已開帳單但還沒收到的貨品顯示在`Qty to receive`中。已收到但還沒開帳單的貨品顯示在`Qty awaiting invoice`中。兩者都是`Suppliers`和`Inventory Items`標籤上的欄。所以`Completed`的訂單可能還有貨品或帳單沒到，要找就到那裡找。背後的理由請參閱[為什麼這樣運作](/inventory/quantities/#why-it-works-this-way)。

沒有庫存品項的訂單，在連結的帳單合計達到`Order Amount`時就是`Completed`。如果訂單同時有庫存品項和其他行，`Status`只跟著庫存品項走，所以也請查看`Invoice Status`。

採購訂單的行可以帶有`Project`。[專案](/accountants/divisions-and-projects/)標籤會把尚未開帳單的採購訂單顯示為已承諾成本。

不會履行的訂單，請勾選`Cancelled`。

## 貨品入庫單

貨品入庫單記錄貨品已經實際到貨。它只有數量，沒有價格。

### 我需要貨品入庫單嗎？

| 您的情況 | 要用貨品入庫單嗎？ |
|---|---|
| 您沒有庫存 | 不用 |
| 貨品和帳單同時到，或幾乎同時到 | 不用。請在採購帳單上勾選`Also acts as goods receipt` |
| 貨品比帳單早到或晚到，而且您需要知道哪些還沒到貨 | 要 |
| 您有多個庫存地點，需要記錄貨品放到哪裡 | 要 |

::: warning 如果您購買庫存品項，請在兩種做法中選一種
庫存品項的採購帳單會讓貨品在 Manager 中成為您的，但不會把它們放上您的貨架。在輸入貨品入庫單之前，或在帳單勾選`Also acts as goods receipt`之前，它們會一直留在`Qty to receive`中。

如果您不想使用貨品入庫單，請在採購帳單的`Form Defaults`中勾選`Also acts as goods receipt`。
:::

### 建立貨品入庫單

啟用`Goods Receipts`。從採購訂單或採購帳單複製，或按一下`New Goods Receipt`。

| 欄位 | 輸入內容 |
|---|---|
| `Date` | 貨品到貨的日期 |
| `Reference` | 您自己的號碼，或供應商的出貨單號碼 |
| `From` | 供應商 |
| `To` | 貨品放入的庫存地點 |
| 訂單和帳單連結 | 採購訂單和採購帳單 |
| 各行 | `Item`、`Qty` |

它會增加`Qty on hand`。如果供應商已經為這些貨品開了帳單，它會減少`Qty to receive`。如果還沒有，它會增加`Qty awaiting invoice`，等您輸入採購帳單時再減回來。請參閱[Manager 追蹤的各種數量](/inventory/quantities/)。

## 短交

供應商只送來訂購的 100 件中的 80 件。

1. 貨品入庫單記 80 件。`Qty on hand`增加 80，在輸入帳單之前，`Qty awaiting invoice`會顯示 80。
2. 如果他們開了全部 100 件的帳單，在其餘貨品到貨之前，`Qty to receive`會顯示 20。
3. 如果他們只開 80 件的帳單，訂單會顯示`Partially Invoiced`，`Qty on order`會顯示 20。
