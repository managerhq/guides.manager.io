---
title: "Thuế khấu trừ tại nguồn"
description: "Khi khách hàng phải giữ lại một phần số tiền họ nợ bạn để nộp cho nhà nước, hoặc khi bạn phải làm như vậy với nhà cung cấp."
sourceHash: "342a3184fd9f"
---
Ở một số nước, bên thanh toán hóa đơn phải giữ lại một tỷ lệ phần trăm và nộp cho cơ quan thuế thay cho nhà cung cấp. Nhà cung cấp nhận ít tiền hơn và được cấp một chứng từ khấu trừ thuế để được trừ khoản thuế đó vào số thuế phải nộp của mình.

Loại thuế này khác với thuế bán hàng, VAT hoặc GST, vốn được xử lý bằng [mã thuế](/tax/tax-codes/). Nếu nơi bạn không có thuế khấu trừ tại nguồn, hãy bỏ qua trang này.

Nó cũng khác với thuế khấu trừ từ tiền lương của nhân viên, vốn là một khoản khấu trừ trên [phiếu trả lương](/payroll/payslips/).

Manager xử lý cả hai chiều.

| Chiều | Ai khấu trừ | Thiết lập |
|---|---|---|
| Phải thu | Khách hàng khấu trừ từ số tiền họ trả cho bạn | `Withholding tax receivable` |
| Phải trả | Bạn khấu trừ từ số tiền bạn trả cho nhà cung cấp | `Withholding tax payable` |

## Bật tính năng

Vào `Settings` → `Withholding tax` rồi đánh dấu một hoặc cả hai. Mỗi lựa chọn thêm tài khoản tương ứng trên bảng cân đối kế toán và một ô đánh dấu `Withholding tax` trên hóa đơn.

Thuế khấu trừ tại nguồn chỉ được ghi nhận trên hóa đơn. Phiếu thu và phiếu chi không có ô đánh dấu này, nên một lần bán hàng có khấu trừ thuế phải được nhập thành hóa đơn bán hàng, kể cả khi được thanh toán ngay.

## Khi khách hàng khấu trừ thuế của bạn

### Trên hóa đơn

Trên hóa đơn bán hàng, hãy đánh dấu `Withholding tax` rồi nhập `Rate` tính bằng phần trăm, hoặc nhập `Amount`.

`Rate` được áp dụng trên tổng số tiền hóa đơn, gồm cả thuế bán hàng, VAT hoặc GST trên đó. Nếu quy định của bạn khác đi, ví dụ một tỷ lệ phần trăm trên số tiền trước thuế, hoặc các tỷ lệ khác nhau cho các dòng khác nhau, hãy tự tính con số và nhập vào `Amount`.

Tổng số tiền hóa đơn không đổi. Phần bị khấu trừ được tách khỏi số khách hàng nợ bạn và chuyển sang một số dư riêng, cũng theo dõi theo từng khách hàng: `Withholding tax receivable`.

::: example
Hóa đơn 1,000. Khách hàng phải khấu trừ 10%.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu (khách hàng) | 900.00 | |
| Khấu trừ thuế phải thu (khách hàng) | 100.00 | |
| Bán hàng | | 1,000.00 |

Khách hàng trả bạn 900 và hóa đơn được thanh toán đủ.
:::

Thẻ `Customers` có cột `Withholding tax receivable` cho biết mỗi khách hàng đã khấu trừ bao nhiêu mà chưa cấp chứng từ.

[Giấy báo có](/sales/credit-notes/) cũng có ô đánh dấu `Withholding tax` như vậy. Hãy dùng nó khi bạn ghi giảm một hóa đơn đã bị khấu trừ thuế, để số thuế bị khấu trừ cũng được giảm theo.

### Khi nhận được chứng từ khấu trừ thuế

Khách hàng đưa cho bạn một chứng từ chứng minh họ đã nộp 100 cho cơ quan thuế.

Cách nhanh nhất là từ thẻ `Customers`: bấm vào con số của khách hàng trong cột `Withholding tax receivable`, rồi `New Receipt`. Khách hàng được điền sẵn. Nhập `Date`, `Amount` và `Description`, chẳng hạn số của chứng từ khấu trừ thuế.

Hoặc bật thẻ `Withholding Tax Receipts` bằng `Customize` rồi bấm `New Withholding Tax Receipt`. Thẻ này liệt kê mọi chứng từ khấu trừ thuế bạn đã ghi nhận.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Khấu trừ thuế | 100.00 | |
| Khấu trừ thuế phải thu (khách hàng) | | 100.00 |

`Withholding tax` là một tài sản: khoản thuế đã được nộp thay cho bạn, mà bạn có thể bù trừ vào số thuế bạn phải nộp. Tài khoản này xuất hiện khi bạn đã ghi nhận biên lai khấu trừ thuế đầu tiên.

### Khi bạn dùng khoản khấu trừ trên tờ khai thuế

Việc kê khai khoản thuế đã khấu trừ diễn ra trên tờ khai thuế, không phải trong Manager. Sau đó, hãy xóa số bạn đã kê khai bằng một [bút toán nhật ký](/accountants/journal-entries/) ghi Có `Withholding tax`. Ghi Nợ vào đâu tùy thuộc khoản đó đã nộp cho thuế của ai:

| Khoản thuế là | Ghi Nợ |
|---|---|
| Thuế của doanh nghiệp, chẳng hạn thuế thu nhập doanh nghiệp | Tài khoản chi phí thuế hoặc tài khoản thuế phải nộp mà khoản này làm giảm |
| Thuế thu nhập cá nhân của chủ sở hữu, như với doanh nghiệp tư nhân hoặc công ty hợp danh | Tài khoản vốn của chủ sở hữu, ghi là rút vốn |

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Chi phí thuế thu nhập | 100.00 | |
| Khấu trừ thuế | | 100.00 |

Kế toán của bạn sẽ cho bạn biết trường hợp nào áp dụng.

## Khi bạn khấu trừ thuế của nhà cung cấp

### Trên hóa đơn mua hàng

Nhập hóa đơn mua hàng theo toàn bộ giá trị, với các tài khoản và mã thuế như thường lệ. Sau đó đánh dấu `Withholding tax` rồi nhập tỷ lệ hoặc số tiền. Khoản khấu trừ không phải là chi phí của bạn: chi phí vẫn giữ ở toàn bộ số tiền, chỉ có số bạn nợ nhà cung cấp là giảm xuống.

::: example
Hóa đơn của nhà cung cấp 2,000. Bạn phải khấu trừ 5%.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Phí tư vấn | 2,000.00 | |
| Tài khoản phải trả (nhà cung cấp) | | 1,900.00 |
| Thuế thu nhập chịu trách nhiệm nộp (nhà cung cấp) | | 100.00 |

Bạn trả cho nhà cung cấp 1,900.
:::

Thẻ `Suppliers` có cột `Withholding tax payable`.

### Nộp cho cơ quan thuế

Trên thẻ `Suppliers`, bấm vào con số của nhà cung cấp trong cột `Withholding tax payable`, rồi `New Payment`. Phiếu chi mở ra với một dòng đã điền sẵn `Withholding tax payable`, nhà cung cấp và số tiền còn nợ. Chọn tài khoản ngân hàng rồi lưu.

Bạn cũng có thể bắt đầu từ `Payments`: trên dòng, chọn tài khoản `Withholding tax payable`, rồi chọn nhà cung cấp.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Thuế thu nhập chịu trách nhiệm nộp (nhà cung cấp) | 100.00 | |
| Tiền mặt và các khoản tương đương tiền | | 100.00 |

Việc này không làm thay đổi số bạn nợ nhà cung cấp. Hãy trả cho họ 1,900 còn lại như thường lệ.

Nếu bạn phải cấp chứng từ khấu trừ thuế cho nhà cung cấp, hoặc liệt kê họ trên một tờ khai, màn hình phía sau mỗi con số trong cột `Withholding tax payable` liệt kê mọi khoản đã khấu trừ và đã nộp cho nhà cung cấp đó.

## Những điều cần kiểm tra tại nước bạn

Thuế suất, những khoản thanh toán nào thuộc diện khấu trừ, tỷ lệ phần trăm áp dụng trước hay sau thuế bán hàng, và chứng từ khấu trừ thuế trông ra sao, tất cả đều tùy thuộc vào nước bạn. Hãy hỏi kế toán hoặc cơ quan thuế, và nhập `Amount` thay cho `Rate` khi cách tính không phải là một tỷ lệ phần trăm đơn giản trên hóa đơn.
