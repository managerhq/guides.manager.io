---
title: "每種交易的過賬內容"
description: "參考資料：Manager 從每種單據推算出來的借方和貸方，包括稅項、存貨及外幣方面的影響。"
sourceHash: "68c539744401"
---
Manager 儲存的是單據，總分類賬則由單據推算出來。本頁列出每種單據的過賬內容。你可以用它來預計一張單據的影響、解釋某個數字，或者在編寫透過 [API](/admin/api/) 建立單據的軟件時作參考。

慣例：

- **Dr** 代表借方，**Cr** 代表貸方。
- 除另有說明外，過賬日期為單據日期。
- 「該行的賬目」是指在該行上選擇的賬目，或該行上的項目所隱含的賬目。
- 統制賬目總是連同其子賬目一併過賬：客戶、供應商、員工、資產等。
- 金額按單據的匯率換算為基礎貨幣。

## 不會過賬的單據

這些單據記錄的是意向或實物的流動。它們永遠不會影響賬目結餘。

| 單據 | 影響 |
|---|---|
| 報價單、購貨報價單 | 無 |
| 銷售訂單 | `Qty reserved` |
| 購貨訂單 | `Qty on order` |
| 送貨單 | `Qty on hand`減少。`Qty to deliver`減少；如貨品尚未開發票，則`Qty to invoice`增加 |
| 貨物收據 | `Qty on hand`增加。`Qty to receive`減少；如貨品尚未開發票，則`Qty awaiting invoice`增加 |
| 存貨轉移 | `Qty on hand`在不同地點之間移動 |

請參閱[Manager 記錄的各種數量](/inventory/quantities/)。

## 銀行及現金

### 收款

| | 賬目 |
|---|---|
| Dr | 銀行或現金賬戶（屬於`Cash & cash equivalents`），金額為總數 |
| Cr | 該行的賬目，金額為每行的淨額 |
| Cr | 稅務編碼的賬目（通常是`Tax payable`），金額為每行的稅款 |

額外影響：

- 帶有存貨項目的行屬於現金銷售：它還會過入「銷售發票」下所示的一對銷售成本分錄，並減少`Qty on hand`和`Qty owned`。
- 沒有賬目的行會過賬至`Suspense`。
- 使用`Fixed total`時，總數與各行之間的任何差額會過賬至`Suspense`。

### 付款

| | 賬目 |
|---|---|
| Dr | 該行的賬目，金額為每行的淨額 |
| Dr | 稅務編碼的賬目，金額為每行的稅款 |
| Cr | 銀行或現金賬戶，金額為總數 |

帶有存貨項目的行會借記`Inventory on hand`，並增加`Qty on hand`和`Qty owned`。

### 轉戶

| | 賬目 |
|---|---|
| Dr | 收款的銀行賬戶 |
| Cr | 付款的銀行賬戶 |

兩個銀行賬戶直接過賬。只有當轉賬以獨立的付款和收款記錄，而兩者都歸入`Inter Account Transfers`這個賬目時，才會用到它：請參閱[賬戶之間的轉賬](/banking/transfers/)。

### 銀行賬平數

不會過賬。它只是把月結單結餘與已結算的交易作比較。

## 銷售

### 銷售發票

| | 賬目 |
|---|---|
| Dr | `Accounts receivable`（客戶，此發票），金額為總數 |
| Cr | 該行的賬目，金額為每行的淨額。如屬存貨項目：`Inventory - sales`，或該項目的自訂收入賬目 |
| Cr | 稅務編碼的賬目，金額為稅款 |

每一行帶有存貨項目的，另外還有：

| | 賬目 | 金額 |
|---|---|---|
| Dr | `Inventory - cost`，或該項目的自訂開支賬目 | 數量 × 該項目在發票日期的單位成本 |
| Cr | `Inventory on hand` | 同上 |

選項：

| 選項 | 過賬 |
|---|---|
| `Rounding` | 捨入差額過賬至`Rounding expense` |
| `Withholding tax` | Dr `Withholding tax receivable`（客戶），Cr `Accounts receivable`，金額為預扣的金額 |

數量：`Qty owned`減少。`Qty to deliver`增加；如已剔選`Also acts as delivery note`，則`Qty on hand`減少。如貨品在開發票之前已送貨，則`Qty to invoice`減少，而`Qty to deliver`不變。

### 應付折讓通知書

與銷售發票相反（即發給客戶的貸項通知單）。

| | 賬目 |
|---|---|
| Dr | 該行的賬目，淨額 |
| Dr | 稅務編碼的賬目，稅款 |
| Cr | `Accounts receivable`（客戶；所選的發票，或自動配對） |

如屬存貨項目：Dr `Inventory on hand`，Cr `Inventory - cost`，按應付折讓通知書日期的單位成本計算。

### 過期付款手續費

| | 賬目 |
|---|---|
| Dr | `Accounts receivable`（客戶，該發票） |
| Cr | `Late payment fees` |

### 計費時間

| 何時 | Dr | Cr |
|---|---|---|
| 輸入時 | `Billable time`（客戶） | `Billable time - movement` |
| 開立發票時，在發票日期 | `Billable time - movement` | `Billable time`（客戶） |
| | （而發票上的該行會貸記`Billable time - invoiced`） | |
| 銷賬時，在銷賬日期 | `Billable time - movement` | `Billable time`（客戶） |

### 預扣稅收據

| | 賬目 |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable`（客戶） |

## 購貨

### 購貨發票

| | 賬目 |
|---|---|
| Dr | 該行的賬目，淨額。如屬存貨項目：`Inventory on hand` |
| Dr | 稅務編碼的賬目，稅款 |
| Cr | `Accounts payable`（供應商，此發票），金額為總數 |

選項：

| 選項 | 過賬 |
|---|---|
| `Freight-in` | 運費按各存貨行的價值比例加到這些行上 |
| `Withholding tax` | Dr `Accounts payable`，Cr `Withholding tax payable`（供應商） |

數量：`Qty owned`增加。`Qty to receive`增加；如已剔選`Also acts as goods receipt`，則`Qty on hand`增加。如貨品在開發票之前已收貨，則`Qty awaiting invoice`減少，而`Qty to receive`不變。

### 應收折讓通知書

與購貨發票相反（即發給供應商的借項通知單）：Dr `Accounts payable`；Cr 該行的賬目或`Inventory on hand`；Cr 稅款。

### 開支報銷

| | 賬目 |
|---|---|
| Dr | 該行的賬目，淨額 |
| Dr | 稅務編碼的賬目，稅款 |
| Cr | 視乎`Paid by`而定：員工 → `Employee clearing account`；資本賬戶 → `Capital Accounts`；開支付款人 → `Expense claims` |

## 薪酬

### 糧單

| | 賬目 | 金額 |
|---|---|---|
| Dr | 每個薪酬收入項目（畫面上稱為「盈餘」）的開支賬目 | 收入 |
| Cr | 每個扣除項目的賬目 | 扣除 |
| Cr | `Employee clearing account`（員工） | 淨薪酬 = 收入 − 扣除 |
| Dr | 每個供款項目的開支賬目 | 供款 |
| Cr | 每個供款項目的負債賬目 | 供款 |

## 資產

### 折舊記賬

| | 賬目 |
|---|---|
| Dr | `Fixed assets - depreciation`，或該資產的自訂開支賬目 |
| Cr | `Fixed assets, accumulated depreciation`（資產） |

### 攤銷記賬

| | 賬目 |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization`（資產） |

### 處置固定資產或無形資產

這不是一張單據：它是剔選資產上的處置方格後產生的結果。在處置日期：

| | 賬目 | 金額 |
|---|---|---|
| Dr | 累積折舊（資產） | 累積折舊 |
| Dr | `Fixed assets - loss on disposal`，或所選的賬目 | 賬面值 |
| Cr | `Fixed assets, at cost`（資產） | 成本 |

如出售所得已記入該資產的成本賬目，而日期在處置日期或之前，便會減少計入處置虧損的金額。請參閱[固定資產](/assets/fixed-assets/)。

## 存貨

### 存貨銷賬

| | 賬目 | 金額 |
|---|---|---|
| Dr | 所選的銷賬賬目（預設：存貨銷賬開支賬目） | 數量 × 當日的單位成本 |
| Cr | `Inventory on hand` | 同上 |

### 生產訂單

| | 賬目 | 金額 |
|---|---|---|
| Cr | `Inventory on hand`，每種材料一筆 | 數量 × 單位成本 |
| Cr | 所加入的每個非存貨成本賬目 | 輸入的金額 |
| Dr | `Inventory on hand`，製成品 | 以上各項的總和 |

### 單位成本

上文每一處「單位成本」，都是指該項目在`Settings` → `Inventory Unit Costs`中日期最近、而又在交易日期或之前的那一筆記錄。如果沒有記錄，成本便是零。請參閱[存貨成本計算](/inventory/costing/)。

## 日記分錄

完全按照所輸入的借方和貸方過賬，如使用稅務編碼，再加上稅項行。借貸不平衡的差額會過賬至`Suspense`。

## 開始結餘

每項開始結餘過賬至其本身的賬目，對應的一方則取自`Retained earnings`。開始結餘排在所有有日期的交易之前。請參閱[開始結餘](/accountants/starting-balances/)。

## 稅項

| 行上的情況 | 過賬 |
|---|---|
| 不含稅金額 | 淨額過賬至該行的賬目；稅款另外加上，並過賬至稅務編碼的賬目 |
| 含稅金額 | 稅款 = 金額 ÷ (100 + 稅率) × 稅率，從金額中抽出；餘額過賬至該行的賬目 |
| `Reverse charged`編碼 | 稅款過賬兩次，一次借方、一次貸方，淨額為零 |
| `Pass-through (100%)`編碼 | 整行金額過賬至稅務編碼的賬目 |
| 設有多個稅率的編碼 | 每個組成部分過賬至各自的賬目 |

## Manager 在編製報告時加入的分錄

這些分錄不會儲存，也不與任何單據掛鈎。每次執行報告時，系統都會重新計算。

| 分錄 | 作用 | 參閱 |
|---|---|---|
| 盈利轉入權益 | 每筆過賬至收入或開支賬目的金額，同時計入資產負債表上的`Retained earnings` | [年結](/accountants/year-end/) |
| 外幣重估 | 按報告日期或之前的最新匯率重新列示每項外幣結餘；差額過賬至`Foreign exchange gains (losses)` | [貨幣收益及虧損](/currencies/gains-and-losses/) |
| 投資重估 | 按數量 × 最新市價重新列示每項投資；差額過賬至`Investment gains (losses)` | [投資](/assets/investments/) |
| 負存貨 | 把擁有數量為零或負數的項目的價值，從`Inventory on hand`轉到`Negative inventory clearing` | [存貨問題](/inventory/troubleshooting/) |
| 自動配對發票 | 把沒有指明發票的收款、付款及折讓，按到期日的先後次序用來抵銷發票 | [收取款項](/sales/getting-paid/) |
| 現金準則 | 當報告使用`Cash basis`時：剔除每張發票的收入、開支及稅項中未付的比例 | [盈利不等於現金](/concepts/profit-vs-cash/) |
| 部門借貸 | 當交易跨越多個部門時，令每個部門各自平衡 | [部門及項目](/accountants/divisions-and-projects/) |
