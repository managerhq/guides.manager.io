---
title: "Thiết lập để dùng thật"
navTitle: "Danh sách việc cần thiết lập"
description: "Danh sách các việc cần làm để thiết lập một doanh nghiệp thật trong Manager, theo thứ tự ít phải làm lại nhất."
sourceHash: "f716d3b98d47"
---
Hãy làm lần lượt hết danh sách này một lần. Hầu hết các bước chỉ mất một phút. Mỗi bước có liên kết đến bài hướng dẫn giải thích nó.

## Trước khi bạn nhập bất cứ thứ gì

| Bước | Ở đâu | Hướng dẫn |
|---|---|---|
| Nhập tên, địa chỉ và logo của doanh nghiệp | `Settings` → `Business Details` | [Cài đặt và tạo doanh nghiệp](/start/install/) |
| Đặt loại tiền tệ mặc định | `Settings` → `Currencies` → `Base Currency` | [Thiết lập tiền tệ](/currencies/setup/) |
| Đặt định dạng ngày và số | `Settings` → `Date & Number Format` | |
| Bật các thẻ bạn cần | `Customize` | [Chọn các thẻ của bạn](/start/tabs/) |
| Cài bộ thiết lập thuế cho quốc gia của bạn, nếu có | `Extensions` trên thanh trên cùng | [Phần mở rộng](/customize/extensions/) |

## Dựng bộ khung

| Bước | Ở đâu | Hướng dẫn |
|---|---|---|
| Tạo các tài khoản thu nhập và chi phí | `Settings` → `Chart of Accounts` | [Sơ đồ tài khoản](/accountants/chart-of-accounts/) |
| Tạo các mã thuế, nếu bạn tính thuế hoặc được khấu trừ thuế | `Settings` → `Tax Codes` | [Mã thuế](/tax/tax-codes/) |
| Thêm các tài khoản ngân hàng và tiền mặt | `Bank and Cash Accounts` | [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/) |
| Thêm các chủ sở hữu | `Capital Accounts` | [Tài khoản vốn](/assets/capital-accounts/) |
| Thêm khách hàng và nhà cung cấp | `Customers`, `Suppliers` | [Khách hàng](/sales/customers/), [Nhà cung cấp](/purchases/suppliers/) |
| Thêm các mặt hàng tồn kho, nếu bạn giữ hàng trong kho | `Inventory Items` | [Hàng tồn kho: những điều cơ bản](/inventory/basics/) |
| Thêm nhân viên và các khoản mục lương, nếu bạn có nhân viên | `Employees`, `Settings` → `Payslip Items` | [Nhân viên](/payroll/employees/) |
| Thêm tài sản cố định | `Fixed Assets` | [Tài sản cố định](/assets/fixed-assets/) |

## Đưa tình hình đầu kỳ vào

Bỏ qua phần này nếu doanh nghiệp mới hoàn toàn.

Chọn một ngày bắt đầu, thường là ngày đầu tiên của một năm tài chính hoặc của một tháng. Sau đó nhập những gì doanh nghiệp có và nợ vào ngày liền trước đó.

| Bước | Ở đâu |
|---|---|
| Số dư ngân hàng | `Settings` → `Starting Balances` → `Bank and Cash Accounts` |
| Hóa đơn khách hàng chưa thanh toán | Nhập từng hóa đơn vào `Sales Invoices` với ngày gốc của nó |
| Hóa đơn nhà cung cấp chưa thanh toán | Nhập từng hóa đơn vào `Purchase Invoices` với ngày gốc của nó |
| Số lượng và giá vốn hàng tồn kho | `Settings` → `Starting Balances` → `Inventory Items` |
| Tài sản cố định: nguyên giá và khấu hao đến thời điểm đó | `Settings` → `Starting Balances` → `Fixed Assets` |
| Các khoản vay, số dư của chủ sở hữu và các tài khoản khác trên bảng cân đối kế toán | `Settings` → `Starting Balances` |

Hướng dẫn đầy đủ có trong [Số dư đầu kỳ](/accountants/starting-balances/).

## Làm cho chứng từ trông đúng ý

| Bước | Ở đâu | Hướng dẫn |
|---|---|---|
| Bật số hóa đơn tự động và điều khoản thanh toán mặc định | `Form Defaults` trên thẻ `Sales Invoices` | [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/) |
| Thêm hướng dẫn thanh toán vào hóa đơn | `Settings` → `Footers` | [Chủ đề và chân trang](/customize/themes-and-footers/) |
| Thiết lập email | `Settings` → `Email Settings` | [Email](/customize/email/) |

## Bảo vệ công sức của bạn

| Bước | Hướng dẫn |
|---|---|
| Tạo một bản sao lưu, và quyết định bạn sẽ sao lưu thường xuyên đến mức nào | [Sao lưu và khôi phục](/admin/backup/) |
| Ở phiên bản máy chủ hoặc đám mây, thêm người dùng và quy định mỗi người được làm gì | [Người dùng và phân quyền](/admin/users-and-permissions/) |

## Kiểm tra lại

Mở thẻ `Summary`.

- `Cash & cash equivalents` có bằng tổng số dư ngân hàng thực tế của bạn tại ngày bắt đầu, cộng hoặc trừ những gì bạn đã nhập từ đó đến nay không?
- `Accounts receivable` và `Accounts payable` có khớp với số tiền khách hàng nợ bạn và số tiền bạn nợ nhà cung cấp không?
- Có dòng `Suspense` không? Nếu có, hãy bấm vào nó và sửa những gì nằm trong đó. Xem [Tài khoản “Đang đợi”](/accountants/suspense/).
