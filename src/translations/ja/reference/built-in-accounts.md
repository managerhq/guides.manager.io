---
title: "組み込みの勘定科目"
description: "リファレンス：Managerが自動的に作成するすべての勘定科目について、表示される場所、作成されるきっかけ、用途をまとめています。"
sourceHash: "1efad2ad0ded"
---
Managerは、機能を使い始めるのに合わせて[勘定科目一覧](/accountants/chart-of-accounts/)に勘定科目を追加します。これらの勘定科目は、名前を変更したり、コードを付けたり、別のグループに移動したりできます。その勘定科目を必要とする機能を使っている間は、削除できません。機能を使わなくなると、勘定科目は表示されなくなります。

## 貸借対照表：資産

| 勘定科目 | 表示されるとき | 内容 |
|---|---|---|
| `Cash & cash equivalents` | 銀行口座または現金口座を追加したとき | すべての銀行口座と現金口座の合計 |
| `Accounts receivable` | 顧客を追加したとき | 顧客があなたに支払うべき金額 |
| `Inventory on hand` | 在庫品目を追加したとき | 所有している在庫の原価 |
| `Negative inventory clearing` | 在庫品目を追加したとき | 所有数量がゼロまたはマイナスの品目に付いている原価。通常は空です |
| `Fixed assets, at cost` | 固定資産を追加したとき | 固定資産の取得に支払った金額 |
| `Fixed assets, accumulated depreciation` | 固定資産を追加したとき | これまでに計上した減価償却費（マイナスの金額） |
| `Intangible assets, at cost` | 無形資産を追加したとき | 無形資産の取得に支払った金額 |
| `Intangible assets, accumulated amortization` | 無形資産を追加したとき | これまでに計上した償却費 |
| `Investments` | 投資を追加したとき | 市場価格で評価した投資 |
| `Special Accounts` | 特別なアカウントを追加したとき | 既定の管理勘定に属する特別なアカウントの合計 |
| `Billable time` | 請求可能な時間を記録したとき | 作業済みでまだ請求していない分 |
| `Billable expenses` | 請求可能な経費を有効にしたとき | 顧客に請求する予定の費用 |
| `Withholding tax receivable` | `Settings` → `Withholding tax`で有効にしたとき | 顧客が源泉徴収した税金のうち、証明書を待っている分 |
| `Withholding tax` | 源泉徴収税の領収書を記録したとき | 証明済みで、控除を受けられる源泉徴収税 |

## 貸借対照表：負債

| 勘定科目 | 表示されるとき | 内容 |
|---|---|---|
| `Accounts payable` | 供給業者を追加したとき | あなたが供給業者に支払うべき金額 |
| `Tax payable` | 税率のある税コードを、既定の勘定で追加したとき | 預かった税金から支払った税金を差し引いた額。税務当局に納めるべき金額です |
| `Employee clearing account` | 従業員を追加したとき | あなたが従業員に支払うべき金額、または従業員があなたに返すべき金額 |
| `Expense claims` | 経費請求支払者を追加したとき | 事業の費用を立て替えた人に支払うべき金額 |
| `Withholding tax payable` | `Settings` → `Withholding tax`で有効にしたとき | 供給業者から源泉徴収し、税務当局に納めるべき税金 |
| `Interdivisional loan` | 部門を追加したとき | 部門どうしの貸し借り。事業全体では差し引きゼロになります |

## 貸借対照表：資本

| 勘定科目 | 表示されるとき | 内容 |
|---|---|---|
| `Retained earnings` | 常に | 現在までのすべての損益に、開始残高の相手勘定と直接の転記を加えたもの |
| `Capital Accounts` | 資本勘定を追加したとき | 所有者の持分 |
| `Inter Account Transfers` | 銀行口座または現金口座を追加したとき | 別々の支払いと入金として記録した送金のためのクリアリング勘定。残高はゼロになるはずです |
| `Suspense` | 常に。ただし残高があるときだけ表示されます | Managerが振り分けられなかった金額。残高はゼロになるはずです |

## 損益計算書：収益

| 勘定科目 | 表示されるとき | 内容 |
|---|---|---|
| `Inventory - sales` | 在庫品目を追加したとき | 在庫品目の売上 |
| `Billable time - invoiced` | 請求可能な時間を記録したとき | 請求済みの時間 |
| `Billable time - movement` | 請求可能な時間を記録したとき | 記録した時間から、請求済みまたは除却した時間を差し引いたもの |
| `Billable expenses - invoiced` | 請求可能な経費を有効にしたとき | 顧客に請求した経費 |
| `Late payment fees` | 遅延手数料を記録したとき | 顧客に請求した手数料 |
| `Investment gains (losses)` | 投資を追加したとき | 投資の市場価値の変動 |

## 損益計算書：費用

| 勘定科目 | 表示されるとき | 内容 |
|---|---|---|
| `Inventory - cost` | 在庫品目を追加したとき | 販売した在庫品目の原価 |
| 在庫売却 | 在庫の除却を記録したとき | 除却した在庫の原価 |
| `Billable expenses - cost` | 請求可能な経費を有効にしたとき | 顧客に請求した経費の原価 |
| `Fixed assets - depreciation` | 固定資産を追加したとき | 当期の減価償却費 |
| `Fixed assets - loss on disposal` | 固定資産を処分したとき | 処分した資産の帳簿価額から売却代金を差し引いたもの |
| `Intangible assets - amortization` | 無形資産を追加したとき | 当期の償却費 |
| `Intangible assets - loss on disposal` | 無形資産を処分したとき | 処分した無形資産の帳簿価額から売却代金を差し引いたもの |
| `Foreign exchange gains (losses)` | 外貨を追加したとき | 実現済みおよび未実現の為替差損益 |
| `Rounding expense` | 販売請求書で`Rounding`を使ったとき | 端数処理による差額 |

## 管理勘定とそのカスタム版

上に挙げた貸借対照表の勘定科目の多くは管理勘定です。管理勘定とは、補助元帳を合計して1行で示す勘定です。`Settings` → `Control Accounts`で種類ごとに管理勘定を追加し、レコードを割り当てることができます。既定の管理勘定を使うものがなくなると、既定の管理勘定は表示されなくなります。[管理勘定](/accountants/control-accounts/)を参照してください。

## 自分で作成する勘定科目

上記以外のすべてです。サービスの売上勘定、通常の費用のすべて、借入金、資本金、未払費用や前払費用などがこれに当たります。[勘定科目一覧](/accountants/chart-of-accounts/)を参照してください。
