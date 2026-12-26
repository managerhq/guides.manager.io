---
title: "伺服器版"
description: "在你自己的電腦上運行 Manager，讓整個團隊用瀏覽器使用。安裝、選項和日常維護。"
sourceHash: "6dc7d03bb100"
---
伺服器版是把 Manager 作為私人網站，運行在你控制的電腦上。團隊中每個人都用網頁瀏覽器開啟它，同時在相同的業務內工作。

如果你不想自己運行伺服器，[雲端版](https://www.manager.cloud)是同一樣東西，只是由我們代你寄存。

## 你需要甚麼

- 一部在有人需要使用時保持開機的電腦：Windows、macOS 或 Linux。
- 每個人的裝置上都有網頁瀏覽器。

無須資料庫或其他軟件。

## 安裝和啟動

1. 從 [www.manager.io](https://www.manager.io/server-edition/) 下載適用於你系統的伺服器版，然後解壓縮。
2. 啟動它：
   - Windows：按兩下`ManagerServer.exe`。
   - macOS 或 Linux：在終端機執行`./ManagerServer`。
3. 會有一個視窗顯示伺服器正在運行。讓它保持開啟。關閉視窗會停止伺服器。
4. 在同一部電腦上開啟瀏覽器，前往`http://localhost:5000`。

第一次使用時，用戶名稱`administrator`已經填好，由你為它設定密碼。

## 讓其他人連接

你網絡上的其他人，開啟`http://`加上伺服器電腦的名稱或位址，再加上`:5000`，例如`http://office-pc:5000`。

- 在伺服器電腦的防火牆中，容許傳入連線使用該連接埠。
- 為每個人建立用戶：請參閱[用戶及權限](/admin/users-and-permissions/)。

## 選項

啟動伺服器時加上選項，可以改變它的運行方式。

| 選項 | 作用 | 例子 |
|---|---|---|
| `--urls` | 設定監聽的位址和連接埠 | `--urls http://*:8080` |
| `--path` | 設定數據資料夾 | `--path /srv/manager-data` |
| `--smtp` | 讓用戶以電郵重設忘記了的密碼 | `--smtp smtp://user:password@mail.example.com:587?from=noreply@example.com` |

```
./ManagerServer --urls http://*:8080 --path /srv/manager-data
```

## Docker

設有容器映像檔。

```
docker run -d -p 5000:8080 -v manager-data:/data public.ecr.aws/manager/manager
```

資料位於容器內的`/data`：請如上例把它放在磁碟區上，更新後資料才會保留。在容器內，伺服器監聽連接埠 8080。

## 在辦公室以外存取

Manager 本身不會為連線加密。在讓它可以從互聯網連接之前，請把它放在提供 HTTPS 的反向代理之後，或經 VPN 連接。如果你看不明白這句話，請改用雲端版：這方面一旦出錯，你的賬目便會外洩。

另外，請為每個用戶啟用多重驗證。

## 資料存放在哪裏

在數據資料夾內，伺服器啟動時會顯示它的位置。預設是運行伺服器的賬號的「文件」資料夾內的`Manager.io`。裏面有甚麼，請參閱[轉移業務](/admin/moving-data/)。

## 備份

定期備份**整個數據資料夾**：業務、附件和用戶。把它複製到另一部機器或雲端儲存空間。個別業務亦可以在瀏覽器用`Backup`備份。請參閱[備份及還原](/admin/backup/)。

## 更新

1. 備份數據資料夾。
2. 停止伺服器。
3. 以新版本取代程式檔案。使用 Docker 的話，提取新映像檔並重新建立容器。
4. 啟動伺服器。

數據資料夾與程式是分開的，不會被觸及。業務在第一次開啟時會升級。之後便無法返回較舊的版本，所以要先備份。

## 忘記管理員密碼

1. 停止伺服器。
2. 在數據資料夾內，開啟``Users``資料夾，刪除名為`administrator`的檔案。
3. 啟動伺服器。系統會要求你建立新的管理員密碼。

伺服器每次啟動時都會顯示這個程序。

## 由桌面版轉到伺服器版

每個業務：在桌面版按`Backup`，然後在伺服器版按`Add Business` → `Import Business`。請參閱[轉移業務](/admin/moving-data/)。
