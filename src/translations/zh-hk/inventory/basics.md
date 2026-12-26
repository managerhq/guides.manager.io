---
title: "存貨基礎"
description: "甚麼是存貨項目、如何建立，以及買入和賣出時會發生甚麼事。"
sourceHash: "8b1343ea0c40"
---
存貨項目是你買入或自行製造、存放然後出售的實物。Manager 會記錄它的兩件事：你有**多少**，以及它們**花了你多少成本**。

如果你需要知道數量或每種產品的盈利，就應使用存貨項目。如果你只銷售服務，或者買入貨品後立即用掉，就不需要存貨項目。至於經常重複開發票的服務和收費，請使用非存貨項目：參閱[銷售發票](/sales/sales-invoices/)。

## 一段文字說明原理

買入存貨並不是開支，只是把錢換成貨品，而這些貨品會記在資產負債表的`Inventory on hand`內。賣出一件貨品時，會發生兩件事：售價是收入（`Inventory - sales`），而該貨品的成本則由`Inventory on hand`轉為開支（`Inventory - cost`）。兩者的差額就是這宗銷售的毛利。

## 建立項目

透過`Customize`啟用`Inventory Items`。打開它，然後按`New Inventory Item`。

| 欄位 | 作用 |
|---|---|
| `Item code` | 可選填。貨品編號或 SKU。顯示為「編號 - 名稱」。不要使用序號，否則每一件貨品都會變成一個獨立項目 |
| `Item name` | 項目在文件上顯示的名稱 |
| `Unit Name` | 可選填：個、箱、公斤、米。列印在數量之後。一個項目只有一個單位，所以買入、賣出和盤點都要用這個單位 |
| `Valuation method` | 一個標記，用來記錄你採用的方法。Manager 如何計算成本，請參閱[存貨成本計算](/inventory/costing/) |
| `Division` | 如果你使用部門 |
| `Control account` | 如果你為存貨建立了自訂統制賬目 |
| `Reorder point` | 剔選後可設定`Qty desired`，即你想維持的存貨水平。Manager 之後會告訴你要訂購多少 |
| `Custom income account` | 剔選後，此項目的銷售會記入`Inventory - sales`以外的賬目 |
| `Custom expense account` | 剔選後，此項目的銷售成本會記入`Inventory - cost`以外的賬目 |
| `Autofill` → `Line description` | 選擇此項目時填入該行的文字 |
| `Autofill` → `Purchases` → `Unit price` | 你平常的買入價 |
| `Autofill` → `Sales` → `Unit price` | 你平常的售價 |
| `Autofill` → `Tax Code` | 填入該行的稅務編碼 |
| `Hide item name on printed documents` | 只列印編號 |
| `Inactive` | 隱藏你不再出售的項目 |

日後更改項目的自動填寫價格或文字，只會影響新文件。已經輸入的文件會保留原有數字。

新項目沒有數量。如果你手上已有存貨，請輸入開始結餘：參閱[開始結餘](/accountants/starting-balances/)。

新增第一個項目時，賬目表內會出現四個賬目：

| 賬目 | 類別 | 記錄甚麼 |
|---|---|---|
| `Inventory on hand` | 資產 | 你擁有的存貨的成本 |
| `Inventory - sales` | 收入 | 存貨項目的銷售 |
| `Inventory - cost` | 開支 | 已售出項目的成本 |
| `Negative inventory clearing` | 資產 | 通常沒有結餘。參閱[存貨問題](/inventory/troubleshooting/) |

## 買入存貨

在購貨發票的行上選擇項目（如果即場付款，則在付款的行上選擇）。輸入數量和你支付的價格。

以 5.00 買入 10 件：

| 賬目 | 借方 | 貸方 |
|---|--:|--:|
| 現有存貨 | 50.00 | |
| 應付賬款 | | 50.00 |

此時還沒有開支。

## 賣出存貨

在銷售發票的行上選擇項目（如果是現金銷售，則在收款的行上選擇）。輸入數量和售價。

以 12.00 賣出 4 件，每件成本 5.00：

| 賬目 | 借方 | 貸方 |
|---|--:|--:|
| 應收賬款 | 48.00 | |
| 存貨 - 銷售 | | 48.00 |
| 存貨成本價 | 20.00 | |
| 現有存貨 | | 20.00 |

毛利：28.00。第二組的兩行不用你自己輸入。Manager 會按銷售當日該項目的單位成本自動加上。

::: warning 要做到這一點，你必須做兩件事
**1. 告訴 Manager 貨品何時實際到達和離開**。發票改變的是貨品的擁有權，並不會把貨品搬上或搬離你的貨架，除非你剔選`Also acts as goods receipt`（購貨發票）或`Also acts as delivery note`（銷售發票），或者另外輸入貨物收據和送貨單。參閱 [Manager 記錄的各種數量](/inventory/quantities/)。

**2. 保持單位成本是最新的**。銷售成本來自項目的單位成本，而單位成本要在你執行`Inventory Cost Correction`時才會更新。如果項目沒有單位成本，它的銷售就會以零成本入賬。參閱[存貨成本計算](/inventory/costing/)。
:::

## 退貨和換貨

你已開發票的客戶把貨品退回時，以[應付折讓通知書](/sales/credit-notes/)（即發給客戶的貸項通知單）記錄。你把貨品退回已向你開發票的供應商時，以[應收折讓通知書](/purchases/debit-notes/)（即發給供應商的借項通知單）記錄。

如果因為貨款是即場付清而不涉及發票，你可以用一份文件記錄換貨。每個項目各佔一行，並為退回的項目輸入**負數**數量。

| 誰 | 文件 | 正數數量 | 負數數量 |
|---|---|---|---|
| 客戶換貨 | 收款 | 客戶取走的項目 | 客戶帶回來的項目 |
| 你向供應商換貨 | 付款 | 你收到的項目 | 你退回的項目 |

退回的項目要使用與原本銷售或購貨相同的價格和稅務編碼。總額就是差價。總額是負數，表示錢是反方向流動：在收款上，即是你向客戶退款。

::: example
一位客戶以現金 195 買了一盞燈，現在把它帶回來，改為取走一套定價 87 的燈具套裝。輸入一筆有兩行的收款：燈具套裝，數量 1，價格 87；以及燈，數量 −1，價格 195。總額是 −108，即你要退還的金額。燈的數量增加一，燈具套裝的數量減少一。
:::

客戶用收款，供應商用付款，不要反過來用。收款會把各行視為銷售，所以退回的項目會沖銷收入和銷售成本。付款會把各行視為購貨，所以退回的項目會按你輸入的價格從`Inventory on hand`扣除。

## 閱讀「存貨品項」標籤頁

清單一開始有以下各欄：

| 欄 | 意思 |
|---|---|
| `Item name` | |
| `Qty owned` | 你擁有多少 |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | 你擁有的存貨花了你多少成本。這一欄的總計就是你的`Inventory on hand` |

還有很多其他數量欄，可用`Edit columns`加入。它們全部在 [Manager 記錄的各種數量](/inventory/quantities/)中說明。

按任何一個數字，就可以看到背後的交易。

## 一個簡單可行的設定

適合不需要送貨單或貨物收據的小商店或貿易商：

1. 啟用`Inventory Items`、`Suppliers`、`Purchase Invoices`；如果你有賒銷，還要啟用`Customers`和`Sales Invoices`。
2. 在購貨發票的`Form Defaults`中剔選`Also acts as goods receipt`。在銷售發票的`Form Defaults`中剔選`Also acts as delivery note`。
3. 建立你的項目並設定售價。
4. 買賣發生時隨即輸入。
5. 每月一次，或在查看盈利之前，執行`Inventory Cost Correction`。
6. 不時盤點存貨，並把差額銷賬。參閱[地點、轉移及銷賬](/inventory/locations-and-write-offs/)。

## 報告

| 報告 | 顯示 |
|---|---|
| `Inventory Value Summary` | 每個項目在一段期間內的：期初價值、購貨、生產、調整、銷售成本、期末價值 |
| `Inventory Quantity Summary` | 同樣的內容，以數量計 |
| `Inventory Profit Margin` | 每個項目的銷售、銷售成本、盈利和毛利率 |
| `Inventory Price List` | 你的售價 |
| `Inventory Quantity by Location` | 每個地點的現有數量 |
