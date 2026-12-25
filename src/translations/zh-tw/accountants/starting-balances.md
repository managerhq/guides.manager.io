---
title: "起始餘額"
description: "如何把既有的企業帶進 Manager：選擇啟用日期，並輸入當天您擁有和積欠的金額。"
sourceHash: "54928ee58f72"
---
全新的企業沒有什麼需要帶入：請略過本指南。已經在營運的企業，在開始使用 Manager 的那一天，會有銀行餘額、未付帳單、庫存、設備和債務。這些就是它的起始餘額。

## 選擇啟用日期

選定一個日子，從這一天起的每一筆交易都輸入到 Manager。會計年度的第一天最省事，因為您可以直接取用上年度期末資產負債表的數字。任何一個月的第一天也可以。

您的起始餘額就是**前一天結束時**的餘額。

Manager 沒有啟用日期的欄位。起始餘額只是被放在所有標有日期的交易之前。您只要不輸入日期早於啟用日期的一般交易，就等於遵守了啟用日期。

## 起始餘額在哪裡輸入

前往`Settings` → `Starting Balances`。畫面會為每一種可以有起始餘額的帳戶列出一個區段。開啟某個區段，然後按一下`New Starting Balance`。

| 區段 | 您要輸入的內容 |
|---|---|
| `Bank and Cash Accounts` | 帳戶及其`Cleared balance`：啟用時銀行對帳單上的餘額 |
| `Sales Invoices` | 針對啟用前已收到部分款項的帳單：該帳單和`Partial payment` |
| `Purchase Invoices` | 做法相同，適用於供應商帳單 |
| `Inventory Items` | 每個品項的數量和`Average cost` |
| `Fixed Assets` | 每項資產的`Acquisition cost`和`Accumulated depreciation` |
| `Intangible Assets` | 採購成本和累積攤銷 |
| `Investments` | 數量和`Market price` |
| `Employees` | 餘額是`Debit`還是`Credit`，以及金額 |
| `Capital Accounts` | `Debit`或`Credit`，以及金額 |
| `Special Accounts` | `Debit`或`Credit`，以及金額 |
| `Balance Sheet Accounts` | 適用於您自己建立的帳戶：`Debit`或`Credit`，以及金額 |
| `Exchange Rates` | 啟用時每種外幣的匯率 |

收益和費用帳戶沒有起始餘額。它們從零開始。

::: tip 借方還是貸方？
資產是借方。負債和權益是貸方。所以您欠的借款是貸方。您欠員工的薪資是貸方。員工欠您的錢是借方。
:::

## 銀行帳戶

把啟用日期前一天結束時銀行對帳單上顯示的餘額，輸入到`Cleared balance`。

如果當時您已開出的支票或已存入的款項還沒有出現在對帳單上，請把每一筆都輸入為一般的付款或收款，日期填開立或存入的日期，並讓它保持未結狀態。請參閱[銀行對帳](/banking/reconciliation/)。

檢查時，請看`Bank and Cash Accounts`標籤。`Cleared balance`應該等於對帳單上的餘額，`Actual balance`應該等於舊帳簿上的餘額，兩者的差額則由`Pending deposits`和`Pending withdrawals`構成。

## 客戶與供應商

客戶沒有單一的「期初餘額」。Manager 需要知道哪些帳單尚未付清，這樣款項才能對應到帳單，對帳單和帳齡報表也才會正確。

1. 啟用時尚未付清的每一張帳單，都請在`Sales Invoices`標籤中建立，並使用它**原本**的開立日期、到期日和編號。
2. 如果某張帳單已經收到部分款項，請前往`Settings` → `Starting Balances` → `Sales Invoices`，按一下`New Starting Balance`，選擇該帳單，並在`Partial payment`中輸入已收到的金額。

供應商也用`Purchase Invoices`比照辦理。

如果客戶已經預付款項給您，或者您欠客戶一筆退款，請輸入為信用票據。

::: warning 舊帳單與今年的利潤
日期早於啟用日期的帳單，它的收益就記在那個較早的日期。如果您的`Summary`標籤顯示的是所有期間，這筆收益就會計入利潤數字。若要排除它，請把概要的期間設為目前的會計年度：在`Summary`標籤上按一下`Edit`，勾選`Show balances for specified period`，然後設定日期。請參閱[「概要」標籤](/reports/summary/)。
:::

## 庫存

請在`Settings` → `Starting Balances` → `Inventory Items`中，為每個品項進行下列步驟：

1. 選擇`Inventory Item`。
2. 勾選`Qty on hand`，並輸入每個地點的數量。
3. 如果您已經買進但貨品尚未送達，請勾選`Qty to receive`，並按供應商輸入數量。如果您已經賣出但尚未交貨，請勾選`Qty to deliver`，並按客戶輸入數量。
4. 輸入每單位的`Average cost`。Manager 會顯示`Qty owned`和`Total cost`。

接著為該品項新增單位成本，這樣您最初的幾筆銷售才會帶出成本：請參閱[庫存成本計算](/inventory/costing/)。

::: warning 舊帳單也會異動庫存
您以原本日期輸入的未付帳單，仍然會計入其中的庫存品項。在起始餘額之外，舊的銷售帳單會把它的數量從庫存中扣除，舊的採購帳單則會把它的數量加進庫存。所以某個品項的起始數量，是這些帳單**之前**的數量：

- 把未付的舊銷售帳單上的數量，加到您盤點到的數量上，並且
- 不要計入未付的舊採購帳單上的數量。

如果貨品當時已經交付或已經收到，請在舊帳單上勾選`Also acts as delivery note`或`Also acts as goods receipt`。然後確認`Inventory Items`標籤上的`Qty on hand`等於啟用日期當天貨架上的實際數量。
:::

## 固定資產

先在`Fixed Assets`標籤上建立每一項資產。然後在`Starting Balances` → `Fixed Assets`之下，輸入它原始的`Acquisition cost`，以及截至啟用日期的`Accumulated depreciation`。兩者的差額就是它的帳面價值。

## 資產負債表上的其他項目

借款、應付稅款、應計費用、預付款項：先在會計科目表中建立帳戶，然後在`Balance Sheet Accounts`之下輸入它的餘額。

至於`Tax payable`，最簡單的做法是把啟用時您欠稅務機關的金額，輸入為該帳戶的貸方。

## 如何平衡

每一筆起始餘額都會自動把對方科目記入`Retained earnings`。您永遠不必輸入軋平用的數字，輸入到一半的時候也不會有「不平衡」的情況。

全部輸入完畢後，`Retained earnings`會等於啟用時的資產減負債再減業主資本，這正是它應有的數字。

## 檢查您的成果

1. 開啟`Reports` → `Balance Sheet`，建立一份日期為啟用日期前一天的報表。
2. 把它與舊系統的期末資產負債表逐行比對。
3. 把`Accounts receivable`的合計與舊系統的未付客戶帳單清單比對，並把`Accounts payable`與未付的供應商帳單比對。

如果`Retained earnings`與舊系統不同，表示有項目遺漏或借貸方向輸入錯誤，或者舊的資產負債表本來就不平衡。請找出原因，並修正那一筆起始餘額。不要為了硬湊數字而對`Retained earnings`過一筆調整分錄：這樣會掩蓋錯誤，並讓另一個帳戶繼續錯下去。

## 如果您的舊系統可以匯出試算表

請把它當作檢查清單。試算表上的每一個資產負債表項目，都必須透過上述某個區段進入 Manager。年終試算表上的損益項目已經包含在保留盈餘裡，不需要輸入。

如果您在年度中途啟用，並希望 Manager 裡有今年到目前為止的收益和費用，可以輸入年初以來的各筆交易，也可以過一筆日期為啟用日期前一天的日記分錄，記入每個收益和費用帳戶的本年度累計數，並以`Retained earnings`軋平。
