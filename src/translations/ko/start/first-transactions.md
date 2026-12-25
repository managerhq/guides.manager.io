---
title: "첫 거래 기록하기"
description: "30분짜리 따라 하기입니다. 은행 계좌를 추가하고, 지불과 영수증을 기록하고, 고객에게 송장을 보내고, 대금을 받고, 요약 탭에서 결과를 읽습니다."
sourceHash: "a1d2e2c4a81c"
---
이 따라 하기에서는 비어 있는 새 비즈니스로 대부분의 사업체가 매주 하는 일을 차례로 해 봅니다. 원한다면 테스트 비즈니스를 사용하세요. `Businesses` 화면에서 “연습”이라는 비즈니스를 만들고 나중에 제거하면 됩니다. [테스트 비즈니스에서 연습하기](/start/practice-business/)를 참조하세요.

## 1. 탭 켜기

`Customize` 링크를 클릭하고 `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices` 탭을 체크합니다. `Update` 버튼을 클릭합니다.

## 2. 은행 계좌 추가하기

1. `Bank and Cash Accounts` 탭을 열고 `New Bank or Cash Account` 버튼을 클릭합니다.
2. `Name` 필드에 계좌를 부르는 이름을 입력합니다. 예: “사업용 당좌예금 계좌”.
3. `Create` 버튼을 클릭합니다.

계좌는 0에서 시작합니다. 실제 계좌에 이미 돈이 들어 있다면 `Settings` → `Starting Balances` 화면에서 Manager에 알려 줍니다. [시작 잔액](/accountants/starting-balances/)을 참조하세요. 이 따라 하기에서는 0으로 둡니다.

이제 `Summary` 탭을 보세요. `Assets` 아래에 `Cash & cash equivalents` 행이 새로 생겼습니다. Manager가 이 계정을 대신 추가한 것입니다.

## 3. 소유주가 넣은 돈 기록하기

빈 계좌에서는 돈을 쓸 수 없으므로 먼저 소유주의 돈을 기록합니다.

1. `Customize` 기능으로 `Capital Accounts` 탭을 켜고, 그 탭을 열어 `New Capital Account` 버튼을 클릭한 다음, 소유주의 이름을 입력하고 `Create` 버튼을 클릭합니다.
2. `Receipts` 탭을 열고 `New Receipt` 버튼을 클릭합니다.
3. `Date` 필드를 설정합니다. `Received in` 필드에서 은행 계좌를 선택합니다.
4. 첫 번째 행의 `Account` 필드에서 `Capital Accounts` 항목을 선택한 다음 소유주를 선택합니다.
5. 금액으로 5,000을 입력합니다. `Create` 버튼을 클릭합니다.

`Summary` 탭에서 `Cash & cash equivalents` 금액은 5,000.00이고, `Equity` 아래의 `Capital Accounts` 금액도 5,000.00입니다. 이익은 여전히 0입니다. 소유주의 돈은 수익이 아니기 때문입니다.

## 4. 비용 계정을 만들고 청구서 지급하기

Manager에는 수익 계정과 비용 계정의 목록이 미리 들어 있지 않습니다. 사업에 필요한 계정을 직접 만듭니다.

1. `Settings` → `Chart of Accounts` 화면으로 이동합니다.
2. `Profit and Loss Statement` 쪽에서 `New Account` 버튼을 클릭합니다.
3. 이름을 “임차료”로 하고 `Create` 버튼을 클릭합니다. 같은 방법으로 “판매”와 “사무용품비”도 만듭니다.

이제 임차료를 지급합니다.

1. `Payments` 탭을 열고 `New Payment` 버튼을 클릭합니다.
2. `Date` 필드를 설정하고 `Paid from` 필드에서 은행 계좌를 선택합니다.
3. `Payee` 필드에서 `Other` 항목을 선택하고 임대인의 이름을 입력합니다.
4. 행의 `Account` 필드에서 `Rent` 계정을 선택하고 800을 입력합니다.
5. `Create` 버튼을 클릭합니다.

이제 `Summary` 탭에는 비용 아래에 `Rent` 800.00, 순손실 800.00, 은행 잔액 4,200.00이 표시됩니다.

## 5. 고객에게 송장 보내기

1. `Customers` 탭을 열고 `New Customer` 버튼을 클릭한 다음, 이름을 입력하고 `Create` 버튼을 클릭합니다.
2. `Sales Invoices` 탭을 열고 `New Sales Invoice` 버튼을 클릭합니다.
3. `Issue date` 필드를 설정하고 `Customer` 필드에서 고객을 선택합니다.
4. 행의 `Description` 필드에 설명을 입력하고, `Account` 필드에서 `Sales` 계정을 선택하고, `Qty` 필드에 1을, `Unit price` 필드에 1,500을 입력합니다.
5. `Create` 버튼을 클릭합니다.

이제 고객이 보게 될 모습 그대로 송장이 나타납니다. `Print`, `PDF` 또는 `Email` 버튼으로 송장을 보냅니다.

`Summary` 탭을 확인하세요. `Accounts receivable` 금액은 1,500.00이고 `Sales` 금액도 1,500.00입니다. 이익은 700.00이고 은행 잔액은 변하지 않았습니다. 대금을 받았는지와 관계없이 매출은 송장 날짜부터 인식됩니다.

`Sales Invoices` 목록에서 이 송장의 `Balance due` 열에는 1,500.00이 표시됩니다.

## 6. 대금 받기

1. `View` 버튼으로 송장을 엽니다.
2. `Copy to` 버튼을 클릭한 다음 `New Receipt` 항목을 클릭합니다.
3. Manager가 고객, `Accounts receivable` 계정, 송장, 아직 받지 못한 금액을 채워 줍니다. `Received in` 필드에서 은행 계좌를 선택하고 `Date` 필드를 설정합니다.
4. `Create` 버튼을 클릭합니다.

이제 송장의 상태는 `Paid in full`입니다. `Summary` 탭에서 `Accounts receivable` 금액은 다시 0이 되고 은행에는 5,700.00이 있습니다. 이익은 여전히 700.00입니다. 대금을 받은 것은 한 자산(받을 돈)을 다른 자산(현금)으로 바꾼 것일 뿐이기 때문입니다.

## 7. 결과 읽기

`Summary` 탭은 다음과 같아야 합니다.

| 대차대조표 | | 손익계산서 | |
|---|--:|---|--:|
| 현금 및 현금 등가물 | 5,700.00 | 판매 | 1,500.00 |
| 자본계정 | 5,000.00 | 임차료 | 800.00 |
| 이익잉여금 | 700.00 | 순이익(손실) | 700.00 |

`Retained earnings` 계정은 비즈니스가 남겨 둔 이익에 Manager가 붙인 이름입니다. 이 금액은 항상 지금까지의 이익 전체와 같으므로 대차대조표의 양쪽이 일치합니다. 자산이 5,700이고, 소유주가 넣은 5,000에 벌어들인 700을 더한 금액도 5,700입니다.

수치 중 아무것이나 클릭해 보세요. 수치마다 그 뒤에 있는 거래가 열립니다.

## 배운 내용

- 들어온 돈은 **영수증**으로, 나간 돈은 **지불**로 기록합니다. 둘 다 은행 계좌나 현금 계좌 하나와, 그 돈의 용도를 나타내는 계정 하나가 필요합니다.
- **판매 송장**은 청구한 날의 수익과 고객이 갚아야 할 채무를 기록합니다. `Accounts receivable` 계정에 대한 **영수증**이 그 채무를 정리합니다.
- 일부 계정은 Manager가 만듭니다. 수익 계정과 비용 계정은 직접 만듭니다.
- `Summary` 탭은 항상 현재 상태를 보여 줍니다. 전기하거나 마감해야 할 것은 없습니다.

## 다음에 읽을 내용

- [실제 운영을 위한 설정](/start/setup-checklist/)
- [은행 및 현금 계좌](/banking/bank-accounts/)
- [판매 송장](/sales/sales-invoices/)
- 위에 나온 용어가 낯설었다면 [10분 만에 배우는 회계](/concepts/the-big-picture/)
