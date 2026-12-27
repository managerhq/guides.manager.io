---
title: "供應商"
description: "加入你以賒賬方式購貨的商戶，並追蹤你欠每一個供應商多少款項。"
sourceHash: "d66bb6988759"
---
在 Manager 中，供應商是指向你發出發票、而你稍後才付款的人。即時付款的東西不需要建立供應商記錄：只要記錄一筆[付款](/banking/receipts-and-payments/)並輸入名稱即可。

用`Customize`啟用`Suppliers`標籤頁。

## 加入供應商

開啟`Suppliers`，按`New Supplier`，填寫表格，再按`Create`。

| 欄位 | 作用 |
|---|---|
| `Name` | 供應商的名稱 |
| `Code` | 選填。輸入時可以用它代替名稱 |
| `Credit limit` | 供應商容許你欠款的上限。Manager 會顯示尚餘多少額度 |
| `Currency` | 如果你有使用外幣，就會顯示。該供應商的訂單、發票及應收折讓通知書（即發給供應商的借項通知單）都會以這種貨幣計算 |
| `Address` | 印在購貨訂單上 |
| `Email` | 以電郵發送購貨訂單時使用 |
| `Division` | 如果你有使用部門，就會顯示 |
| `Control account` | 如果你為供應商建立了自訂統制賬目，就會顯示 |
| `Inactive` | 在清單中隱藏該供應商 |

有交易的供應商不能刪除，否則這些交易會失去所屬的供應商。請改為剔選`Inactive`。停用的供應商會以淡色顯示在`Suppliers`清單的底部，你可以在那裏編輯它們，並取消剔選。

`Code`的用處不只是加快輸入：它可以區分兩個同名的供應商，或同一間公司內被你設定為不同供應商的兩個訂貨部門。如果要記錄供應商的其他資料，例如聯絡人，可加入[自定項目](/customize/custom-fields/)。

## 閱讀清單

| 欄 | 意思 |
|---|---|
| `Accounts payable` | 你現時欠該供應商的款項，以其貨幣計算。按一下可查看有關交易 |
| `Status` | 結餘為零時是`Paid`，你欠他們款項時是`Unpaid`，他們欠你款項時是`Overpaid` |
| `Available credit` | `Credit limit`減`Accounts payable` |
| `Qty to receive` | 供應商已開發票但尚未送達的貨物 |
| `Qty awaiting invoice` | 已送達但供應商尚未開發票的貨物 |
| `Withholding tax payable` | 你從付給該供應商的款項中預扣、而仍未繳交稅務機關的稅款 |
| `Purchase Invoices`、`Purchase Orders`、`Purchase Quotes`、`Debit Notes`、`Goods Receipts`、`Payments` | 每種單據各有多少。按一下可查看 |

`Accounts payable`一欄的總數，就是資產負債表上`Accounts payable`一行的數字。

## 月結單及賬齡分析

| 報告 | 顯示內容 |
|---|---|
| `Aged Payables` | 按逾期時間列出未付的供應商發票。可用來計劃付款 |
| `Supplier Summary` | 每個供應商在某段期間的期初結餘、已開發票金額、已付金額及期末結餘 |
| `Supplier Statements (Unpaid Invoices)` | 某一供應商的未付發票 |
| `Supplier Statements (Transactions)` | 某段期間內與某一供應商的全部往來，用來核對他們寄給你的月結單 |

供應商月結單只供你自己使用，很少會寄給供應商。

在`Supplier Statements (Transactions)`上，借方和貸方是從你所欠款項的角度來看：發票是貸方，因為它增加欠款；付款是借方。

只有經過`Accounts payable`的金額才會出現在月結單上。如果某張賬單是用一筆直接記入開支賬目的普通付款支付，即使你選擇了該供應商作為`Payee`，也不會出現在月結單上。

## 完全不需要供應商的情況

如果你每張賬單都是一收到就付，可以略過`Suppliers`和`Purchase Invoices`，把每張賬單記錄為一筆記入開支賬目的付款。你將無法查看自己欠多少款項，因為你從不會長時間欠款。

兩種做法可以並用：給你賒賬期的供應商用發票，商店、公用事業和所有用卡購買的東西則用普通付款。請記住，普通付款不會動用你存放在供應商處的訂金或折讓，也不會成為該供應商往來記錄的一部分。如有這個需要，請輸入購貨發票，然後支付該發票。

以下情況應使用供應商和購貨發票：

- 你收到賬單後隔一段時間才付款；
- 你希望開支計入它所屬的月份，而不是付款的月份；
- 你以賒賬方式購買存貨；或
- 你需要一份欠款清單。
