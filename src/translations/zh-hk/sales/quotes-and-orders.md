---
title: "報價單及銷售訂單"
navTitle: "報價單及訂單"
description: "發出報價單，把它轉為訂單，再轉為發票。每種文件的用途，以及其狀況的含義。"
sourceHash: "543675053929"
---
報價單和訂單在發票之前出現。兩者都不影響你的賬目：它們記錄的是意向，不是銷售。

| 文件 | 表示 | 影響賬目 | 影響存貨數量 |
|---|---|---|---|
| 報價單 | 「價錢會是這樣」 | 否 | 否 |
| 銷售訂單 | 「客戶已同意購買」 | 否 | 預留存貨 |
| 銷售發票 | 「客戶欠我們款項」 | 是 | 是 |
| 送貨單 | 「貨品已經交付」 | 否 | 是 |

只使用你需要的文件便可。很多公司都直接開出發票。

## 文件鏈

每份文件都可以在其檢視畫面上用`Copy to`轉為下一份文件。Manager 會複製客戶和各行內容，並把新文件連結到舊文件。

1. 建立報價單，並發出。
2. 客戶接受：打開報價單，按`Copy to` → `New Sales Order`。
3. 你準備好收費：打開訂單，按`Copy to` → `New Sales Invoice`。
4. 你付運貨品：打開發票或訂單，按`Copy to` → `New Delivery Note`。

日期和參考編號不會複製，因此每份文件都有自己的日期和編號。你也可以跳過某些步驟：報價單可以直接複製為發票。

## 報價單

開啟`Sales Quotes`。按`New Sales Quote`。

表格與發票相似，但有以下分別：

| 欄位 | 含義 |
|---|---|
| `Valid for` … `Days` | 報價的有效期。過期後，報價單會顯示為已過期 |
| `Cancelled` | 剔選以標記客戶拒絕或你已撤回的報價單 |
| `Hide total amount` | 適用於只列出單價而不列出總計的報價單 |

除了單純報價之外的用途：

- **向尚未成為客戶的人報價**。把`Customer`留空，並在`Billing address`輸入名稱和地址。它們會印在平常的位置。如果報價促成生意，到時才建立客戶。在此之前，把報價單複製為訂單或發票時，名稱不會帶過去。
- **多個方案供選擇**。把每個方案各列一行，並剔選`Hide total amount`，這樣報價單便不會把客戶只會選其一的方案加在一起。
- **形式發票、建議書或價目表**。剔選`Custom title`，並輸入文件應使用的名稱。
- **為重複訂單更新價格**。打開先前的發票，按`Copy to` → `New Sales Quote`。

### 報價單狀況

狀況由 Manager 得出，不用你設定。

| 狀況 | 何時出現 |
|---|---|
| `Active` | 報價單尚未有結果，而且仍在有效期內（Manager 的畫面把這個狀態顯示為「封存」，意思是仍然有效） |
| `Accepted` | 已由它建立銷售訂單或銷售發票 |
| `Expired` | 有效期已過，而沒有訂單或發票 |
| `Cancelled` | 你剔選了`Cancelled` |

報價單只會透過與訂單或發票的連結變為`Accepted`。`Copy to`會建立這個連結。如果你自行輸入訂單或發票，請在其`Sales Quote`欄位選擇該報價單。

`Active`和`Expired`的報價單都是正在等候決定的報價單。請保持清單準確：客戶拒絕時，剔選`Cancelled`而不要刪除報價單，這樣便可以保留你曾經報價的記錄。

## 銷售訂單

開啟`Sales Orders`。按`New Sales Order`，或由報價單複製。

銷售訂單記錄客戶已作出承諾。當訂單與發票之間有一段時間差距時，它最有用：例如貨品需要製造或購入，或者分批送貨。

### 訂單的欄

| 欄 | 含義 |
|---|---|
| `Order Amount` | 訂單的價值 |
| `Invoice Amount` | 與訂單連結的發票的總額 |
| `Invoice Status` | `Uninvoiced`、`Partially Invoiced`或`Invoiced` |
| `Qty reserved` | 適用於存貨項目：既未開出發票又未送貨的數量 |
| `Status` | `Pending`、`Completed`或`Cancelled` |

`Status`告訴你訂單是否仍需要跟進：

- `Pending`：訂單上仍有存貨項目既未開出發票又未送貨。
- `Completed`：訂單上的每個存貨項目都已開出發票或已送貨，以較早者為準。
- `Cancelled`：你已剔選`Cancelled`。

兩者之一已經足夠，因為從那時起，Manager 會按客戶而不是按訂單來追蹤這些貨品。已開出發票但尚未送貨的貨品顯示在`Qty to deliver`中。已送貨但尚未開出發票的貨品顯示在`Qty to invoice`中。兩者都是`Customers`和`Inventory Items`標籤頁上的欄。所以狀況為`Completed`的訂單仍可能有送貨或發票未完成，要到那裏去找。背後的原因，請參閱[為甚麼這樣運作](/inventory/quantities/#why-it-works-this-way)。

沒有存貨項目的訂單，在與它連結的發票合計達到`Order Amount`時即為`Completed`。如果訂單既有存貨項目又有其他行，`Status`只跟隨存貨項目，所以也要查看`Invoice Status`。

訂單狀況不反映付款情況：付款是在發票上追蹤的。

不會繼續進行的訂單，請剔選`Cancelled`。

### 訂單與存貨

包含存貨項目的銷售訂單會預留這些項目。該項目的`Qty reserved`會增加，`Qty available`會減少，讓你看到貨架上的存貨已經答應給別人。當你就該訂單開出發票或送貨時，預留便會解除，貨品會轉到`Qty to deliver`或`Qty to invoice`。參閱[Manager 記錄的各種數量](/inventory/quantities/)。

### 就訂單的一部分開出發票

把訂單複製為發票，然後移除或減少暫時不收費的行。訂單會顯示`Partially Invoiced`。其餘部分日後重複同樣的步驟。每張發票都必須保留與訂單的連結，即發票上的`Sales Order`欄位。

`Invoice Status`比較的是金額，不是各行內容。當連結的發票合計至少達到`Order Amount`時，訂單便是`Invoiced`。如果最終開出發票的金額少於訂單所列，例如價格有變，訂單會一直維持`Partially Invoiced`，直至你編輯訂單使兩者相符。從頭輸入而沒有連結到訂單的發票完全不會計算在內。

### 分批送貨

把訂單複製為送貨單，只保留現在付運的貨品。日後把每張送貨單複製為發票，或在最後就整張訂單開出發票。在此之前，你已送出的貨品會顯示在該客戶的`Qty to invoice`中。

## 提示

- 讓報價單、訂單和發票各有自己的編號序列。在每個標籤頁的`Form Defaults`中開啟`Automatic reference`。
- 想修訂報價單時：按`Clone`複製，修改複本，並在原來的報價單上剔選`Cancelled`。
- 報價單和訂單可以設為重覆。參閱[重覆交易](/customize/recurring-transactions/)。
