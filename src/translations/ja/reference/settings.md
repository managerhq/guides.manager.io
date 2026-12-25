---
title: "すべての設定"
description: "リファレンス：設定タブにあるすべての項目を表示順に並べ、それぞれの働きと、説明しているガイドを示します。"
sourceHash: "6cd77df801e3"
---
`Settings`タブには、タイルがアルファベット順に表示されます。使用中のものは上部に並び、まだ使っていないものは区切り線の下に薄く表示されます。一部のタイルは、そのタイルが依存するタブをオンにしたときだけ表示されます。

| 設定 | 働き | 必要なもの | ガイド |
|---|---|---|---|
| `Access Tokens` | ほかのソフトウェアがAPIを使えるようにする秘密のキー | | [API](/admin/api/) |
| `Bank Rules` | インポートした銀行取引を分類するルール | `Receipts`または`Payments` | [銀行ルール](/banking/bank-rules/) |
| `Billable Expenses` | 顧客に請求する費用の追跡をオンにします | `Customers` | [請求可能な時間と経費](/sales/billable-time/) |
| `Business Details` | 書類に印刷される名前、住所、ロゴ | | [インストールとビジネスの作成](/start/install/) |
| `Capital subaccounts` | 引き出しなど、各資本勘定の中の区分 | `Capital Accounts` | [資本勘定](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | キャッシュフロー計算書のグループ | `Bank and Cash Accounts` | [財務諸表](/reports/financial-statements/) |
| `Chart of Accounts` | 勘定科目、グループ、合計 | | [勘定科目一覧](/accountants/chart-of-accounts/) |
| `Control Accounts` | 貸借対照表で補助元帳を分けて表示するための、追加の管理勘定 | 対象のタブ | [管理勘定](/accountants/control-accounts/) |
| `Currencies` | 基本通貨、外貨、為替レート | | [通貨の設定](/currencies/setup/) |
| `Custom Buttons` | 選択した画面で拡張機能を開くボタン | | [拡張機能](/customize/extensions/) |
| `Custom Fields` | フォームに追加する独自のフィールド | | [カスタムフィールド](/customize/custom-fields/) |
| `Customer Portals` | 顧客が自分の書類をオンラインで見られるようにする機能 | `Customers` | [顧客](/sales/customers/) |
| `Date & Number Format` | 日付、時刻、数値の表示形式と、週の最初の曜日 | | [インストールとビジネスの作成](/start/install/) |
| `Divisions` | 個別にレポートを作成するための支店や部署 | | [部門とプロジェクト](/accountants/divisions-and-projects/) |
| `Email Settings` | メールサーバーとメールテンプレート | | [メール](/customize/email/) |
| `Expense Claim Payers` | 従業員と所有者以外で、費用を個人で立て替える人 | `Expense Claims` | [経費精算](/purchases/expense-claims/) |
| `Footers` | 書類の下部に入れるテキストブロック | | [テーマとフッター](/customize/themes-and-footers/) |
| `Forecasts` | 繰り返しの間隔と成長率を指定した、収益と費用の見通し。`Forecast Profit & Loss Statement`で使います | | [財務諸表](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | 複数の品目をまとめて1行で販売するもの | `Inventory Items` | [キットと生産指示](/inventory/kits-and-production/) |
| `Inventory Locations` | 在庫を保管する場所 | | [場所、振替、除却](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | 売上原価の計算に使う日付ごとの単位原価。`Inventory Cost Correction` | `Inventory Items` | [在庫の原価計算](/inventory/costing/) |
| `Investment Market Prices` | 投資の評価に使う日付ごとの価格 | | [投資](/assets/investments/) |
| `Lock Date` | 締め終えた期間を変更から保護します | | [ロック日付](/accountants/lock-date/) |
| `Non-inventory Items` | サービスや手数料に使う、再利用できる明細項目 | | [販売請求書](/sales/sales-invoices/) |
| `Obsolete Features` | 古いビジネスが引き続き動作するためだけに残されている機能 | | – |
| `Payslip Items` | 支給、控除、事業主負担の項目 | `Payslips` | [給与明細書](/payroll/payslips/) |
| `Recurring Transactions` | 繰り返し作成する書類のテンプレート | | [定期的な取引](/customize/recurring-transactions/) |
| `Starting Balances` | 別のシステムから移行するときの期首の残高 | | [開始残高](/accountants/starting-balances/) |
| `Tax Codes` | 明細行に適用する税率 | | [税コード](/tax/tax-codes/) |
| `Themes` | 印刷する書類のレイアウト | | [テーマとフッター](/customize/themes-and-footers/) |
| `User Permissions` | 制限されたユーザーがこのビジネスでできること | サーバー版またはクラウド版 | [ユーザーと権限](/admin/users-and-permissions/) |
| `Web Services` | 為替レートの取得 | | [通貨の設定](/currencies/setup/) |
| `Withholding tax` | 源泉徴収税の債権と債務をオンにします | | [源泉徴収税](/tax/withholding-tax/) |

## 別の場所にある設定

| 探しているもの | 場所 |
|---|---|
| どのタブを表示するか | タブ一覧の下にある`Customize` |
| 新しいレコードの既定値 | 各一覧の下部にある`Form Defaults` |
| 一覧に表示する列 | 各一覧の下部にある`Edit columns` |
| `Summary`に表示する期間 | `Summary`タブの`Edit` |
| ユーザーとパスワード | 上部のバーにある`Users` |
| 言語、ダークモード | 上部のバー |
| データフォルダー（デスクトップ版） | `File`メニュー |
| ビジネスの名前の変更 | ビジネス名の横にある`Rename` |
| バックアップ | ビジネスの右上にある`Backup` |
