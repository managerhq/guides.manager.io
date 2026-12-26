---
title: "開始結餘"
description: "如何把現有的企業帶入 Manager：選定開始日期，並輸入當日你擁有和欠下的一切。"
sourceHash: "54928ee58f72"
---
全新的企業沒有甚麼要帶入：可以略過本指南。已經存在的企業，在開始使用 Manager 當日，會有銀行結餘、未付發票、存貨、設備和債務。這些就是它的開始結餘。

## 選定開始日期

選一個日子，由這天起每一筆交易都會輸入 Manager。財政年度的第一天最方便，因為你可以直接採用上年度年結資產負債表上的數字。任何一個月的第一天也可以。

你的開始結餘是**前一天結束時**的結餘。

Manager 沒有開始日期的欄位。開始結餘只是排在所有註明日期的交易之前。只要不輸入日期早於開始日期的一般交易，就等於守住了你的開始日期。

## 在哪裏輸入開始結餘

前往`Settings` → `Starting Balances`。畫面會為每一種可以有開始結餘的賬目列出一個部分。開啟某個部分，然後按`New Starting Balance`。

| 部分 | 輸入的內容 |
|---|---|
| `Bank and Cash Accounts` | 賬戶及其`Cleared balance`：開始時銀行月結單上的結餘 |
| `Sales Invoices` | 用於開始之前已收到部分款項的發票：該發票及`Partial payment` |
| `Purchase Invoices` | 同上，用於供應商發票 |
| `Inventory Items` | 每個項目的數量及`Average cost` |
| `Fixed Assets` | 每項資產的`Acquisition cost`及`Accumulated depreciation` |
| `Intangible Assets` | 購入成本及累積攤銷 |
| `Investments` | 數量及`Market price` |
| `Employees` | 結餘屬於`Debit`還是`Credit`，以及金額 |
| `Capital Accounts` | `Debit`或`Credit`，以及金額 |
| `Special Accounts` | `Debit`或`Credit`，以及金額 |
| `Balance Sheet Accounts` | 用於你自己建立的賬目：`Debit`或`Credit`，以及金額 |
| `Exchange Rates` | 每種外幣在開始時的匯率 |

收入和開支賬目沒有開始結餘。它們由零開始。

::: tip 借方還是貸方？
資產是借方。負債和權益是貸方。所以你欠下的貸款是貸方。你欠員工的工資是貸方。員工欠你的款項是借方。
:::

## 銀行賬戶

在`Cleared balance`中輸入開始日期前一天結束時銀行月結單上顯示的結餘。

如果你已開出的支票或已存入的款項當時尚未出現在月結單上，請把每一筆輸入為一般的付款或收款，日期為開出或存入當日，並保留為待定狀態。見[銀行對賬](/banking/reconciliation/)。

如要核對，請查看`Bank and Cash Accounts`標籤頁。`Cleared balance`應與月結單相同，而`Actual balance`應與舊賬簿上的結餘相同，兩者的差額由`Pending deposits`和`Pending withdrawals`組成。

## 客戶和供應商

客戶並沒有單一個「期初結餘」。Manager 需要知道哪些發票尚未付清，才能把付款與發票配對，月結單和賬齡分析報告才會正確。

1. 每張在開始時尚未付清的發票，都要在`Sales Invoices`標籤頁中建立，並使用它**原來**的發出日期、到期日和參考編號。
2. 如果某張發票已收到部分款項，請前往`Settings` → `Starting Balances` → `Sales Invoices`，按`New Starting Balance`，選擇該發票，並在`Partial payment`中輸入已收到的金額。

供應商也用`Purchase Invoices`照樣處理。

曾預先付款給你的客戶，或你尚欠其退款的客戶，則輸入為應付折讓通知書（即發給客戶的貸項通知單）。

::: warning 舊發票與今年的盈利
日期早於開始日期的發票，其收入會記在那個較早的日期。如果你的`Summary`標籤頁顯示的是所有時間，這筆收入就會計入盈利數字。把「總結」的期間設為當前的財政年度，便可把它剔除：在`Summary`標籤頁上按`Edit`，剔選`Show balances for specified period`，然後設定日期。見[「總結」標籤頁](/reports/summary/)。
:::

## 存貨

在`Settings` → `Starting Balances` → `Inventory Items`中，為每個項目：

1. 選擇`Inventory Item`。
2. 剔選`Qty on hand`，並輸入每個位置的數量。
3. 如果你有已購入但尚未到貨的貨品，請剔選`Qty to receive`，並按供應商輸入。如果你有已售出但尚未交付的貨品，請剔選`Qty to deliver`，並按客戶輸入。
4. 輸入每單位的`Average cost`。Manager 會顯示`Qty owned`和`Total cost`。

然後為該項目加入單位成本，讓你最初的銷售能帶出成本：見[存貨成本計算](/inventory/costing/)。

::: warning 舊發票同樣會令存貨變動
以原來日期輸入的未付發票，仍然會計算其中的存貨項目。舊的銷售發票會把其中的數量從存貨中扣除，舊的購貨發票則會把其中的數量加入存貨，兩者都是在開始結餘之上再作增減。因此，一個項目的開始數量是這些發票**之前**的數量：

- 把未付的舊銷售發票上的數量，加到你點算所得的數量上，以及
- 剔除未付的舊購貨發票上的數量。

如果貨品當時已經交付或收妥，請在舊發票上剔選`Also acts as delivery note`或`Also acts as goods receipt`。然後核對`Inventory Items`標籤頁上的`Qty on hand`，是否等於開始日期當日貨架上的實際數量。
:::

## 固定資產

先在`Fixed Assets`標籤頁上建立每項資產。然後在`Starting Balances` → `Fixed Assets`之下，輸入它原來的`Acquisition cost`，以及截至開始日期的`Accumulated depreciation`。兩者之差就是它的賬面值。

## 資產負債表上的其他項目

貸款、欠繳稅款、應計開支、預付款項：先在賬目表中建立賬目，然後在`Balance Sheet Accounts`之下輸入其結餘。

至於`Tax payable`，最簡單的做法是把開始時欠稅務機關的金額，輸入為該賬目的貸方。

## 如何平衡

每一筆開始結餘都會自動把另一方記入`Retained earnings`。你從來不用輸入平衡數字，輸入到一半時也不會出現「不平衡」的情況。

全部輸入完畢後，`Retained earnings`會等於開始時的資產減負債再減東主資本，這正是它應有的數字。

## 核對你的工作

1. 開啟`Reports` → `Balance Sheet`，建立一份日期為開始日期前一天的報告。
2. 把它與舊系統的年結資產負債表逐行比較。
3. 把`Accounts receivable`的總額與你舊有的未付客戶發票清單比較，並把`Accounts payable`與未付供應商發票比較。

如果`Retained earnings`與舊系統不同，那就是有東西遺漏了或記錯了方向，又或者舊的資產負債表本身並不平衡。找出原因，並修正那筆開始結餘。不要為了湊合數字而向`Retained earnings`記入調整：這樣只會掩蓋錯誤，並令另一個賬目出錯。

## 如果舊系統可以匯出試算表

把它當作核對清單。試算表上每一行資產負債表項目，都必須透過上述其中一個部分進入 Manager。年結試算表上的損益項目已包含在保留盈利（Manager 畫面上稱為「營業盈餘」）之內，不用輸入。

如果你在年度中途開始，並希望 Manager 載有本年度至今的收入和開支，可以輸入年初以來的交易，或者記入一筆日期為開始日期前一天的日記分錄，列出每個收入和開支賬目的年初至今總額，並以`Retained earnings`作為對應方來平衡。
