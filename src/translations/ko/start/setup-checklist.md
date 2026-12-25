---
title: "실제 운영을 위한 설정"
navTitle: "설정 체크리스트"
description: "Manager에서 실제 비즈니스를 설정하기 위한 체크리스트입니다. 다시 작업할 일이 가장 적은 순서로 정리했습니다."
sourceHash: "f716d3b98d47"
---
이 목록을 한 번 차례대로 따라 하세요. 대부분의 단계는 1분이면 끝납니다. 단계마다 그 내용을 설명하는 가이드로 연결됩니다.

## 무엇이든 입력하기 전에

| 단계 | 위치 | 가이드 |
|---|---|---|
| 비즈니스 이름, 주소, 로고 입력 | `Settings` → `Business Details` | [설치하고 비즈니스 만들기](/start/install/) |
| 기준통화 설정 | `Settings` → `Currencies` → `Base Currency` | [통화 설정](/currencies/setup/) |
| 날짜와 숫자 형식 설정 | `Settings` → `Date & Number Format` | |
| 필요한 탭 켜기 | `Customize` | [탭 선택하기](/start/tabs/) |
| 자신의 국가에 맞는 세금 설정이 있으면 설치 | 위쪽 표시줄의 `Extensions` | [확장 기능](/customize/extensions/) |

## 뼈대 만들기

| 단계 | 위치 | 가이드 |
|---|---|---|
| 수익 계정과 비용 계정 만들기 | `Settings` → `Chart of Accounts` | [계정과목표](/accountants/chart-of-accounts/) |
| 세금을 부과하거나 공제받는 경우 세금코드 만들기 | `Settings` → `Tax Codes` | [세금코드](/tax/tax-codes/) |
| 은행 계좌와 현금 계좌 추가 | `Bank and Cash Accounts` | [은행 및 현금 계좌](/banking/bank-accounts/) |
| 소유주 추가 | `Capital Accounts` | [자본계정](/assets/capital-accounts/) |
| 고객과 공급자 추가 | `Customers`, `Suppliers` | [고객](/sales/customers/), [공급자](/purchases/suppliers/) |
| 재고를 보유하는 경우 재고항목 추가 | `Inventory Items` | [재고 기초](/inventory/basics/) |
| 직원이 있는 경우 직원과 급여명세서 항목 추가 | `Employees`, `Settings` → `Payslip Items` | [직원](/payroll/employees/) |
| 고정자산 추가 | `Fixed Assets` | [고정자산](/assets/fixed-assets/) |

## 기초 재무 상태 가져오기

완전히 새로 시작하는 비즈니스라면 이 단계를 건너뛰세요.

시작일을 정합니다. 보통 회계연도의 첫날이나 어느 달의 첫날입니다. 그런 다음 그 전날 비즈니스가 가지고 있던 것과 갚아야 했던 것을 입력합니다.

| 단계 | 위치 |
|---|---|
| 은행 잔액 | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| 대금을 받지 못한 고객 송장 | `Sales Invoices` 탭에 원래 날짜로 하나씩 입력 |
| 대금을 지급하지 않은 공급자 송장 | `Purchase Invoices` 탭에 원래 날짜로 하나씩 입력 |
| 재고 수량과 원가 | `Settings` → `Starting Balances` → `Inventory Items` |
| 고정자산: 취득원가와 지금까지의 감가상각 | `Settings` → `Starting Balances` → `Fixed Assets` |
| 대출, 소유주 잔액, 그 밖의 대차대조표 계정 | `Settings` → `Starting Balances` |

자세한 방법은 [시작 잔액](/accountants/starting-balances/)에 있습니다.

## 문서를 보기 좋게 만들기

| 단계 | 위치 | 가이드 |
|---|---|---|
| 자동 송장 번호와 기본 결제 조건 켜기 | `Sales Invoices` 탭의 `Form Defaults` | [목록과 일괄 도구](/customize/lists-and-bulk-tools/) |
| 송장에 결제 안내 추가 | `Settings` → `Footers` | [테마와 바닥글](/customize/themes-and-footers/) |
| 이메일 설정 | `Settings` → `Email Settings` | [이메일](/customize/email/) |

## 작업 내용 보호하기

| 단계 | 가이드 |
|---|---|
| 백업을 만들고, 얼마나 자주 만들지 정하기 | [백업과 복원](/admin/backup/) |
| 서버 에디션이나 클라우드 에디션에서는 사용자를 추가하고 각자 할 수 있는 일을 설정 | [사용자와 권한](/admin/users-and-permissions/) |

## 확인하기

`Summary` 탭을 엽니다.

- `Cash & cash equivalents` 금액이 시작일의 실제 은행 잔액 합계에 그 뒤로 입력한 금액을 더하거나 뺀 값과 같습니까?
- `Accounts receivable` 금액과 `Accounts payable` 금액이 고객에게서 받을 돈, 공급자에게 갚을 돈과 일치합니까?
- `Suspense` 행이 있습니까? 있다면 클릭해서 그 안의 내용을 바로잡으세요. [가계정](/accountants/suspense/)을 참조하세요.
