---
title: "最初の取引"
description: "30分ほどの実習です。銀行口座を追加し、支払いと入金を記録し、顧客に請求して代金を受け取り、その結果を要約タブで確かめます。"
sourceHash: "a1d2e2c4a81c"
---
この実習では、新しい空のビジネスを使って、ほとんどの事業が毎週行う作業をひととおり体験します。テスト用のビジネスを使ってもかまいません。`Businesses`画面で「練習」という名前のビジネスを作成し、終わったら削除します。[テスト用ビジネスで練習する](/start/practice-business/)をご覧ください。

## 1. タブをオンにする

`Customize`をクリックし、`Bank and Cash Accounts`、`Receipts`、`Payments`、`Customers`、`Sales Invoices`にチェックを入れます。`Update`をクリックします。

## 2. 銀行口座を追加する

1. `Bank and Cash Accounts`を開き、`New Bank or Cash Account`をクリックします。
2. `Name`に、その口座の呼び名を入力します。たとえば「事業用当座預金」です。
3. `Create`をクリックします。

口座の残高はゼロから始まります。実際の口座にすでにお金が入っている場合は、`Settings` → `Starting Balances`でManagerに伝えます。[開始残高](/accountants/starting-balances/)をご覧ください。この実習では、ゼロのままにしておきます。

ここで`Summary`タブを見てください。`Assets`の下に`Cash & cash equivalents`という新しい行が現れています。この勘定科目はManagerが自動的に追加したものです。

## 3. 所有者が入れたお金を記録する

空の口座からは支出できないので、まず所有者のお金を記録します。

1. `Customize`で`Capital Accounts`タブをオンにして開き、`New Capital Account`をクリックし、所有者の名前を入力して`Create`をクリックします。
2. `Receipts`を開き、`New Receipt`をクリックします。
3. `Date`を設定します。`Received in`で銀行口座を選びます。
4. 1行目の`Account`で`Capital Accounts`を選び、続いて所有者を選びます。
5. 金額に5,000と入力します。`Create`をクリックします。

`Summary`では、`Cash & cash equivalents`が5,000.00になり、`Equity`の下の`Capital Accounts`も5,000.00になっています。利益はゼロのままです。所有者のお金は収益ではないからです。

## 4. 費用の勘定科目を作成し、請求を支払う

Managerには、収益と費用の勘定科目があらかじめ用意されているわけではありません。事業に必要なものを自分で作成します。

1. `Settings` → `Chart of Accounts`を開きます。
2. `Profit and Loss Statement`の側で`New Account`をクリックします。
3. 名前を「家賃」として`Create`をクリックします。同じようにして「売上」と「事務用品」も作成します。

次に、家賃を支払います。

1. `Payments`を開き、`New Payment`をクリックします。
2. `Date`を設定し、`Paid from`で銀行口座を選びます。
3. `Payee`で`Other`を選び、家主の名前を入力します。
4. 行の`Account`で`Rent`を選び、800と入力します。
5. `Create`をクリックします。

`Summary`には、費用の下に`Rent` 800.00、純損失800.00、銀行に4,200.00と表示されます。

## 5. 顧客に請求する

1. `Customers`を開き、`New Customer`をクリックし、名前を入力して`Create`をクリックします。
2. `Sales Invoices`を開き、`New Sales Invoice`をクリックします。
3. `Issue date`を設定し、`Customer`を選びます。
4. 行に`Description`を入力し、`Account`で`Sales`を選び、`Qty`に1、`Unit price`に1,500と入力します。
5. `Create`をクリックします。

顧客が目にするとおりの請求書が表示されます。`Print`、`PDF`、`Email`のいずれかを使って送ります。

`Summary`を確かめてください。`Accounts receivable`が1,500.00、`Sales`が1,500.00になっています。利益は700.00で、銀行残高は変わっていません。売上は、代金を受け取ったかどうかにかかわらず、請求書の日付で計上されます。

`Sales Invoices`の一覧では、この請求書の`Balance due`が1,500.00と表示されます。

## 6. 代金を受け取る

1. `View`で請求書を開きます。
2. `Copy to`をクリックし、続いて`New Receipt`をクリックします。
3. Managerが、顧客、勘定科目`Accounts receivable`、請求書、未回収の金額を入力します。`Received in`で銀行口座を選び、`Date`を設定します。
4. `Create`をクリックします。

請求書の状態が`Paid in full`になります。`Summary`では、`Accounts receivable`がゼロに戻り、銀行には5,700.00あります。利益は700.00のままです。入金によって、ある資産（あなたに対する債務）が別の資産（現金）に変わっただけだからです。

## 7. 結果を読む

`Summary`タブは次のようになっているはずです。

| 貸借対照表 | | 損益計算書 | |
|---|--:|---|--:|
| 現金及び現金同等物 | 5,700.00 | 売上 | 1,500.00 |
| 資本勘定 | 5,000.00 | 家賃 | 800.00 |
| 利益剰余金 | 700.00 | 純利益(損失) | 700.00 |

`Retained earnings`は、事業が内部に留保している利益を表すManagerでの名前です。常にこれまでの利益の合計と等しいので、貸借対照表は釣り合います。資産が5,700、所有者からの5,000と稼いだ700です。

どの数字でもクリックしてみてください。それぞれ、裏付けとなる取引が開きます。

## 学んだこと

- 入ってくるお金は**入金**、出ていくお金は**支払い**として記録します。どちらにも、銀行口座または現金口座と、何のためのお金かを示す勘定科目が必要です。
- **販売請求書**は、請求した日の収益と、顧客が負っている債務を記録します。`Accounts receivable`に対する**入金**が、その債務を消し込みます。
- 一部の勘定科目はManagerが作成します。収益と費用の勘定科目は自分で作成します。
- `Summary`は常に現在の状態を示します。転記も締めの処理も必要ありません。

## 次に読むもの

- [本番用にセットアップする](/start/setup-checklist/)
- [銀行口座と現金口座](/banking/bank-accounts/)
- [販売請求書](/sales/sales-invoices/)
- [10分でわかる会計](/concepts/the-big-picture/)（ここまでの用語が初めてだった方へ）
