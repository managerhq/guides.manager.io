---
title: "地點、異動與銷帳"
description: "追蹤存放在多個地方的庫存、在各地點之間移動庫存，並記錄遺失、損壞或自用的庫存。"
sourceHash: "83c1ffe0bb75"
---
## 庫存地點

如果您把庫存放在多個地方，例如一間倉庫和一家店面、兩間倉庫，或一輛貨車，Manager 可以追蹤每個地方的現有數量。

### 設定地點

前往`Settings` → `Inventory Locations`。系統一定有一個內建地點，也就是預設地點，您可以重新命名。按一下`New Inventory Location`新增其他地點。每個地點都有`Name`和選填的`Code`。

新增第一批地點時，您已持有的所有庫存都在預設地點。請先清點哪些東西在哪裡，再用[庫存異動](#inventory-transfers)移過去。

不再使用某個地點時，請編輯它並勾選`Inactive`。它會從清單中消失，但歷史記錄會保留。

### 使用地點

一旦有了多個地點，會實際移動貨品的單據就會詢問地點：

| 單據 | 欄位 |
|---|---|
| 貨品入庫單 | `To` |
| 出貨單 | `From` |
| 勾選`Also acts as delivery note`的銷售帳單 | `Inventory Location` |
| 勾選`Also acts as goods receipt`的採購帳單 | `Inventory Location` |
| 含有庫存品項的收款、付款或費用報銷 | `Inventory Location` |
| 庫存銷帳、生產訂單 | `Inventory Location` |

如果留空，就使用預設地點。

### 查看各地點的數量

- 在`Inventory Items`標籤中按一下品項的`Qty on hand`。
- `Reports` → `Inventory Quantity by Location`。

地點只適用於`Qty on hand`。所有權和成本是以品項整體來追蹤的：無論品項在哪裡，平均成本都相同。

## 庫存異動

庫存異動把庫存從一個地點移到另一個地點。它不會改變您擁有的數量或其價值，也不會影響您的帳戶。

用`Customize`啟用`Inventory Transfers`。按一下`New Inventory Transfer`。

| 欄位 | 輸入內容 |
|---|---|
| `Date` | 貨品移動的日期 |
| `Reference` | 選填 |
| `From` | 貨品離開的地點 |
| `To` | 貨品前往的地點 |
| 明細行 | `Item`、`Qty` |

`Qty on hand`在一個地點減少，在另一個地點增加。總數不變。

庫存異動移動的是實際放在那裡的東西，不論您是否仍擁有它，或已經向客戶開立帳單。

## 庫存銷帳

銷帳用來移除因銷售以外的原因而不存在的庫存：

- 損壞、過期或遭竊的貨品，
- 盤點時發現的短少，
- 企業自用或當作樣品送出的貨品。

啟用`Inventory Write-offs`。按一下`New Write-off`。

| 欄位 | 輸入內容 |
|---|---|
| `Date` | 損失發生或被發現的日期 |
| `Reference` | 選填 |
| `Inventory Location` | 庫存原本所在的地點 |
| `Description` | 原因 |
| 明細行 | `Inventory Item`、`Qty` |
| `Account` | 承擔這筆成本的費用帳戶。一般損失請保留預設值 |
| `Tax Code` | 如果您的稅務規定要求對自用貨品課稅 |
| `Project`、`Division` | 如果您有使用 |

### 它的作用

`Qty on hand`和`Qty owned`都會減少。品項按當日單位成本計算的成本，會從`Inventory on hand`轉出。

將單位成本 6.00 的 3 件銷帳：

| 帳戶 | 借方 | 貸方 |
|---|--:|--:|
| 庫存銷帳 | 18.00 | |
| 現有庫存 | | 18.00 |

### 選擇其他帳戶

| 情況 | 帳戶 |
|---|---|
| 送出的樣品 | 行銷費用帳戶 |
| 辦公室自用的貨品 | 相關的費用帳戶 |
| 轉為企業設備的庫存 | `Fixed assets, at cost`，再選擇該資產 |
| 業主取用的貨品 | `Capital Accounts` → 該業主，記為業主提取 |

## 多出來的庫存：盤盈入帳

有時您實際擁有的比帳上多：盤點時發現多出幾件、供應商送來的比帳單上的多，或是已經銷帳的貨品又出現了。Manager 沒有盤盈入帳的標籤。請使用日記分錄。

1. `Journal Entries` → `New Journal Entry`。
2. 勾選`Column` → `Item`和`Column` → `Qty`。
3. 在第一行選擇庫存品項。帳戶會變成`Inventory on hand`。輸入找到的`Qty`，並在`Debit`輸入這些單位的價值。
4. 在第二行，把相同金額貸記到您用於庫存調整的帳戶。通常會選擇銷帳所記入的帳戶，讓盤點的盈虧在同一處互抵。

Manager 不會替您算出價值。價值由您決定：

| 情況 | 採用的價值 |
|---|---|
| 盤點時發現多出的單位 | 數量 × 品項目前的`Average cost`。平均成本維持不變 |
| 先前已銷帳、後來又出現的貨品 | 原銷帳的金額，這樣就能完全沖回 |
| 很久沒有採購的品項 | 數量 × 供應商目前的價格（如果您的會計準則允許） |

以平均成本 196.06 將 2 盞燈盤盈入帳：

| 帳戶 | 借方 | 貸方 |
|---|--:|--:|
| 現有庫存（檯燈，數量 2） | 392.12 | |
| 庫存銷帳 | | 392.12 |

一筆日記分錄可以為多個品項盤盈入帳：每個品項各加一行借方，再加一行貸方記入合計。

## 庫存盤點

請定期盤點庫存：至少在年底盤點一次。

1. 在`Inventory Items`清單中加入`Qty on hand`欄，然後按一下`Copy to clipboard`，貼到電子試算表中當作盤點表。
2. 盤點。
3. 盤點數量比 Manager 的數字**少**的品項，請就差額輸入銷帳。
4. 盤點數量比較**多**的品項，請先找出原因。通常是某筆採購或貨品入庫單沒有輸入，或某筆銷售輸入了兩次。請加以修正。如果找不到原因，就把多出的數量盤盈入帳。請參閱[多出來的庫存：盤盈入帳](#stock-you-find-writing-on)。
5. 執行`Inventory Cost Correction`。

要一次輸入許多銷帳明細行，請使用`Batch Create`。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。
