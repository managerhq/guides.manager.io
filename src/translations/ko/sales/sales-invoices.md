---
title: "판매 송장"
description: "송장을 만들고, 양식의 모든 옵션을 이해하고, 송장 상태를 읽는 방법입니다."
sourceHash: "16e51014e493"
---
판매 송장은 고객에게 얼마를 언제까지 갚아야 하는지 알려 주는 문서입니다. 장부에서는 발행일에 두 가지 일을 합니다. 수익을 기록하고, 고객이 나에게 갚을 돈이 있다는 것을 기록합니다.

`Customize`에서 `Customers` 탭과 `Sales Invoices` 탭을 켜세요.

## 송장 만들기

`Sales Invoices` 탭을 열고 `New Sales Invoice` 버튼을 클릭합니다.

### 양식의 윗부분

| 필드 | 입력할 내용 |
|---|---|
| `Issue date` | 송장의 날짜. 수익은 이 날짜부터 잡힙니다 |
| `Due date` | `Immediate`, 발행일로부터 일정 일수 뒤를 뜻하는 `Net`, 또는 특정 날짜를 지정하는 `By` |
| `Reference` | 송장 번호. `Automatic reference` 체크박스를 체크하면 Manager가 이미 사용된 가장 큰 번호의 다음 번호를 사용합니다. 기존 참조 번호에서 숫자만 읽으므로 자동 번호 매기기를 쓸 때는 INV- 같은 접두사를 피하세요. [목록과 일괄 도구](/customize/lists-and-bulk-tools/#reference-numbers)를 참조하세요 |
| `Customer` | 송장을 받을 고객. 고객의 결제 조건과 청구서 수신 주소가 채워집니다 |
| `Sales Quote`, `Sales Order` | 이 송장의 바탕이 된 견적이나 주문과의 연결로, 선택 사항입니다. 고객을 선택한 뒤에 표시됩니다 |
| `Billing address` | 고객 정보에서 가져옵니다. 이 송장에 한해 바꿀 수 있습니다 |
| `Exchange rate` | 외화를 쓰는 고객에게만 해당합니다 |
| `Description` | 송장 전체에 대한 제목으로, 선택 사항입니다 |

### 행

| 열 | 입력할 내용 |
|---|---|
| `Item` | 재고항목, 비재고 품목 또는 키트. 하나를 선택하면 설명, 가격, 계정, 세금코드가 채워집니다 |
| `Account` | 행의 수익 계정. 항목을 선택했다면 채워져 있습니다 |
| `Description` | 무엇에 대해 청구하는지 |
| `Qty` | 수량 |
| `Unit price` | 한 단위의 가격 |
| `Discount` | 할인 열을 켜면 표시됩니다. 백분율 또는 금액 |
| `Tax Code` | 세금코드를 만들어 두면 표시됩니다 |
| `Project`, `Division` | 사용하는 경우에 표시됩니다 |

행 합계 = `Qty` × `Unit price` − `Discount`. 행을 더 넣으려면 `Add line` 버튼을 클릭합니다.

`Discount` 열에 입력한 할인은 별도의 계정에 기록되지 않습니다. 행 금액을 줄여 그만큼 수익이 적게 기록되므로, 더 낮은 가격을 입력한 것과 똑같습니다. 제공한 할인을 계정에서 별도의 숫자로 보고 싶다면 대신 행을 따로 추가하세요. “매출할인” 같은 계정을 선택하고, 할인 내용을 설명에 적고, `Unit price` 필드에 음수로 입력합니다.

항목이 꼭 필요한 것은 아닙니다. 단순한 사업이라면 설명을 입력하고 판매 계정을 선택한 다음 가격을 입력하면 됩니다. 같은 것을 반복해서 판매할 때 항목을 쓰면 입력이 줄어듭니다. 아래의 [비재고 품목](#non-inventory-items)을 참조하세요.

### 옵션

행 아래에는 체크박스 목록이 있습니다. 각 체크박스는 이 송장에 대해 기능 하나를 켭니다.

| 옵션 | 용도 |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | 해당 열을 표시합니다 |
| `Amounts are tax inclusive` | 입력한 가격에 이미 세금이 포함되어 있습니다. 체크하지 않으면 세금이 가격 위에 더해집니다 |
| `Rounding` | 송장 합계를 반올림합니다. 차액은 `Rounding expense` 계정으로 갑니다 |
| `Withholding tax` | 대금을 지급할 때 세금을 원천징수해야 하는 고객용입니다. [원천징수세](/tax/withholding-tax/)를 참조하세요 |
| `Early payment discount` | 일정 일수 안에 결제하면 할인을 제안합니다 |
| `Late payment fees` | 늦게 결제하면 월 이율로 연체료를 부과합니다. [연체료와 조기 결제 할인](/sales/late-fees-and-discounts/)을 참조하세요 |
| `Total amount in base currency` | 외화 송장에서 합계를 내 통화로도 인쇄합니다 |
| `Custom title` | 맨 위의 “송장”이라는 단어를 다른 말로 바꿉니다. 예: “세금계산서” |
| `Custom theme` | 다른 레이아웃을 사용합니다. [테마와 바닥글](/customize/themes-and-footers/)을 참조하세요 |
| `Hide` → `Due date`, `Balance due` | 인쇄된 송장에서 해당 내용을 뺍니다 |
| `Show item images`, `Show tax amount column` | 인쇄된 송장에 해당 내용을 추가합니다 |
| `Also acts as delivery note` | 재고항목이 있는 송장용입니다. 이 송장으로 상품이 재고에서 빠집니다. [Manager가 추적하는 수량](/inventory/quantities/)을 참조하세요 |
| `Footers` | 은행 계좌 정보처럼 맨 아래에 들어가는 문구입니다 |
| `Closed invoice` | 기존 송장에 표시됩니다. 송장을 선택하는 목록에서 이 송장을 숨깁니다 |

`Create` 버튼을 클릭합니다. 완성된 송장이 표시됩니다.

::: tip 한 번만 설정하세요
송장마다 같은 옵션을 체크한다면 기본값으로 설정하세요. `Sales Invoices` 목록에서 `Form Defaults` 버튼을 클릭하고, 새 송장이 시작될 모습대로 양식을 채운 다음 `Update` 버튼을 클릭합니다. 자동 번호 매기기, 결제 조건, 바닥글을 흔히 이렇게 설정합니다. [목록과 일괄 도구](/customize/lists-and-bulk-tools/)를 참조하세요.
:::

## 기존 문서에서 시작하기

송장을 처음부터 입력해야 할 일은 거의 없습니다.

| 출발점 | 방법 |
|---|---|
| 같은 내용의 이전 송장 | 송장을 열고 `Clone` 버튼을 클릭합니다 |
| 견적, 주문 또는 배송노트 | 문서를 열고 `Copy to` → `New Sales Invoice`을 선택합니다. [견적과 주문](/sales/quotes-and-orders/)을 참조하세요 |
| 되팔 상품의 구매 송장 | 구매 송장을 열고 `Copy to` → `New Sales Invoice`을 선택합니다. 행이 내 판매 가격으로 넘어옵니다. 고객을 선택하세요 |
| 청구 가능한 시간과 비용 | `Customers` 탭의 `Uninvoiced` 열에서 시작합니다. [청구 가능한 시간과 비용](/sales/billable-time/)을 참조하세요 |

::: tip 예전 가격을 최신 가격으로 바꾸기
복제하거나 복사한 송장은 원본 문서의 가격을 그대로 가져옵니다. 그 뒤에 항목의 가격을 바꿨다면 행의 `Item` 필드를 지우고 같은 항목을 다시 선택하세요. Manager가 항목의 현재 가격과 함께 기본 설명, 수량, 세금코드도 채우므로 나중에 이 값들을 확인하세요. 항목이 있는 모든 양식에서 이렇게 할 수 있습니다.
:::

## 송장 보내기

송장의 보기 화면에서:

- `Print` 버튼으로 인쇄합니다.
- `PDF` 버튼으로 내려받습니다.
- `Email` 버튼으로 PDF 첨부 파일로 보냅니다. [이메일](/customize/email/)이 설정되어 있어야 합니다.

## 송장이 계정에 미치는 영향

1,000에 세금 10%가 붙은 송장의 예입니다.

| 계정 | 차변 | 대변 |
|---|--:|--:|
| 미수금(해당 고객) | 1,100.00 | |
| 판매 | | 1,000.00 |
| 미지급세 | | 100.00 |

행에 재고항목이 있으면 그 상품의 원가가 같은 날짜에 `Inventory on hand` 계정에서 `Inventory - cost` 계정으로 옮겨집니다. [재고 원가 계산](/inventory/costing/)을 참조하세요.

## 상태

`Status` 열은 각 송장이 어떤 상태인지 알려 줍니다.

| 상태 | 의미 |
|---|---|
| `Coming due` | 미지불이며 납기일이 지나지 않았습니다 |
| `Overdue` | 미지불이며 납기일이 지났습니다 |
| `Paid in full` | 더 낼 금액이 없습니다 |
| `Overpaid` | 송장 합계보다 많은 금액이 이 송장에 대해 들어왔습니다 |

`Balance due` 열은 아직 미지불인 금액을 보여 줍니다. 클릭하면 송장에 적용된 결제와 차감액을 볼 수 있습니다. `Days to Due Date` 열과 `Days overdue` 열은 급한 순서대로 정렬하는 데 도움이 됩니다.

결제를 기록하는 방법은 [대금 받기](/sales/getting-paid/)에서 다룹니다.

## 송장 변경 또는 취소

- **고객이 송장에 따라 조치하기 전에 발견한 오류:** `Edit` 버튼을 클릭해 송장을 수정합니다.
- **고객이 이미 송장을 받은 경우:** 송장은 그대로 두고 [대변 메모](/sales/credit-notes/)를 발행하여 내 기록과 고객의 기록에 같은 문서가 남도록 합니다.
- **실수로 만든 경우:** `Edit` 버튼을 클릭한 다음 `Delete` 버튼을 클릭합니다. 결제가 연결된 송장은 그 결제를 변경하기 전에는 삭제할 수 없습니다.

송장의 날짜가 잠긴 기간에 속하면 [잠금 날짜](/accountants/lock-date/)를 참조하세요.

## 비재고 품목

같은 서비스를 반복해서 청구한다면 `Settings` → `Non-inventory Items`에서 한 번만 만들어 두세요. 각 항목에는 이름, 기본 설명, 판매 가격, 수익 계정, 세금코드가 있습니다. 행에서 항목을 선택하면 이 값이 모두 채워집니다.

비재고 품목에는 재고 수량도 원가도 없습니다. 재고로 보유하는 상품에는 [재고항목](/inventory/basics/)을 사용하세요.

## 반복되는 송장

매달 같은 금액을 청구하는 고객이 있다면 `Settings` → `Recurring Transactions`에서 반복 판매 송장을 설정하거나, 기존 송장을 열고 `Copy to` → `New Recurring Sales Invoice`을 사용하세요. [반복 거래](/customize/recurring-transactions/)를 참조하세요.

## 유용한 보고서

| 보고서 | 내용 |
|---|---|
| `Aged Receivables` | 경과 기간별 미지불 송장 |
| `Sales Invoice Totals by Customer` | 일정 기간에 누구에게 가장 많이 팔았는지 |
| `Sales Invoice Totals by Item` | 무엇을 가장 많이 팔았는지 |
| `Sales Invoice Totals by Custom Field` | 영업 담당자처럼 직접 만든 필드별로 묶은 판매액 |

세 가지 합계 보고서는 판매 송장만 집계합니다. 송장 없이 영수증으로 기록한 판매는 포함되지 않으므로 보고서의 합계가 판매 계정보다 적을 수 있습니다.

`Sales Invoice Totals by Custom Field` 보고서는 송장, 송장 행, 고객, 재고항목 또는 비재고 품목에 있는 사용자 정의 필드별로 묶을 수 있습니다. 대부분의 질문은 이것으로 해결됩니다. 영업 담당자별 판매(송장의 필드), 국가별 판매(고객의 필드), 브랜드별 판매(항목의 필드) 등입니다. 필드가 비어 있는 판매는 보고서에서 제외됩니다. [사용자 정의 필드](/customize/custom-fields/)를 참조하세요.
