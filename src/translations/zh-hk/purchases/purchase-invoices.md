---
title: "購貨發票"
description: "輸入供應商寄來的賬單，讓開支在正確的日期入賬，並讓你知道自己欠多少款項。"
sourceHash: "508da6b0f6c5"
---
購貨發票是供應商發出、你稍後才支付的賬單。它不是由你開立，而是由供應商開立。你把它輸入 Manager，賬簿才會顯示這項開支和這筆欠款。

::: note 即場付款？你不需要購貨發票
如果你在購買時付款，便沒有欠款需要記錄。請改為輸入一筆付款，並在該行選擇開支賬目或項目：參閱[選擇賬目](/banking/receipts-and-payments/#choosing-the-account)。例外情況是涉及預扣稅的購貨，即使即場付清，也必須使用發票。
:::

用`Customize`啟用`Suppliers`和`Purchase Invoices`。

## 輸入購貨發票

開啟`Purchase Invoices`，按`New Purchase Invoice`。

| 欄位 | 輸入內容 |
|---|---|
| `Issue date` | 供應商發票上印的日期 |
| `Due date` | `Immediate`、`Net`加若干日數，或`By`加某個日期 |
| `Reference` | 供應商的發票編號 |
| `Supplier` | 發出發票的供應商 |
| `Purchase Quote`、`Purchase Order` | 選填的連結 |
| `Description` | 選填 |

各行：

| 欄 | 輸入內容 |
|---|---|
| `Item` | 存貨項目或非存貨項目（如有使用）。非存貨項目也適用於購貨：對於經常購買的東西，可在`Settings` → `Non-inventory Items`為它設定購貨賬目和價格，選擇它時就會自動填好該行 |
| `Account` | 這次購貨的性質：開支賬目，或資產賬目，例如`Fixed assets, at cost` |
| `Description` | 選填的詳情 |
| `Qty`、`Unit price` | 數量和單價 |
| `Discount` | 如已啟用折扣欄 |
| `Tax Code` | 該行的稅項（如果你可以申索退回） |
| `Project`、`Division` | 如有使用（前者指工作項目：Manager 把它和行上選擇貨品的欄同樣顯示為「項目」） |

各行下方的選項：

| 選項 | 作用 |
|---|---|
| `Amounts are tax inclusive` | 你輸入的價格已包含稅項 |
| `Freight-in` | 把運費及類似費用加到發票上存貨項目的成本中。請參閱[存貨成本計算](/inventory/costing/)。如果運費由貨物供應商以外的人收取，請參閱[由其他人收取的運費](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | 如果向這個供應商付款時必須預扣稅款 |
| `Also acts as goods receipt` | 適用於存貨項目：貨物隨這張發票一同送達。請參閱 [Manager 記錄的各種數量](/inventory/quantities/) |
| `Closed invoice` | 在選擇發票的清單中隱藏這張發票 |

按`Create`。

::: warning 用供應商的編號或自己的編號，不要兩者並用
`Reference`可以填供應商的發票編號，你也可以剔選`Automatic reference`，讓 Manager 為發票編號。自動編號會取已使用的最大號碼再加一，所以只要有一張供應商發票的編號是 884213，下一個自動編號就會是 884214。請選定一種方法，並一直沿用。
:::

如果賬單與以前輸入過的相似，可開啟之前的發票並按`Clone`。如果你曾發出購貨訂單，可開啟該訂單並使用`Copy to` → `New Purchase Invoice`。請參閱[購貨報價單、購貨訂單及貨物收據](/purchases/purchase-orders/)。

::: tip 附上正本
儲存後，在檢視畫面附上供應商發票的掃描本或照片。這樣你隨時都能找到它，你的會計師也不用問你就能看到。
:::

## 對賬目的影響

一張 500 的維修賬單，另加 10% 稅項：

| 賬目 | 借方 | 貸方 |
|---|--:|--:|
| 維修費用 | 500.00 | |
| 應付稅款 | 50.00 | |
| 應付賬款（該供應商） | | 550.00 |

你支付的稅項會減少你欠稅務機關的款項，所以它借記`Tax payable`。

如果某行有存貨項目，金額會記入`Inventory on hand`，而不是開支。貨物售出時才變成開支。

## 應選擇哪個賬目

| 賬單的內容 | 賬目 |
|---|---|
| 日常營運費用：租金、電費、電話費、維修 | 開支賬目 |
| 轉售用並以存貨方式追蹤的貨物 | 在行內選擇存貨項目 |
| 設備、車輛、傢俬 | `Fixed assets, at cost`，再選擇資產。請先在`Fixed Assets`標籤頁建立該資產 |
| 稍後會向客戶收回的費用 | `Billable expenses`，再選擇客戶。請參閱[計費時間及開支](/sales/billable-time/) |
| 涵蓋未來數月的費用，例如全年保險費 | 「預付開支」資產賬目，再用[日記分錄](/accountants/journal-entries/)逐月轉出 |

## 狀況

與銷售發票相同，只是從你這一方來看：

| 狀況 | 意思 |
|---|---|
| `Coming due` | 未付款，尚未到期 |
| `Overdue` | 未付款，已過到期日 |
| `Paid in full` | 已沒有款項要付 |
| `Overpaid` | 你支付的金額多於發票總額 |

付款方法見[向供應商付款](/purchases/paying-suppliers/)。

### 顯示為多付的發票

發票顯示`Overpaid`，表示用於這張發票的金額多於發票總額。按發票的`Balance due`，可查看用於這張發票的每一項交易。原因通常是以下其中一項：

| 原因 | 解決方法 |
|---|---|
| 輸入付款時金額有誤 | 編輯該付款 |
| 付款用於錯誤的發票 | 編輯該付款，選擇正確的發票 |
| 你確實多付了 | 編輯該付款，把它分成兩行：一行是發票總額並選擇該發票，另一行是多付的部分並把`Invoice`保留為`Automatic`。多付的部分會用於該供應商其他未付的發票，到期日最早的優先；如果沒有，就留作折讓，等待下一張發票 |
| 發票付款後才收到應收折讓通知書（即發給供應商的借項通知單） | 可以取回退款，並把收款記在該發票上；或者編輯應收折讓通知書，清空其`Purchase Invoice`欄位，讓折讓留待下一張發票使用 |

告訴供應商你想要哪一種：退款，還是把折讓保留在你的戶口上。

## 你的總額與供應商的相差一仙

Manager 逐行計算折扣和稅項，並逐行四捨五入。有些供應商則先把各行相加，再一次過計算折扣或稅項。兩種方法的結果可能相差一兩仙。

::: example
兩行分別為 11.55 和 24.59，折扣為 3%。

- 逐行計算：11.20 + 23.85 = **35.05**
- 按總額計算：36.14 × 0.97 = 35.0558，四捨五入為 **35.06**
:::

你的發票必須與供應商的一致，否則他們的月結單與你的`Accounts payable`永遠對不上。遇到這種情況，不要使用百分比折扣。可以：

- 在`Unit price`輸入折扣後的價格，並把欠缺的一仙加到其中一行；或
- 把`Discount`欄切換為`Exact amount`，然後輸入加起來等於供應商數字的折扣額。

把那一仙加到哪一行都沒有關係。

如果差額來自稅項，請剔選`Amounts are tax inclusive`，並輸入供應商發票上的含稅價格。

## 重複出現的賬單

租金、訂閱費和租賃費可在`Settings` → `Recurring Transactions`設定為重複的購貨發票。請參閱[重覆交易](/customize/recurring-transactions/)。

## 快速輸入大量賬單

`Purchase Invoices`標籤頁上的`Batch Create`可讓你貼上電子試算表中的多行資料。請參閱[清單及批次工具](/customize/lists-and-bulk-tools/)。
