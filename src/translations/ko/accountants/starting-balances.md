---
title: "시작 잔액"
description: "기존 사업체를 Manager로 옮겨 오는 방법입니다. 시작일을 정하고 그날 가지고 있던 것과 갚아야 했던 것을 입력합니다."
sourceHash: "54928ee58f72"
---
완전히 새로 시작하는 사업체는 가져올 것이 없으므로 이 가이드를 건너뛰어도 됩니다. 이미 운영 중인 사업체는 Manager를 쓰기 시작하는 날에 은행 잔액, 미지불 송장, 재고, 장비, 부채를 가지고 있습니다. 이것이 그 사업체의 시작 잔액입니다.

## 시작일 정하기

모든 거래를 Manager에 입력하기 시작할 날짜를 고르세요. 회계연도의 첫날이 가장 쉽습니다. 전년도 기말 대차대조표에서 수치를 가져올 수 있기 때문입니다. 어느 달이든 첫날도 괜찮습니다.

시작 잔액은 **그 전날이 끝나는 시점**의 잔액입니다.

Manager에는 시작일을 입력하는 필드가 없습니다. 시작 잔액은 그저 날짜가 있는 모든 거래보다 앞에 놓입니다. 시작일보다 앞선 날짜로 일반 거래를 입력하지 않음으로써 시작일을 지키게 됩니다.

## 시작 잔액을 입력하는 곳

`Settings` → `Starting Balances`로 이동합니다. 이 화면에는 시작 잔액을 가질 수 있는 계정 종류마다 섹션이 하나씩 나열됩니다. 섹션을 열고 `New Starting Balance`을 클릭합니다.

| 섹션 | 입력하는 내용 |
|---|---|
| `Bank and Cash Accounts` | 계좌와 그 `Cleared balance`: 시작 시점의 은행 명세서상 잔액 |
| `Sales Invoices` | 시작 전에 일부만 결제된 송장의 경우: 해당 송장과 `Partial payment` |
| `Purchase Invoices` | 공급자 송장에 대해 같은 내용 |
| `Inventory Items` | 항목별 수량과 `Average cost` |
| `Fixed Assets` | 자산별 `Acquisition cost`과 `Accumulated depreciation` |
| `Intangible Assets` | 취득원가와 상각누계액 |
| `Investments` | 수량과 `Market price` |
| `Employees` | 잔액이 `Debit`인지 `Credit`인지, 그리고 금액 |
| `Capital Accounts` | `Debit` 또는 `Credit`, 그리고 금액 |
| `Special Accounts` | `Debit` 또는 `Credit`, 그리고 금액 |
| `Balance Sheet Accounts` | 직접 만든 계정의 경우: `Debit` 또는 `Credit`, 그리고 금액 |
| `Exchange Rates` | 시작 시점의 외화별 환율 |

수익 계정과 비용 계정에는 시작 잔액이 없습니다. 0에서 시작합니다.

::: tip 차변인가, 대변인가?
자산은 차변입니다. 부채와 자본은 대변입니다(화면에는 대변이 “신용”으로 표시됩니다). 따라서 여러분이 갚아야 할 대출금은 대변입니다. 직원에게 지급해야 할 임금도 대변입니다. 직원이 여러분에게 갚아야 할 돈은 차변입니다.
:::

## 은행 계좌

시작일 전날이 끝나는 시점에 은행 명세서에 표시된 잔액을 `Cleared balance`에 입력합니다.

발행한 수표나 입금한 금액이 아직 명세서에 나타나지 않았다면, 각각을 발행하거나 입금한 날짜로 일반 지불 또는 영수증으로 입력하고 보류 중 상태로 둡니다. [은행 대조](/banking/reconciliation/)를 참조하세요.

확인하려면 `Bank and Cash Accounts` 탭을 살펴보세요. `Cleared balance`은 명세서와 같아야 하고, `Actual balance`은 이전 장부의 잔액과 같아야 하며, 그 차이는 `Pending deposits`과 `Pending withdrawals`로 설명되어야 합니다.

## 고객과 공급자

고객에게는 하나로 된 “시작 잔액”이 없습니다. 결제를 송장과 대응시키고 거래명세서와 연령 분석 보고서가 정확하려면 Manager가 어떤 송장이 미지불인지 알아야 합니다.

1. 시작 시점에 미지불이었던 송장마다 `Sales Invoices` 탭에서 **원래의** 발행일, 납기일, 참조 번호로 송장을 만듭니다.
2. 송장이 일부 결제되어 있었다면 `Settings` → `Starting Balances` → `Sales Invoices`로 이동하여 `New Starting Balance`을 클릭하고, 해당 송장을 선택한 다음 이미 받은 금액을 `Partial payment`에 입력합니다.

공급자에 대해서는 `Purchase Invoices`으로 같은 작업을 합니다.

여러분에게 미리 돈을 낸 고객이나 여러분이 환불해 주어야 했던 고객은 대변 메모(Manager 화면에서는 “약속어음”)로 입력합니다.

::: warning 오래된 송장과 올해의 이익
시작일보다 앞선 날짜의 송장은 그 이전 날짜에 수익을 인식합니다. `Summary` 탭이 전체 기간을 표시하고 있다면 그 수익이 이익 수치에 포함됩니다. 이를 제외하려면 요약 기간을 현재 회계연도로 설정하세요. `Summary` 탭에서 `Edit`을 클릭하고 `Show balances for specified period`에 체크한 다음 날짜를 설정합니다. [요약 탭](/reports/summary/)을 참조하세요.
:::

## 재고

항목마다 `Settings` → `Starting Balances` → `Inventory Items`에서 다음과 같이 합니다.

1. `Inventory Item`을 선택합니다.
2. `Qty on hand`에 체크하고 위치별 수량을 입력합니다.
3. 구매했지만 아직 도착하지 않은 상품이 있었다면 `Qty to receive`에 체크하고 공급자별로 입력합니다. 판매했지만 아직 넘겨주지 않은 상품이 있었다면 `Qty to deliver`에 체크하고 고객별로 입력합니다.
4. 단위당 `Average cost`을 입력합니다. Manager가 `Qty owned`과 `Total cost`을 표시합니다.

그런 다음 첫 판매에 원가가 반영되도록 그 항목의 단위 원가를 추가합니다. [재고 원가 계산](/inventory/costing/)을 참조하세요.

::: warning 오래된 송장도 재고를 움직입니다
원래 날짜로 입력한 미지불 송장은 그 안의 재고항목을 그대로 계산에 넣습니다. 오래된 판매 송장은 해당 수량을 재고에서 빼고, 오래된 구매 송장은 해당 수량을 재고에 더합니다. 이는 시작 잔액에 추가로 반영됩니다. 따라서 항목의 시작 수량은 이 송장들을 반영하기 **전의** 수량입니다.

- 오래된 미지불 판매 송장의 수량은 실사한 수량에 더하고,
- 오래된 미지급 구매 송장의 수량은 제외합니다.

상품을 이미 넘겨주었거나 받았다면 오래된 송장에서 `Also acts as delivery note` 또는 `Also acts as goods receipt` 항목에 체크하세요. 그런 다음 `Inventory Items` 탭의 `Qty on hand`이 시작일에 실제로 선반에 있던 수량과 같은지 확인하세요.
:::

## 고정자산

먼저 `Fixed Assets` 탭에서 각 자산을 만듭니다. 그런 다음 `Starting Balances` → `Fixed Assets`에서 최초의 `Acquisition cost`과 시작일까지의 `Accumulated depreciation`을 입력합니다. 그 차이가 장부금액입니다.

## 대차대조표의 나머지 모든 항목

대출금, 미지급 세금, 미지급비용, 선급금 등은 계정과목표에서 계정을 만든 다음 `Balance Sheet Accounts`에서 잔액을 입력합니다.

`Tax payable`의 경우 가장 간단한 방법은 시작 시점에 세무 당국에 납부해야 했던 금액을 그 계정의 대변으로 입력하는 것입니다.

## 대차가 맞는 원리

각 시작 잔액은 상대편을 자동으로 `Retained earnings`에 전기합니다. 대차를 맞추기 위한 수치를 입력할 일이 없으며, 입력하는 도중에도 “대차 불일치” 상태가 되지 않습니다.

모두 입력하고 나면 `Retained earnings`은 시작 시점의 자산에서 부채와 소유주 자본을 뺀 금액과 같아지며, 그것이 올바른 값입니다.

## 작업 확인하기

1. `Reports` → `Balance Sheet`를 열고 시작일 전날 날짜로 보고서를 만듭니다.
2. 이전 시스템의 기말 대차대조표와 한 줄씩 비교합니다.
3. `Accounts receivable` 합계를 이전의 미지불 고객 송장 목록과 비교하고, `Accounts payable`은 미지급 공급자 송장과 비교합니다.

`Retained earnings`이 이전 시스템과 다르다면 무언가가 빠졌거나 반대편에 입력되었거나, 이전 대차대조표의 대차가 맞지 않았던 것입니다. 원인을 찾아 해당 시작 잔액을 수정하세요. 수치를 억지로 맞추려고 `Retained earnings`에 수정 분개를 전기하지 마세요. 그렇게 하면 오류가 가려지고 다른 계정이 틀린 채로 남습니다.

## 이전 시스템에서 시산표를 내보낼 수 있다면

그것을 점검표로 사용하세요. 시산표의 모든 대차대조표 항목은 위의 섹션 중 하나를 통해 Manager에 들어가야 합니다. 연말 시산표의 손익 항목은 이미 이익잉여금에 포함되어 있으므로 입력하지 않습니다.

연도 중간에 시작하면서 올해 현재까지의 수익과 비용을 Manager에 넣고 싶다면, 연초 이후의 거래를 입력하거나, 시작일 전날 날짜로 분개 하나를 전기하여 각 수익 계정과 비용 계정의 연초 이후 누계를 넣고 `Retained earnings`을 상대 계정으로 하여 대차를 맞추세요.
