---
title: "報價單與銷售訂單"
navTitle: "報價單與訂單"
description: "寄出報價單，把它轉成訂單，再轉成帳單。說明每種單據的用途，以及各種狀態的意義。"
sourceHash: "543675053929"
---
報價單和訂單出現在帳單之前。兩者都不會影響您的帳務：它們記錄的是意向，而不是銷售。

| 單據 | 表示 | 影響帳務 | 影響庫存數量 |
|---|---|---|---|
| 報價單 | 「這樣要花這麼多錢」 | 否 | 否 |
| 銷售訂單 | 「客戶已同意購買」 | 否 | 預留庫存 |
| 銷售帳單 | 「客戶欠我們款項」 | 是 | 是 |
| 出貨單 | 「貨品已經交付」 | 否 | 是 |

只使用您需要的單據就好。許多企業都是直接開立帳單。

## 單據鏈

每一種單據都可以用檢視畫面上的`Copy to`轉成下一種單據。Manager 會複製客戶和明細行，並把新單據連結到舊單據。

1. 建立報價單，並寄出。
2. 客戶接受了：開啟報價單，選擇`Copy to` → `New Sales Order`。
3. 您準備好要請款了：開啟訂單，選擇`Copy to` → `New Sales Invoice`。
4. 您出貨了：開啟帳單或訂單，選擇`Copy to` → `New Delivery Note`。

日期和編號不會複製，所以每張單據各有自己的日期和編號。您也可以跳過某些步驟：報價單可以直接複製成帳單。

## 報價單

開啟`Sales Quotes`。按一下`New Sales Quote`。

表單與帳單類似，差別如下：

| 欄位 | 意義 |
|---|---|
| `Valid for` … `Days` | 報價的有效期間。過了之後，報價單會顯示為已過期 |
| `Cancelled` | 勾選後可標記客戶已拒絕或您已撤回的報價單 |
| `Hide total amount` | 用於只列出單價而不列總計的報價單 |

除了單純報價之外的用途：

- **給還不是客戶的對象報價**。讓`Customer`留空，並在`Billing address`中輸入名稱和地址。它們會列印在平常的位置。如果報價談成了生意，到時再建立客戶。在那之前，把報價單複製成訂單或帳單時，名稱不會帶過去。
- **多個方案供選擇**。把每個方案各列一行，並勾選`Hide total amount`，這樣報價單就不會把客戶只會擇一的幾個方案加總起來。
- **形式發票、提案書或價目表**。勾選`Custom title`，並輸入單據要採用的名稱。
- **為重複訂購更新價格**。開啟先前的帳單，選擇`Copy to` → `New Sales Quote`。

### 報價單狀態

狀態由 Manager 判斷，不是由您設定。

| 狀態 | 何時 |
|---|---|
| `Active` | 報價單尚未結案，而且仍在有效期間內 |
| `Accepted` | 已根據它建立銷售訂單或銷售帳單 |
| `Expired` | 有效期間已過，而且沒有訂單或帳單 |
| `Cancelled` | 您勾選了`Cancelled` |

報價單只有透過與訂單或帳單的連結，才會變成`Accepted`。`Copy to`會建立這個連結。如果您自行輸入訂單或帳單，請在其`Sales Quote`欄位中選擇該報價單。

`Active`和`Expired`的報價單就是還在等待決定的報價單。請讓清單如實反映現況：客戶拒絕時，請勾選`Cancelled`而不要刪除報價單，這樣您才能保留當初報價內容的記錄。

## 銷售訂單

開啟`Sales Orders`。按一下`New Sales Order`，或從報價單複製。

銷售訂單記錄客戶已經承諾購買。當下單與開立帳單之間有一段時間差時，它最有用：例如貨品需要生產或進貨，或是要分批交貨。

### 訂單的欄

| 欄 | 意義 |
|---|---|
| `Order Amount` | 訂單的金額 |
| `Invoice Amount` | 與訂單連結的帳單合計 |
| `Invoice Status` | `Uninvoiced`、`Partially Invoiced`或`Invoiced` |
| `Qty reserved` | 用於庫存品項：既尚未開立帳單、也尚未出貨的數量 |
| `Status` | `Pending`、`Completed`或`Cancelled` |

`Status`告訴您訂單是否還需要處理：

- `Pending`：訂單上還有任何庫存品項既未開立帳單、也未出貨。
- `Completed`：訂單上的每個庫存品項都已開立帳單或已出貨，以先發生者為準。
- `Cancelled`：您勾選了`Cancelled`。

兩者之一就夠了，因為從那時起 Manager 是按客戶追蹤貨品，而不是按訂單追蹤。已開立帳單但尚未出貨的貨品顯示在`Qty to deliver`中。已出貨但尚未開立帳單的貨品顯示在`Qty to invoice`中。兩者都是`Customers`和`Inventory Items`標籤上的欄。所以`Completed`的訂單可能還有出貨或帳單沒完成，要找就到那裡找。背後的理由請參閱[為什麼這樣運作](/inventory/quantities/#why-it-works-this-way)。

沒有庫存品項的訂單，在連結的帳單合計達到`Order Amount`時就是`Completed`。如果訂單同時有庫存品項和其他明細行，`Status`只跟著庫存品項走，所以也請查看`Invoice Status`。

訂單狀態與付款無關：付款是在帳單上追蹤的。

不會繼續進行的訂單，請勾選`Cancelled`。

### 訂單與庫存

庫存品項的銷售訂單會預留這些品項。該品項的`Qty reserved`增加，`Qty available`減少，讓您看得出貨架上的庫存已經答應給別人。當您針對訂單開立帳單或出貨時，預留就會解除，貨品則移到`Qty to deliver`或`Qty to invoice`。請參閱 [Manager 追蹤的各種數量](/inventory/quantities/)。

### 為訂單的一部分開立帳單

把訂單複製成帳單，並移除或減少暫時還不請款的明細行。訂單會顯示`Partially Invoiced`。其餘部分日後再重複同樣的做法。每張帳單都必須保留與訂單的連結，也就是帳單上的`Sales Order`欄位。

`Invoice Status`比較的是金額，不是明細行。只要連結的帳單合計達到或超過`Order Amount`，訂單就是`Invoiced`。如果您最後開立的帳單金額少於訂單金額，例如因為價格變動，訂單會一直停在`Partially Invoiced`，直到您把訂單修改成相符為止。從頭輸入而沒有連結到訂單的帳單完全不會計入。

### 分批交貨

把訂單複製成出貨單，內容是您現在要出的貨。之後再把每張出貨單複製成帳單，或是最後就整張訂單一次開立帳單。在那之前，您已出貨的數量會顯示在該客戶的`Qty to invoice`中。

## 小訣竅

- 讓報價單、訂單和帳單各有自己的編號序列。請在每個標籤的`Form Defaults`中開啟`Automatic reference`。
- 想要修改的報價單：用`Clone`複製它，修改複本，並在原報價單上勾選`Cancelled`。
- 報價單和訂單可以定期重複。請參閱[定期交易](/customize/recurring-transactions/)。
