---
title: "Chọn các thẻ của bạn"
description: "Một doanh nghiệp mới có bốn thẻ. Hãy bật thêm các thẻ khác khi bạn cần. Nên chọn thẻ nào cho những loại hình doanh nghiệp thường gặp."
sourceHash: "6e2cf40a48ff"
---
Manager làm được rất nhiều việc, và hầu hết doanh nghiệp chỉ cần một phần trong số đó. Vì vậy một doanh nghiệp mới hiển thị bốn thẻ luôn có mặt:

- `Summary`: tình hình tài chính và lợi nhuận của bạn trong nháy mắt.
- `Journal Entries`: dành cho các bút toán điều chỉnh.
- `Reports`: mọi báo cáo.
- `Settings`: cách doanh nghiệp được thiết lập.

Mọi thứ khác được bật bằng `Customize`.

## Bật và tắt thẻ

1. Bấm `Customize` bên dưới các thẻ ở bên trái.
2. Đánh dấu chọn các thẻ bạn muốn.
3. Bấm `Update`.

Một số thẻ chỉ xuất hiện trong danh sách sau khi bạn đánh dấu chọn thẻ mà chúng phụ thuộc. `Receipts` và `Payments` cần `Bank and Cash Accounts`. `Sales Invoices` cần `Customers`. `Credit Notes` cần `Sales Invoices`.

Tắt một thẻ không bao giờ xóa bất cứ thứ gì. Thẻ nào đang chứa bản ghi thì vẫn hiển thị ngay cả khi bạn bỏ chọn nó.

## Gợi ý theo loại hình doanh nghiệp

| Bạn là | Bắt đầu với các thẻ này |
|---|---|
| Người làm tự do hoặc chuyên gia tư vấn | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Customers`, `Sales Invoices`. Xem [Doanh nghiệp dịch vụ một người](/start/service-business/) |
| Cửa hàng bán thu tiền ngay | `Bank and Cash Accounts`, `Receipts`, `Payments`, `Inventory Items`, `Suppliers`, `Purchase Invoices` |
| Doanh nghiệp thương mại hoặc bán buôn | Các thẻ trên cộng thêm `Customers`, `Sales Invoices`, `Sales Orders`, `Purchase Orders`, `Delivery Notes`, `Goods Receipts` |
| Doanh nghiệp có nhân viên | Thêm `Employees` và `Payslips` |
| Doanh nghiệp có thiết bị hoặc xe cộ | Thêm `Fixed Assets` và `Depreciation Entries` |
| Doanh nghiệp hợp danh, hoặc chủ sở hữu duy nhất thường đưa tiền vào và rút tiền ra | Thêm `Capital Accounts` |

Hãy bắt đầu từ ít. Bạn có thể thêm thẻ bất cứ lúc nào, và các bản ghi trước đó không bị ảnh hưởng.

Ít thẻ hơn cũng có nghĩa là chương trình đơn giản hơn ở mọi chỗ khác. Các tài khoản, báo cáo, thiết lập và trường trên biểu mẫu thuộc về một thẻ chỉ xuất hiện khi thẻ đó được bật.

## Những thẻ có thể bạn không cần

| Thẻ | Bạn có thể không cần đến nếu |
|---|---|
| `Customers`, `Sales Invoices` | Mọi người đều trả tiền cho bạn ngay tại chỗ. Hãy ghi một phiếu thu và gõ tên người mua |
| `Suppliers`, `Purchase Invoices` | Bạn trả tiền cho mọi thứ ngay khi mua, kể cả khi người bán đưa cho bạn hóa đơn. Hãy ghi một phiếu chi |
| `Sales Quotes`, `Sales Orders`, `Purchase Quotes`, `Purchase Orders` | Bạn không cần các giấy tờ đó. Không thẻ nào trong số này làm thay đổi các tài khoản của bạn |
| `Inter Account Transfers` | Bạn chỉ có một tài khoản ngân hàng hoặc tiền mặt |
| `Inventory Transfers` | Toàn bộ hàng tồn kho nằm ở một nơi |
| `Production Orders` | Mọi thứ bạn bán đều được mua về ở dạng thành phẩm |
| `Employees`, `Payslips` | Người khác tính lương giúp bạn và bạn chỉ ghi các số tổng |
| `Capital Accounts` | Doanh nghiệp là công ty có cổ đông. Xem [Tài khoản vốn](/assets/capital-accounts/) |

## Tất cả các thẻ

| Thẻ | Dùng để làm gì | Cần có |
|---|---|---|
| `Summary` | Bảng cân đối kế toán và kết quả kinh doanh trên một màn hình | Luôn bật |
| `Bank and Cash Accounts` | Tài khoản ngân hàng, két tiền mặt, thẻ tín dụng của bạn | |
| `Receipts` | Tiền nhận được | `Bank and Cash Accounts` |
| `Payments` | Tiền chi ra | `Bank and Cash Accounts` |
| `Inter Account Transfers` | Tiền chuyển giữa các tài khoản của chính bạn | `Bank and Cash Accounts` |
| `Bank Reconciliations` | Đối chiếu sổ sách của bạn với sao kê ngân hàng | `Bank and Cash Accounts` |
| `Expense Claims` | Chi phí của doanh nghiệp mà ai đó đã trả bằng tiền túi | |
| `Customers` | Những cá nhân và doanh nghiệp mà bạn bán chịu | |
| `Sales Quotes` | Các chào giá bạn gửi cho khách hàng | `Customers` |
| `Sales Orders` | Các đơn hàng khách hàng đã đặt | `Customers` |
| `Sales Invoices` | Hóa đơn bạn gửi cho khách hàng | `Customers` |
| `Credit Notes` | Các khoản giảm số tiền khách hàng nợ | `Sales Invoices` |
| `Late Payment Fees` | Phí tính trên các hóa đơn quá hạn | `Sales Invoices` |
| `Delivery Notes` | Hàng hóa đã giao cho khách hàng | `Customers` |
| `Billable Time` | Số giờ làm việc cho khách hàng, để lập hóa đơn sau | `Sales Invoices` |
| `Withholding Tax Receipts` | Chứng từ cho khoản thuế khách hàng đã khấu trừ khi thanh toán | `Sales Invoices` |
| `Suppliers` | Những cá nhân và doanh nghiệp mà bạn mua chịu | |
| `Purchase Quotes` | Các chào giá bạn nhận được hoặc yêu cầu từ nhà cung cấp | `Suppliers` |
| `Purchase Orders` | Các đơn hàng bạn đặt với nhà cung cấp | `Suppliers` |
| `Purchase Invoices` | Hóa đơn bạn nhận từ nhà cung cấp | `Suppliers` |
| `Debit Notes` | Các khoản giảm số tiền bạn nợ nhà cung cấp | `Purchase Invoices` |
| `Goods Receipts` | Hàng hóa đã nhận về từ nhà cung cấp | `Suppliers` |
| `Inventory Items` | Hàng hóa bạn mua, sản xuất và bán | |
| `Inventory Transfers` | Hàng tồn kho chuyển giữa các địa điểm | `Inventory Items` |
| `Inventory Write-offs` | Hàng tồn kho bị mất, hư hỏng hoặc đã dùng | `Inventory Items` |
| `Production Orders` | Biến nguyên vật liệu thành thành phẩm | `Inventory Items` |
| `Projects` | Thu nhập và chi phí của từng công việc riêng lẻ | |
| `Employees` | Những người bạn trả lương | |
| `Payslips` | Số tiền mỗi nhân viên được hưởng trong một kỳ lương | `Employees` |
| `Investments` | Cổ phiếu và các chứng khoán khác mà doanh nghiệp nắm giữ | |
| `Fixed Assets` | Thiết bị, xe cộ, nhà cửa | |
| `Depreciation Entries` | Sự hao mòn hằng năm của tài sản cố định | `Fixed Assets` |
| `Intangible Assets` | Phần mềm, giấy phép, bằng sáng chế | |
| `Amortization Entries` | Sự tiêu hao dần hằng năm của tài sản vô hình | `Intangible Assets` |
| `Capital Accounts` | Phần vốn của từng chủ sở hữu trong doanh nghiệp | |
| `Special Accounts` | Các khoản vay, tiền cọc và những tài khoản khác mà bạn cần có nhiều | |
| `Journal Entries` | Các bút toán Nợ và Có ghi thủ công | Luôn bật |
| `Folders` | Gom nhóm các bản ghi có liên quan | |
| `Reports` | Tất cả báo cáo | Luôn bật |
| `Settings` | Thiết lập | Luôn bật |

Mỗi thẻ được giải thích trong bài hướng dẫn riêng của nó. Xem [Mọi thẻ](/reference/tabs/) để có các liên kết.
