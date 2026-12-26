---
title: "銀行規則"
description: "讓 Manager 按交易敘述中的字詞，替你為匯入的銀行交易分類。"
sourceHash: "aab639849be3"
---
銀行規則的意思是：「匯入的交易如果是這個樣子，就這樣分類」。累積幾個月的規則之後，每次匯入的交易大部分都會自動分類。

規則只適用於匯入而未分類的交易。你手動輸入或已經分類的交易，規則永遠不會更改。

## 建立規則

最簡單的方法是在未分類清單建立：在沒有相符規則的交易旁邊，用按鈕建立規則。Manager 會替你填上敘述。

你也可以前往`Settings` → `Bank Rules`。那裏有兩個清單：`Receipt Rules`用於收到的款項，`Payment Rules`用於付出的款項。按`New Receipt Rule`或`New Payment Rule`。

### 條件

所有條件都成立，規則才算相符。

| 條件 | 含義 |
|---|---|
| `If bank account is:` | 規則只適用於這個賬戶。留空則適用於任何賬戶 |
| `... and amount is` | `Any amount`，或者`Exactly`、`More than`、`Less than`某個數字 |
| `... and description contains` | 一個或多個字詞或短語。交易的敘述必須包含其中每一個。英文字母不分大小寫 |

規則最少要有一個敘述字詞。沒有字詞的規則永遠不會相符。

### 結果

| 欄位 | 含義 |
|---|---|
| `Paid by`或`Payee` | 要填在交易上的客戶、供應商或其他名稱 |
| 行 | 一行或多行，每行有`Account`或`Item`，另可選填`Description`、`Tax Code`和`Division` |

要拆分一筆交易，就加入多於一行。每行可填`Exact amount`或`Percentage`。百分率是按扣除正確款額後的餘額計算。

## 例子

**付給業主的租金**

- 敘述包含：`ACME PROPERTY`
- 行：賬目`Rent`

**銀行費用，金額總是很小**

- 敘述包含：`FEE`
- 數目是：`Less than` 50
- 行：賬目`Bank charges`

**電話費，其中 30% 屬私人用途**

- 敘述包含：`TELCO MOBILE`
- 第 1 行：賬目`Telephone`，`Percentage` 70
- 第 2 行：賬目`Capital Accounts` → 東主 → 提用，`Percentage` 30

**以轉賬付款的常客**

- 敘述包含：`BLUE HARBOUR CAFE`
- 付款人：客戶 Blue Harbour Café
- 行：賬目`Accounts receivable` → Blue Harbour Café

Manager 隨後會把款項用於抵銷該客戶最早的未付發票。請參閱[收取款項](/sales/getting-paid/)。

## 多於一條規則相符時

Manager 會採用最具體的一條：敘述字詞總長度最長的規則。所以`FUEL STATION MAIN ST`的規則會優先於`FUEL`的規則。

## 套用規則

1. 在`Bank and Cash Accounts`，按一下`Uncategorized Receipts`或`Uncategorized Payments`下的數字。
2. 有相符規則的各行會顯示建議的賬目。
3. 如果因為規則本身有錯而令建議不對，在該行按`Edit Bank Rule`，把規則改正。
4. 剔選你同意的各行，或全部剔選。
5. 按`Batch Update`。

你用`Edit`手動分類的交易會即時離開清單，所以你剔選的通常只有規則相符的交易。

## 訂立好規則的提示

- **用最短而又獨有的文字**。銀行的敘述往往包含會變動的日期和參考編號。應配對`NETFLIX`，而不是`NETFLIX.COM 0412 REF 88213`。
- **用金額條件來區分**同一收款人的兩種款項，例如月費和年費。
- **把名稱放進規則**。匯入的交易本身不帶客戶或供應商。用規則填寫`Paid by`或`Payee`最省事。
- **一次性的交易不要訂規則**。不會再出現的交易，用`Edit`分類比訂立一條不會再用的規則更快。
- **套用前先檢查建議**。配對`SHELL`的規則，也會配對「SHELLEY CONSULTING」。
- **定期清理**。已不再光顧的供應商，把其規則標記為停用。
