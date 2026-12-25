---
title: "安裝 Manager 並建立企業"
navTitle: "安裝並建立企業"
description: "下載桌面版並安裝，建立您的第一個企業，然後輸入企業的詳細資料。"
sourceHash: "33e4dbfb909d"
---
本指南使用免費的桌面版。如果您使用雲端版或伺服器版，請直接跳到[建立企業](#create-a-business)：從那裡開始，所有步驟都相同。

## 下載並安裝

1. 前往 [www.manager.io/download](https://www.manager.io/download/)。
2. 下載適合您電腦的檔案並開啟它。

| 系統 | 需求 | 檔案 |
|---|---|---|
| Windows | Windows 10（64 位元）或更新版本 | `Manager-x64.appx` |
| macOS | macOS 12 或更新版本 | Apple Silicon 使用 `Manager-arm64.dmg`，Intel 使用 `Manager-x64.dmg` |
| Linux | Ubuntu 20.04、Fedora 38 或更新版本（64 位元） | `Manager-x86_64.AppImage` |

使用時不需要帳號、授權金鑰或網際網路連線。

## 建立企業

Manager 開啟後，您會看到`Businesses`畫面。Manager 在畫面上把企業稱為「商業」，這個畫面會列出您在 Manager 中保存的每一個企業。第一次開啟時，清單是空的。

1. 按一下`Add Business`，再按一下`Create New Business`。
2. 在`Business Name`中輸入名稱。
3. 按一下`Create New Business`。

Manager 會開啟這個新企業。畫面左側由上而下有四個標籤：`Summary`、`Journal Entries`、`Reports`和`Settings`。

::: tip 一個企業還是好幾個？
在 Manager 中，一個「企業」就是一套帳簿。如果您經營兩個各自獨立的法律實體，請建立兩個企業。如果您經營的是一個實體，旗下有好幾個分支或業務活動，請建立一個企業，並使用[部門](/accountants/divisions-and-projects/)。
:::

## 輸入企業的詳細資料

1. 前往`Settings`標籤。
2. 按一下`Business Details`。
3. 輸入名稱與地址。它們會列印在帳單和其他單據的頂端。
4. 若要加入標誌，請使用`Image`欄位。
5. 按一下`Update`。

`Address`是一個文字方塊，您怎麼輸入，它就怎麼列印。請把客戶需要知道的資訊都放進去：郵寄地址、電話號碼、電子郵件地址。稅籍編號或公司登記號碼也可以放在這裡，或者放在加到`Business Details`上的[自訂欄位](/customize/custom-fields/)中。

::: note 兩個名稱
一個企業有兩個名稱。您建立企業時輸入的名稱，是企業檔案的名稱，也是`Businesses`畫面上顯示的名稱。`Business Details`下的`Business Name`則是列印在帳單與報表上的名稱。兩者可以不同：清單中用簡短的名稱，單據上用完整的營業名稱。如果您讓`Business Name`留白，單據上會顯示第一個名稱。
:::

## 設定貨幣與格式

同樣在`Settings`中：

- `Currencies` → `Base Currency`：輸入代碼（例如 USD）、名稱和符號。基準貨幣就是報表所使用的貨幣。請在輸入交易之前先設定好。
- `Date & Number Format`：選擇日期、時間和數字的顯示方式，以及在挑選日期用的月曆中，一週從星期幾開始。這些格式只屬於這個企業，其他企業可以使用不同的格式。

如果您使用一種以上的貨幣，請日後再閱讀[多幣別](/currencies/how-it-works/)。現在還用不到。

## 資料會在您作業時自動儲存

整個企業並沒有一個「儲存」按鈕。每次您在表單上按一下`Create`或`Update`，變更就會寫入磁碟。

每個企業都是一個檔案，以企業名稱命名，副檔名為 `.manager`。在桌面版中，這些檔案位於「文件」資料夾內一個名為 `Manager.io` 的資料夾中。為了確保資料安全，請製作備份：請參閱[備份與還原](/admin/backup/)。

## 下一步

- [熟悉操作介面](/start/tour/)
- [選擇您的標籤](/start/tabs/)
- [您的第一批交易](/start/first-transactions/)
- [在測試企業中練習](/start/practice-business/)
