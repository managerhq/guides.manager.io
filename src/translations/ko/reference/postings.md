---
title: "거래별 전기 내용"
description: "참조: Manager가 문서 종류별로 도출하는 차변과 대변을, 세금·재고·외화에 미치는 영향까지 포함해 정리했습니다."
sourceHash: "68c539744401"
---
Manager는 문서를 저장하고 그 문서로부터 총계정원장을 도출합니다. 이 페이지는 각 문서가 무엇을 전기하는지 나열합니다. 문서가 미칠 영향을 예측할 때, 어떤 수치를 설명할 때, 또는 [API](/admin/api/)를 통해 문서를 만드는 소프트웨어를 작성할 때 활용하세요.

표기 규칙:

- **Dr**은 차변, **Cr**은 대변입니다.
- 따로 언급하지 않는 한 전기 날짜는 문서의 날짜입니다.
- “행의 계정”은 그 행에서 선택한 계정, 또는 그 행의 항목에 따라 정해지는 계정을 뜻합니다.
- 통제계정은 항상 그 하위 계정, 즉 고객, 공급자, 직원, 자산 등과 함께 전기됩니다.
- 금액은 문서의 환율로 기준통화로 환산됩니다.

## 아무것도 전기하지 않는 문서

이 문서들은 의사나 물품의 실제 이동을 기록합니다. 계정 잔액에는 전혀 영향을 주지 않습니다.

| 문서 | 영향 |
|---|---|
| 견적, 구매 견적 | 없음 |
| 판매 주문 | `Qty reserved` |
| 구매 주문 | `Qty on order` |
| 배송노트 | `Qty on hand` 감소. `Qty to deliver` 감소. 단, 상품에 대한 송장이 아직 발행되지 않은 경우에는 `Qty to invoice` 증가 |
| 상품 수령 | `Qty on hand` 증가. `Qty to receive` 감소. 단, 상품에 대한 송장이 아직 발행되지 않은 경우에는 `Qty awaiting invoice` 증가 |
| 재고 이동 | `Qty on hand` 수량이 위치 사이에서 이동 |

[Manager가 추적하는 수량](/inventory/quantities/)을 참조하세요.

## 은행과 현금

### 영수증

| | 계정 |
|---|---|
| Dr | 은행 또는 현금 계좌(`Cash & cash equivalents` 계정에 속함), 합계 금액 |
| Cr | 행의 계정, 각 행의 순액 |
| Cr | 세금코드의 계정(보통 `Tax payable`), 각 행의 세금 |

추가 영향:

- 재고항목이 있는 행은 현금 판매입니다. 판매 송장 항목에 나오는 매출원가 분개 한 쌍도 함께 전기하고, `Qty on hand` 수량과 `Qty owned` 수량을 줄입니다.
- 계정이 없는 행은 `Suspense` 계정에 전기됩니다.
- `Fixed total` 옵션을 사용하면 합계와 행 사이의 차이가 `Suspense` 계정에 전기됩니다.

### 지불

| | 계정 |
|---|---|
| Dr | 행의 계정, 각 행의 순액 |
| Dr | 세금코드의 계정, 각 행의 세금 |
| Cr | 은행 또는 현금 계좌, 합계 금액 |

재고항목이 있는 행은 `Inventory on hand` 계정을 차변에 기입하고 `Qty on hand` 수량과 `Qty owned` 수량을 늘립니다.

### 계좌 간 이체

| | 계정 |
|---|---|
| Dr | 돈을 받은 은행 계좌 |
| Cr | 돈이 나간 은행 계좌 |

두 은행 계좌에 직접 전기됩니다. `Inter Account Transfers` 계정은 이체를 지불과 영수증으로 따로 기록하고 각각을 이 계정으로 지정한 경우에만 사용됩니다. [계좌 간 이체](/banking/transfers/)를 참조하세요.

### 은행계정조정표

아무것도 전기하지 않습니다. 명세서 잔액을 결제 완료 거래와 비교할 뿐입니다.

## 판매

### 판매 송장

| | 계정 |
|---|---|
| Dr | `Accounts receivable` (고객, 이 송장), 합계 금액 |
| Cr | 행의 계정, 각 행의 순액. 재고항목인 경우 `Inventory - sales` 또는 그 항목의 사용자 지정 수익 계정 |
| Cr | 세금코드의 계정, 세금 |

재고항목이 있는 행마다 추가로:

| | 계정 | 금액 |
|---|---|---|
| Dr | `Inventory - cost` 또는 그 항목의 사용자 지정 비용 계정 | 수량 × 송장 날짜 기준 항목의 단위 원가 |
| Cr | `Inventory on hand` | 위와 같음 |

옵션:

| 옵션 | 전기 |
|---|---|
| `Rounding` | 반올림 차이를 `Rounding expense` 계정에 전기 |
| `Withholding tax` | 원천징수한 금액만큼 Dr `Withholding tax receivable` (고객), Cr `Accounts receivable` |

수량: `Qty owned` 감소. `Qty to deliver` 증가. 단, `Also acts as delivery note` 옵션에 체크한 경우에는 `Qty on hand` 감소. 송장보다 먼저 상품을 인도한 경우에는 `Qty to invoice` 감소, `Qty to deliver` 변동 없음.

### 대변 메모

판매 송장의 반대입니다. Manager 화면에서는 “약속어음”으로 표시됩니다.

| | 계정 |
|---|---|
| Dr | 행의 계정, 순액 |
| Dr | 세금코드의 계정, 세금 |
| Cr | `Accounts receivable` (고객, 선택한 송장 또는 자동으로 대응된 송장) |

재고항목인 경우: 대변 메모 날짜의 단위 원가로 Dr `Inventory on hand`, Cr `Inventory - cost`.

### 연체료

| | 계정 |
|---|---|
| Dr | `Accounts receivable` (고객, 해당 송장) |
| Cr | `Late payment fees` |

### 청구 가능한 시간

| 시점 | Dr | Cr |
|---|---|---|
| 입력할 때 | `Billable time` (고객) | `Billable time - movement` |
| 송장을 발행할 때, 송장 날짜에 | `Billable time - movement` | `Billable time` (고객) |
| | (그리고 송장 행은 `Billable time - invoiced` 계정을 대변에 기입) | |
| 제각할 때, 제각 날짜에 | `Billable time - movement` | `Billable time` (고객) |

### 원천징수세 영수증

| | 계정 |
|---|---|
| Dr | `Withholding tax` |
| Cr | `Withholding tax receivable` (고객) |

## 구매

### 구매 송장

| | 계정 |
|---|---|
| Dr | 행의 계정, 순액. 재고항목인 경우 `Inventory on hand` |
| Dr | 세금코드의 계정, 세금 |
| Cr | `Accounts payable` (공급자, 이 송장), 합계 금액 |

옵션:

| 옵션 | 전기 |
|---|---|
| `Freight-in` | 운임 금액을 재고 행에 그 금액에 비례해 더함 |
| `Withholding tax` | Dr `Accounts payable`, Cr `Withholding tax payable` (공급자) |

수량: `Qty owned` 증가. `Qty to receive` 증가. 단, `Also acts as goods receipt` 옵션에 체크한 경우에는 `Qty on hand` 증가. 송장보다 먼저 상품을 수령한 경우에는 `Qty awaiting invoice` 감소, `Qty to receive` 변동 없음.

### 차변 메모

구매 송장의 반대입니다: Dr `Accounts payable`; Cr 행의 계정 또는 `Inventory on hand`; Cr 세금.

### 비용 청구

| | 계정 |
|---|---|
| Dr | 행의 계정, 순액 |
| Dr | 세금코드의 계정, 세금 |
| Cr | `Paid by` 필드에 따라 다름: 직원 → `Employee clearing account`; 자본계정 → `Capital Accounts`; 비용 청구 지급자 → `Expense claims` |

## 급여

### 급여명세서

| | 계정 | 금액 |
|---|---|---|
| Dr | 각 지급 항목의 비용 계정 | 지급액 |
| Cr | 각 공제 항목의 계정 | 공제액 |
| Cr | `Employee clearing account` (직원) | 순급여 = 지급액 − 공제액 |
| Dr | 각 회사 부담금 항목의 비용 계정 | 회사 부담금 |
| Cr | 각 회사 부담금 항목의 부채 계정 | 회사 부담금 |

## 자산

### 감가상각 분개

| | 계정 |
|---|---|
| Dr | `Fixed assets - depreciation` 또는 그 자산의 사용자 지정 비용 계정 |
| Cr | `Fixed assets, accumulated depreciation` (자산) |

### 상각 분개

| | 계정 |
|---|---|
| Dr | `Intangible assets - amortization` |
| Cr | `Intangible assets, accumulated amortization` (자산) |

### 고정자산 또는 무형 자산의 처분

문서가 아닙니다. 자산에서 처분 체크박스를 선택하면 따라오는 결과입니다. 처분 날짜에:

| | 계정 | 금액 |
|---|---|---|
| Dr | 감가상각누계액 계정(자산) | 감가상각누계액 |
| Dr | `Fixed assets - loss on disposal` 또는 선택한 계정 | 장부가액 |
| Cr | `Fixed assets, at cost` (자산) | 원가 |

처분 날짜 또는 그 이전 날짜로 해당 자산의 원가 계정에 기록한 매각 대금은 처분 손실로 가는 금액을 줄입니다. [고정자산](/assets/fixed-assets/)을 참조하세요.

## 재고

### 재고 손실

| | 계정 | 금액 |
|---|---|---|
| Dr | 선택한 손실 계정(기본값: 재고 손실 비용 계정) | 수량 × 그 날짜의 단위 원가 |
| Cr | `Inventory on hand` | 위와 같음 |

### 생산 주문

| | 계정 | 금액 |
|---|---|---|
| Cr | `Inventory on hand`, 각 재료 | 수량 × 단위 원가 |
| Cr | 추가한 각 비재고 원가 계정 | 입력한 금액 |
| Dr | `Inventory on hand`, 완성품 | 위 금액의 합계 |

### 단위 원가

위에 나온 “단위 원가”는 모두 `Settings` → `Inventory Unit Costs`에 있는 그 항목의 입력값 가운데 거래 날짜 또는 그 이전의 가장 최근 날짜의 것입니다. 입력값이 없으면 원가는 0입니다. [재고 원가 계산](/inventory/costing/)을 참조하세요.

## 분개

입력한 차변과 대변 그대로이며, 세금코드를 사용한 경우에는 세금 행이 추가됩니다. 차변과 대변이 맞지 않으면 그 차이가 `Suspense` 계정에 전기됩니다.

## 시작 잔액

각 시작 잔액은 해당 계정에 전기되고 그 상대 계정은 `Retained earnings` 계정이 됩니다. 시작 잔액은 날짜가 있는 모든 거래보다 앞에 옵니다. [시작 잔액](/accountants/starting-balances/)을 참조하세요.

## 세금

| 행의 내용 | 전기 |
|---|---|
| 세금 별도 금액 | 순액은 행의 계정에 전기하고, 세금을 더해 세금코드의 계정에 전기 |
| 세금 포함 금액 | 세금 = 금액 ÷ (100 + 세율) × 세율을 금액에서 떼어 내고, 나머지는 행의 계정에 전기 |
| `Reverse charged` 코드 | 세금을 차변과 대변에 한 번씩, 모두 두 번 전기하므로 상계되어 0이 됨 |
| `Pass-through (100%)` 코드 | 행 금액 전체를 세금코드의 계정에 전기 |
| 세율이 여러 개인 코드 | 각 구성 요소를 해당 계정에 전기 |

## 보고할 때 Manager가 추가하는 분개

이 분개들은 저장되지 않고 문서에 연결되어 있지도 않습니다. 보고서를 실행할 때마다 새로 계산됩니다.

| 분개 | 하는 일 | 참조 |
|---|---|---|
| 이익의 자본 대체 | 수익 또는 비용 계정에 전기된 모든 금액은 대차대조표의 `Retained earnings` 계정에도 반영됩니다 | [연말 결산](/accountants/year-end/) |
| 외화 재평가 | 각 외화 잔액을 보고서 날짜 또는 그 이전의 가장 최근 환율로 다시 표시하고, 차이는 `Foreign exchange gains (losses)` 계정으로 보냅니다 | [외환차손익](/currencies/gains-and-losses/) |
| 투자 재평가 | 각 투자를 수량 × 가장 최근 시장 가격으로 다시 표시하고, 차이는 `Investment gains (losses)` 계정으로 보냅니다 | [투자](/assets/investments/) |
| 마이너스 재고 | 소유 수량이 0이거나 음수인 항목의 금액을 `Inventory on hand` 계정에서 `Negative inventory clearing` 계정으로 옮깁니다 | [재고 문제](/inventory/troubleshooting/) |
| 송장 자동 대응 | 송장을 지정하지 않은 영수증, 지불, 대변 메모를 납기일 순서대로 송장에 충당합니다 | [대금 받기](/sales/getting-paid/) |
| 현금기준 | 보고서가 `Cash basis` 옵션을 사용할 때: 각 송장의 수익, 비용, 세금 가운데 미지급 비율만큼을 제거합니다 | [이익은 현금이 아닙니다](/concepts/profit-vs-cash/) |
| 부문 간 대출 | 거래가 여러 부문에 걸칠 때 각 부문의 대차를 맞춥니다 | [부문과 프로젝트](/accountants/divisions-and-projects/) |
