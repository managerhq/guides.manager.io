---
title: "Nhà cung cấp"
description: "Thêm các doanh nghiệp bạn mua chịu và theo dõi số tiền bạn nợ từng bên."
sourceHash: "d66bb6988759"
---
Nhà cung cấp trong Manager là bên gửi cho bạn những hóa đơn mà bạn thanh toán sau. Bạn không cần tạo nhà cung cấp cho những thứ trả tiền ngay tại chỗ: hãy ghi một [phiếu chi](/banking/receipts-and-payments/) và gõ tên vào.

Bật thẻ `Suppliers` bằng `Customize`.

## Thêm nhà cung cấp

Mở `Suppliers`, bấm `New Supplier`, điền biểu mẫu và bấm `Create`.

| Trường | Tác dụng |
|---|---|
| `Name` | Tên của nhà cung cấp |
| `Code` | Không bắt buộc. Bạn có thể gõ mã thay cho tên |
| `Credit limit` | Số tiền tối đa nhà cung cấp cho bạn nợ. Manager cho biết hạn mức còn lại bao nhiêu |
| `Currency` | Hiện ra nếu bạn có dùng ngoại tệ. Khi đó đơn đặt hàng, hóa đơn và phiếu ghi nợ của nhà cung cấp sẽ dùng loại tiền này |
| `Address` | Được in trên đơn đặt hàng |
| `Email` | Được dùng khi bạn gửi đơn đặt hàng qua email |
| `Division` | Hiện ra nếu bạn có dùng bộ phận |
| `Control account` | Hiện ra nếu bạn đã tạo tài khoản kiểm soát tùy chỉnh cho nhà cung cấp |
| `Inactive` | Ẩn nhà cung cấp khỏi các danh sách |

Không thể xóa một nhà cung cấp đã có giao dịch, vì các giao dịch đó sẽ mất nhà cung cấp của mình. Thay vào đó hãy đánh dấu `Inactive`. Các nhà cung cấp ngừng hoạt động vẫn nằm cuối danh sách `Suppliers`, hiển thị mờ, và ở đó bạn có thể sửa rồi bỏ đánh dấu lại.

`Code` không chỉ hữu ích để nhập nhanh: nó giúp phân biệt hai nhà cung cấp trùng tên, hoặc hai bộ phận đặt hàng của cùng một công ty mà bạn đã tạo thành hai nhà cung cấp riêng. Để ghi thêm bất kỳ thông tin nào khác về nhà cung cấp, chẳng hạn người liên hệ, hãy thêm một [trường tùy chỉnh](/customize/custom-fields/).

## Đọc danh sách

| Cột | Ý nghĩa |
|---|---|
| `Accounts payable` | Số tiền bạn đang nợ nhà cung cấp, tính bằng loại tiền của họ. Bấm vào để xem các giao dịch |
| `Status` | `Paid` khi số dư bằng không, `Unpaid` khi bạn nợ họ, `Overpaid` khi họ nợ bạn |
| `Available credit` | `Credit limit` trừ `Accounts payable` |
| `Qty to receive` | Hàng nhà cung cấp đã xuất hóa đơn nhưng chưa về |
| `Qty awaiting invoice` | Hàng đã về nhưng nhà cung cấp chưa xuất hóa đơn |
| `Withholding tax payable` | Số thuế bạn đã khấu trừ từ các khoản thanh toán cho nhà cung cấp và còn phải nộp cho cơ quan thuế |
| `Purchase Invoices`, `Purchase Orders`, `Purchase Quotes`, `Debit Notes`, `Goods Receipts`, `Payments` | Số lượng của từng loại. Bấm vào để xem |

Tổng của cột `Accounts payable` chính là dòng `Accounts payable` trên bảng cân đối kế toán của bạn.

## Bản kê công nợ và tuổi nợ

| Báo cáo | Nội dung |
|---|---|
| `Aged Payables` | Các hóa đơn chưa thanh toán của nhà cung cấp theo mức độ quá hạn. Dùng để lên kế hoạch thanh toán |
| `Supplier Summary` | Số dư đầu kỳ, số đã xuất hóa đơn, số đã thanh toán và số dư cuối kỳ của từng nhà cung cấp trong một kỳ |
| `Supplier Statements (Unpaid Invoices)` | Các hóa đơn chưa thanh toán của một nhà cung cấp |
| `Supplier Statements (Transactions)` | Mọi giao dịch với một nhà cung cấp trong một kỳ, để đối chiếu với bản kê họ gửi cho bạn |

Bản kê công nợ nhà cung cấp là để bạn tự dùng. Hiếm khi chúng được gửi cho nhà cung cấp.

Trên `Supplier Statements (Transactions)`, bên Nợ và bên Có được nhìn từ góc độ số tiền bạn nợ: hóa đơn là một khoản ghi Có, vì nó làm tăng khoản nợ, còn phiếu chi là một khoản ghi Nợ.

Chỉ những gì đi qua `Accounts payable` mới có trên bản kê. Một hóa đơn bạn trả bằng phiếu chi thông thường ghi vào tài khoản chi phí thì không có, kể cả khi bạn đã chọn nhà cung cấp làm `Payee`.

## Khi bạn hoàn toàn không cần nhà cung cấp

Nếu hóa đơn nào về bạn cũng trả ngay, bạn có thể bỏ qua `Suppliers` và `Purchase Invoices` và ghi mỗi hóa đơn thành một phiếu chi vào tài khoản chi phí. Bạn mất khả năng xem mình đang nợ bao nhiêu, vì bạn chẳng bao giờ nợ gì lâu.

Bạn có thể kết hợp cả hai: hóa đơn cho những nhà cung cấp cho bạn mua chịu, phiếu chi thông thường cho cửa hàng, điện nước và mọi thứ mua bằng thẻ. Hãy nhớ rằng một phiếu chi thông thường không dùng đến khoản tiền cọc hay khoản ghi có bạn đang có ở nhà cung cấp, và không nằm trong lịch sử của nhà cung cấp đó. Muốn vậy, hãy nhập hóa đơn mua hàng rồi thanh toán nó.

Hãy dùng nhà cung cấp và hóa đơn mua hàng khi:

- bạn thanh toán hóa đơn một thời gian sau khi nhận được,
- bạn muốn chi phí được tính vào tháng phát sinh chứ không phải tháng bạn trả tiền,
- bạn mua chịu hàng tồn kho, hoặc
- bạn cần một danh sách những khoản mình đang nợ.
