---
title: "各取引で転記される内容"
description: "リファレンス：Managerが書類の種類ごとに導き出す借方と貸方を、税金、在庫、外貨への影響も含めてまとめています。"
sourceHash: "68c539744401"
---
Managerは書類を保存し、そこから総勘定元帳を導き出します。このページでは、それぞれの書類が何を転記するかを一覧にしています。書類の影響を予測するとき、数字の理由を説明するとき、または [API](/admin/api/)を通じて書類を作成するソフトウェアを書くときに使ってください。

表記のルール：

- **Dr** は借方、**Cr** は貸方です。
- 特に記載がないかぎり、転記の日付は書類の日付です。
- 「明細行の勘定」とは、その行で選択した勘定、またはその行の品目から決まる勘定のことです。
- 管理勘定は、必ずその補助勘定（顧客、供給業者、従業員、資産など）と一緒に転記されます。
- 金額は、書類の為替レートで基本通貨に換算されます。

## 何も転記しない書類

これらの書類は、意向や物の動きを記録します。勘定の残高には一切影響しません。

| 書類 | 影響 |
|---|---|
| 販売見積もり、購入見積もり | なし |
| 販売注文 | `Qty reserved` |
| 購入注文 | `Qty on order` |
| 納品書 | `Qty on hand`が減少。`Qty to deliver`が減少。ただし商品がまだ請求されていない場合は`Qty to invoice`が増加 |
| 商品受領 | `Qty on hand`が増加。`Qty to receive`が減少。ただし商品がまだ請求されていない場合は`Qty awaiting invoice`が増加 |
| 在庫振替 | `Qty on hand`が場所の間で移動 |

[Managerが追跡する数量](/inventory/quantities/)を参照してください。

## 銀行と現金

### 入金

| | 勘定 |
|---|---|
| Dr | 銀行口座または現金口座（`Cash & cash equivalents`の内訳）。金額は合計額 |
| Cr | 明細行の勘定。金額は各行の税抜額 |
| Cr | 税コードの勘定（通常は`Tax payable`）。金額は各行の税額 |

そのほかの影響：

- 在庫品目のある行は現金販売です。販売請求書の項で示す売上原価の1組の転記も行われ、`Qty on hand`と`Qty owned`が減ります。
- 勘定のない行は`Suspense`に転記されます。
- `Fixed total`を使った場合、合計と明細行の差額は`Suspense`に転記されます。

### 支払い

| | 勘定 |
|---|---|
| Dr | 明細行の勘定。金額は各行の税抜額 |
| Dr | 税コードの勘定。金額は各行の税額 |
| Cr | 銀行口座または現金口座。金額は合計額 |

在庫品目のある行は`Inventory on hand`の借方に転記され、`Qty on hand`と`Qty owned`が増えます。

### 口座間送金

| | 勘定 |
|---|---|
| Dr | 入金先の銀行口座 |
| Cr | 出金元の銀行口座 |

2つの銀行口座に直接転記されます。勘定`Inter Account Transfers`が使われるのは、送金を別々の支払いと入金として記録し、それぞれをこの勘定に割り当てた場合だけです。[口座間送金](/banking/transfers/)を参照してください。

### 銀行調整

何も転記しません。明細書の残高をクリア済みの取引と比較するだけです。

## 販売

### 販売請求書

| | 勘定 |
|---|---|
| Dr | `Accounts receivable`（顧客、この請求書）。金額は合計額 |
| Cr | 明細行の勘定。金額は各行の税抜額。在庫品目の場合は`Inventory - sales`、またはその品目のカスタムの収益勘定 |
| Cr | 税コードの勘定。金額は税額 |

在庫品目のある行ごとに、さらに次の転記が行われます。

| | 勘定 | 金額 |
|---|---|---|
| Dr | `Inventory - cost`、またはその品目のカスタムの費用勘定 | 数量 × 請求書の日付におけるその品目の単位原価 |
| Cr | `Inventory on hand` | 同額 |

オプション：

| オプション | 転記 |
|---|---|
| `Rounding` | 端数処理の差額を`Rounding expense`に転記 |
| `Withholding tax` | 源泉徴収された金額について、Dr `Withholding tax receivable`（顧客）、Cr `Accounts receivable` |

数量：`Qty owned`が減少。`Qty to deliver`が増加。ただし`Also acts as delivery note`にチェックを入れている場合は`Qty on hand`が減少。商品が請求書より前に納品されていた場合は、`Qty to invoice`が減少し、`Qty to deliver`は変わりません。

### クレジットノート

販売請求書の逆です。

| | 勘定 |
|---|---|
| Dr | 明細行の勘定。税抜額 |
| Dr | 税コードの勘定。税額 |
| Cr | `Accounts receivable`（顧客。選択した請求書、または自動的に照合された請求書） |

在庫品目の場合：クレジットノートの日付における単位原価で、Dr `Inventory on hand`、Cr `Inventory - cost`。

### 遅延手数料

| | 勘定 |
|---|---|
| Dr | `Accounts receivable`（顧客、その請求書） |
| Cr | `Late payment fees` |

### 請求可能な時間

| タイミング | Dr | Cr |
|---|---|---|
| 入力時 | `Billable time`（顧客） | `Billable time - movement` |
| 請求時。請求書の日付 | `Billable time - movement` | `Billable time`（顧客） |
| | （さらに、請求書の明細行が`Billable time - invoiced`の貸方に転記されます） | |
| 除却時。除却の日付 | `Billable time - movement` | `Billable time`（顧客） |

### 源泉徴収税の領収書

| | 勘定 |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable`（顧客） |

## 購入

### 購入請求書

| | 勘定 |
|---|---|
| Dr | 明細行の勘定。税抜額。在庫品目の場合は`Inventory on hand` |
| Dr | 税コードの勘定。税額 |
| Cr | `Accounts payable`（供給業者、この請求書）。金額は合計額 |

オプション：

| オプション | 転記 |
|---|---|
| `Freight-in` | 運賃の金額を、在庫の明細行にその金額の割合に応じて加算 |
| `Withholding tax` | Dr `Accounts payable`、Cr `Withholding tax payable`（供給業者） |

数量：`Qty owned`が増加。`Qty to receive`が増加。ただし`Also acts as goods receipt`にチェックを入れている場合は`Qty on hand`が増加。商品が請求書より前に受領されていた場合は、`Qty awaiting invoice`が減少し、`Qty to receive`は変わりません。

### 借方通知書

購入請求書の逆です。Dr `Accounts payable`、Cr明細行の勘定または`Inventory on hand`、Cr税額。

### 経費精算

| | 勘定 |
|---|---|
| Dr | 明細行の勘定。税抜額 |
| Dr | 税コードの勘定。税額 |
| Cr | `Paid by`によって決まります。従業員 → `Employee clearing account`、資本勘定 → `Capital Accounts`、経費請求支払者 → `Expense claims` |

## 給与

### 給与明細書

| | 勘定 | 金額 |
|---|---|---|
| Dr | 各支給項目の費用勘定 | 支給額 |
| Cr | 各控除項目の勘定 | 控除額 |
| Cr | `Employee clearing account`（従業員） | 純給与 = 支給額 − 控除額 |
| Dr | 各事業主負担項目の費用勘定 | 事業主負担額 |
| Cr | 各事業主負担項目の負債勘定 | 事業主負担額 |

## 資産

### 減価償却エントリー

| | 勘定 |
|---|---|
| Dr | `Fixed assets - depreciation`、またはその資産のカスタムの費用勘定 |
| Cr | `Fixed assets, accumulated depreciation`（資産） |

### 償却エントリー

| | 勘定 |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization`（資産） |

### 固定資産または無形資産の処分

これは書類ではありません。資産の処分のチェックボックスを入れることで生じます。処分日に次の転記が行われます。

| | 勘定 | 金額 |
|---|---|---|
| Dr | 累積償却額（資産） | 累積償却額 |
| Dr | `Fixed assets - loss on disposal`、または選択した勘定 | 簿価 |
| Cr | `Fixed assets, at cost`（資産） | 取得原価 |

取得原価の勘定でその資産に対して記録した、処分日以前の日付の売却代金は、処分損失に計上される金額を減らします。[固定資産](/assets/fixed-assets/)を参照してください。

## 在庫

### 在庫の除却

| | 勘定 | 金額 |
|---|---|---|
| Dr | 選択した除却の勘定（既定：「在庫売却」の費用勘定） | 数量 × その日付の単位原価 |
| Cr | `Inventory on hand` | 同額 |

### 生産指示

| | 勘定 | 金額 |
|---|---|---|
| Cr | `Inventory on hand`。材料ごと | 数量 × 単位原価 |
| Cr | 追加した在庫以外の各コストの勘定 | 入力した金額 |
| Dr | `Inventory on hand`。完成品 | 上記の合計 |

### 単位原価

上記の「単位原価」はすべて、`Settings` → `Inventory Unit Costs`にあるその品目のエントリーのうち、取引日以前で最も新しい日付のものです。エントリーがない場合、原価はゼロになります。[在庫の原価計算](/inventory/costing/)を参照してください。

## 仕訳

入力した借方と貸方がそのまま転記され、税コードを使った場合は税金の行が加わります。貸借が一致しない場合、その差額は`Suspense`に転記されます。

## 開始残高

それぞれの開始残高はその勘定に転記され、相手側は`Retained earnings`になります。開始残高は、日付のあるすべての取引より前に置かれます。[開始残高](/accountants/starting-balances/)を参照してください。

## 税金

| 明細行の内容 | 転記 |
|---|---|
| 税抜の金額 | 税抜額を明細行の勘定に転記。税額を加算し、税コードの勘定に転記 |
| 税込の金額 | 税額 = 金額 ÷ (100 + 税率) × 税率 を金額から取り出し、残りを明細行の勘定に転記 |
| `Reverse charged`の税コード | 税額を借方と貸方の両方に転記し、差し引きゼロになる |
| `Pass-through (100%)`の税コード | 明細行の金額全体を税コードの勘定に転記 |
| 複数の税率を持つ税コード | 各構成要素をそれぞれの勘定に転記 |

## レポート作成時にManagerが追加するエントリー

これらは保存されず、書類にも結び付いていません。レポートを実行するたびに計算されます。

| エントリー | 内容 | 参照 |
|---|---|---|
| 利益の資本への振替 | 収益または費用の勘定へのすべての転記は、貸借対照表の`Retained earnings`にも算入されます | [年度末](/accountants/year-end/) |
| 外貨の再評価 | 外貨建ての各残高を、レポート日以前で最も新しいレートで評価し直します。差額は`Foreign exchange gains (losses)`に転記されます | [為替差損益](/currencies/gains-and-losses/) |
| 投資の再評価 | 各投資を、数量 × 最新の市場価格で評価し直します。差額は`Investment gains (losses)`に転記されます | [投資](/assets/investments/) |
| マイナス在庫 | 所有数量がゼロまたはマイナスの品目の金額を、`Inventory on hand`から`Negative inventory clearing`に移します | [在庫の問題](/inventory/troubleshooting/) |
| 請求書の自動照合 | 請求書を指定していない入金、支払い、クレジットを、支払期日の順に請求書へ充当します | [代金を受け取る](/sales/getting-paid/) |
| 現金主義 | レポートで`Cash basis`を使う場合、各請求書の収益、費用、税金のうち未払いの割合に当たる分を除きます | [利益は現金ではない](/concepts/profit-vs-cash/) |
| 部門間の貸付 | 取引が複数の部門にまたがる場合に、各部門の貸借を一致させます | [部門とプロジェクト](/accountants/divisions-and-projects/) |
