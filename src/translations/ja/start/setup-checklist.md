---
title: "本番用にセットアップする"
navTitle: "セットアップのチェックリスト"
description: "実際のビジネスをManagerにセットアップするためのチェックリストです。やり直しがいちばん少なくて済む順序に並べてあります。"
sourceHash: "f716d3b98d47"
---
このリストを一度、上から順に進めてください。ほとんどの手順は1分で終わります。それぞれに、説明しているガイドへのリンクがあります。

## 何かを入力する前に

| 手順 | 場所 | ガイド |
|---|---|---|
| ビジネスの名前、住所、ロゴを入力する | `Settings` → `Business Details` | [インストールとビジネスの作成](/start/install/) |
| 基本通貨を設定する | `Settings` → `Currencies` → `Base Currency` | [通貨の設定](/currencies/setup/) |
| 日付と数値の形式を設定する | `Settings` → `Date & Number Format` | |
| 必要なタブをオンにする | `Customize` | [タブを選ぶ](/start/tabs/) |
| あなたの国向けの税務設定があれば、インストールする | 上部のバーの`Extensions` | [拡張機能](/customize/extensions/) |

## 骨組みを作る

| 手順 | 場所 | ガイド |
|---|---|---|
| 収益と費用の勘定科目を作成する | `Settings` → `Chart of Accounts` | [勘定科目一覧](/accountants/chart-of-accounts/) |
| 税金を請求または控除する場合は、税コードを作成する | `Settings` → `Tax Codes` | [税コード](/tax/tax-codes/) |
| 銀行口座と現金口座を追加する | `Bank and Cash Accounts` | [銀行口座と現金口座](/banking/bank-accounts/) |
| 所有者を追加する | `Capital Accounts` | [資本勘定](/assets/capital-accounts/) |
| 顧客と供給業者を追加する | `Customers`、`Suppliers` | [顧客](/sales/customers/)、[供給業者](/purchases/suppliers/) |
| 在庫を持つ場合は、在庫品目を追加する | `Inventory Items` | [在庫の基本](/inventory/basics/) |
| 従業員がいる場合は、従業員と給与明細の項目を追加する | `Employees`、`Settings` → `Payslip Items` | [従業員](/payroll/employees/) |
| 固定資産を追加する | `Fixed Assets` | [固定資産](/assets/fixed-assets/) |

## 開始時点の状態を取り込む

まったく新しい事業の場合は、ここを飛ばしてください。

開始日を決めます。通常は会計年度の初日か月の初日です。次に、その前日の時点で事業が持っていたものと負っていたものを入力します。

| 手順 | 場所 |
|---|---|
| 銀行残高 | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| 未回収の顧客向け請求書 | `Sales Invoices`に、元の日付で1件ずつ入力します |
| 未払いの供給業者からの請求書 | `Purchase Invoices`に、元の日付で1件ずつ入力します |
| 在庫の数量と原価 | `Settings` → `Starting Balances` → `Inventory Items` |
| 固定資産：取得原価とこれまでの減価償却 | `Settings` → `Starting Balances` → `Fixed Assets` |
| 借入金、所有者の残高、その他の貸借対照表の勘定科目 | `Settings` → `Starting Balances` |

詳しい手順は[開始残高](/accountants/starting-balances/)にあります。

## 書類の体裁を整える

| 手順 | 場所 | ガイド |
|---|---|---|
| 請求書番号の自動採番と既定の支払条件をオンにする | `Sales Invoices`タブの`Form Defaults` | [一覧と一括ツール](/customize/lists-and-bulk-tools/) |
| 請求書に支払方法の案内を追加する | `Settings` → `Footers` | [テーマとフッター](/customize/themes-and-footers/) |
| メールを設定する | `Settings` → `Email Settings` | [メール](/customize/email/) |

## 作業の成果を守る

| 手順 | ガイド |
|---|---|
| バックアップを作成し、どのくらいの頻度で作成するかを決める | [バックアップと復元](/admin/backup/) |
| サーバー版またはクラウド版では、ユーザーを追加し、それぞれに何を許可するかを設定する | [ユーザーと権限](/admin/users-and-permissions/) |

## 確認する

`Summary`タブを開きます。

- `Cash & cash equivalents`は、開始日時点の実際の銀行残高の合計に、その後に入力した分を加減した金額と一致していますか。
- `Accounts receivable`と`Accounts payable`は、顧客があなたに負っている金額と、あなたが供給業者に負っている金額に一致していますか。
- `Suspense`の行はありますか。ある場合は、クリックして中身を修正します。[仮勘定](/accountants/suspense/)をご覧ください。
