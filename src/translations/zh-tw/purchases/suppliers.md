---
title: "供應商"
description: "新增您賒購往來的企業，並掌握您欠每一家多少錢。"
sourceHash: "d66bb6988759"
---
在 Manager 中，供應商是指開帳單給您、而您稍後才付款的對象。當場付清的東西不需要建立供應商記錄：記錄一筆[付款](/banking/receipts-and-payments/)並輸入名稱即可。

透過`Customize`啟用`Suppliers`標籤。

## 新增供應商

開啟`Suppliers`，按一下`New Supplier`，填寫表單，再按一下`Create`。

| 欄位 | 作用 |
|---|---|
| `Name` | 供應商的名稱 |
| `Code` | 選填。您可以輸入它來代替名稱 |
| `Credit limit` | 供應商允許您欠款的上限。Manager 會顯示還剩多少額度 |
| `Currency` | 如果您有使用外幣就會顯示。之後該供應商的訂單、帳單和折讓單都採用這種貨幣 |
| `Address` | 列印在採購訂單上 |
| `Email` | 用電子郵件寄送採購訂單時使用 |
| `Division` | 如果您有使用部門就會顯示 |
| `Control account` | 如果您為供應商建立了自訂統制帳戶就會顯示 |
| `Inactive` | 在清單中隱藏該供應商 |

有交易的供應商不能刪除，否則這些交易就會失去所屬的供應商。請改為勾選`Inactive`。停用的供應商會以淡色留在`Suppliers`清單的底部，您可以在那裡編輯它們，並再次取消勾選。

`Code`的用處不只是加快輸入：它可以區分兩家同名的供應商，或區分同一家公司中被您設定為不同供應商的兩個訂購部門。如果要記錄供應商的其他資料，例如聯絡人，請新增[自訂欄位](/customize/custom-fields/)。

## 看懂清單

| 欄 | 意義 |
|---|---|
| `Accounts payable` | 您目前欠該供應商的金額，以對方的貨幣表示。按一下可以查看交易 |
| `Status` | 餘額為零時是`Paid`，您欠對方時是`Unpaid`，對方欠您時是`Overpaid` |
| `Available credit` | `Credit limit`減去`Accounts payable` |
| `Qty to receive` | 供應商已開帳單但尚未到貨的貨品 |
| `Qty awaiting invoice` | 已到貨但供應商尚未開帳單的貨品 |
| `Withholding tax payable` | 您從付給該供應商的款項中預扣、但還沒繳給稅務機關的稅款 |
| `Purchase Invoices`、`Purchase Orders`、`Purchase Quotes`、`Debit Notes`、`Goods Receipts`、`Payments` | 各有幾筆。按一下可以查看 |

`Accounts payable`欄的合計，就是資產負債表上的`Accounts payable`這一行。

## 對帳單與帳齡

| 報表 | 顯示內容 |
|---|---|
| `Aged Payables` | 依逾期時間長短列出未付的供應商帳單。可以用來規劃付款 |
| `Supplier Summary` | 某一期間內每家供應商的期初餘額、已開帳單金額、已付金額和期末餘額 |
| `Supplier Statements (Unpaid Invoices)` | 某一家供應商的未付帳單 |
| `Supplier Statements (Transactions)` | 某一期間內與某一家供應商的所有往來，用來核對對方寄給您的對帳單 |

供應商對帳單是供您自己使用的，很少寄給供應商。

在`Supplier Statements (Transactions)` 上，借方和貸方是從您的欠款角度來看的：帳單是貸方，因為它增加了債務；付款則是借方。

只有經過`Accounts payable`的金額才會出現在對帳單上。用一般付款直接記到費用帳戶的帳單不會出現，即使您在`Payee`選了該供應商也一樣。

## 什麼時候完全不需要供應商

如果每張帳單一到您就付清，可以略過`Suppliers`和`Purchase Invoices`，把每張帳單都記錄為一筆記到費用帳戶的付款。這樣就看不到自己欠了多少，因為您從來不會欠款太久。

兩種做法可以混用：給您賒帳的供應商用帳單，商店、水電瓦斯等公用事業和刷卡購買的東西則用一般付款。請記住，一般付款不會用掉您在供應商那裡的訂金或貸項，也不會成為該供應商往來記錄的一部分。若要如此，請輸入採購帳單再付款。

以下情況請使用供應商和採購帳單：

- 您在收到帳單一段時間後才付款，
- 您希望費用計入所屬的月份，而不是付款的月份，
- 您賒購庫存，或
- 您需要一份欠款清單。
