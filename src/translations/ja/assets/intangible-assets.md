---
title: "無形資産と償却"
navTitle: "無形資産"
description: "ソフトウェア、ライセンス、特許、のれん。固定資産と同じ考え方を、手で触れられないものに当てはめます。"
sourceHash: "d767ff305c8a"
---
無形資産とは、物理的な形を持たず、1年を超えて使える価値のあるものです。購入したソフトウェア、ライセンス、特許、商標、フランチャイズ加盟金、事業の買収によって生じるのれんなどがあります。

固定資産と同じように、その取得原価は耐用年数にわたって配分されます。無形資産の場合、この配分は減価償却ではなく**償却**と呼ばれます。それ以外はすべて同じように働きます。

| 固定資産 | 無形資産 |
|---|---|
| `Fixed Assets`タブ | `Intangible Assets`タブ |
| `Depreciation Entries`タブ | `Amortization Entries`タブ |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## 手順

1. `Customize`で`Intangible Assets`と`Amortization Entries`をオンにします。
2. 資産を作成します。`New Intangible Asset`をクリックし、`Item name`と`Amortization rate`を入力します。
3. 支払いまたは購入請求書で購入を記録します。行で`Intangible assets, at cost`を選び、続いて資産を選びます。
4. 各期間の終わりに、`New Amortization Entry`で償却を記録します。または、`Reports` → `Amortization Calculation Worksheet`に計算させ、レポート上の`New Amortization Entry`をクリックします。
5. 資産を売却したとき、または資産に価値がなくなったときは、資産を編集して`Disposed intangible asset`にチェックを入れ、日付を入力します。売却した場合は、固定資産とまったく同じように、先に`Intangible assets, at cost` → その資産に対する入金を記録します。

各手順の詳細については、[固定資産と減価償却](/assets/fixed-assets/)を読み、上の表を使って名前を読み替えてください。

Managerを使い始める前からその資産を保有していた場合は、`Settings` → `Starting Balances` → `Intangible Assets`で、取得原価とそれまでの償却額を入力します。

::: note 購入によらずに生じた資産
すべての無形資産が1回の取引で購入されるわけではありません。事業を買収したときの価格の一部が、のれんや顧客リストにあたることがあります。最初は費用として計上した開発費を、後に特許などの資産として計上しなければならなくなることもあります。このような場合は、[仕訳](/accountants/journal-entries/)で金額を振り替えます。借方に`Intangible assets, at cost` → その資産、貸方にその費用が現在計上されている勘定科目を記入します。これが認められる時期は、適用される会計基準によって決まります。
:::

## 無形資産にあたるもの

| 通常は無形資産 | 通常は費用 |
|---|---|
| 複数年のライセンスで買い切ったソフトウェア | 月額のソフトウェアサブスクリプション |
| 対価を支払って取得した特許または商標 | 更新料 |
| 複数年にわたるフランチャイズ加盟金またはライセンス料 | 年間ライセンス料 |
| 事業の買収時に支払ったのれん | 広告、研修 |

無形資産に関する会計と税務のルールは、国や地域によって異なります。どの費用が該当するかは、会計士に確認してください。
