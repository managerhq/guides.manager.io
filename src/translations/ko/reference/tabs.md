---
title: "모든 탭"
description: "참조: 모든 탭을 나타나는 순서대로, 각각의 용도와 필요한 것, 설명하는 가이드와 함께 정리했습니다."
sourceHash: "befda6fa3c38"
---
탭은 탭 목록 아래의 `Customize` 버튼으로 켜고 끕니다. 네 개의 탭은 항상 켜져 있습니다. 레코드가 들어 있는 탭은 체크를 해제해도 계속 보입니다. [탭 선택하기](/start/tabs/)를 참조하세요.

| 탭 | 기록하는 것 | 계정에 영향 | 필요한 것 | 가이드 |
|---|---|---|---|---|
| `Summary` | – | – | 항상 켜짐 | [요약 탭](/reports/summary/) |
| `Bank and Cash Accounts` | 은행 계좌, 현금 금고, 카드 | – | | [은행 및 현금 계좌](/banking/bank-accounts/) |
| `Receipts` | 받은 돈 | 예 | `Bank and Cash Accounts` | [영수증과 지불](/banking/receipts-and-payments/) |
| `Payments` | 지급한 돈 | 예 | `Bank and Cash Accounts` | [영수증과 지불](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | 내 계좌 사이에서 옮긴 돈 | 예 | `Bank and Cash Accounts` | [계좌 간 이체](/banking/transfers/) |
| `Bank Reconciliations` | 대조할 명세서 잔액 | 아니요 | `Bank and Cash Accounts` | [은행 대조](/banking/reconciliation/) |
| `Expense Claims` | 누군가 개인 돈으로 지급한 비용 | 예 | | [비용 청구](/purchases/expense-claims/) |
| `Customers` | 외상으로 판매하는 상대 | – | | [고객](/sales/customers/) |
| `Sales Quotes` | 고객에게 보내는 견적 | 아니요 | `Customers` | [견적과 주문](/sales/quotes-and-orders/) |
| `Sales Orders` | 고객의 주문 | 아니요 | `Customers` | [견적과 주문](/sales/quotes-and-orders/) |
| `Sales Invoices` | 고객에게 보내는 청구서 | 예 | `Customers` | [판매 송장](/sales/sales-invoices/) |
| `Credit Notes` | 고객 채권의 감액 | 예 | `Sales Invoices` | [대변 메모와 환불](/sales/credit-notes/) |
| `Late Payment Fees` | 연체된 송장에 부과하는 수수료 | 예 | `Sales Invoices` | [연체료와 조기 결제 할인](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | 고객에게 넘겨준 상품 | 아니요 | `Customers` | [배송노트](/sales/delivery-notes/) |
| `Billable Time` | 청구할 시간 | 예 | `Sales Invoices` | [청구 가능한 시간과 비용](/sales/billable-time/) |
| `Withholding Tax Receipts` | 고객에게서 받은 납세 증명서 | 예 | `Sales Invoices` | [원천징수세](/tax/withholding-tax/) |
| `Suppliers` | 외상으로 구매하는 상대 | – | | [공급자](/purchases/suppliers/) |
| `Purchase Quotes` | 공급자에게서 받은 견적 | 아니요 | `Suppliers` | [주문과 상품 수령](/purchases/purchase-orders/) |
| `Purchase Orders` | 공급자에게 보내는 주문 | 아니요 | `Suppliers` | [주문과 상품 수령](/purchases/purchase-orders/) |
| `Purchase Invoices` | 공급자에게서 받은 청구서 | 예 | `Suppliers` | [구매 송장](/purchases/purchase-invoices/) |
| `Debit Notes` | 내가 지급해야 할 금액의 감액 | 예 | `Purchase Invoices` | [차변 메모](/purchases/debit-notes/) |
| `Goods Receipts` | 도착한 상품 | 아니요 | `Suppliers` | [주문과 상품 수령](/purchases/purchase-orders/) |
| `Inventory Items` | 재고로 보유하는 상품 | – | | [재고 기초](/inventory/basics/) |
| `Inventory Transfers` | 위치 사이에서 옮긴 재고 | 아니요 | `Inventory Items` | [위치, 이동 및 손실 처리](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | 분실했거나 사용한 재고 | 예 | `Inventory Items` | [위치, 이동 및 손실 처리](/inventory/locations-and-write-offs/) |
| `Production Orders` | 제조한 상품 | 예 | `Inventory Items` | [키트와 생산 주문](/inventory/kits-and-production/) |
| `Projects` | 이익을 측정할 작업 | – | | [부문과 프로젝트](/accountants/divisions-and-projects/) |
| `Employees` | 급여를 지급하는 사람 | – | | [직원](/payroll/employees/) |
| `Payslips` | 한 기간의 급여 | 예 | `Employees` | [급여명세서](/payroll/payslips/) |
| `Investments` | 보유한 유가증권 | – | | [투자](/assets/investments/) |
| `Fixed Assets` | 장비, 차량, 건물 | – | | [고정자산](/assets/fixed-assets/) |
| `Depreciation Entries` | 계상한 감가상각 | 예 | `Fixed Assets` | [고정자산](/assets/fixed-assets/) |
| `Intangible Assets` | 소프트웨어, 라이선스, 영업권 | – | | [무형 자산](/assets/intangible-assets/) |
| `Amortization Entries` | 계상한 상각 | 예 | `Intangible Assets` | [무형 자산](/assets/intangible-assets/) |
| `Capital Accounts` | 소유주의 지분 | – | | [자본계정](/assets/capital-accounts/) |
| `Special Accounts` | 차입금, 보증금 등 | – | | [특별 계정](/assets/special-accounts/) |
| `Journal Entries` | 직접 입력하는 차변과 대변 | 예 | 항상 켜짐 | [분개](/accountants/journal-entries/) |
| `Folders` | 특정 거래 하나에 속하지 않는 파일을 첨부해 두는 곳 | 아니요 | | [목록과 일괄 도구](/customize/lists-and-bulk-tools/) |
| `Reports` | 저장한 보고서 | – | 항상 켜짐 | [모든 보고서](/reports/all-reports/) |
| `Settings` | 설정 | – | 항상 켜짐 | [모든 설정](/reference/settings/) |

“계정에 영향” 열은 그 탭의 레코드가 재무제표의 잔액을 바꾸는지를 알려 줍니다. “–”로 표시된 탭에는 거래가 아니라 기준 정보(고객, 항목, 자산)나 화면이 들어 있습니다.

## 탭처럼 보이지만 탭이 아닌 것

사람들이 탭에서 찾는 것 가운데 일부는 설정이거나 계정입니다.

| 찾는 것 | 실제로는 |
|---|---|
| 청구 가능한 비용 | 계정이며, `Settings` → `Billable Expenses`에서 켭니다 |
| 비재고 품목, 재고 키트 | `Settings` |
| 반복 거래 | `Settings` → `Recurring Transactions` |
| 세금코드, 통화, 계정과목표 | `Settings` |
| 은행 규칙 | `Settings` → `Bank Rules` |
| 사용자 | 서버 에디션과 클라우드 에디션의 상단 표시줄 |
