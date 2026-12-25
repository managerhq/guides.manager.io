---
title: "無形資產與攤銷"
navTitle: "無形資產"
description: "軟體、授權、專利和商譽。概念與固定資產相同，只是對象是摸不到的東西。"
sourceHash: "d767ff305c8a"
---
無形資產是有價值、沒有實體形態、而且可以使用一年以上的東西：買斷的軟體、授權、專利、商標、加盟金，以及收購企業所產生的商譽。

和固定資產一樣，它的成本會分攤到耐用年限內。對無形資產來說，這種分攤稱為**攤銷**，而不是折舊。其餘的一切運作方式都相同。

| 固定資產 | 無形資產 |
|---|---|
| `Fixed Assets`標籤 | `Intangible Assets`標籤 |
| `Depreciation Entries`標籤 | `Amortization Entries`標籤 |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## 步驟

1. 透過`Customize`啟用`Intangible Assets`和`Amortization Entries`。
2. 建立資產：`New Intangible Asset`，填入`Item name`和`Amortization rate`。
3. 用付款或採購帳單記錄購買。在行上選擇`Intangible assets, at cost`，再選擇該資產。
4. 每個期間結束時，用`New Amortization Entry`記錄攤銷；或者讓`Reports` → `Amortization Calculation Worksheet`計算，再按一下報表上的`New Amortization Entry`。
5. 資產售出或不再有任何價值時，請編輯它，勾選`Disposed intangible asset`並輸入日期。如果是售出，請先把收款記到`Intangible assets, at cost` → 該資產，做法與固定資產完全相同。

各步驟的細節，請閱讀[固定資產與折舊](/assets/fixed-assets/)，並依上表替換名稱。

如果您在開始使用 Manager 之前就已經持有該資產，請在`Settings` → `Starting Balances` → `Intangible Assets`下輸入它的成本和截至目前的攤銷。

::: note 不是買來的資產
並非每一項無形資產都是在單筆交易中買進的。您收購企業的價款中，可能有一部分是商譽或客戶名單。原先記為費用的開發成本，之後可能必須列為資產，例如專利。這些情況下，用一筆[日記分錄](/accountants/journal-entries/)轉移金額：借記`Intangible assets, at cost` → 該資產，貸記該成本目前所在的帳戶。何時可以這樣做，由您適用的會計準則決定。
:::

## 哪些算無形資產

| 通常是無形資產 | 通常是費用 |
|---|---|
| 買斷並附多年授權的軟體 | 按月支付的軟體訂閱費 |
| 您付費取得的專利或商標 | 續展費 |
| 涵蓋數年的加盟金或授權費 | 年度授權費 |
| 收購企業時支付的商譽 | 廣告、訓練 |

無形資產的會計和稅務規定各地不同。請詢問您的會計師，您的哪些成本符合條件。
