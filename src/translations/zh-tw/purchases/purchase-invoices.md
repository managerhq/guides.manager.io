---
title: "採購帳單"
description: "輸入供應商寄來的帳單，讓費用計入正確的日期，也讓您知道自己欠了多少。"
sourceHash: "508da6b0f6c5"
---
採購帳單是供應商開給您、您稍後才付款的帳單。它不是由您開立的，而是由供應商開立。您把它輸入 Manager，帳簿才會顯示這筆費用和這筆債務。

::: note 當場付款？您不需要採購帳單
如果您在購買當下付款，就沒有債務需要記錄。請改為輸入一筆付款，並在該行選擇費用帳戶或項目：請參閱[選擇帳戶](/banking/receipts-and-payments/#choosing-the-account)。例外情況是有預扣稅的採購，即使當場付清，也必須使用帳單。
:::

透過`Customize`啟用`Suppliers`和`Purchase Invoices`。

## 輸入採購帳單

開啟`Purchase Invoices`，按一下`New Purchase Invoice`。

| 欄位 | 輸入內容 |
|---|---|
| `Issue date` | 供應商帳單上印的日期 |
| `Due date` | `Immediate`、`Net`若干天，或`By`某個日期 |
| `Reference` | 供應商的帳單號碼 |
| `Supplier` | 帳單來自哪一家供應商 |
| `Purchase Quote`、`Purchase Order` | 選填的連結 |
| `Description` | 選填 |

各行：

| 欄 | 輸入內容 |
|---|---|
| `Item` | 庫存品項或非庫存項目，如果您有使用的話。非庫存項目也可以用於採購：對於經常購買的東西，在`Settings` → `Non-inventory Items`下為它設定採購帳戶和價格，之後選擇它就會自動填好這一行 |
| `Account` | 買的是什麼：費用帳戶，或`Fixed assets, at cost`之類的資產 |
| `Description` | 選填的細節 |
| `Qty`、`Unit price` | 數量和單價 |
| `Discount` | 如果已開啟折扣欄 |
| `Tax Code` | 這一行的稅，如果您可以申請扣抵的話 |
| `Project`、`Division` | 如果您有使用的話 |

各行下方的選項：

| 選項 | 作用 |
|---|---|
| `Amounts are tax inclusive` | 您輸入的價格含稅 |
| `Freight-in` | 把運費和類似的成本加到帳單上庫存品項的成本中。請參閱[庫存成本計算](/inventory/costing/)。如果運費是由貨品供應商以外的人開帳單，請參閱[由他人開帳單的運費](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | 如果付款給這家供應商時必須預扣稅款 |
| `Also acts as goods receipt` | 用於庫存品項：貨品隨這張帳單一起到貨。請參閱[Manager 追蹤的各種數量](/inventory/quantities/) |
| `Closed invoice` | 在供您選擇帳單的清單中隱藏這張帳單 |

按一下`Create`。

::: warning 用供應商的號碼或您自己的號碼，不要兩者混用
`Reference`可以填供應商的帳單號碼，也可以勾選`Automatic reference`，讓 Manager 為帳單編號。自動編號會取已使用過的最大號碼再加一，所以只要有一張供應商帳單的號碼是 884213，下一個自動號碼就會是 884214。請選定一種方式並一直沿用。
:::

如果這張帳單與以前輸入過的某一張類似，請開啟先前的帳單並按一下`Clone`。如果您開過採購訂單，請開啟它並使用`Copy to` → `New Purchase Invoice`。請參閱[採購詢價單、採購訂單與貨品入庫單](/purchases/purchase-orders/)。

::: tip 附上原始單據
儲存後，請在檢視畫面附上供應商帳單的掃描檔或照片。您隨時都能找到它，您的會計師也不必開口就能看到。
:::

## 它對您的帳戶有什麼影響

一張維修費 500、另加 10% 稅的帳單：

| 帳戶 | 借方 | 貸方 |
|---|--:|--:|
| 修繕費用 | 500.00 | |
| 應付稅款 | 50.00 | |
| 應付帳款（該供應商） | | 550.00 |

您付出的稅會減少您欠稅務機關的金額，所以它借記`Tax payable`。

如果某一行有庫存品項，金額會記入`Inventory on hand`，而不是費用。等貨品售出時，它才會變成費用。

## 帳戶該選什麼

| 帳單的內容 | 帳戶 |
|---|---|
| 日常營運成本：租金、電費、電話費、維修費 | 費用帳戶 |
| 您以庫存追蹤、用來轉售的貨品 | 在行上選擇庫存品項 |
| 設備、車輛、家具 | `Fixed assets, at cost`，再選擇該資產。請先在`Fixed Assets`標籤上建立資產 |
| 之後要轉向客戶收取的項目 | `Billable expenses`，再選擇客戶。請參閱[計費時間與可收費開支](/sales/billable-time/) |
| 涵蓋未來數個月的成本，例如年度保險費 | 「預付費用」資產帳戶，再用[日記分錄](/accountants/journal-entries/)逐月轉列為費用 |

## 狀態

與銷售帳單的狀態相同，只是從您這一方來看：

| 狀態 | 意義 |
|---|---|
| `Coming due` | 未付款，尚未到期 |
| `Overdue` | 未付款，已過到期日 |
| `Paid in full` | 沒有剩餘的款項要付 |
| `Overpaid` | 您付的錢超過帳單總額 |

付款的做法請參閱[付款給供應商](/purchases/paying-suppliers/)。

### 顯示為超付的帳單

帳單上的`Overpaid`表示沖抵到這張帳單的金額超過了它的總額。按一下帳單的`Balance due`，可以看到套用到它的每一筆交易。原因通常是下列之一：

| 原因 | 修正方式 |
|---|---|
| 付款時金額打錯了 | 編輯該筆付款 |
| 付款套用到錯誤的帳單 | 編輯該筆付款並選擇正確的帳單 |
| 您真的多付了 | 編輯該筆付款，把它拆成兩行：一行是帳單總額並選擇該帳單，另一行是多付的金額並讓`Invoice`保留為`Automatic`。多付的金額會用於該供應商其他未付的帳單，到期日最早的優先；或者留作貸項，等待下一張帳單 |
| 帳單付款之後才收到折讓單 | 可以要求退款，並針對該帳單記錄這筆收款；也可以編輯折讓單，清空其`Purchase Invoice`欄位，讓貸項保留給下一張帳單 |

請告訴供應商您要哪一種：退款，還是把貸項留在您的帳上。

## 您的總額與供應商的差了一分錢時

Manager 會逐行計算折扣和稅，並把每一行各自四捨五入。有些供應商則是先把各行加總，再一次計算折扣或稅。兩種方法可能相差一兩分錢。

::: example
兩行分別為 11.55 和 24.59，折扣 3%。

- 逐行計算：11.20 + 23.85 = **35.05**
- 依總額計算：36.14 × 0.97 = 35.0558，四捨五入為 **35.06**
:::

您的帳單必須與供應商的一致，否則他們的對帳單和您的`Accounts payable`永遠對不起來。這種情況下不要使用百分比折扣。請採用下列其中一種做法：

- 在`Unit price`中輸入折扣後的價格，並把少掉的那一分錢加到其中一個價格上，或
- 把`Discount`欄切換為`Exact amount`，並輸入加總後等於供應商數字的折扣。

那一分錢加在哪一行都沒有關係。

如果差額來自稅，請勾選`Amounts are tax inclusive`，並輸入供應商帳單上的含稅價格。

## 重複出現的帳單

租金、訂閱費和租賃費可以在`Settings` → `Recurring Transactions`下設定為定期的採購帳單。請參閱[定期交易](/customize/recurring-transactions/)。

## 快速輸入大量帳單

`Purchase Invoices`標籤上的`Batch Create`可以讓您貼上電子試算表中的資料列。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。
