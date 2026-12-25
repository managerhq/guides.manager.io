---
title: "Những giao dịch đầu tiên của bạn"
description: "Bài hướng dẫn thực hành trong nửa giờ. Thêm một tài khoản ngân hàng, ghi một phiếu chi và một phiếu thu, lập hóa đơn cho khách hàng, nhận tiền thanh toán và đọc kết quả trên thẻ Tổng hợp."
sourceHash: "a1d2e2c4a81c"
---
Bài hướng dẫn này đưa một doanh nghiệp mới, còn trống, đi qua những việc mà hầu hết doanh nghiệp làm hằng tuần. Nếu muốn, bạn hãy dùng một doanh nghiệp thử: tạo một doanh nghiệp tên là “Thực hành” từ màn hình `Businesses` rồi xóa đi khi xong. Xem [Thực hành trong một doanh nghiệp thử](/start/practice-business/).

## 1. Bật các thẻ

Bấm `Customize` và đánh dấu chọn `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers` và `Sales Invoices`. Bấm `Update`.

## 2. Thêm một tài khoản ngân hàng

1. Mở `Bank and Cash Accounts` và bấm `New Bank or Cash Account`.
2. Trong ô `Name`, gõ tên bạn vẫn gọi tài khoản đó, ví dụ “Tài khoản thanh toán của doanh nghiệp”.
3. Bấm `Create`.

Tài khoản bắt đầu với số dư bằng không. Nếu tài khoản thật của bạn đã có tiền, bạn khai báo cho Manager tại `Settings` → `Starting Balances`. Xem [Số dư đầu kỳ](/accountants/starting-balances/). Trong bài này, hãy cứ để bằng không.

Bây giờ hãy nhìn thẻ `Summary`. Một dòng mới đã xuất hiện dưới mục `Assets`: `Cash & cash equivalents`. Manager đã tự thêm tài khoản đó cho bạn.

## 3. Ghi nhận tiền chủ sở hữu góp vào

Bạn không thể chi tiền từ một tài khoản trống, vì vậy trước hết hãy ghi nhận tiền của chủ sở hữu.

1. Bật thẻ `Capital Accounts` bằng `Customize`, mở thẻ đó, bấm `New Capital Account`, nhập tên chủ sở hữu và bấm `Create`.
2. Mở `Receipts` và bấm `New Receipt`.
3. Đặt `Date`. Chọn tài khoản ngân hàng của bạn trong ô `Received in`.
4. Ở dòng đầu tiên, chọn `Capital Accounts` trong ô `Account`, rồi chọn chủ sở hữu.
5. Nhập số tiền 5,000. Bấm `Create`.

Trên `Summary`, `Cash & cash equivalents` là 5,000.00 và `Capital Accounts` dưới mục `Equity` cũng vậy. Lợi nhuận vẫn bằng không: tiền của chủ sở hữu không phải là thu nhập.

## 4. Tạo một tài khoản chi phí và trả một hóa đơn

Manager không có sẵn danh sách tài khoản thu nhập và chi phí. Bạn tự tạo những tài khoản mà doanh nghiệp mình cần.

1. Vào `Settings` → `Chart of Accounts`.
2. Ở phía `Profit and Loss Statement`, bấm `New Account`.
3. Đặt tên là “Tiền thuê” và bấm `Create`. Làm tương tự cho “Bán hàng” và “Văn phòng phẩm”.

Bây giờ hãy trả tiền thuê:

1. Mở `Payments` và bấm `New Payment`.
2. Đặt `Date` và chọn tài khoản ngân hàng trong ô `Paid from`.
3. Trong ô `Payee`, chọn `Other` và gõ tên người cho thuê.
4. Trên dòng chi tiết, chọn `Rent` trong ô `Account` và nhập 800.
5. Bấm `Create`.

`Summary` lúc này hiển thị `Rent` 800.00 trong phần chi phí, khoản lỗ ròng 800.00 và 4,200.00 trong ngân hàng.

## 5. Lập hóa đơn cho khách hàng

1. Mở `Customers`, bấm `New Customer`, nhập tên và bấm `Create`.
2. Mở `Sales Invoices` và bấm `New Sales Invoice`.
3. Đặt `Issue date` và chọn `Customer`.
4. Trên dòng chi tiết, gõ nội dung vào ô `Description`, chọn `Sales` trong ô `Account`, nhập `Qty` là 1 và `Unit price` là 1,500.
5. Bấm `Create`.

Bây giờ bạn đang xem hóa đơn đúng như khách hàng sẽ thấy. Dùng `Print`, `PDF` hoặc `Email` để gửi đi.

Kiểm tra `Summary`: `Accounts receivable` là 1,500.00 và `Sales` là 1,500.00. Bạn có lợi nhuận 700.00 trong khi số dư ngân hàng không thay đổi. Doanh thu được tính từ ngày hóa đơn, dù bạn đã nhận được tiền hay chưa.

Trong danh sách `Sales Invoices`, hóa đơn có `Balance due` là 1,500.00.

## 6. Nhận tiền thanh toán

1. Mở hóa đơn bằng `View`.
2. Bấm `Copy to`, rồi `New Receipt`.
3. Manager điền sẵn khách hàng, tài khoản `Accounts receivable`, hóa đơn và số tiền còn nợ. Chọn tài khoản ngân hàng trong ô `Received in` và đặt `Date`.
4. Bấm `Create`.

Trạng thái của hóa đơn bây giờ là `Paid in full`. Trên `Summary`, `Accounts receivable` trở về không và ngân hàng có 5,700.00. Lợi nhuận vẫn là 700.00, vì khoản thanh toán chỉ chuyển một tài sản (khoản nợ khách hàng phải trả bạn) thành một tài sản khác (tiền).

## 7. Đọc kết quả

Thẻ `Summary` của bạn sẽ hiển thị:

| Bảng cân đối kế toán | | Kết quả kinh doanh | |
|---|--:|---|--:|
| Tiền mặt và các khoản tương đương tiền | 5,700.00 | Bán hàng | 1,500.00 |
| Tài khoản vốn | 5,000.00 | Tiền thuê | 800.00 |
| Lợi nhuận giữ lại | 700.00 | Lãi (lỗ) ròng | 700.00 |

`Retained earnings` là tên Manager đặt cho phần lợi nhuận mà doanh nghiệp giữ lại. Nó luôn bằng toàn bộ lợi nhuận từ trước đến nay, nên bảng cân đối kế toán luôn cân: 5,700 tài sản, gồm 5,000 từ chủ sở hữu cộng 700 kiếm được.

Hãy bấm vào bất kỳ con số nào. Mỗi con số sẽ mở ra các giao dịch tạo nên nó.

## Những điều bạn đã học được

- Tiền vào là một **phiếu thu**. Tiền ra là một **phiếu chi**. Mỗi phiếu cần một tài khoản ngân hàng hoặc tiền mặt và một tài khoản cho biết khoản tiền đó dùng vào việc gì.
- Một **hóa đơn bán hàng** ghi nhận thu nhập vào ngày bạn lập hóa đơn, cùng với khoản nợ mà khách hàng phải trả. Một **phiếu thu** ghi vào `Accounts receivable` sẽ xóa khoản nợ đó.
- Một số tài khoản do Manager tạo. Các tài khoản thu nhập và chi phí do bạn tạo.
- `Summary` luôn hiển thị tình hình hiện tại. Không cần ghi sổ hay khóa sổ gì cả.

## Bước tiếp theo

- [Thiết lập để dùng thật](/start/setup-checklist/)
- [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/)
- [Hóa đơn bán hàng](/sales/sales-invoices/)
- [Kế toán trong mười phút](/concepts/the-big-picture/), nếu những từ ở trên còn mới với bạn
