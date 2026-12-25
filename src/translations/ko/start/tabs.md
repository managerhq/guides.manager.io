---
title: "탭 선택하기"
description: "새 비즈니스에는 탭이 네 개 있습니다. 나머지는 필요할 때 켜면 됩니다. 흔한 업종별로 어떤 탭을 고르면 좋은지 알아봅니다."
sourceHash: "6e2cf40a48ff"
---
Manager는 많은 일을 할 수 있지만, 대부분의 사업체에는 그중 일부만 필요합니다. 그래서 새 비즈니스에는 항상 표시되는 탭 네 개만 나타납니다.

- `Summary`: 재무 상태와 이익을 한눈에 보여 줍니다.
- `Journal Entries`: 회계 수정 분개에 사용합니다.
- `Reports`: 모든 보고서가 있습니다.
- `Settings`: 비즈니스의 설정 방식을 정합니다.

그 밖의 모든 탭은 `Customize` 기능으로 켭니다.

## 탭 켜고 끄기

1. 왼쪽의 탭 아래에 있는 `Customize` 링크를 클릭합니다.
2. 원하는 탭을 체크합니다.
3. `Update` 버튼을 클릭합니다.

어떤 탭은 그 탭이 의존하는 탭을 체크한 뒤에야 목록에 나타납니다. `Receipts` 탭과 `Payments` 탭은 `Bank and Cash Accounts` 탭이 있어야 합니다. `Sales Invoices` 탭은 `Customers` 탭이 있어야 합니다. `Credit Notes` 탭은 `Sales Invoices` 탭이 있어야 합니다.

탭을 꺼도 삭제되는 것은 아무것도 없습니다. 기록이 들어 있는 탭은 체크를 해제해도 계속 표시됩니다.

## 업종별 추천

| 업종 | 처음에 켤 탭 |
|---|---|
| 프리랜서 또는 컨설턴트 | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. [1인 서비스업](/start/service-business/) 참조 |
| 현금으로 판매하는 가게 | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| 무역업 또는 도매업 | 위의 탭에 더해 `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| 직원이 있는 사업체 | `Employees`, `Payslips` 추가 |
| 장비나 차량이 있는 사업체 | `Fixed Assets`, `Depreciation Entries` 추가 |
| 동업 사업체, 또는 돈을 넣고 빼는 단독 소유주 | `Capital Accounts` 추가 |

작게 시작하세요. 탭은 언제든지 추가할 수 있고, 추가해도 이전 기록에는 영향이 없습니다.

탭이 적으면 프로그램의 다른 부분도 모두 단순해집니다. 탭에 딸린 계정, 보고서, 설정, 양식 필드는 그 탭을 켜야만 나타납니다.

## 필요하지 않을 수 있는 탭

| 탭 | 다음과 같은 경우 없어도 됩니다 |
|---|---|
| `Customers`, `Sales Invoices` | 모든 고객이 그 자리에서 대금을 냅니다. 영수증을 기록하고 구매자의 이름을 입력하면 됩니다 |
| `Suppliers`, `Purchase Invoices` | 판매자가 송장을 주더라도 구매할 때마다 바로 대금을 냅니다. 지불을 기록하면 됩니다 |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | 이런 서류가 필요하지 않습니다. 이 중 어느 것도 계정에 영향을 주지 않습니다 |
| `Inter Account Transfers` | 은행 계좌나 현금 계좌가 하나뿐입니다 |
| `Inventory Transfers` | 모든 재고가 한곳에 있습니다 |
| `Production Orders` | 판매하는 물건을 모두 완제품으로 사 옵니다 |
| `Employees`, `Payslips` | 급여 업무를 다른 곳에 맡기고 합계만 기록합니다 |
| `Capital Accounts` | 주주가 있는 법인입니다. [자본계정](/assets/capital-accounts/) 참조 |

## 모든 탭

| 탭 | 용도 | 필요한 탭 |
|---|---|---|
| `Summary` | 대차대조표와 손익계산서를 한 화면에 표시 | 항상 켜져 있음 |
| `Bank and Cash Accounts` | 은행 계좌, 현금 금고, 신용카드 | |
| `Receipts` | 받은 돈 | `Bank and Cash Accounts` |
| `Payments` | 지급한 돈 | `Bank and Cash Accounts` |
| `Inter Account Transfers` | 내 계좌 사이에서 옮긴 돈 | `Bank and Cash Accounts` |
| `Bank Reconciliations` | 내 기록을 은행 거래내역서와 대조 | `Bank and Cash Accounts` |
| `Expense Claims` | 누군가 자기 돈으로 낸 사업 비용 | |
| `Customers` | 외상으로 판매하는 상대방(개인과 사업체) | |
| `Sales Quotes` | 고객에게 보내는 제안 | `Customers` |
| `Sales Orders` | 고객이 넣은 주문 | `Customers` |
| `Sales Invoices` | 고객에게 보내는 청구서 | `Customers` |
| `Credit Notes` | 고객이 갚아야 할 금액의 감액 | `Sales Invoices` |
| `Late Payment Fees` | 연체된 송장에 부과하는 수수료 | `Sales Invoices` |
| `Delivery Notes` | 고객에게 인도한 상품 | `Customers` |
| `Billable Time` | 나중에 청구할, 고객을 위해 일한 시간 | `Sales Invoices` |
| `Withholding Tax Receipts` | 고객이 대금에서 원천징수한 세금에 대한 증명서 | `Sales Invoices` |
| `Suppliers` | 외상으로 구매하는 상대방(개인과 사업체) | |
| `Purchase Quotes` | 공급자에게서 받거나 요청한 제안 | `Suppliers` |
| `Purchase Orders` | 공급자에게 넣는 주문 | `Suppliers` |
| `Purchase Invoices` | 공급자에게서 받는 청구서 | `Suppliers` |
| `Debit Notes` | 공급자에게 갚아야 할 금액의 감액 | `Purchase Invoices` |
| `Goods Receipts` | 공급자에게서 도착한 상품 | `Suppliers` |
| `Inventory Items` | 사고, 만들고, 파는 상품 | |
| `Inventory Transfers` | 보관 위치 사이에서 옮긴 재고 | `Inventory Items` |
| `Inventory Write-offs` | 분실되거나 파손되거나 사용한 재고 | `Inventory Items` |
| `Production Orders` | 원재료를 완제품으로 만드는 작업 | `Inventory Items` |
| `Projects` | 개별 작업의 수익과 원가 | |
| `Employees` | 급여를 지급하는 사람 | |
| `Payslips` | 각 직원이 급여 기간에 번 금액 | `Employees` |
| `Investments` | 비즈니스가 보유한 주식과 기타 유가증권 | |
| `Fixed Assets` | 장비, 차량, 건물 | |
| `Depreciation Entries` | 고정자산의 해마다의 가치 감소 | `Fixed Assets` |
| `Intangible Assets` | 소프트웨어, 라이선스, 특허 | |
| `Amortization Entries` | 무형 자산의 해마다의 소진 | `Intangible Assets` |
| `Capital Accounts` | 각 소유주의 비즈니스 지분 | |
| `Special Accounts` | 대출, 보증금 등 여러 개가 필요한 계정 | |
| `Journal Entries` | 수동으로 입력하는 차변과 대변 | 항상 켜져 있음 |
| `Folders` | 관련된 기록 묶기 | |
| `Reports` | 모든 보고서 | 항상 켜져 있음 |
| `Settings` | 설정 | 항상 켜져 있음 |

각 탭은 해당 가이드에서 설명합니다. 링크는 [모든 탭](/reference/tabs/)에 있습니다.
