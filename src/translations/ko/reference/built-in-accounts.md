---
title: "기본 제공 계정"
description: "참조: Manager가 스스로 만드는 모든 계정과 그 위치, 계정이 나타나는 조건, 용도를 정리했습니다."
sourceHash: "1efad2ad0ded"
---
기능을 사용하기 시작하면 Manager가 [계정과목표](/accountants/chart-of-accounts/)에 계정을 추가합니다. 이 계정들은 이름을 바꾸고, 코드를 부여하고, 다른 그룹으로 옮길 수 있습니다. 그 계정이 필요한 기능을 사용하는 동안에는 삭제할 수 없습니다. 기능을 더 이상 사용하지 않으면 계정도 사라집니다.

## 대차대조표: 자산

| 계정 | 나타나는 때 | 담는 내용 |
|---|---|---|
| `Cash & cash equivalents` | 은행 계좌나 현금 계좌를 추가할 때 | 모든 은행 및 현금 계좌의 합계 |
| `Accounts receivable` | 고객을 추가할 때 | 고객에게서 받을 금액 |
| `Inventory on hand` | 재고항목을 추가할 때 | 소유한 재고의 원가 |
| `Negative inventory clearing` | 재고항목을 추가할 때 | 소유 수량이 0이거나 음수인 항목에 붙은 원가. 보통은 비어 있습니다 |
| `Fixed assets, at cost` | 고정자산을 추가할 때 | 고정자산을 사는 데 지급한 금액 |
| `Fixed assets, accumulated depreciation` | 고정자산을 추가할 때 | 지금까지 계상한 감가상각(음수 금액) |
| `Intangible assets, at cost` | 무형 자산을 추가할 때 | 무형 자산을 사는 데 지급한 금액 |
| `Intangible assets, accumulated amortization` | 무형 자산을 추가할 때 | 지금까지 계상한 상각 |
| `Investments` | 투자를 추가할 때 | 시장 가치로 평가한 투자 |
| `Special Accounts` | 특별 계정을 추가할 때 | 기본 통제계정에 속한 특별 계정의 합계 |
| `Billable time` | 청구 가능한 시간을 기록할 때 | 수행했지만 아직 청구하지 않은 작업 |
| `Billable expenses` | 청구 가능한 비용을 사용하도록 설정할 때 | 고객에게 다시 청구할 비용 |
| `Withholding tax receivable` | `Settings` → `Withholding tax`에서 사용하도록 설정할 때 | 고객이 원천징수했고 증명서를 기다리고 있는 세금 |
| `Withholding tax` | 원천징수세 영수증을 기록할 때 | 증명서를 받아 공제받을 수 있는 원천징수세 |

## 대차대조표: 부채

| 계정 | 나타나는 때 | 담는 내용 |
|---|---|---|
| `Accounts payable` | 공급자를 추가할 때 | 공급자에게 지급할 금액 |
| `Tax payable` | 세율이 있는 세금코드를 기본 계정으로 추가할 때 | 징수한 세금에서 납부한 세금을 뺀 금액, 즉 세무 당국에 내야 할 금액 |
| `Employee clearing account` | 직원을 추가할 때 | 직원에게 지급할 금액 또는 직원에게서 받을 금액 |
| `Expense claims` | 비용 청구 지급자를 추가할 때 | 사업 비용을 대신 낸 사람에게 지급할 금액 |
| `Withholding tax payable` | `Settings` → `Withholding tax`에서 사용하도록 설정할 때 | 공급자에게서 원천징수했고 세무 당국에 내야 할 세금 |
| `Interdivisional loan` | 부문을 추가할 때 | 부문끼리 서로 주고받을 금액. 사업체 전체로는 상계되어 0이 됩니다 |

## 대차대조표: 자본

| 계정 | 나타나는 때 | 담는 내용 |
|---|---|---|
| `Retained earnings` | 항상 | 지금까지의 모든 손익에 시작 잔액의 상대 금액과 직접 전기한 금액을 더한 것 |
| `Capital Accounts` | 자본계정을 추가할 때 | 소유주의 지분 |
| `Inter Account Transfers` | 은행 계좌나 현금 계좌를 추가할 때 | 지불과 영수증으로 따로 기록한 이체를 위한 청산 계정. 0이어야 합니다 |
| `Suspense` | 항상 있지만 잔액이 있을 때만 표시됨 | Manager가 어디에 넣을지 알 수 없었던 금액. 0이어야 합니다 |

## 손익계산서: 수익

| 계정 | 나타나는 때 | 담는 내용 |
|---|---|---|
| `Inventory - sales` | 재고항목을 추가할 때 | 재고항목의 매출 |
| `Billable time - invoiced` | 청구 가능한 시간을 기록할 때 | 청구한 시간 |
| `Billable time - movement` | 청구 가능한 시간을 기록할 때 | 기록한 시간에서 청구했거나 제각한 시간을 뺀 것 |
| `Billable expenses - invoiced` | 청구 가능한 비용을 사용하도록 설정할 때 | 다시 청구한 비용 |
| `Late payment fees` | 연체료를 기록할 때 | 고객에게 부과한 수수료 |
| `Investment gains (losses)` | 투자를 추가할 때 | 투자의 시장 가치 변동 |

## 손익계산서: 비용

| 계정 | 나타나는 때 | 담는 내용 |
|---|---|---|
| `Inventory - cost` | 재고항목을 추가할 때 | 판매한 재고항목의 원가 |
| 재고 손실 | 재고 손실을 기록할 때 | 손실 처리한 재고의 원가 |
| `Billable expenses - cost` | 청구 가능한 비용을 사용하도록 설정할 때 | 다시 청구한 비용의 원가 |
| `Fixed assets - depreciation` | 고정자산을 추가할 때 | 해당 기간의 감가상각 |
| `Fixed assets - loss on disposal` | 고정자산을 처분할 때 | 처분한 자산의 장부가액에서 처분 대금을 뺀 금액 |
| `Intangible assets - amortization` | 무형 자산을 추가할 때 | 해당 기간의 상각 |
| `Intangible assets - loss on disposal` | 무형 자산을 처분할 때 | 처분한 무형 자산의 장부가액에서 처분 대금을 뺀 금액 |
| `Foreign exchange gains (losses)` | 외화를 추가할 때 | 실현 및 미실현 외환 차익과 차손 |
| `Rounding expense` | 판매 송장에서 `Rounding` 옵션을 사용할 때 | 반올림 차이 |

## 통제계정과 사용자 지정 통제계정

위의 대차대조표 계정 가운데 상당수는 통제계정, 즉 보조원장 하나를 합산해 한 줄로 보여 주는 계정입니다. `Settings` → `Control Accounts`에서 종류별로 통제계정을 더 만들고 레코드를 거기에 배정할 수 있습니다. 기본 통제계정을 사용하는 레코드가 하나도 없게 되면 그 계정은 사라집니다. [통제계정](/accountants/control-accounts/)을 참조하세요.

## 직접 만드는 계정

그 밖의 모든 계정입니다. 서비스 매출 계정, 모든 일반 비용, 차입금, 자본금, 미지급비용과 선급비용이 여기에 해당합니다. [계정과목표](/accountants/chart-of-accounts/)를 참조하세요.
