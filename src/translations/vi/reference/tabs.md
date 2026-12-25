---
title: "Mọi thẻ"
description: "Tra cứu: tất cả các thẻ theo thứ tự xuất hiện, mỗi thẻ dùng để làm gì, cần có gì, và bài hướng dẫn giải thích nó."
sourceHash: "befda6fa3c38"
---
Các thẻ được bật và tắt bằng `Customize`, bên dưới danh sách thẻ. Bốn thẻ luôn được bật. Một thẻ đang chứa bản ghi vẫn hiển thị ngay cả khi đã bỏ đánh dấu. Xem [Chọn các thẻ của bạn](/start/tabs/).

| Thẻ | Ghi nhận | Ảnh hưởng đến tài khoản | Cần có | Hướng dẫn |
|---|---|---|---|---|
| `Summary` | – | – | Luôn bật | [Thẻ Tổng hợp](/reports/summary/) |
| `Bank and Cash Accounts` | Tài khoản ngân hàng, quỹ tiền mặt, thẻ | – | | [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/) |
| `Receipts` | Tiền nhận được | Có | `Bank and Cash Accounts` | [Phiếu thu và phiếu chi](/banking/receipts-and-payments/) |
| `Payments` | Tiền chi ra | Có | `Bank and Cash Accounts` | [Phiếu thu và phiếu chi](/banking/receipts-and-payments/) |
| `Inter Account Transfers` | Tiền chuyển giữa các tài khoản của bạn | Có | `Bank and Cash Accounts` | [Chuyển tiền giữa các tài khoản](/banking/transfers/) |
| `Bank Reconciliations` | Số dư sao kê dùng để đối chiếu | Không | `Bank and Cash Accounts` | [Đối chiếu ngân hàng](/banking/reconciliation/) |
| `Expense Claims` | Chi phí do một người tự bỏ tiền túi trả | Có | | [Chi phí xin thanh toán](/purchases/expense-claims/) |
| `Customers` | Những người bạn bán chịu | – | | [Khách hàng](/sales/customers/) |
| `Sales Quotes` | Chào giá gửi khách hàng | Không | `Customers` | [Báo giá và đơn đặt hàng](/sales/quotes-and-orders/) |
| `Sales Orders` | Đơn đặt hàng của khách hàng | Không | `Customers` | [Báo giá và đơn đặt hàng](/sales/quotes-and-orders/) |
| `Sales Invoices` | Hóa đơn gửi khách hàng | Có | `Customers` | [Hóa đơn bán hàng](/sales/sales-invoices/) |
| `Credit Notes` | Các khoản giảm nợ cho khách hàng | Có | `Sales Invoices` | [Giấy báo có và hoàn tiền](/sales/credit-notes/) |
| `Late Payment Fees` | Phí tính trên hóa đơn quá hạn | Có | `Sales Invoices` | [Phí thanh toán chậm và chiết khấu](/sales/late-fees-and-discounts/) |
| `Delivery Notes` | Hàng hóa đã giao cho khách hàng | Không | `Customers` | [Phiếu giao hàng](/sales/delivery-notes/) |
| `Billable Time` | Số giờ sẽ lập hóa đơn | Có | `Sales Invoices` | [Thời gian tính phí và chi phí chi hộ](/sales/billable-time/) |
| `Withholding Tax Receipts` | Chứng từ khấu trừ thuế từ khách hàng | Có | `Sales Invoices` | [Thuế khấu trừ tại nguồn](/tax/withholding-tax/) |
| `Suppliers` | Những người bạn mua chịu | – | | [Nhà cung cấp](/purchases/suppliers/) |
| `Purchase Quotes` | Chào giá từ nhà cung cấp | Không | `Suppliers` | [Đơn đặt hàng và phiếu biên nhận](/purchases/purchase-orders/) |
| `Purchase Orders` | Đơn đặt hàng bạn gửi nhà cung cấp | Không | `Suppliers` | [Đơn đặt hàng và phiếu biên nhận](/purchases/purchase-orders/) |
| `Purchase Invoices` | Hóa đơn từ nhà cung cấp | Có | `Suppliers` | [Hóa đơn mua hàng](/purchases/purchase-invoices/) |
| `Debit Notes` | Các khoản giảm số tiền bạn nợ | Có | `Purchase Invoices` | [Phiếu ghi nợ](/purchases/debit-notes/) |
| `Goods Receipts` | Hàng hóa đã về | Không | `Suppliers` | [Đơn đặt hàng và phiếu biên nhận](/purchases/purchase-orders/) |
| `Inventory Items` | Hàng hóa bạn lưu kho | – | | [Hàng tồn kho: những điều cơ bản](/inventory/basics/) |
| `Inventory Transfers` | Hàng tồn kho chuyển giữa các vị trí kho | Không | `Inventory Items` | [Vị trí kho, chuyển kho và ghi giảm](/inventory/locations-and-write-offs/) |
| `Inventory Write-offs` | Hàng tồn kho bị mất hoặc đã dùng | Có | `Inventory Items` | [Vị trí kho, chuyển kho và ghi giảm](/inventory/locations-and-write-offs/) |
| `Production Orders` | Hàng hóa được sản xuất | Có | `Inventory Items` | [Bộ tồn kho và lệnh sản xuất](/inventory/kits-and-production/) |
| `Projects` | Các công việc cần đo lường lợi nhuận | – | | [Bộ phận và dự án](/accountants/divisions-and-projects/) |
| `Employees` | Những người bạn trả lương | – | | [Nhân viên](/payroll/employees/) |
| `Payslips` | Tiền lương của một kỳ | Có | `Employees` | [Phiếu trả lương](/payroll/payslips/) |
| `Investments` | Chứng khoán đang nắm giữ | – | | [Đầu tư](/assets/investments/) |
| `Fixed Assets` | Thiết bị, xe cộ, nhà cửa | – | | [Tài sản cố định](/assets/fixed-assets/) |
| `Depreciation Entries` | Khấu hao đã trích | Có | `Fixed Assets` | [Tài sản cố định](/assets/fixed-assets/) |
| `Intangible Assets` | Phần mềm, giấy phép, lợi thế thương mại | – | | [Tài sản vô hình](/assets/intangible-assets/) |
| `Amortization Entries` | Khấu hao tài sản vô hình đã trích | Có | `Intangible Assets` | [Tài sản vô hình](/assets/intangible-assets/) |
| `Capital Accounts` | Phần vốn của các chủ sở hữu | – | | [Tài khoản vốn](/assets/capital-accounts/) |
| `Special Accounts` | Các khoản vay, tiền cọc và những khoản tương tự | – | | [Tài khoản đặc biệt](/assets/special-accounts/) |
| `Journal Entries` | Các khoản ghi Nợ và ghi Có nhập thủ công | Có | Luôn bật | [Bút toán nhật ký](/accountants/journal-entries/) |
| `Folders` | Nơi đính kèm những tệp không thuộc về một giao dịch cụ thể nào | Không | | [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/) |
| `Reports` | Các báo cáo đã lưu | – | Luôn bật | [Tất cả báo cáo](/reports/all-reports/) |
| `Settings` | Thiết lập | – | Luôn bật | [Mọi thiết lập](/reference/settings/) |

Cột “Ảnh hưởng đến tài khoản” cho biết các bản ghi trên thẻ đó có làm thay đổi số dư trên báo cáo tài chính của bạn hay không. Những thẻ đánh dấu “–” chứa các bản ghi danh mục (khách hàng, mặt hàng, tài sản) hoặc các màn hình, chứ không chứa giao dịch.

## Khi thẻ bạn tìm không phải là một thẻ

Một số thứ mọi người hay tìm ở dạng thẻ thực ra là thiết lập hoặc tài khoản:

| Bạn tìm | Thực ra là |
|---|---|
| Chi phí có thể lập hoá đơn | Một tài khoản, được bật tại `Settings` → `Billable Expenses` |
| Mục ngoài giá trị tồn kho, bộ tồn kho | `Settings` |
| Giao dịch định kỳ | `Settings` → `Recurring Transactions` |
| Mã thuế, tiền tệ, sơ đồ tài khoản | `Settings` |
| Quy tắc ngân hàng | `Settings` → `Bank Rules` |
| Người dùng | Thanh trên cùng, trên phiên bản máy chủ và phiên bản đám mây |
