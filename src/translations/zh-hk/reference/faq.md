---
title: "常見問題及疑難"
navTitle: "常見問題"
description: "簡短回答大家最常問的問題，每條都附有完整指南的連結。"
sourceHash: "2faf14128f93"
---
## 入門

**桌面版真的免費嗎？** 是的。它具備所有功能，沒有時間限制，也無須註冊。請參閱[Manager 是甚麼？](/start/what-is-manager/)。

**我的資料在哪裏？** 每個業務一個檔案，存放在「文件」資料夾內的`Manager.io`資料夾中。請參閱[轉移業務](/admin/moving-data/)。

**「儲存」按鈕在哪裏？** 業務本身沒有儲存按鈕。每張表格在你按`Create`或`Update`時儲存。

**我只看到四個標籤頁。** 按標籤頁下方的`Customize`，然後剔選你需要的標籤頁。請參閱[選擇標籤頁](/start/tabs/)。

**我找不到指南提到的某個欄位。** 欄位只在可以使用時才出現。`Tax Code`需要先有稅務編碼；`Currency`需要先有外幣；`Division`需要先有部門；`Control account`需要先有自訂的統制賬目。其他欄位則要剔選表格上的方格才會出現。

**兩個人可以同時使用桌面版嗎？** 不可以。請使用伺服器版或雲端版。請參閱[用戶及權限](/admin/users-and-permissions/)。

## 「總結」標籤頁

**有一個叫「暫記賬」的賬目。** 有些資料尚未完成。按一下結餘，然後逐筆修正交易。請參閱[暫記賬](/accountants/suspense/)。

**盈利看來高得離譜。** 請依次檢查：「總結」的期間是否超過一年（[「總結」標籤頁](/reports/summary/)）；貸款或東主投入的資金是否記作收入（[既非收入，亦非開支](/concepts/not-income-not-expense/)）；客戶付款是否既記作銷售，又開了發票（[收取款項](/sales/getting-paid/)）；存貨項目是否沒有單位成本（[存貨成本計算](/inventory/costing/)）。

**盈利看來低得離譜。** 設備或存貨記作開支；付給供應商的款項既記作開支，又有購貨發票；工資付款既記作開支，又有糧單。

**銀行結餘正確，但盈利與我銀行裏的錢不符。** 兩者是不同的東西。請參閱[盈利不等於現金](/concepts/profit-vs-cash/)。

**怎樣開始新的財政年度？** 更改`Summary`標籤頁上的`From`日期。此外甚麼都不用做。請參閱[年結](/accountants/year-end/)。

**「營業盈餘」每天都在變。** 它包含至今的盈利。Manager 就是這樣運作的。請參閱[年結](/accountants/year-end/)。

**「轉戶」有結餘。** 轉賬缺少了其中一方。請參閱[賬戶之間的轉賬](/banking/transfers/)。

## 銀行

**Manager 中的結餘與銀行的不符。** 與月結單比較的應是`Cleared balance`，而不是`Actual balance`，然後進行對賬。請參閱[銀行對賬](/banking/reconciliation/)。

**我把同一份月結單匯入了兩次。** 日期和金額與現有已結算交易相同的項目會被略過，所以通常不會重複。請參閱[匯入銀行月結單](/banking/import-bank-statements/)。

**怎樣記錄信用卡？** 把它設為一個歸入負債類統制賬目的銀行賬戶。請參閱[銀行及現金賬戶](/banking/bank-accounts/)。

**怎樣記錄貸款？** 收到的款項記入負債賬目，而不是收入。請參閱[特別賬戶](/assets/special-accounts/)。

## 銷售及購貨

**我已記錄付款，但發票仍然顯示為未付。** 收款很可能記入了收入賬目。它應記入`Accounts receivable` → 該客戶。請參閱[收取款項](/sales/getting-paid/)。

**客戶預先付款。** 把收款記入`Accounts receivable` → 該客戶。這筆款項會用來抵銷該客戶的下一張發票。請參閱[收取款項](/sales/getting-paid/)。

**怎樣退款給客戶？** 如果是已開發票的銷售：先開一張應付折讓通知書（即發給客戶的貸項通知單），再記一筆付款至`Accounts receivable`。如果是以收款記錄的現金銷售：記一筆負數的收款。請參閱[應付折讓通知書及退款](/sales/credit-notes/)。

**怎樣自動編排發票號碼？** 剔選`Automatic reference`，並在`Form Defaults`中設定，讓它一直開啟。請參閱[銷售發票](/sales/sales-invoices/)。

**自動發票號碼突然跳到一個很大的數字。** 之前某張發票的參考編號含有字母或標點符號，例如「INV2018-45」。Manager 只讀取數字，所以把它當作 201845。請把該參考編號改為純數字。請參閱[清單及批次工具](/customize/lists-and-bulk-tools/)。

**怎樣把銀行資料放在發票上？** 使用頁腳。請參閱[主題及頁腳](/customize/themes-and-footers/)。

**以電郵發送發票時，可以一併發送其他檔案嗎？** 可以。先把檔案附加到發票上，然後在電郵畫面剔選它們。請參閱[電郵](/customize/email/)。

**我可以知道客戶有沒有打開我的電郵嗎？** 不可以。`Emails`顯示發送了甚麼、發給誰，以及何時發送。

**可以在電郵模板中加入客戶名稱嗎？** 不可以。唯一的預留位置是`{{reference}}`，即單據的編號。請參閱[電郵](/customize/email/)。

**怎樣把壞賬銷賬？** 請參閱[日記分錄](/accountants/journal-entries/)。

**怎樣記錄折扣？** 在發票上開啟折扣欄。開立發票後，則發出應付折讓通知書。

## 存貨

**「現有數量」從不改變。** 在銷售發票上剔選`Also acts as delivery note`，在購貨發票上剔選`Also acts as goods receipt`，或者使用送貨單和貨物收據。請參閱[Manager 記錄的各種數量](/inventory/quantities/)。

**銷售成本是零。** 執行`Inventory Cost Correction`。請參閱[存貨成本計算](/inventory/costing/)。

**「負存貨清算」有結餘。** 請參閱[存貨問題](/inventory/troubleshooting/)。

**「現有數量」與「擁有數量」有甚麼分別？** 現有數量是實際在你手上的數量。擁有數量是屬於你的數量。請參閱[Manager 記錄的各種數量](/inventory/quantities/)。

## 稅務

**我的價格已經連稅，但系統仍然加上稅款。** 在發票上剔選`Amounts are tax inclusive`。請參閱[交易中的稅項](/tax/tax-on-transactions/)。

**怎樣記錄繳交稅款？** 記一筆付款至`Tax payable`，不用稅務編碼。請參閱[稅務報告](/tax/tax-reports/)。

**稅率變了。** 建立一個新的稅務編碼。不要修改舊的。請參閱[稅務編碼](/tax/tax-codes/)。

**某項開支有一部分屬於私人用途。** 把它分成兩行：業務部分使用稅務編碼，私人部分不用，並記入東主名下。請參閱[交易中的稅項](/tax/tax-on-transactions/)。

**我從外地購貨，必須自行申報稅項。** 使用已剔選`Reverse charged`的稅務編碼。請參閱[稅務編碼](/tax/tax-codes/)。

**客戶因為預扣了稅款而少付。** 把預扣稅記錄在銷售發票上，而不是收款上。請參閱[預扣稅](/tax/withholding-tax/)。

## 薪酬

**「員工結算賬」不斷增加。** 工資付款很可能記入了開支賬目。它們應記入`Employee clearing account` → 該員工。請參閱[糧單](/payroll/payslips/)。

**Manager 會計算薪酬的稅項嗎？** 不會。金額由你輸入。請參閱[糧單](/payroll/payslips/)。

## 貨幣

**外幣結餘顯示巨額收益或虧損。** 匯率漏了輸入，或者方向顛倒了。請參閱[貨幣收益及虧損](/currencies/gains-and-losses/)。

**怎樣以另一種貨幣開立發票？** 設定該客戶的`Currency`。請參閱[設定貨幣](/currencies/setup/)。

## 資料

**怎樣備份？** 使用業務右上角的`Backup`。請參閱[備份及還原](/admin/backup/)。

**我不小心刪除了一些東西。** 到`History`看看。請參閱[歷史及更新](/admin/history-and-updates/)。

**怎樣把賬簿交給我的會計師？** 發送備份檔案，或者把會計師加為用戶。請參閱[轉移業務](/admin/moving-data/)。

**可以從電子試算表匯入資料嗎？** 可以，使用`Batch Create`。請參閱[清單及批次工具](/customize/lists-and-bulk-tools/)。

**可以匯出到電子試算表嗎？** 可以：在任何清單或報告上使用`Copy to clipboard`。

**可以在金額欄位中輸入算式嗎？** 可以。輸入`1200/12`或`(40+25)*2`，Manager 便會採用計算結果。請參閱[清單及批次工具](/customize/lists-and-bulk-tools/)。

**搜尋不到任何結果，但我知道那項記錄存在。** 搜尋只會在顯示的欄中尋找。請用`Edit columns`加入該欄。請參閱[清單及批次工具](/customize/lists-and-bulk-tools/)。


**Manager 說需要較新的版本。** 該檔案由較新的版本儲存。請更新。請參閱[歷史及更新](/admin/history-and-updates/)。

## 仍然解決不了？

用頁面頂部的方格搜尋這些指南，或者到[論壇](https://forum.manager.io)發問。
