---
title: "庫存基礎"
description: "什麼是庫存品項、如何建立，以及買進和賣出時會發生什麼事。"
sourceHash: "8b1343ea0c40"
---
庫存品項是您買進或自行製造、存放並出售的實體物品。Manager 會追蹤它的兩件事：您有**多少數量**，以及它們**花了您多少成本**。

需要掌握數量或每項產品的利潤時，請使用庫存品項。如果您只銷售服務，或者買進的貨品馬上就用掉，就不需要用到它。對於經常重複開立帳單的服務和費用，請使用非庫存項目：請參閱[銷售帳單](/sales/sales-invoices/)。

## 用一段話說明原理

進貨不是費用。它只是把錢換成貨品，而這些貨品列在資產負債表的`Inventory on hand`中。賣出品項時會發生兩件事：售價是收益（`Inventory - sales`），該品項的成本則從`Inventory on hand`轉為費用（`Inventory - cost`）。兩者的差額就是這筆銷售的毛利。

## 建立品項

用`Customize`啟用`Inventory Items`。開啟後按一下`New Inventory Item`。

| 欄位 | 作用 |
|---|---|
| `Item code` | 選填。料號或 SKU。顯示為「編號 - 名稱」。請勿使用序號，否則每一件都會變成一個獨立的品項 |
| `Item name` | 品項在單據上顯示的名稱 |
| `Unit Name` | 選填：個、箱、公斤、公尺。列印在數量之後。一個品項只有一個單位，因此買進、賣出和盤點都要用這個單位 |
| `Valuation method` | 一個標記，用來記錄您採用的方法。Manager 如何計算成本，請參閱[庫存成本計算](/inventory/costing/) |
| `Division` | 如果您使用部門 |
| `Control account` | 如果您為庫存建立了自訂統制帳戶 |
| `Reorder point` | 勾選後可設定`Qty desired`，也就是您希望維持的庫存水準。Manager 之後會告訴您該訂購多少 |
| `Custom income account` | 勾選後，此品項的銷售會記入`Inventory - sales`以外的帳戶 |
| `Custom expense account` | 勾選後，此品項的銷售成本會記入`Inventory - cost`以外的帳戶 |
| `Autofill` → `Line description` | 選擇此品項時填入明細行的文字 |
| `Autofill` → `Purchases` → `Unit price` | 您平常的進貨價 |
| `Autofill` → `Sales` → `Unit price` | 您平常的售價 |
| `Autofill` → `Tax Code` | 填入明細行的稅項 |
| `Hide item name on printed documents` | 只列印編號 |
| `Inactive` | 隱藏您不再銷售的品項 |

日後變更品項的自動填入價格或文字，只會影響新的單據。已經輸入的單據會保留原來的數字。

新品項沒有數量。對於您已經持有的庫存，請輸入起始餘額：請參閱[起始餘額](/accountants/starting-balances/)。

新增第一個品項時，會計科目表（Manager 中稱為「帳項」）會出現四個帳戶：

| 帳戶 | 類型 | 內容 |
|---|---|---|
| `Inventory on hand` | 資產 | 您所擁有庫存的成本 |
| `Inventory - sales` | 收益 | 庫存品項的銷售 |
| `Inventory - cost` | 費用 | 已售出品項的成本 |
| `Negative inventory clearing` | 資產 | 通常沒有餘額。請參閱[庫存問題](/inventory/troubleshooting/) |

## 進貨

在採購帳單的明細行選擇品項（如果當場付款，則在付款的明細行選擇）。輸入數量和您支付的價格。

以單價 5.00 買進 10 件：

| 帳戶 | 借方 | 貸方 |
|---|--:|--:|
| 現有庫存 | 50.00 | |
| 應付帳款 | | 50.00 |

此時還沒有費用。

## 銷貨

在銷售帳單的明細行選擇品項（現金銷售則在收款的明細行選擇）。輸入數量和售價。

以單價 12.00 賣出 4 件，每件成本 5.00：

| 帳戶 | 借方 | 貸方 |
|---|--:|--:|
| 應收帳款 | 48.00 | |
| 庫存 - 銷售 | | 48.00 |
| 庫存 - 成本 | 20.00 | |
| 現有庫存 | | 20.00 |

毛利：28.00。後面兩行完全不必自己輸入。Manager 會依照銷售當日該品項的單位成本自動加上。

::: warning 要讓這一切正常運作，您必須做到兩件事
**1. 告訴 Manager 貨品實際到貨和出貨的時間**。帳單改變的是貨品的所有權。它不會讓貨品上架或下架，除非您勾選`Also acts as goods receipt`（採購帳單）或`Also acts as delivery note`（銷售帳單），或另外輸入貨品入庫單和出貨單。請參閱[Manager 追蹤的各種數量](/inventory/quantities/)。

**2. 讓單位成本保持最新**。銷售成本取自品項的單位成本，而單位成本要在您執行`Inventory Cost Correction`時才會更新。如果品項沒有單位成本，它的銷售會以零成本入帳。請參閱[庫存成本計算](/inventory/costing/)。
:::

## 退貨與換貨

您已開立帳單的客戶退回貨品時，以[信用票據](/sales/credit-notes/)記錄。您把貨品退還給已向您開立帳單的供應商時，以[折讓單](/purchases/debit-notes/)記錄。

如果貨品是當場付清、沒有開立帳單，您可以用一張單據記錄換貨。每個品項各佔一行，並為退回的品項輸入**負數**數量。

| 對象 | 單據 | 正數數量 | 負數數量 |
|---|---|---|---|
| 客戶換貨 | 收款 | 客戶帶走的品項 | 客戶退回的品項 |
| 您向供應商換貨 | 付款 | 您取得的品項 | 您退回的品項 |

退回的品項請使用與原銷售或原採購相同的價格和稅項。總計就是價差。總計為負數表示錢往反方向走：在收款上，代表您要退款給客戶。

::: example
一位客戶以現金 195 買了一盞燈，後來把它帶回來，改拿一組定價 87 的燈具組。請輸入一筆有兩行的收款：燈具組，數量 1，價格 87；以及燈，數量 −1，價格 195。總計為 −108，也就是您要退還的金額。燈增加一盞，燈具組減少一組。
:::

對客戶請使用收款，對供應商請使用付款，不要顛倒。收款把明細行視為銷售，因此退回的品項會沖銷收益和銷售成本。付款把明細行視為採購，因此退回的品項會依您輸入的價格從`Inventory on hand`轉出。

## 看懂「庫存品項」標籤

清單一開始有以下各欄：

| 欄 | 意義 |
|---|---|
| `Item name` | |
| `Qty owned` | 您擁有的數量 |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | 您所擁有的庫存花了多少成本。此欄的合計就是您的`Inventory on hand` |

另外還有許多數量欄。可用`Edit columns`加入。這些欄都在[Manager 追蹤的各種數量](/inventory/quantities/)中說明。

按一下任何數字，即可查看其背後的交易。

## 簡單可行的設定方式

適用於不需要出貨單或貨品入庫單的小型商店或貿易商：

1. 啟用`Inventory Items`、`Suppliers`、`Purchase Invoices`；如果您有賒銷，也啟用`Customers`和`Sales Invoices`。
2. 在採購帳單的`Form Defaults`中勾選`Also acts as goods receipt`。在銷售帳單的`Form Defaults`中勾選`Also acts as delivery note`。
3. 建立品項並設定售價。
4. 採購和銷售發生時就輸入。
5. 每月一次，或在查看利潤之前，執行`Inventory Cost Correction`。
6. 不定期盤點庫存，並將差額銷帳。請參閱[地點、異動與銷帳](/inventory/locations-and-write-offs/)。

## 報表

| 報表 | 顯示內容 |
|---|---|
| `Inventory Value Summary` | 每個品項在某段期間的：期初價值、採購、生產、調整、銷售成本、期末價值 |
| `Inventory Quantity Summary` | 同上，但以數量表示 |
| `Inventory Profit Margin` | 每個品項的銷售、銷售成本、利潤和毛利率 |
| `Inventory Price List` | 您的售價 |
| `Inventory Quantity by Location` | 各地點的現有數量 |
