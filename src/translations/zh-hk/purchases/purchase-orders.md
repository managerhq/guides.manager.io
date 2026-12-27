---
title: "購貨報價單、購貨訂單及貨物收據"
navTitle: "訂單及貨物收據"
description: "向供應商查詢價格、發出訂單，以及在發票以外另行記錄貨物送達。"
sourceHash: "5aa6aea78fda"
---
這三種單據圍繞着購貨發票，但全都不影響你的賬目。

| 單據 | 表達的意思 | 影響賬目 | 影響存貨數量 |
|---|---|---|---|
| 購貨報價單 | 「這個要多少錢？」或「這是供應商的報價」 | 否 | 否 |
| 購貨訂單 | 「我們要訂購這些」 | 否 | `Qty on order` |
| 購貨發票 | 「我們欠供應商款項」 | 是 | 是 |
| 貨物收據 | 「貨物已送達」 | 否 | 是 |

只使用你需要的。即買即取的企業全都不需要。

## 單據流程

每種單據都可以用`Copy to`複製成下一種：

1. 購貨報價單 → `New Purchase Order`
2. 購貨訂單 → `New Goods Receipt`（貨物送達時）
3. 購貨訂單 → `New Purchase Invoice`（賬單送達時）

新單據會與它的來源單據連結。

`Copy to`也可以由銷售跨到購貨。如果你要待客戶下訂單後才買貨，可開啟銷售報價單、銷售訂單或銷售發票，然後使用`Copy to` → `New Purchase Order`。各行會一併帶過來，你只需選擇供應商。如果各行來自多個供應商，就為每個供應商各複製一次，並刪除不適用的行。

## 購貨報價單

啟用`Purchase Quotes`。用來記錄供應商的報價，或發出報價要求。

剔選`Request for quotation`，可產生一份只列出所需物品、不含價格的單據，用來發給供應商。

供應商回覆後，你可以編輯該報價要求，取消剔選`Request for quotation`，再填上他們的價格；也可以保留報價要求不變，把他們的報價另外輸入為第二張購貨報價單。第二種做法可以把兩者都記錄下來。

| 狀況 | 何時出現 |
|---|---|
| `Active` | 未結，即仍然有效（Manager 的畫面把這個狀態顯示為「封存」） |
| `Accepted` | 已由它建立購貨訂單或購貨發票 |
| `Cancelled` | 你已剔選`Cancelled` |

## 購貨訂單

啟用`Purchase Orders`。按`New Purchase Order`，輸入供應商及各行，然後用`Email`、`PDF`或`Print`發給供應商。

| 欄 | 意思 |
|---|---|
| `Order Amount` | 訂單的價值 |
| `Invoice Amount` | 與訂單連結的購貨發票總額 |
| `Invoice Status` | `Uninvoiced`、`Partially Invoiced`或`Invoiced` |
| `Qty on order` | 適用於存貨項目：既未開發票又未收貨的數量 |
| `Status` | `Pending`、`Completed`或`Cancelled` |

存貨項目的購貨訂單會增加這些項目的`Qty on order`，讓你知道有貨正在途中，以免誤把同樣的貨再訂一次。

`Status`告訴你訂單是否仍需要跟進：

- `Pending`：訂單上仍有存貨項目既未開發票又未收貨。
- `Completed`：訂單上的每個存貨項目都已開發票或已收貨，以較早者為準。
- `Cancelled`：你已剔選`Cancelled`。

兩者之一已經足夠，因為從那時起，Manager 會按供應商而不是按訂單來記錄這些貨物。已開發票但尚未收到的貨物顯示在`Qty to receive`中。已收到但尚未開發票的貨物顯示在`Qty awaiting invoice`中。兩者都是`Suppliers`和`Inventory Items`標籤頁上的欄。所以狀況為`Completed`的訂單仍可能有貨物或發票未到，要到那裏去找。背後的原因，請參閱[為甚麼這樣運作](/inventory/quantities/#why-it-works-this-way)。

沒有存貨項目的訂單，在與它連結的發票合計達到`Order Amount`時即為`Completed`。如果訂單既有存貨項目又有其他行，`Status`只跟隨存貨項目，所以也要查看`Invoice Status`。

購貨訂單的行可以指定`Project`。[項目](/accountants/divisions-and-projects/)標籤頁會把尚未開發票的購貨訂單顯示為已承擔成本。

不會履行的訂單，請剔選`Cancelled`。

## 貨物收據

貨物收據記錄貨物已實際送達。它只有數量，沒有價格。

### 我需要貨物收據嗎？

| 你的情況 | 使用貨物收據？ |
|---|---|
| 你沒有存貨 | 不用 |
| 貨物與發票同時送達，或相差無幾 | 不用。在購貨發票上剔選`Also acts as goods receipt` |
| 貨物比發票早到或遲到，而你需要知道哪些貨物尚未送達 | 要 |
| 你有多個存貨地點，需要記錄貨物放到哪裏 | 要 |

::: warning 如果你購買存貨項目，兩種做法必須選其一
在 Manager 中，存貨項目的購貨發票會令貨物歸你所有，但不會把貨物放上你的貨架。貨物會留在`Qty to receive`中，直至你輸入貨物收據，或發票已剔選`Also acts as goods receipt`。

如果你不想使用貨物收據，請在購貨發票的`Form Defaults`中剔選`Also acts as goods receipt`。
:::

### 建立貨物收據

啟用`Goods Receipts`。從購貨訂單或發票複製，或按`New Goods Receipt`。

| 欄位 | 輸入內容 |
|---|---|
| `Date` | 貨物送達的日期 |
| `Reference` | 你自己的編號，或供應商的送貨單編號 |
| `From` | 供應商 |
| `To` | 貨物存放的存貨地點（畫面上這個欄位顯示為「致」） |
| 訂單及發票連結 | 購貨訂單及購貨發票 |
| 行 | `Item`、`Qty` |

它會增加`Qty on hand`。如果供應商已就這些貨物開發票，它會減少`Qty to receive`。如果還未開，它會增加`Qty awaiting invoice`，到你輸入購貨發票時這個數量會再減少。請參閱 [Manager 記錄的各種數量](/inventory/quantities/)。

## 送貨不足

你訂了 100 件，供應商只送來 80 件。

1. 輸入 80 件的貨物收據。`Qty on hand`增加 80，而`Qty awaiting invoice`會顯示 80，直至輸入發票。
2. 如果他們按 100 件全數開發票，`Qty to receive`會顯示 20，直至餘下的貨物送達。
3. 如果他們只按 80 件開發票，訂單會顯示`Partially Invoiced`，而`Qty on order`會顯示 20。
