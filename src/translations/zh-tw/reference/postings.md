---
title: "每種交易的過帳內容"
description: "參考：Manager 從每一種單據推導出的借方和貸方，包括稅、庫存和外幣的影響。"
sourceHash: "68c539744401"
---
Manager 儲存的是單據，總分類帳則是從單據推導出來的。本頁列出每種單據的過帳內容。您可以用它來預測一張單據的影響、解釋某個數字，或在撰寫透過 [API](/admin/api/) 建立單據的軟體時參考。

慣例：

- **Dr** 是借方，**Cr** 是貸方。
- 除非另有說明，過帳日期為單據的日期。
- 「該行的帳戶」是指在該行上選擇的帳戶，或由該行上的項目所隱含的帳戶。
- 統制帳戶一律連同其子帳戶一起過帳：客戶、供應商、員工、資產等等。
- 金額按單據的匯率換算為基準貨幣。

## 不產生過帳的單據

這些單據記錄的是意向或實物的移動。它們絕不會影響帳戶餘額。

| 單據 | 影響 |
|---|---|
| 報價單、採購詢價單 | 無 |
| 銷售訂單 | `Qty reserved` |
| 採購訂單 | `Qty on order` |
| 出貨單 | `Qty on hand`減少。`Qty to deliver`減少；如果貨品尚未開立帳單，則是`Qty to invoice`增加 |
| 貨品入庫單 | `Qty on hand`增加。`Qty to receive`減少；如果貨品尚未開立帳單，則是`Qty awaiting invoice`增加 |
| 庫存異動 | `Qty on hand`在地點之間移動 |

請參閱[Manager 追蹤的各種數量](/inventory/quantities/)。

## 銀行與現金

### 收款

| | 帳戶 |
|---|---|
| Dr | 銀行或現金帳戶（屬於`Cash & cash equivalents`），金額為總計 |
| Cr | 該行的帳戶，金額為每行的淨額 |
| Cr | 稅項的帳戶（通常是`Tax payable`），金額為每行的稅額 |

額外的影響：

- 含有庫存品項的行是現金銷售：它還會過入「銷售帳單」一節所示的那一組銷售成本分錄，並使`Qty on hand`和`Qty owned`減少。
- 沒有帳戶的行會過入`Suspense`。
- 使用`Fixed total`時，總計與各行之間的任何差額都會過入`Suspense`。

### 付款

| | 帳戶 |
|---|---|
| Dr | 該行的帳戶，金額為每行的淨額 |
| Dr | 稅項的帳戶，金額為每行的稅額 |
| Cr | 銀行或現金帳戶，金額為總計 |

含有庫存品項的行會借記`Inventory on hand`，並使`Qty on hand`和`Qty owned`增加。

### 帳戶轉帳

| | 帳戶 |
|---|---|
| Dr | 收到款項的銀行帳戶 |
| Cr | 付出款項的銀行帳戶 |

兩個銀行帳戶直接過帳。只有當一筆轉帳以個別的付款和收款記錄，而且兩者都歸入`Inter Account Transfers`帳戶時，才會用到這個帳戶：請參閱[帳戶之間的轉帳](/banking/transfers/)。

### 銀行對帳

不產生過帳。它把對帳單餘額與已結算的交易互相比較。

## 銷售

### 銷售帳單

| | 帳戶 |
|---|---|
| Dr | `Accounts receivable`（客戶，本帳單），金額為總計 |
| Cr | 該行的帳戶，金額為每行的淨額。庫存品項則為`Inventory - sales`，或該品項的自訂收益帳戶 |
| Cr | 稅項的帳戶，金額為稅額 |

每一個含有庫存品項的行，另外還有：

| | 帳戶 | 金額 |
|---|---|---|
| Dr | `Inventory - cost`，或該品項的自訂費用帳戶 | 數量 × 該品項在帳單日期的單位成本 |
| Cr | `Inventory on hand` | 同上 |

選項：

| 選項 | 過帳 |
|---|---|
| `Rounding` | 捨入差額過入`Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable`（客戶），Cr `Accounts receivable`，金額為預扣的稅額 |

數量：`Qty owned`減少。`Qty to deliver`增加；如果勾選了`Also acts as delivery note`，則是`Qty on hand`減少。如果貨品在開立帳單之前已經交貨，`Qty to invoice`會減少，`Qty to deliver`不變。

### 信用票據

與銷售帳單相反。

| | 帳戶 |
|---|---|
| Dr | 該行的帳戶，淨額 |
| Dr | 稅項的帳戶，稅額 |
| Cr | `Accounts receivable`（客戶；所選的帳單，或自動配對） |

庫存品項：Dr `Inventory on hand`，Cr `Inventory - cost`，按信用票據日期的單位成本計算。

### 逾期付款手續費

| | 帳戶 |
|---|---|
| Dr | `Accounts receivable`（客戶，該帳單） |
| Cr | `Late payment fees` |

### 計費時間

| 時點 | Dr | Cr |
|---|---|---|
| 輸入時 | `Billable time`（客戶） | `Billable time - movement` |
| 開立帳單時，按帳單日期 | `Billable time - movement` | `Billable time`（客戶） |
| | （同時帳單明細行貸記`Billable time - invoiced`） | |
| 沖銷時，按沖銷日期 | `Billable time - movement` | `Billable time`（客戶） |

### 預扣稅收據

| | 帳戶 |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable`（客戶） |

## 採購

### 採購帳單

| | 帳戶 |
|---|---|
| Dr | 該行的帳戶，淨額。庫存品項則為`Inventory on hand` |
| Dr | 稅項的帳戶，稅額 |
| Cr | `Accounts payable`（供應商，本帳單），金額為總計 |

選項：

| 選項 | 過帳 |
|---|---|
| `Freight-in` | 運費金額按各庫存行的價值比例加到這些行上 |
| `Withholding tax` | Dr `Accounts payable`，Cr `Withholding tax payable`（供應商） |

數量：`Qty owned`增加。`Qty to receive`增加；如果勾選了`Also acts as goods receipt`，則是`Qty on hand`增加。如果貨品在開立帳單之前已經收到，`Qty awaiting invoice`會減少，`Qty to receive`不變。

### 折讓單

與採購帳單相反：Dr `Accounts payable`；Cr 該行的帳戶或`Inventory on hand`；Cr 稅額。

### 費用報銷

| | 帳戶 |
|---|---|
| Dr | 該行的帳戶，淨額 |
| Dr | 稅項的帳戶，稅額 |
| Cr | 取決於`Paid by`：員工 → `Employee clearing account`；資本帳戶 → `Capital Accounts`；費用報銷支付人 → `Expense claims` |

## 薪資

### 薪資單

| | 帳戶 | 金額 |
|---|---|---|
| Dr | 每個所得項目的費用帳戶 | 所得 |
| Cr | 每個扣除項目的帳戶 | 扣除 |
| Cr | `Employee clearing account`（員工） | 淨薪酬 = 所得 − 扣除 |
| Dr | 每個提撥項目的費用帳戶 | 提撥 |
| Cr | 每個提撥項目的負債帳戶 | 提撥 |

## 資產

### 折舊紀錄

| | 帳戶 |
|---|---|
| Dr | `Fixed assets - depreciation`，或該資產的自訂費用帳戶 |
| Cr | `Fixed assets, accumulated depreciation`（資產） |

### 攤提紀錄

| | 帳戶 |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization`（資產） |

### 固定資產或無形資產的處分

這不是單據：它是在資產上勾選處分核取方塊之後產生的。在處分日期：

| | 帳戶 | 金額 |
|---|---|---|
| Dr | 累計折舊（資產） | 累計折舊 |
| Dr | `Fixed assets - loss on disposal`，或所選的帳戶 | 帳面價值 |
| Cr | `Fixed assets, at cost`（資產） | 成本 |

記到該資產的成本上、日期在處分日期當天或之前的出售所得，會減少轉入處分損失的金額。請參閱[固定資產](/assets/fixed-assets/)。

## 庫存

### 庫存銷帳

| | 帳戶 | 金額 |
|---|---|---|
| Dr | 所選的銷帳帳戶（預設：「庫存銷帳」費用帳戶） | 數量 × 當日的單位成本 |
| Cr | `Inventory on hand` | 同上 |

### 生產訂單

| | 帳戶 | 金額 |
|---|---|---|
| Cr | `Inventory on hand`，每一種材料 | 數量 × 單位成本 |
| Cr | 所加入的每個非庫存成本帳戶 | 輸入的金額 |
| Dr | `Inventory on hand`，製成品 | 以上各項的合計 |

### 單位成本

上面提到的每一個「單位成本」，都是該品項在`Settings` → `Inventory Unit Costs`中，日期在交易日期當天或之前的最新一筆記錄。沒有記錄時，成本為零。請參閱[庫存成本計算](/inventory/costing/)。

## 日記分錄

完全就是所輸入的借方和貸方；使用了稅項時，再加上稅額行。借貸不平衡的差額會過入`Suspense`。

## 起始餘額

每一筆起始餘額過入它自己的帳戶，對方金額則取自`Retained earnings`。起始餘額排在所有有日期的交易之前。請參閱[起始餘額](/accountants/starting-balances/)。

## 稅

| 明細行上的情況 | 過帳 |
|---|---|
| 未稅金額 | 淨額過入該行的帳戶；稅額另外加上，並過入稅項的帳戶 |
| 含稅金額 | 稅額 = 金額 ÷ (100 + 稅率) × 稅率，從金額中扣出；其餘過入該行的帳戶 |
| `Reverse charged`稅項 | 稅額過帳兩次，一次借方、一次貸方，淨額為零 |
| `Pass-through (100%)` 稅項 | 整行金額過入稅項的帳戶 |
| 含多個稅率的稅項 | 每個組成部分過入各自的帳戶 |

## Manager 在產生報表時加入的分錄

這些分錄不會儲存，也不與任何單據相關聯。每次執行報表時都會重新計算。

| 分錄 | 作用 | 請參閱 |
|---|---|---|
| 利潤轉入權益 | 過入收益或費用帳戶的每一筆金額，也同時計入資產負債表上的`Retained earnings` | [年終](/accountants/year-end/) |
| 外幣重估 | 按報表日期當天或之前的最新匯率重新表達每個外幣餘額；差額過入`Foreign exchange gains (losses)` | [匯兌損益](/currencies/gains-and-losses/) |
| 投資重估 | 按數量 × 最新市場價格重新表達每項投資；差額過入`Investment gains (losses)` | [投資](/assets/investments/) |
| 負庫存 | 把持有數量為零或負數的品項的價值，從`Inventory on hand`轉到`Negative inventory clearing` | [庫存問題](/inventory/troubleshooting/) |
| 自動配對帳單 | 把未指明帳單的收款、付款和貸項，按到期日的先後順序用來抵付帳單 | [收取款項](/sales/getting-paid/) |
| 現金基礎 | 報表使用`Cash basis`時：剔除每張帳單的收益、費用和稅額中尚未支付的比例 | [利潤不等於現金](/concepts/profit-vs-cash/) |
| 部門間貸款 | 當一筆交易跨越部門時，讓每個部門各自平衡 | [部門與專案](/accountants/divisions-and-projects/) |
