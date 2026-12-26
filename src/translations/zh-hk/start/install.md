---
title: "安裝 Manager 並建立業務"
navTitle: "安裝並建立業務"
description: "下載桌面版並安裝，建立你的第一個業務，然後輸入業務的詳細資料。"
sourceHash: "33e4dbfb909d"
---
本指南使用免費的桌面版。如果你使用雲端版或伺服器版，請直接跳到[建立業務](#create-a-business)：由該處開始，所有步驟都一樣。

## 下載及安裝

1. 前往 [www.manager.io/download](https://www.manager.io/download/)。
2. 下載適用於你電腦的檔案，然後開啟。

| 系統 | 要求 | 檔案 |
|---|---|---|
| Windows | Windows 10（64 位元）或以上 | `Manager-x64.appx` |
| macOS | macOS 12 或以上 | Apple Silicon 用`Manager-arm64.dmg`，Intel 用`Manager-x64.dmg` |
| Linux | Ubuntu 20.04、Fedora 38 或以上（64 位元） | `Manager-x86_64.AppImage` |

使用時無須開設賬戶，無須授權碼，也無須連接互聯網。

## 建立業務

Manager 開啟後，你會看到`Businesses`畫面。這裏列出你在 Manager 中保存的所有業務。第一次開啟時，清單是空的。

1. 按一下`Add Business`，再按`Create New Business`。
2. 在`Business Name`輸入名稱。
3. 按一下`Create New Business`。

Manager 會開啟這個新業務。畫面左邊由上而下有四個標籤頁：`Summary`、`Journal Entries`、`Reports`和`Settings`。

::: tip 一個業務還是多個？
Manager 中的一個「業務」就是一套賬簿。如果你經營兩個各自獨立的法律實體，就建立兩個業務。如果你經營的是一個實體，但設有多間分店或多項業務活動，就建立一個業務，並使用[部門](/accountants/divisions-and-projects/)。
:::

## 輸入業務詳情

1. 前往`Settings`標籤頁。
2. 按一下`Business Details`。
3. 輸入名稱和地址。它們會印在發票及其他文件的頂部。
4. 如要加入標誌，請使用`Image`欄位。
5. 按一下`Update`。

`Address`是單一個方格，你怎樣輸入，就怎樣印出來。請把客戶需要知道的資料全部填進去：郵寄地址、電話號碼、電郵地址。稅務編號或公司註冊號碼也可以填在這裏，或者填在放置於`Business Details`的[自定項目](/customize/custom-fields/)中。

::: note 兩個名稱
一個業務有兩個名稱。建立業務時輸入的名稱，是業務檔案的名稱，也是`Businesses`畫面顯示的名稱。`Business Details`之下的`Business Name`，則是印在發票和報告上的名稱。兩者可以不同：清單中用簡稱，文件上用完整的商業名稱。如果你把`Business Name`留空，文件就會顯示第一個名稱。
:::

## 設定貨幣及格式

仍然在`Settings`中：

- `Currencies` → `Base Currency`：輸入貨幣代號（例如 USD）、名稱和符號。基礎貨幣就是報告所用的貨幣。請在輸入交易之前設定好。
- `Date & Number Format`：選擇日期、時間和數字的顯示方式，以及在選取日期的日曆中，一星期由哪一天開始。這些格式只屬於這個業務，另一個業務可以使用不同的格式。

如果你使用多於一種貨幣，可稍後閱讀[多種貨幣](/currencies/how-it-works/)。現階段還用不着。

## 資料會邊做邊儲存

整個業務並沒有一個「儲存」按鈕。每次你在表格上按`Create`或`Update`，更改就會寫入磁碟。

每個業務是一個檔案，以業務名稱命名，副檔名為`.manager`。在桌面版中，這些檔案存放在「文件」資料夾內一個名為`Manager.io`的資料夾中。為確保安全，請製作備份：參閱[備份及還原](/admin/backup/)。

## 下一步

- [認識操作介面](/start/tour/)
- [選擇標籤頁](/start/tabs/)
- [你的第一批交易](/start/first-transactions/)
- [在測試業務中練習](/start/practice-business/)
