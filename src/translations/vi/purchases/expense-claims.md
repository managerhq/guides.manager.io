---
title: "Chi phí xin thanh toán"
description: "Ghi nhận các khoản chi phí kinh doanh mà ai đó đã trả bằng tiền riêng, và hoàn trả lại cho họ."
sourceHash: "c3de8b983313"
---
Một nhân viên mua giấy in bằng thẻ cá nhân. Chủ doanh nghiệp rút tiền mặt trong ví để trả một bữa trưa tiếp khách. Doanh nghiệp không trả tiền nên không có phiếu chi nào để ghi, nhưng có một khoản chi phí, và giờ đây doanh nghiệp nợ người đó.

Một khoản chi phí xin thanh toán ghi nhận cả hai điều này.

Cũng dùng nó cho chi phí kinh doanh được tính vào thẻ tín dụng cá nhân. Đừng tạo thẻ cá nhân đó thành một tài khoản ngân hàng.

Chi phí xin thanh toán còn dùng được cho các khoản phụ cấp: một mức tính theo kilômét khi dùng xe riêng, hoặc phụ cấp tiền ăn hằng ngày. Không có cửa hàng nào được trả tiền, nhưng doanh nghiệp có một khoản chi phí và nợ người đó. Hãy mô tả khoản phụ cấp trong `Payee` hoặc `Description`, ví dụ “Phụ cấp đi lại theo kilômét”, rồi nhập số lượng và mức tính trên dòng.

Bật `Expense Claims` bằng `Customize`.

## Ai có thể là người chi hộ

| Người chi hộ | Thiết lập tại | Doanh nghiệp nợ họ qua |
|---|---|---|
| Một nhân viên | Thẻ `Employees` | `Employee clearing account` |
| Một chủ sở hữu | Thẻ `Capital Accounts` | Tài khoản vốn của họ |
| Bất kỳ ai khác | `Settings` → `Expense Claim Payers` | `Expense claims` |

Một người có thể được thiết lập ở nhiều hơn một nơi trong số này. Một thành viên hợp danh có thể được thêm cả với tư cách người chi hộ, để các khoản xin thanh toán thường ngày không lẫn vào tài khoản vốn của họ. Khi đó họ xuất hiện hai lần trong danh sách `Paid by`, vì vậy hãy đặt cho hai bản ghi những cái tên mà bạn phân biệt được.

## Nhập một khoản xin thanh toán

Mở `Expense Claims` và bấm `New Expense Claim`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày ghi trên hóa đơn, biên lai |
| `Reference` | Không bắt buộc |
| `Paid by` | Người đã trả tiền |
| `Payee` | Cửa hàng hoặc nhà cung cấp đã nhận tiền |
| `Description` | Không bắt buộc |
| Các dòng | `Account` (khoản chi phí), `Description`, `Qty`, `Unit price`, `Tax Code` |
| `Amounts are tax inclusive` | Đánh dấu nếu số tiền trên biên lai đã gồm thuế, như thường thấy |

Sau khi lưu, hãy đính kèm ảnh chụp biên lai.

Nếu chi phí này sẽ được tính lại cho khách hàng, hãy chọn `Billable expenses` làm tài khoản rồi chọn khách hàng. Xem [Thời gian tính phí và chi phí chi hộ](/sales/billable-time/).

## Khoản xin thanh toán làm gì

Một nhân viên xin thanh toán 66.00 tiền văn phòng phẩm, đã gồm thuế 10%:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Văn phòng phẩm | 60.00 | |
| Thuế phải nộp | 6.00 | |
| Tài khoản thanh toán nhân viên (nhân viên đó) | | 66.00 |

## Hoàn tiền cho người đã chi

Ghi một phiếu chi vào đúng tài khoản mà khoản xin thanh toán đã ghi Có:

| Người chi hộ là | Dòng của phiếu chi |
|---|---|
| Một nhân viên | `Employee clearing account` → nhân viên đó. Hoặc cộng số tiền vào lần trả lương tiếp theo của họ: khoản xin thanh toán đã nằm sẵn trong số dư của họ |
| Một chủ sở hữu | Thường không cần làm gì. Khoản xin thanh toán đã làm tăng số tiền doanh nghiệp nợ chủ sở hữu, giống như một khoản góp vốn. Nếu bạn vẫn chi trả: `Capital Accounts` → chủ sở hữu đó |
| Một người chi hộ | `Expense claims` → người chi hộ đó |

Một giám đốc hoặc chủ doanh nghiệp tư nhân được thiết lập làm người chi hộ có thể không muốn nhận lại tiền. Khi đó hãy tất toán khoản xin thanh toán bằng một [bút toán nhật ký](/accountants/journal-entries/): ghi Nợ `Expense claims` → người chi hộ, ghi Có tài khoản vay giám đốc hoặc tài khoản vốn chủ sở hữu của người chủ.

## Chi phí xin thanh toán hay phiếu chi?

| Ai đã trả tiền | Dùng |
|---|---|
| Doanh nghiệp, từ tài khoản ngân hàng, thẻ hoặc quỹ tiền mặt của mình | Phiếu chi |
| Một cá nhân, bằng tiền riêng | Chi phí xin thanh toán |
| Nhà cung cấp cho mua chịu | Hóa đơn mua hàng |

`Reports` → `Expense Claims Summary` cho thấy các khoản xin thanh toán, các khoản đã hoàn trả và số dư còn nợ của từng người chi hộ. Báo cáo này không gồm các khoản xin thanh toán của nhân viên, vốn nằm trong số dư của từng nhân viên trên thẻ `Employees`, cũng không gồm các khoản của chủ sở hữu, vốn nằm trong tài khoản vốn của họ. Nếu bạn muốn khoản xin thanh toán của mọi người nằm chung trong một báo cáo, hãy thiết lập tất cả mọi người làm người chi hộ.
