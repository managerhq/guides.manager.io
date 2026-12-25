---
title: "Mọi thiết lập"
description: "Tra cứu: mọi thứ trên thẻ Cài đặt, theo thứ tự hiển thị, kèm tác dụng của nó và bài hướng dẫn giải thích nó."
sourceHash: "6cd77df801e3"
---
Thẻ `Settings` hiển thị các ô theo thứ tự bảng chữ cái. Những ô đang được dùng nằm ở trên cùng; những ô bạn chưa dùng bị làm mờ và nằm bên dưới một đường kẻ. Một số ô chỉ xuất hiện khi thẻ mà chúng phụ thuộc vào đã được bật.

| Thiết lập | Tác dụng | Cần có | Hướng dẫn |
|---|---|---|---|
| `Access Tokens` | Các mã bí mật cho phép phần mềm khác dùng API | | [API](/admin/api/) |
| `Bank Rules` | Các quy tắc phân loại giao dịch ngân hàng đã nhập | `Receipts` hoặc `Payments` | [Quy tắc ngân hàng](/banking/bank-rules/) |
| `Billable Expenses` | Bật việc theo dõi các chi phí sẽ tính lại cho khách hàng | `Customers` | [Thời gian tính phí và chi phí chi hộ](/sales/billable-time/) |
| `Business Details` | Tên, địa chỉ và logo in trên chứng từ | | [Cài đặt và tạo doanh nghiệp](/start/install/) |
| `Capital subaccounts` | Các hạng mục bên trong mỗi tài khoản vốn, chẳng hạn rút vốn | `Capital Accounts` | [Tài khoản vốn](/assets/capital-accounts/) |
| `Cash Flow Statement Groups` | Các nhóm cho báo cáo lưu chuyển dòng tiền | `Bank and Cash Accounts` | [Báo cáo tài chính](/reports/financial-statements/) |
| `Chart of Accounts` | Các tài khoản, nhóm và dòng tổng của bạn | | [Sơ đồ tài khoản](/accountants/chart-of-accounts/) |
| `Control Accounts` | Các tài khoản kiểm soát bổ sung để tách sổ chi tiết trên bảng cân đối kế toán | Thẻ có liên quan | [Tài khoản kiểm soát](/accountants/control-accounts/) |
| `Currencies` | Loại tiền tệ mặc định, ngoại tệ, tỷ giá hối đoái | | [Thiết lập tiền tệ](/currencies/setup/) |
| `Custom Buttons` | Các nút mở một phần mở rộng trên màn hình được chọn | | [Phần mở rộng](/customize/extensions/) |
| `Custom Fields` | Các trường của riêng bạn trên biểu mẫu | | [Trường tùy chỉnh](/customize/custom-fields/) |
| `Customer Portals` | Quyền truy cập trực tuyến để khách hàng xem chứng từ của chính họ | `Customers` | [Khách hàng](/sales/customers/) |
| `Date & Number Format` | Cách hiển thị ngày, giờ và số; ngày đầu tiên của tuần | | [Cài đặt và tạo doanh nghiệp](/start/install/) |
| `Divisions` | Các chi nhánh hoặc phòng ban để lập báo cáo riêng | | [Bộ phận và dự án](/accountants/divisions-and-projects/) |
| `Email Settings` | Máy chủ thư và các mẫu email | | [Email](/customize/email/) |
| `Expense Claim Payers` | Những người, ngoài nhân viên và chủ sở hữu, tự bỏ tiền túi trả chi phí | `Expense Claims` | [Chi phí xin thanh toán](/purchases/expense-claims/) |
| `Footers` | Các khối văn bản đặt ở cuối chứng từ | | [Chủ đề và chân trang](/customize/themes-and-footers/) |
| `Forecasts` | Thu nhập và chi phí dự kiến, có chu kỳ lặp lại và tỷ lệ tăng trưởng, dùng cho `Forecast Profit & Loss Statement` | | [Báo cáo tài chính](/reports/financial-statements/#budgets-and-forecasts) |
| `Inventory Kits` | Các gói gồm nhiều mặt hàng được bán trên một dòng | `Inventory Items` | [Bộ tồn kho và lệnh sản xuất](/inventory/kits-and-production/) |
| `Inventory Locations` | Những nơi cất giữ hàng tồn kho | | [Vị trí kho, chuyển kho và ghi giảm](/inventory/locations-and-write-offs/) |
| `Inventory Unit Costs` | Chi phí đơn vị theo ngày, dùng để tính giá vốn hàng bán; `Inventory Cost Correction` | `Inventory Items` | [Tính giá hàng tồn kho](/inventory/costing/) |
| `Investment Market Prices` | Giá theo ngày, dùng để định giá các khoản đầu tư | | [Đầu tư](/assets/investments/) |
| `Lock Date` | Bảo vệ các kỳ đã hoàn tất khỏi bị thay đổi | | [Ngày khóa sổ](/accountants/lock-date/) |
| `Non-inventory Items` | Các mục dòng dùng lại được cho dịch vụ và phí | | [Hóa đơn bán hàng](/sales/sales-invoices/) |
| `Obsolete Features` | Các tính năng chỉ được giữ lại để những doanh nghiệp cũ tiếp tục hoạt động | | – |
| `Payslip Items` | Các khoản thu nhập, khấu trừ và đóng góp | `Payslips` | [Phiếu trả lương](/payroll/payslips/) |
| `Recurring Transactions` | Các mẫu cho những chứng từ lặp lại | | [Giao dịch định kỳ](/customize/recurring-transactions/) |
| `Starting Balances` | Số dư đầu kỳ khi chuyển từ một hệ thống khác sang | | [Số dư đầu kỳ](/accountants/starting-balances/) |
| `Tax Codes` | Các mức thuế suất áp dụng cho các dòng | | [Mã thuế](/tax/tax-codes/) |
| `Themes` | Các kiểu trình bày cho chứng từ được in | | [Chủ đề và chân trang](/customize/themes-and-footers/) |
| `User Permissions` | Những gì mỗi người dùng bị hạn chế được phép làm trong doanh nghiệp này | Phiên bản máy chủ hoặc phiên bản đám mây | [Người dùng và phân quyền](/admin/users-and-permissions/) |
| `Web Services` | Lấy tỷ giá hối đoái | | [Thiết lập tiền tệ](/currencies/setup/) |
| `Withholding tax` | Bật thuế khấu trừ tại nguồn phải thu và phải nộp | | [Thuế khấu trừ tại nguồn](/tax/withholding-tax/) |

## Những thiết lập nằm ở chỗ khác

| Bạn tìm | Nó nằm ở đâu |
|---|---|
| Những thẻ nào được hiển thị | `Customize`, bên dưới danh sách thẻ |
| Giá trị mặc định cho bản ghi mới | `Form Defaults`, ở cuối mỗi danh sách |
| Một danh sách hiển thị những cột nào | `Edit columns`, ở cuối mỗi danh sách |
| Kỳ hiển thị trên `Summary` | `Edit` trên thẻ `Summary` |
| Người dùng và mật khẩu | `Users` trên thanh trên cùng |
| Ngôn ngữ, chế độ tối | Thanh trên cùng |
| Thư mục dữ liệu (máy tính để bàn) | Trình đơn `File` |
| Đổi tên doanh nghiệp | `Rename`, bên cạnh tên doanh nghiệp |
| Sao lưu | `Backup`, ở góc trên bên phải của doanh nghiệp |
