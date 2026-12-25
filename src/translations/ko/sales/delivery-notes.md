---
title: "배송노트"
description: "상품이 사업장에서 출고되는 것을 송장 발행과 따로 기록하는 방법입니다."
sourceHash: "59d324a9d52e"
---
배송노트는 고객에게 인도한 상품을 나열한 문서입니다. 수량만 있고 가격은 없습니다. 상품과 함께 전달되며 고객이 서명합니다.

Manager에서 배송노트는 재고 수량만 바꿉니다. 계정에는 전혀 영향을 주지 않습니다.

## 배송노트가 필요한가요?

| 상황 | 배송노트를 사용할까요? |
|---|---|
| 서비스를 판매한다 | 아니요 |
| 송장을 발행할 때, 또는 거의 같은 때에 상품이 출고된다 | 아니요. 대신 송장에서 `Also acts as delivery note` 체크박스를 체크하세요 |
| 송장 발행 전이나 후에 출고하고, 아직 인도할 것이 무엇인지 알아야 한다 | 예 |
| 창고가 여러 곳이고 상품이 어느 창고에서 출고되었는지 기록해야 한다 | 예 |

::: warning 재고항목을 판매한다면 둘 중 하나를 선택하세요
Manager에서 재고항목의 송장을 발행하는 것만으로는 상품이 선반에서 빠져나가지 않습니다. 송장은 고객에게 인도할 상품이 있다는 것(`Qty to deliver`)을 기록합니다. 상품은 배송노트를 입력하거나 송장에 `Also acts as delivery note` 체크박스가 체크되어 있을 때 `Qty on hand` 수량에서 빠집니다.

둘 다 하지 않으면 `Qty on hand` 수량은 절대 줄어들지 않습니다. 배송노트를 쓰고 싶지 않다면 판매 송장의 `Form Defaults`에서 `Also acts as delivery note` 체크박스를 체크해 새 송장마다 켜지도록 하세요.
:::

## 배송노트 만들기

`Delivery Notes` 탭을 켜세요. 보통은 송장이나 판매 주문에서 시작합니다. 문서를 열고 `Copy to` → `New Delivery Note`을 선택합니다.

| 필드 | 입력할 내용 |
|---|---|
| `Delivery date` | 상품이 출고된 날짜 |
| `Reference` | 배송노트 번호 |
| `From` | 상품이 출고된 재고 위치 |
| `To` | 고객 |
| `Order number`, `Invoice number` | 판매 주문 및 판매 송장과의 연결 |
| `Delivery address` | 고객 정보에서 가져옵니다 |
| 행 | `Item`, `Description`, `Qty` |

양식에 대해 알아 둘 점은 다음과 같습니다.

- `Delivery address` 필드는 고객 정보에 `Delivery address` 값이 있을 때만 채워집니다. Manager는 청구서 수신 주소를 대신 쓰지 않으므로 필드가 비어 있으면 주소를 직접 입력하세요.
- 배송노트 하나는 재고 위치 한 곳에서 상품을 출고합니다. 두 위치에서 출고하는 상품에는 배송노트가 두 개 필요합니다.
- Manager는 판매 주문과의 연결을 이용해 주문의 `Delivery Status` 값을 계산합니다. `Copy to` 기능을 쓰면 연결이 자동으로 채워집니다. 배송노트를 처음부터 직접 입력한다면 주문과 송장을 직접 선택하세요.
- `Custom title` 옵션으로 문서 이름을 바꿀 수 있습니다. 예: “포장 명세서”.
- 고객에게서 돌아오는 상품: [대변 메모](/sales/credit-notes/)와 함께 `Qty` 값이 음수인 배송노트를 입력합니다. 단, 대변 메모에 `Also acts as delivery note` 체크박스가 체크되어 있다면 필요 없습니다.

## 처리되는 내용

배송노트의 재고항목마다 다음과 같이 바뀝니다.

- `Qty on hand` 수량이 줄어듭니다.
- `Qty to deliver` 수량이 줄어듭니다.

`Qty owned` 수량은 바뀌지 않습니다. 소유권은 송장을 발행할 때 고객에게 넘어갔기 때문입니다. 이 내용은 [Manager가 추적하는 수량](/inventory/quantities/)에서 직접 조작해 볼 수 있는 예제와 함께 설명합니다.

## 아직 인도할 것 확인하기

- `Customers` 탭의 `Qty to deliver` 열: 숫자를 클릭하면 항목을 볼 수 있습니다.
- `Inventory Items` 탭의 `Qty to deliver` 열: 숫자를 클릭하면 고객을 볼 수 있습니다.
- `Sales Orders` 탭의 `Delivery Status` 열.
