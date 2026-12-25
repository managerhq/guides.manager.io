---
title: "무형 자산과 상각"
navTitle: "무형 자산"
description: "소프트웨어, 라이선스, 특허, 영업권. 고정자산과 같은 개념을 손으로 만질 수 없는 것에 적용합니다."
sourceHash: "d767ff305c8a"
---
무형 자산은 물리적 형태가 없고 1년 넘게 지속되는 가치 있는 자산입니다. 구매한 소프트웨어, 라이선스, 특허, 상표, 가맹비, 사업체를 인수하면서 생긴 영업권 등이 있습니다.

고정자산과 마찬가지로 무형 자산의 원가도 내용연수에 걸쳐 배분됩니다. 무형 자산의 경우 이 배분을 감가상각이 아니라 **상각**이라고 합니다. 나머지는 모두 같은 방식으로 작동합니다.

| 고정자산 | 무형 자산 |
|---|---|
| `Fixed Assets` 탭 | `Intangible Assets` 탭 |
| `Depreciation Entries` 탭 | `Amortization Entries` 탭 |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## 단계

1. `Customize`에서 `Intangible Assets` 탭과 `Amortization Entries` 탭을 켭니다.
2. 자산을 만듭니다. `New Intangible Asset` 버튼을 클릭하고 `Item name` 필드와 `Amortization rate` 필드를 입력합니다.
3. 지불이나 구매 송장으로 구매를 기록합니다. 행에서 `Intangible assets, at cost` 계정을 선택한 다음 자산을 선택합니다.
4. 각 기간 말에 `New Amortization Entry` 버튼으로 상각을 기록합니다. 또는 `Reports` → `Amortization Calculation Worksheet` 보고서에 계산을 맡기고 보고서에서 `New Amortization Entry` 버튼을 클릭합니다.
5. 자산을 매각했거나 자산의 가치가 더 이상 없으면, 자산을 편집하여 `Disposed intangible asset` 항목에 체크하고 날짜를 입력합니다. 매각했다면 고정자산의 경우와 똑같이 먼저 영수증(입금 거래)을 `Intangible assets, at cost` → 해당 자산에 기록합니다.

각 단계의 자세한 내용은 [고정자산과 감가상각](/assets/fixed-assets/)을 읽고, 위의 표에 따라 이름을 바꿔 읽으세요.

Manager를 시작하기 전부터 자산을 보유하고 있었다면 `Settings` → `Starting Balances` → `Intangible Assets`에서 자산의 원가와 그때까지의 상각누계액을 입력하세요.

::: note 구매로 생기지 않은 자산
모든 무형 자산이 한 번의 거래로 구매되는 것은 아닙니다. 인수하는 사업체의 가격 중 일부가 영업권이나 고객 명단일 수 있습니다. 처음에 비용으로 기록한 개발비를 나중에 특허 같은 자산으로 계상해야 할 수도 있습니다. 이런 경우에는 [분개](/accountants/journal-entries/)로 금액을 옮깁니다. `Intangible assets, at cost` → 해당 자산을 차변에, 그 원가가 지금 들어 있는 계정을 대변에 기록합니다. 이것이 언제 허용되는지는 적용되는 회계기준에 따라 결정됩니다.
:::

## 무형 자산에 해당하는 것

| 대개 무형 자산 | 대개 비용 |
|---|---|
| 여러 해 동안 쓸 수 있는 라이선스로 일시불 구매한 소프트웨어 | 월 단위 소프트웨어 구독료 |
| 대가를 지급하고 취득한 특허나 상표 | 갱신 수수료 |
| 여러 해에 걸친 가맹비나 라이선스 수수료 | 연간 라이선스 수수료 |
| 사업체를 인수하면서 지급한 영업권 | 광고비, 교육훈련비 |

무형 자산에 대한 회계 규정과 세법은 나라마다 다릅니다. 어떤 지출이 무형 자산에 해당하는지 회계사에게 문의하세요.
