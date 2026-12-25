---
title: "통제계정"
description: "고객, 공급자, 은행 계좌 및 기타 보조원장을 합산하는 대차대조표 항목과 이를 나누는 방법입니다."
sourceHash: "9ddcd3f29660"
---
통제계정은 여러 개별 잔액을 대표하는 대차대조표의 한 줄입니다. Manager 화면에서는 “제어 계정”이라고 표시됩니다.

::: owner
대차대조표의 `Accounts receivable`은 고객들이 여러분에게 갚아야 할 돈이 모두 12,400이라고 알려 줍니다. 누가 갚아야 하는지는 알려 주지 않습니다. 그것은 `Customers` 탭이 알려 줍니다. 고객마다 잔액이 따로 있고, 그 잔액을 모두 더하면 12,400이 됩니다. 대차대조표의 그 한 줄이 통제계정입니다. 그 뒤에 있는 고객 목록을 보조원장이라고 합니다.
:::

## Manager가 만드는 통제계정

| 보조원장(탭) | 기본 통제계정 | 위치 |
|---|---|---|
| `Bank and Cash Accounts` | `Cash & cash equivalents` | 자산 |
| `Customers` | `Accounts receivable` | 자산 |
| `Suppliers` | `Accounts payable` | 부채 |
| `Inventory Items` | `Inventory on hand` | 자산 |
| `Fixed Assets` | `Fixed assets, at cost` 및 `Fixed assets, accumulated depreciation` | 자산 |
| `Intangible Assets` | `Intangible assets, at cost` 및 `Intangible assets, accumulated amortization` | 자산 |
| `Investments` | `Investments` | 자산 |
| `Employees` | `Employee clearing account` | 부채 |
| `Capital Accounts` | `Capital Accounts` | 자본 |
| `Special Accounts` | `Special Accounts` | 자산 |

각 통제계정은 해당 탭에 첫 번째 레코드를 추가할 때 나타납니다.

## 거래에서 통제계정 사용하기

행에서 통제계정을 선택하면 Manager는 어느 하위 계정을 뜻하는지 묻습니다.

- `Accounts receivable`: `Customer`을 묻고, 선택적으로 `Invoice`도 묻습니다.
- `Accounts payable`: `Supplier`를 묻고, 선택적으로 `Invoice`도 묻습니다.
- `Fixed assets, at cost`: `Fixed asset`을 묻습니다.
- `Capital Accounts`: 자본계정을 묻습니다.
- `Employee clearing account`: `Employee`을 묻습니다.

하위 계정을 비워 두면 Manager는 누구의 잔액을 바꿔야 할지 알 수 없으므로 금액을 `Suspense`에 전기합니다.

## 둘 이상이 필요한 이유

기본적으로는 보조원장마다 한 줄이 주어집니다. 그것으로 부족할 때가 있습니다.

| 상황 | 만들 사용자 지정 통제계정 |
|---|---|
| 신용카드는 자산이 아니라 빚이다 | 은행 계좌용 부채 통제계정 “신용카드” |
| 은행마다 따로 한 줄씩 표시하고 싶다 | 은행마다 통제계정 하나씩 |
| 특수관계자와 주고받은 대여금과 차입금을 특별 계정으로 관리한다 | 자산 아래에 “대여금”, 부채 아래에 “차입금” |
| 차량과 기계를 따로 표시한다 | “차량, 원가”, “기계, 원가”와 이에 대응하는 감가상각누계액 계정 |
| 원재료와 제품을 따로 표시한다 | 재고 통제계정 두 개 |
| 영업 채권과 비영업 채권 | 고객 통제계정 두 개 |
| 미지급 임금과 직원 대여금 | 직원 통제계정 두 개 |

## 사용자 지정 통제계정 만들기

1. `Settings` → `Control Accounts`로 이동합니다.
2. 어떤 종류의 보조원장을 위한 것인지 선택합니다.
3. `New Control Account`을 클릭합니다.
4. `Name`을 입력하고, 필요하면 `Code`도 입력한 다음, 대차대조표에서 이 계정이 속할 `Group`을 선택합니다. `Create`를 클릭합니다.

## 레코드를 통제계정에 지정하기

어떤 보조원장에 사용자 지정 통제계정이 하나라도 있으면 그 보조원장의 모든 레코드 양식에 `Control account` 필드가 생깁니다.

1. 은행 계좌, 고객, 고정자산 등 해당 레코드를 `Edit`으로 엽니다.
2. `Control account`에서 통제계정을 선택합니다.
3. `Update`을 클릭합니다.

필드를 비워 두면 레코드는 기본 통제계정에 그대로 남습니다. 고정자산에는 필드가 두 개 있는데, 하나는 원가용이고 하나는 감가상각누계액용입니다.

해당 레코드의 모든 거래는 과거의 것이든 앞으로의 것이든 한꺼번에 새 통제계정으로 옮겨집니다. 기본 통제계정을 사용하는 레코드가 하나도 남지 않으면 기본 통제계정은 계정과목표에서 사라집니다. 그래도 여전히 기본값입니다. `Control account` 필드가 비어 있는 새 레코드가 생기면 다시 나타납니다.

::: example 범주별 고정자산
어떤 사업체가 토지와 건물, 차량, 가구를 별도의 줄에 표시하고 각각 감가상각누계액도 따로 두고 싶어 합니다.

1. `Settings` → `Control Accounts`에서 고정자산 원가용 통제계정 세 개를 만듭니다. “토지와 건물”, “차량”, “가구”입니다.
2. 감가상각누계액용으로 세 개를 더 만듭니다. “토지와 건물, 감가상각누계액”과 나머지 둘에 대해서도 같은 방식으로 만듭니다.
3. 여섯 개를 모두 대차대조표의 같은 그룹에 넣어 각 원가 줄이 해당 감가상각 줄과 함께 놓이게 합니다.
4. `Fixed Assets` 탭에서 각 자산을 편집하고 두 통제계정을 선택합니다.
:::

::: example 신용카드
1. `Settings` → `Control Accounts`, 종류는 은행 계좌, `New Control Account`, 이름 “신용카드”, 그룹 `Liabilities`.
2. `Bank and Cash Accounts` → `New Bank or Cash Account`, 이름 “법인 Visa”, `Control account` “신용카드”.
3. 카드 구매는 “법인 Visa”에서 나간 지불로 기록합니다. 카드 대금 납부는 여러분의 은행 계좌에서 “법인 Visa”로 보내는 계좌 간 이체로 기록합니다.

이제 카드 잔액이 부채 아래에 나타납니다.
:::

## 더 이상 필요하지 않을 때

통제계정을 `Edit`으로 열고 `Inactive`에 체크합니다. 선택 목록에서는 숨겨지고 내역은 유지됩니다. 비활성화할 수 있는 것은 여러분이 만든 통제계정뿐이며, 기본 제공 통제계정은 비활성화할 수 없습니다.
