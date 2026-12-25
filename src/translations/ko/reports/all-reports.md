---
title: "모든 보고서"
description: "기본 제공되는 모든 보고서를 보고서 탭의 분류대로 묶어, 각각이 무엇을 보여 주고 언제 쓰는지 정리했습니다."
sourceHash: "c36742b912e4"
---
`Reports` 탭은 보고서를 제목별로 묶어 보여 줍니다. 보고서는 그것이 속한 기능을 사용할 때만 나타납니다. 재고 보고서는 `Inventory Items` 탭이 있으면 나타나고, 세금 보고서는 세금코드가 하나라도 있으면 나타납니다.

보고서를 만들고 복제하고 공유하는 방법은 [재무제표](/reports/financial-statements/)를 참조하세요.

## 재무제표

| 보고서 | 보여 주는 내용 |
|---|---|
| `Profit and Loss Statement` | 한 기간의 수익, 비용, 순이익 |
| `Profit and Loss Statement by Group` | 손익계산서 그룹 하나의 상세 내역 |
| `Balance Sheet` | 특정 날짜의 자산, 부채, 자본 |
| `Balance Sheet by Group` | 대차대조표 그룹 하나의 상세 내역 |
| `Cash Flow Statement` | 영업 활동, 투자 활동, 재무 활동별 현금 흐름 |
| `Statement of Changes in Equity` | 각 자본 계정의 기초 잔액, 이익, 그 밖의 변동, 기말 잔액 |

## 예보

| 보고서 | 보여 주는 내용 |
|---|---|
| `Profit and Loss Statement (Actual vs Budget)` | 실제 수치와 보고서에 직접 입력한 예산 금액의 비교 |
| `Forecast Profit & Loss Statement` | 예측을 바탕으로 추정한 손익. `Settings` → `Forecasts`에 예측이 하나라도 있으면 나타납니다 |

[예산과 예측](/reports/financial-statements/#budgets-and-forecasts)을 참조하세요.

## 현금 및 현금 등가물

| 보고서 | 보여 주는 내용 |
|---|---|
| `Receipts & Payments Summary` | 한 기간에 들어오고 나간 돈을 계정별로 |
| `Bank Account Summary` | 각 은행 계좌의 기초 잔액, 입금, 출금, 기말 잔액 |

## 총계정원장

| 보고서 | 보여 주는 내용 |
|---|---|
| `Trial Balance` | 모든 계정의 차변 잔액 또는 대변 잔액 |
| `General Ledger Summary` | 각 계정의 기초 잔액, 차변, 대변, 기말 잔액 |
| `General Ledger Transactions` | 모든 전기 내역. 원하면 계정 하나만 볼 수 있습니다 |

## 세무코드

| 보고서 | 보여 주는 내용 |
|---|---|
| `Tax Audit` | 세금코드별 순액과 세금. 드릴다운할 수 있습니다 |
| `Tax Summary` | 세금코드별로 징수한 세금과 납부한 세금, 그리고 그 차액 |
| `Tax Totals` | 세금코드별 세전 합계, 세금, 세후 합계 |
| `Tax Reconciliation` | 세금 계정의 변동 |
| `Tax Transactions` | 세금이 적용된 모든 행 |
| `Taxable Sales per Customer` | 고객별 과세 매출 |
| `Taxable Purchases per Supplier` | 공급자별 과세 매입 |

[세금 보고서](/tax/tax-reports/)를 참조하세요.

## 고객

| 보고서 | 보여 주는 내용 | 용도 |
|---|---|---|
| `Aged Receivables` | 미지급 송장을 연체 기간별로 묶은 것 | 대금 독촉 |
| `Customer Summary` | 고객별 기초 잔액, 청구액, 수금액, 기말 잔액 | 한 기간 검토 |
| `Customer Statements (Unpaid Invoices)` | 고객 한 명의 미지불 송장 | 독촉장 발송 |
| `Customer Statements (Transactions)` | 고객 한 명의 거래 내역과 누계 잔액 | 고객과 잔액 맞추기 |

## 공급자

| 보고서 | 보여 주는 내용 |
|---|---|
| `Aged Payables` | 미지급 공급자 송장을 경과 기간별로 |
| `Supplier Summary` | 공급자별 기초 잔액, 청구액, 지급액, 기말 잔액 |
| `Supplier Statements (Unpaid Invoices)` | 공급자 한 곳의 미지급 송장 |
| `Supplier Statements (Transactions)` | 공급자 한 곳의 거래 내역 |

## 영업송장

| 보고서 | 보여 주는 내용 |
|---|---|
| `Sales Invoice Totals by Customer` | 고객별 매출 |
| `Sales Invoice Totals by Item` | 항목별 매출 |
| `Sales Invoice Totals by Custom Field` | 사용자 정의 필드 가운데 하나를 기준으로 묶은 매출 |

## 재고항목

| 보고서 | 보여 주는 내용 |
|---|---|
| `Inventory Value Summary` | 항목별 기초 금액, 매입, 생산, 조정, 매출원가, 기말 금액 |
| `Inventory Quantity Summary` | 같은 내용을 수량으로 |
| `Inventory Profit Margin` | 항목별 매출, 매출원가, 이익, 이익률 |
| `Inventory Price List` | 판매 가격 |
| `Inventory Costing Calculation Worksheet` | 선택한 평가 방법에 따른 기말 수량과 금액 |
| `Inventory Quantity by Location` | 위치별 보유 수량 |

[재고 기초](/inventory/basics/)를 참조하세요.

## 고정자산 및 무형 자산

| 보고서 | 보여 주는 내용 |
|---|---|
| `Fixed Asset Summary` | 자산별 원가, 감가상각, 장부가액 |
| `Depreciation Calculation Worksheet` | 한 기간에 대해 계산된 감가상각과 아직 입력해야 할 금액 |
| `Intangible Asset Summary` | 원가, 상각, 장부가액 |
| `Amortization Calculation Worksheet` | 한 기간에 대해 계산된 상각 |

## 종업원 및 급여명세서

| 보고서 | 보여 주는 내용 |
|---|---|
| `Employee Summary` | 직원별 급여명세서 합계 |
| `Employee Statements (Transactions)` | 직원 한 명의 급여명세서와 지급 내역 |
| `Payslip Summary` | 급여명세서 항목별 합계 |
| `Payslip Totals per Item and Employee` | 항목별 합계를 직원별로 나눈 것 |

## 기타

| 제목 | 보고서 | 보여 주는 내용 |
|---|---|---|
| 청구서 | `Expense Claims Summary` | 비용 청구 지급자가 지급한 비용 청구를 지급자별로. 직원과 소유주가 지급한 비용 청구는 포함되지 않습니다 |
| 자본계정 | `Capital Accounts Summary` | 각 소유주 계정의 변동 |
| 청구가능시간 | `Billable Time Summary` | 고객별·상태별 시간 |
| 부문 | `Division Exception Report` | 부문이 지정되지 않은 거래 |
| 투자 | `Realized investment gains (losses)` | 투자를 매각해 얻은 이익 |
| 통화 | `Realized Currency Gains and Losses` | 결제된 잔액에서 실현된 외환 차익 |
| 맞춤 보고서 | `Custom Reports` | 직접 설계하는 보고서 |

## 내 질문에 답하는 보고서는?

| 질문 | 보고서 |
|---|---|
| 돈을 벌고 있나요? | `Profit and Loss Statement` |
| 내가 가진 것과 갚아야 할 것은 얼마인가요? | `Balance Sheet` |
| 현금은 어디로 갔나요? | `Cash Flow Statement` |
| 누가 나에게 돈을 내야 하고 얼마나 늦었나요? | `Aged Receivables` |
| 곧 지급해야 할 것은 무엇인가요? | `Aged Payables` |
| 내야 할 세금은 얼마인가요? | `Tax Summary` |
| 어떤 제품이 이익을 가장 많이 내나요? | `Inventory Profit Margin` |
| 가장 큰 고객은 누구인가요? | `Sales Invoice Totals by Customer` |
| 급여에 든 비용은 얼마인가요? | `Payslip Summary` |
| 회계사에게 필요한 것은 무엇인가요? | `Trial Balance`, `General Ledger Transactions`, 그리고 [백업](/admin/backup/) |

맞는 보고서가 없으면 [맞춤 보고서와 고급 쿼리](/reports/custom-reports/)를 참조하세요.
