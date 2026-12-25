---
title: "사용자 정의 필드"
description: "양식에 나만의 필드를 추가합니다. 송장의 발주 번호, 고객의 납세자 번호, 행 항목의 일련번호 등을 넣을 수 있습니다."
sourceHash: "5227818c96b7"
---
Manager의 양식에는 어느 사업체에나 필요한 필드가 들어 있습니다. 사용자 정의 필드를 사용하면 내 사업체에만 필요한 필드를 추가할 수 있습니다.

예:

- 판매 송장의 “발주 번호”
- 고객과 공급자의 “납세자 번호”
- 판매 송장의 “영업 담당자” 드롭다운. 담당자별 매출을 보고할 때 씁니다
- 송장 각 행의 “일련번호”
- 고정자산의 “보증 만료일” 날짜
- 재고항목의 제품 사진

## 사용자 정의 필드 만들기

`Settings` → `Custom Fields`으로 이동하세요. 필드는 종류별로 정리되어 있습니다.

| 종류 | 담는 내용 | 예 |
|---|---|---|
| `Text Custom Fields` | 한 줄, 한 단락, 또는 드롭다운 목록에서 고르는 값 | 발주 번호, 메모, 영업 담당자 |
| `Number Custom Fields` | 숫자 | 무게, 시간 |
| `Date Custom Fields` | 날짜 | 보증 만료일 |
| `Checkbox Custom Fields` | 예 또는 아니요 | “서명된 계약서 수령” |
| `Multiple Value Custom Fields` | 목록에서 고르는 여러 값 | 태그 |
| `Image Custom Fields` | 그림 | 제품 사진, 서명 |

원하는 종류를 열고 `New Custom Field`을 클릭하세요.

| 설정 | 하는 일 |
|---|---|
| `Name` | 양식에 표시되는 필드 이름 |
| `Placement` | 필드가 표시되는 양식. 한 필드를 여러 양식에 배치할 수 있습니다. 예를 들어 “납세자 번호” 필드를 고객과 공급자 양쪽에 둘 수 있습니다 |
| `Position` | 숫자. 숫자가 작은 필드가 먼저 나옵니다 |
| `Description` | 필드 아래에 표시되는 도움말 |
| `Show custom field on printed documents` | 필드를 문서에 인쇄합니다 |
| `Show at the top of printed documents` | 문서 아래쪽이 아니라 위쪽에 인쇄합니다 |
| `Exclude from copying or cloning` | 문서를 복제하거나 다른 종류의 문서로 복사할 때 값을 가져가지 않습니다 |
| `Inactive` | 이미 입력한 값을 잃지 않고 필드를 숨깁니다 |

텍스트 필드에서는 유형(한 줄, 단락, 드롭다운 목록)도 선택할 수 있으며, 드롭다운인 경우 선택 항목을 한 줄에 하나씩 입력합니다.

## 필드를 배치할 수 있는 곳

사업 상세, 은행 계좌, 고객, 공급자, 직원, 재고항목, 비재고 품목, 고정자산과 무형 자산, 자본계정과 특별 계정, 세금코드, 폴더, 그리고 거의 모든 종류의 문서에 배치할 수 있습니다.

판매 견적, 판매 주문, 판매 송장, 대변 메모(Manager 화면에는 “약속어음”으로 표시됩니다), 배송노트, 차변 메모, 상품 수령, 재고 이동에서는 필드를 문서 전체에 둘 수도 있고 **각 행**에 둘 수도 있습니다.

## 사용자 정의 필드로 할 수 있는 일

| 용도 | 방법 |
|---|---|
| 목록에 열로 표시 | 탭의 `Edit columns` |
| 필드 값으로 검색 | `Search` 상자가 이 필드도 검색합니다 |
| 필드 값으로 필터링하고 합계 내기 | [고급 쿼리](/reports/custom-reports/) |
| 문서에 인쇄 | `Show custom field on printed documents`, 또는 [바닥글이나 테마](/customize/themes-and-footers/)에 넣기 |
| 기본값 지정 | 탭의 `Form Defaults` |
| 필드 값별 매출 보고 | `Reports` → `Sales Invoice Totals by Custom Field` |
| 여러 레코드에 한꺼번에 입력 | `Batch Update`. [목록과 일괄 도구](/customize/lists-and-bulk-tools/)를 참조하세요 |

## 고객의 사용자 정의 필드는 그 고객의 문서로 이어집니다

납세자 번호처럼 고객에 둔 필드는 바닥글이나 테마를 통해 그 고객의 송장에 인쇄할 수 있으므로, 한 번만 입력하면 됩니다.

## 행의 숫자 필드

행에 배치한 숫자 사용자 정의 필드는 인쇄된 문서에서 해당 열 맨 아래에 합계를 표시합니다. “너비” 필드처럼 합계가 의미 없는 경우에는 필드에서 `Hide total amount`를 체크하세요.

## 사용자 정의 필드, 프로젝트, 부문, 계정 중 무엇을 쓸까요?

| 원하는 것 | 사용할 것 |
|---|---|
| 추가 정보를 기록하고, 필요하면 그 값으로 필터링 | 사용자 정의 필드 |
| 작업 건별 이익 보기 | [프로젝트](/accountants/divisions-and-projects/) |
| 지점별 손익계산서와 대차대조표 보기 | [부문](/accountants/divisions-and-projects/) |
| 재무제표에서 합계 보기 | 계정 |

## 오래된 비즈니스

오래전에 만든 비즈니스에는 필드가 `Settings` → `Obsolete Features` → `Classic Custom Fields` 아래에 있을 수 있습니다. 새 필드는 `Custom Fields` 아래에 만드세요.
