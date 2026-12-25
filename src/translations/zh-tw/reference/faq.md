---
title: "常見問題與疑難"
navTitle: "常見問題"
description: "最常被問到的問題的簡短回答，每一則都附上完整指南的連結。"
sourceHash: "2faf14128f93"
---
## 開始使用

**桌面版真的免費嗎？** 是的。它具備所有功能，沒有使用期限，也不必註冊。請參閱[Manager 是什麼？](/start/what-is-manager/)。

**我的資料在哪裡？** 每個企業一個檔案，放在「文件」資料夾內的 `Manager.io` 資料夾中。請參閱[搬移企業](/admin/moving-data/)。

**儲存按鈕在哪裡？** 企業本身沒有儲存按鈕。每張表單在您按一下`Create`或`Update`時儲存。

**我只看到四個標籤。** 按一下標籤下方的`Customize`，勾選您需要的標籤。請參閱[選擇您的標籤](/start/tabs/)。

**我找不到指南提到的某個欄位。** 欄位在能夠使用時才會出現。`Tax Code`需要先有稅項；`Currency`需要先有外幣；`Division`需要先有部門；`Control account`需要先有自訂統制帳戶。其他欄位則要先勾選表單上的某個核取方塊才會出現。

**兩個人可以同時使用桌面版嗎？** 不可以。請使用伺服器版或雲端版。請參閱[使用者與權限](/admin/users-and-permissions/)。

## 「概要」標籤

**有一個名為「暫計帳簿」的帳戶。** 表示有資料不完整。按一下餘額，逐筆修正交易。請參閱[「暫計帳簿」帳戶](/accountants/suspense/)。

**利潤看起來高得離譜。** 請依序檢查：「概要」的期間超過一年（[「概要」標籤](/reports/summary/)）；借款或業主投入的資金被記為收益（[不屬於收益或費用的項目](/concepts/not-income-not-expense/)）；客戶付款除了帳單之外又被記為銷售（[收取款項](/sales/getting-paid/)）；庫存品項沒有單位成本（[庫存成本計算](/inventory/costing/)）。

**利潤看起來低得離譜。** 設備或庫存被記為費用；付給供應商的款項除了採購帳單之外又被記為費用；發放的薪資除了薪資單之外又被記為費用。

**我的銀行餘額正確，但利潤和我銀行裡的錢不一樣。** 這是兩回事。請參閱[利潤不等於現金](/concepts/profit-vs-cash/)。

**如何開始新的會計年度？** 變更`Summary`標籤上的`From`日期。不需要做其他任何事。請參閱[年終](/accountants/year-end/)。

**「保留盈餘」每天都在變。** 它包含截至目前的利潤。Manager 就是這樣運作的。請參閱[年終](/accountants/year-end/)。

**「帳戶轉帳」帳戶有餘額。** 轉帳缺少其中一方。請參閱[帳戶之間的轉帳](/banking/transfers/)。

## 銀行

**Manager 裡的餘額和我的銀行不符。** 請拿`Cleared balance`而不是`Actual balance`和對帳單比較，然後進行對帳。請參閱[銀行對帳](/banking/reconciliation/)。

**我把同一份對帳單匯入了兩次。** 日期和金額與現有已結算交易相同的明細會被略過，所以通常不會重複。請參閱[匯入銀行對帳單](/banking/import-bank-statements/)。

**如何記錄信用卡？** 當作使用負債類統制帳戶的銀行帳戶。請參閱[銀行及現金帳戶](/banking/bank-accounts/)。

**如何記錄借款？** 收到的錢記入負債帳戶，而不是收益。請參閱[特別帳戶](/assets/special-accounts/)。

## 銷售與採購

**我已記錄付款，帳單卻仍顯示為未付。** 這筆收款很可能被記到了收益帳戶。它應該記入`Accounts receivable` → 該客戶。請參閱[收取款項](/sales/getting-paid/)。

**客戶預先付款。** 把這筆收款記入`Accounts receivable` → 該客戶。它會用來抵付該客戶的下一張帳單。請參閱[收取款項](/sales/getting-paid/)。

**如何退款給客戶？** 已開立帳單的銷售：先開信用票據，再記一筆付款到`Accounts receivable`。以收款記錄的現金銷售：記一筆負數的收款。請參閱[信用票據與退款](/sales/credit-notes/)。

**如何讓帳單自動編號？** 勾選`Automatic reference`，並在`Form Defaults`中設定，讓它一直保持啟用。請參閱[銷售帳單](/sales/sales-invoices/)。

**自動帳單編號突然跳到一個很大的數字。** 先前某張帳單的編號含有字母或標點符號，例如「INV2018-45」。Manager 只讀取其中的數字，所以把它當成 201845。請把該編號改成純數字。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。

**如何把我的銀行資料放在帳單上？** 使用頁尾。請參閱[主題與頁尾](/customize/themes-and-footers/)。

**用電子郵件寄送帳單時，可以附上其他檔案嗎？** 可以。先把檔案附加到帳單上，再在電子郵件畫面勾選它們。請參閱[電子郵件](/customize/email/)。

**我能知道客戶是否開啟了我的電子郵件嗎？** 不能。`Emails`會顯示寄出了什麼、寄給誰以及何時寄出。

**可以在電子郵件範本中放入客戶的名稱嗎？** 不可以。唯一的預留位置是 `{{reference}}`，也就是單據的編號。請參閱[電子郵件](/customize/email/)。

**如何沖銷呆帳？** 請參閱[日記分錄](/accountants/journal-entries/)。

**如何記錄折扣？** 在帳單上開啟折扣欄。開立帳單之後，則開一張信用票據。

## 庫存

**「現有數量」從來不變。** 在銷售帳單上勾選`Also acts as delivery note`，在採購帳單上勾選`Also acts as goods receipt`，或者使用出貨單和貨品入庫單。請參閱[Manager 追蹤的各種數量](/inventory/quantities/)。

**銷售成本為零。** 執行`Inventory Cost Correction`。請參閱[庫存成本計算](/inventory/costing/)。

**「負庫存清算」帳戶有餘額。** 請參閱[庫存問題](/inventory/troubleshooting/)。

**「現有數量」和「持有數量」有什麼差別？** 現有數量是實際在您手上的數量。持有數量是屬於您的數量。請參閱[Manager 追蹤的各種數量](/inventory/quantities/)。

## 稅務

**我的價格已經含稅，系統卻又加了稅。** 在帳單上勾選`Amounts are tax inclusive`。請參閱[交易上的稅](/tax/tax-on-transactions/)。

**如何記錄繳納稅款？** 記一筆付款到`Tax payable`，不選稅項。請參閱[稅務報表](/tax/tax-reports/)。

**稅率變了。** 建立新的稅項。不要編輯舊的。請參閱[稅項](/tax/tax-codes/)。

**某筆費用有一部分屬於私人用途。** 把它拆成兩行：營業用的部分選擇稅項，私人的部分不選稅項並記到業主名下。請參閱[交易上的稅](/tax/tax-on-transactions/)。

**我向國外採購，必須自行申報稅款。** 使用勾選了`Reverse charged`的稅項。請參閱[稅項](/tax/tax-codes/)。

**客戶因為預扣了稅款而少付。** 把預扣稅記在銷售帳單上，而不是收款上。請參閱[預扣稅](/tax/withholding-tax/)。

## 薪資

**「員工結算帳」的餘額不斷增加。** 發放的薪資很可能記到了費用帳戶。它應該記入`Employee clearing account` → 該員工。請參閱[薪資單](/payroll/payslips/)。

**Manager 會計算薪資相關的稅款嗎？** 不會。金額由您輸入。請參閱[薪資單](/payroll/payslips/)。

## 貨幣

**外幣餘額顯示鉅額的收益或損失。** 匯率缺漏，或是匯率的方向弄反了。請參閱[匯兌損益](/currencies/gains-and-losses/)。

**如何用其他貨幣開立帳單？** 設定客戶的`Currency`。請參閱[設定貨幣](/currencies/setup/)。

## 資料

**如何備份？** 使用企業畫面右上角的`Backup`。請參閱[備份與還原](/admin/backup/)。

**我不小心刪除了某筆資料。** 到`History`中查看。請參閱[歷史記錄與更新](/admin/history-and-updates/)。

**如何把帳簿交給我的會計師？** 給對方一個備份檔，或把對方新增為使用者。請參閱[搬移企業](/admin/moving-data/)。

**可以從電子試算表匯入資料嗎？** 可以，使用`Batch Create`。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。

**可以匯出到電子試算表嗎？** 可以：任何清單或報表上都有`Copy to clipboard`。

**可以在金額欄位中輸入算式嗎？** 可以。輸入 `1200/12` 或 `(40+25)*2`，Manager 會採用計算結果。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。

**搜尋不到任何結果，但我知道那筆記錄存在。** 搜尋只會在顯示出來的欄中尋找。請用`Edit columns`加入該欄。請參閱[清單與批次工具](/customize/lists-and-bulk-tools/)。


**Manager 表示需要較新的版本。** 這個檔案是由較新的版本儲存的。請更新。請參閱[歷史記錄與更新](/admin/history-and-updates/)。

## 還是沒有解決？

請用頁面頂端的搜尋框搜尋這些指南，或到[論壇](https://forum.manager.io)發問。
