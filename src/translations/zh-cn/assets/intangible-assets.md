---
title: "无形资产和摊销"
description: "软件、许可、专利和商誉。思路与固定资产相同，只是针对摸不着的东西。"
navTitle: "无形资产"
sourceHash: "d767ff305c8a"
---
无形资产是指没有实物形态、使用期限超过一年的有价值的东西：外购软件、许可、专利、商标、特许经营费、收购企业时产生的商誉。

与固定资产一样，它的成本要在使用寿命内分摊。对于无形资产，这种分摊称为**摊销**，而不是折旧。其余的一切都以相同的方式运作。

| 固定资产 | 无形资产 |
|---|---|
| `Fixed Assets`标签页 | `Intangible Assets`标签页 |
| `Depreciation Entries`标签页 | `Amortization Entries`标签页 |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## 步骤

1. 通过`Customize`启用`Intangible Assets`和`Amortization Entries`。
2. 创建资产：`New Intangible Asset`，填写`Item name`和`Amortization rate`。
3. 用付款或购货发票记录购买。在明细行上选择`Intangible assets, at cost`，然后选择该资产。
4. 在每个期间结束时，用`New Amortization Entry`记录摊销；或者让`Reports` → `Amortization Calculation Worksheet`来计算，再点击报表上的`New Amortization Entry`。
5. 当资产被出售或不再有任何价值时，编辑该资产，勾选`Disposed intangible asset`并输入日期。如果是出售，请先把收据记入`Intangible assets, at cost` → 该资产，做法与固定资产完全相同。

每个步骤的详细说明，请阅读[固定资产和折旧](/assets/fixed-assets/)，并按上表替换相应的名称。

如果您在开始使用 Manager 之前就已持有该资产，请在`Settings` → `Starting Balances` → `Intangible Assets`下输入其成本和截至当时的累计摊销。

::: note 并非通过购买取得的资产
并不是每项无形资产都是在一笔交易中买来的。您收购一家企业所付的价款中，可能有一部分是商誉或客户名单。您最初记为费用的开发成本，日后可能必须作为资产入账，例如专利。在这些情况下，用一笔[会计分录](/accountants/journal-entries/)转移这笔金额：借记`Intangible assets, at cost` → 该资产，贷记这笔成本目前所在的账户。何时允许这样做，由您适用的会计准则决定。
:::

## 哪些算无形资产

| 通常是无形资产 | 通常是费用 |
|---|---|
| 一次性买断并带有多年许可的软件 | 按月支付的软件订阅费 |
| 您出资取得的专利或商标 | 续展费 |
| 涵盖若干年的特许经营费或许可费 | 年度许可费 |
| 收购企业时支付的商誉 | 广告、培训 |

有关无形资产的会计和税务规定各不相同。请向您的会计师咨询您的哪些成本符合条件。
