---
title: "Tài khoản có sẵn"
description: "Tra cứu: mọi tài khoản do Manager tự tạo, vị trí của từng tài khoản, điều gì làm nó xuất hiện và nó dùng để làm gì."
sourceHash: "1efad2ad0ded"
---
Manager thêm tài khoản vào [sơ đồ tài khoản](/accountants/chart-of-accounts/) của bạn khi bạn bắt đầu dùng các tính năng. Bạn có thể đổi tên, gán mã và chuyển chúng sang nhóm khác. Bạn không thể xóa chúng khi tính năng cần đến chúng còn đang được sử dụng. Khi tính năng đó không còn được dùng nữa, chúng tự biến mất.

## Bảng cân đối kế toán: tài sản

| Tài khoản | Xuất hiện khi | Chứa gì |
|---|---|---|
| `Cash & cash equivalents` | Bạn thêm một tài khoản ngân hàng hoặc tiền mặt | Tổng của tất cả tài khoản ngân hàng và tiền mặt |
| `Accounts receivable` | Bạn thêm một khách hàng | Số tiền khách hàng nợ bạn |
| `Inventory on hand` | Bạn thêm một mặt hàng tồn kho | Giá vốn của hàng tồn kho thuộc sở hữu của bạn |
| `Negative inventory clearing` | Bạn thêm một mặt hàng tồn kho | Giá vốn gắn với những mặt hàng có số lượng sở hữu bằng không hoặc âm. Bình thường không có số dư |
| `Fixed assets, at cost` | Bạn thêm một tài sản cố định | Số tiền bạn đã bỏ ra để mua tài sản cố định |
| `Fixed assets, accumulated depreciation` | Bạn thêm một tài sản cố định | Khấu hao đã trích đến nay (một số âm) |
| `Intangible assets, at cost` | Bạn thêm một tài sản vô hình | Số tiền bạn đã bỏ ra để mua tài sản vô hình |
| `Intangible assets, accumulated amortization` | Bạn thêm một tài sản vô hình | Khấu hao tài sản vô hình đã trích đến nay |
| `Investments` | Bạn thêm một khoản đầu tư | Các khoản đầu tư theo giá thị trường |
| `Special Accounts` | Bạn thêm một tài khoản đặc biệt | Tổng các tài khoản đặc biệt thuộc tài khoản kiểm soát mặc định |
| `Billable time` | Bạn ghi nhận thời gian tính phí | Công việc đã làm nhưng chưa lập hóa đơn |
| `Billable expenses` | Bạn bật tính năng chi phí tính lại cho khách hàng | Các chi phí sẽ tính lại cho khách hàng |
| `Withholding tax receivable` | Bạn bật nó trong `Settings` → `Withholding tax` | Thuế khách hàng đã khấu trừ, đang chờ chứng từ khấu trừ |
| `Withholding tax` | Bạn ghi nhận một biên lai khấu trừ thuế | Thuế khấu trừ đã có chứng từ mà bạn được bù trừ |

## Bảng cân đối kế toán: nợ phải trả

| Tài khoản | Xuất hiện khi | Chứa gì |
|---|---|---|
| `Accounts payable` | Bạn thêm một nhà cung cấp | Số tiền bạn nợ nhà cung cấp |
| `Tax payable` | Bạn thêm một mã thuế có thuế suất, dùng tài khoản mặc định | Thuế đã thu trừ thuế đã trả: số bạn nợ cơ quan thuế |
| `Employee clearing account` | Bạn thêm một nhân viên | Số tiền bạn nợ nhân viên, hoặc nhân viên nợ bạn |
| `Expense claims` | Bạn thêm một người chi hộ chi phí | Số tiền bạn nợ những người đã trả chi phí cho doanh nghiệp |
| `Withholding tax payable` | Bạn bật nó trong `Settings` → `Withholding tax` | Thuế bạn đã khấu trừ của nhà cung cấp và còn phải nộp cho cơ quan thuế |
| `Interdivisional loan` | Bạn thêm một bộ phận | Số tiền các bộ phận nợ lẫn nhau. Tính chung cho cả doanh nghiệp thì bằng không |

## Bảng cân đối kế toán: vốn chủ sở hữu

| Tài khoản | Xuất hiện khi | Chứa gì |
|---|---|---|
| `Retained earnings` | Luôn luôn | Toàn bộ lãi lỗ đến nay, cộng với các khoản đối ứng của số dư đầu kỳ và các bút toán ghi thẳng vào tài khoản này |
| `Capital Accounts` | Bạn thêm một tài khoản vốn | Phần vốn của các chủ sở hữu |
| `Inter Account Transfers` | Bạn thêm một tài khoản ngân hàng hoặc tiền mặt | Tài khoản trung gian cho các khoản chuyển tiền được ghi thành phiếu chi và phiếu thu riêng. Số dư phải bằng không |
| `Suspense` | Luôn luôn, nhưng chỉ hiển thị khi có số dư | Những số tiền Manager không xếp được vào đâu. Số dư phải bằng không |

## Lãi lỗ: thu nhập

| Tài khoản | Xuất hiện khi | Chứa gì |
|---|---|---|
| `Inventory - sales` | Bạn thêm một mặt hàng tồn kho | Doanh thu bán các mặt hàng tồn kho |
| `Billable time - invoiced` | Bạn ghi nhận thời gian tính phí | Thời gian đã lập hóa đơn |
| `Billable time - movement` | Bạn ghi nhận thời gian tính phí | Thời gian đã ghi nhận trừ thời gian đã lập hóa đơn hoặc đã xóa sổ |
| `Billable expenses - invoiced` | Bạn bật tính năng chi phí tính lại cho khách hàng | Chi phí đã tính lại cho khách hàng |
| `Late payment fees` | Bạn ghi nhận một khoản phí thanh toán chậm | Phí tính cho khách hàng |
| `Investment gains (losses)` | Bạn thêm một khoản đầu tư | Thay đổi giá trị thị trường của các khoản đầu tư |

## Lãi lỗ: chi phí

| Tài khoản | Xuất hiện khi | Chứa gì |
|---|---|---|
| `Inventory - cost` | Bạn thêm một mặt hàng tồn kho | Giá vốn của các mặt hàng tồn kho đã bán |
| Ghi giảm hàng tồn kho | Bạn ghi nhận một phiếu ghi giảm hàng tồn kho | Giá vốn của hàng tồn kho đã ghi giảm |
| `Billable expenses - cost` | Bạn bật tính năng chi phí tính lại cho khách hàng | Giá vốn của các chi phí đã tính lại cho khách hàng |
| `Fixed assets - depreciation` | Bạn thêm một tài sản cố định | Khấu hao trong kỳ |
| `Fixed assets - loss on disposal` | Bạn thanh lý một tài sản cố định | Giá trị ghi sổ của tài sản đã thanh lý, trừ số tiền thu được |
| `Intangible assets - amortization` | Bạn thêm một tài sản vô hình | Khấu hao tài sản vô hình trong kỳ |
| `Intangible assets - loss on disposal` | Bạn thanh lý một tài sản vô hình | Giá trị ghi sổ của tài sản vô hình đã thanh lý, trừ số tiền thu được |
| `Foreign exchange gains (losses)` | Bạn thêm một ngoại tệ | Lãi và lỗ tỷ giá, đã thực hiện và chưa thực hiện |
| `Rounding expense` | Bạn dùng `Rounding` trên một hóa đơn bán hàng | Chênh lệch do làm tròn |

## Tài khoản kiểm soát và các phiên bản tùy chỉnh

Nhiều tài khoản trên bảng cân đối kế toán nêu trên là tài khoản kiểm soát: một dòng tổng hợp cả một sổ chi tiết. Bạn có thể tạo thêm tài khoản cho mỗi loại trong `Settings` → `Control Accounts` và gán các bản ghi vào đó. Khi không còn gì dùng tài khoản mặc định, nó sẽ biến mất. Xem [Tài khoản kiểm soát](/accountants/control-accounts/).

## Tài khoản do bạn tạo

Tất cả những gì còn lại: các tài khoản doanh thu dịch vụ, mọi chi phí thông thường, các khoản vay, vốn góp cổ phần, các khoản trích trước và trả trước. Xem [Sơ đồ tài khoản](/accountants/chart-of-accounts/).
