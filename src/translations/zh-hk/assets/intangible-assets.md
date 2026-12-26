---
title: "無形資產及攤銷"
navTitle: "無形資產"
description: "軟件、特許權、專利和商譽。原理與固定資產相同，只是對象是摸不到的東西。"
sourceHash: "d767ff305c8a"
---
無形資產是有價值、沒有實物形態而且可使用超過一年的東西：購入的軟件、特許權、專利、商標、特許經營費，以及收購企業時產生的商譽。

與固定資產一樣，它的成本會分攤到整個可使用年期。對無形資產來說，這種分攤稱為**攤銷**，而不是折舊。其餘一切的運作方式都相同。

| 固定資產 | 無形資產 |
|---|---|
| `Fixed Assets`標籤頁 | `Intangible Assets`標籤頁 |
| `Depreciation Entries`標籤頁 | `Amortization Entries`標籤頁 |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## 步驟

1. 用`Customize`啟用`Intangible Assets`和`Amortization Entries`。
2. 建立資產：按`New Intangible Asset`，填上`Item name`和`Amortization rate`。
3. 用付款或購貨發票記錄購入。在行內選擇`Intangible assets, at cost`，再選擇該資產。
4. 每個期間結束時，用`New Amortization Entry`記錄攤銷；或者讓`Reports` → `Amortization Calculation Worksheet`計算，再在報告上按`New Amortization Entry`。
5. 資產售出或不再有任何價值時，編輯該資產，剔選`Disposed intangible asset`並輸入日期。如果是出售，請先把收款記入`Intangible assets, at cost` → 該資產，做法與固定資產完全相同。

各步驟的詳情，請閱讀[固定資產及折舊](/assets/fixed-assets/)，並按上表把名稱對換。

如果你在開始使用 Manager 之前已持有該資產，請在`Settings` → `Starting Balances` → `Intangible Assets`輸入它的成本和至今的攤銷。

::: note 並非由購買而來的資產
不是每項無形資產都是在一宗交易中買入的。你收購企業所付的價錢，可能有一部分是商譽或客戶名單。最初記作開支的開發成本，日後可能須列為資產，例如專利。遇到這些情況，可用一筆[日記分錄](/accountants/journal-entries/)轉移金額：借記`Intangible assets, at cost` → 該資產，貸記該成本現時所在的賬目。至於何時可以這樣做，由你適用的會計準則決定。
:::

## 哪些算是無形資產

| 通常是無形資產 | 通常是開支 |
|---|---|
| 一次過買斷並附多年使用許可的軟件 | 按月繳付的軟件訂閱費 |
| 付款取得的專利或商標 | 續期費 |
| 涵蓋多年的特許經營費或特許權費 | 每年繳付的牌照費 |
| 收購企業時支付的商譽 | 廣告、培訓 |

無形資產的會計和稅務規則各地不同。請向你的會計師查詢你的哪些費用符合資格。
