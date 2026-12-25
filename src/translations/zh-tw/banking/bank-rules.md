---
title: "銀行規則"
description: "讓 Manager 依據交易說明中的字詞，自動為匯入的銀行交易分類。"
sourceHash: "aab639849be3"
---
銀行規則的意思是：「匯入的交易如果長這樣，就這樣分類」。持續建立規則幾個月後，每次匯入的交易大多會自動分類。

規則只適用於已匯入且尚未分類的交易。您手動輸入的交易或已經分類的交易，規則絕不會更動。

## 建立規則

最簡單的方法是從未分類清單建立：在沒有相符規則的交易旁邊，用按鈕建立規則。Manager 會替您填入說明。

您也可以前往`Settings` → `Bank Rules`。那裡有兩份清單：`Receipt Rules`用於收到的款項，`Payment Rules`用於付出的款項。按一下`New Receipt Rule`或`New Payment Rule`。

### 條件

所有條件都成立，規則才算相符。

| 條件 | 意義 |
|---|---|
| `If bank account is:` | 規則只適用於這個帳戶。留空則適用於任何帳戶 |
| `... and amount is` | `Any amount`，或是`Exactly`、`More than`、`Less than`某個數字 |
| `... and description contains` | 一個或多個字詞或片語。交易的說明必須包含其中每一個。不分大小寫 |

規則至少要有一個說明字詞。沒有任何字詞的規則永遠不會相符。

### 結果

| 欄位 | 意義 |
|---|---|
| `Paid by`或`Payee` | 要填入交易的客戶、供應商或其他名稱 |
| 行 | 一行或多行，每行有`Account`或`Item`，另可選填`Description`、`Tax Code`和`Division` |

若要拆分一筆交易，請加入多行。每行可指定`Exact amount`或`Percentage`。百分比是以扣除固定金額後剩下的部分來計算。

## 範例

**付給房東的租金**

- 說明包含：`ACME PROPERTY`
- 行：帳戶`Rent`

**金額總是很小的銀行手續費**

- 說明包含：`FEE`
- 金額是：`Less than` 50
- 行：帳戶`Bank charges`

**有 30% 屬於私人用途的電話費**

- 說明包含：`TELCO MOBILE`
- 第 1 行：帳戶 `Telephone`，`Percentage` 70
- 第 2 行：帳戶`Capital Accounts` → 業主 → 提用，`Percentage` 30

**以轉帳付款的常客**

- 說明包含：`BLUE HARBOUR CAFE`
- 付款人：客戶 Blue Harbour Café
- 行：帳戶`Accounts receivable` → Blue Harbour Café

Manager 接著會把這筆款項用來沖抵該客戶最早的未付帳單。請參閱[收取款項](/sales/getting-paid/)。

## 有多條規則相符時

Manager 會採用最明確的那一條，也就是說明字詞總長度最長的規則。因此，`FUEL STATION MAIN ST` 的規則會優先於 `FUEL` 的規則。

## 套用規則

1. 在`Bank and Cash Accounts`中，按一下`Uncategorized Receipts`或`Uncategorized Payments`下方的數字。
2. 有相符規則的行會顯示建議的帳戶。
3. 如果因為規則有誤而使建議不正確，請按一下該行的`Edit Bank Rule`並修正規則。
4. 勾選您同意的行，或全部勾選。
5. 按一下`Batch Update`。

您用`Edit`手動分類的交易會立刻從清單中消失，所以您勾選的通常只有規則比對到的交易。

## 訂出好規則的訣竅

- **使用具有唯一性的最短文字**。銀行的交易說明常含有會變動的日期和參考號碼。請比對 `NETFLIX`，而不是 `NETFLIX.COM 0412 REF 88213`。
- **用金額條件來區分**同一個收款人的兩種款項，例如月繳和年繳的訂閱費。
- **把名稱放進規則**。匯入的交易不帶客戶或供應商。要填入`Paid by`或`Payee`，規則是最簡單的方法。
- **一次性的交易不要建規則**。不會再出現的交易，用`Edit`分類比建立一條永遠用不到第二次的規則更快。
- **套用前先檢查建議**。比對 `SHELL` 的規則也會比對到「SHELLEY CONSULTING」。
- **定期清理**。不再往來的供應商，請把相關規則標示為停用。
