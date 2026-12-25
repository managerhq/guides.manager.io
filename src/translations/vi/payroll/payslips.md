---
title: "Phiếu trả lương"
description: "Thiết lập các khoản mục lương, tạo phiếu trả lương, trả lương cho nhân viên và nộp những khoản bạn đã khấu trừ. Kèm một ví dụ minh họa."
sourceHash: "594e5123bd7a"
---
Phiếu trả lương cho biết một nhân viên đã kiếm được bao nhiêu trong một kỳ trả lương, đã bị trừ những gì, và họ thực nhận bao nhiêu. Trong sổ sách của bạn, nó ghi nhận chi phí tiền lương và khoản bạn nợ nhân viên, cơ quan thuế và các bên khác.

Phiếu trả lương không làm tiền dịch chuyển. Trả lương cho nhân viên là một bước riêng.

::: note Manager không tính thuế
Manager không biết biểu thuế thu nhập hay tỷ lệ đóng bảo hiểm xã hội của nước bạn. Bạn tự tính các khoản khấu trừ, hoặc dùng công cụ tính của cơ quan thuế, rồi nhập số tiền. Hãy xem `Extensions` trên thanh trên cùng: một số nước có tiện ích bổ sung về tiền lương.
:::

## 1. Thiết lập các khoản mục lương

Các khoản mục lương là các thành phần cơ bản: các loại thu nhập, khấu trừ và đóng góp xuất hiện trên phiếu trả lương của bạn. Hãy thiết lập chúng một lần tại `Settings` → `Payslip Items`.

| Loại | Đó là gì | Ví dụ | Bạn chọn |
|---|---|---|---|
| Thu nhập | Những gì nhân viên kiếm được | Lương tháng, lương theo giờ, làm thêm giờ, tiền thưởng, hoa hồng | Một tài khoản chi phí, chẳng hạn “Tiền lương” |
| Các khoản khấu trừ | Bị trừ vào lương của nhân viên | Thuế thu nhập khấu trừ tại nguồn, phần đóng góp hưu trí của nhân viên, trả nợ vay | Thường là một tài khoản nợ phải trả, chẳng hạn “Thuế tiền lương phải nộp” |
| Đóng góp | Do bạn trả thêm ngoài lương của nhân viên | Phần đóng góp hưu trí của doanh nghiệp, bảo hiểm xã hội do doanh nghiệp đóng | Một tài khoản chi phí và một tài khoản nợ phải trả |

Trước tiên hãy tạo các tài khoản trong [sơ đồ tài khoản](/accountants/chart-of-accounts/) của bạn. Những tài khoản điển hình:

- Chi phí: “Lương và tiền công”, “Đóng góp hưu trí của doanh nghiệp”
- Nợ phải trả: “Thuế tiền lương phải nộp”, “Quỹ hưu trí phải nộp”

Một khoản mục không có tài khoản sẽ đưa số tiền của nó vào `Suspense`.

Vài điều hữu ích khi bạn quyết định các khoản mục và tài khoản:

- **Khoản mục là thứ nhân viên nhìn thấy. Tài khoản là thứ bạn nhìn thấy.** Nhiều khoản mục có thể dùng chung một tài khoản. “Lương cơ bản”, “Lương nghỉ phép” và “Làm thêm giờ” đều có thể ghi vào “Lương và tiền công”, hoặc mỗi khoản vào một tài khoản riêng nếu bạn muốn tách chúng trên báo cáo thu nhập. Hãy kiểm tra xem cơ quan thuế của bạn có yêu cầu báo cáo riêng một số loại tiền lương hay không.
- **Chọn tài khoản cho một khoản khấu trừ bằng cách hỏi ai là người nhận tiền.** Thuế nộp cho cơ quan thuế và đoàn phí nộp cho công đoàn, nên đó là các tài khoản nợ phải trả. Một khoản khấu trừ mà chính doanh nghiệp giữ lại, chẳng hạn khoản trả nợ vay của nhân viên, thì ghi vào tài khoản tài sản đang theo dõi khoản vay đó. Xem [Tạm ứng và cho nhân viên vay](/payroll/employees/#advances-and-loans-to-staff).
- **Một khoản đóng góp vừa là chi phí vừa là khoản nợ.** Bạn trả nó thêm ngoài lương của nhân viên, nên nó là chi phí. Bạn chưa nộp nó đi, nên nó cũng là nợ phải trả. Đó là lý do một khoản mục đóng góp có hai tài khoản. Phần đóng góp hưu trí của doanh nghiệp và của nhân viên có thể dùng chung một tài khoản nợ phải trả, vì cả hai đều nộp vào cùng một quỹ.
- **Khoản mục cũ.** Đánh dấu `Inactive` trên khoản mục bạn không còn dùng. Nó vẫn nằm trên các phiếu trả lương trước đây.

## 2. Tạo một phiếu trả lương

Bật thẻ `Payslips` bằng `Customize`. Bấm `New Payslip`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày trả lương, hoặc ngày cuối cùng của kỳ trả lương |
| `Reference` | Không bắt buộc |
| `Employee` | Phiếu trả lương này dành cho ai |
| `Description` | Ví dụ “Lương tháng 3” |
| Các dòng `Earnings` | `Item`, `Description` không bắt buộc, `Units` và đơn giá (ví dụ số giờ × mức lương giờ; với lương tháng, 1 × số tiền) |
| Các dòng `Deductions` | `Item`, `Amount` |
| Các dòng `Contributions` | `Item`, `Amount` |
| `Show totals for the period` | In các số tổng lũy kế từ đầu năm trên phiếu trả lương. Nhập ngày bắt đầu tính các số tổng |

Bấm `Create`. Phiếu trả lương hiển thị `Gross pay`, `Deduction`, `Net pay` và `Contribution`.

- **Tổng thu nhập** = tổng các khoản thu nhập
- **Tiền thực trả** = tổng thu nhập − các khoản khấu trừ. Đây là số tiền nhân viên nhận được.
- **Các khoản đóng góp** không làm thay đổi tiền thực trả.

## 3. Ví dụ minh họa

Maria có lương 3,000 mỗi tháng. Bạn khấu trừ 450 thuế thu nhập và 150 cho quỹ hưu trí của cô ấy. Ngoài ra bạn đóng góp thêm 240 vào quỹ hưu trí của cô ấy.

| | Số tiền |
|---|--:|
| Thu nhập: Lương tháng | 3,000.00 |
| Khấu trừ: Thuế thu nhập | 450.00 |
| Khấu trừ: Hưu trí (nhân viên) | 150.00 |
| **Tiền thực trả** | **2,400.00** |
| Đóng góp: Hưu trí (doanh nghiệp) | 240.00 |

Tác động của phiếu trả lương đến các tài khoản của bạn:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Lương và tiền công | 3,000.00 | |
| Đóng góp hưu trí của doanh nghiệp | 240.00 | |
| Thuế tiền lương phải nộp | | 450.00 |
| Quỹ hưu trí phải nộp | | 390.00 |
| Tài khoản thanh toán nhân viên (Maria) | | 2,400.00 |

Chi phí tiền lương của bạn trong tháng là 3,240. Bạn nợ Maria 2,400, cơ quan thuế 450 và quỹ hưu trí 390.

## 4. Trả lương cho nhân viên

Có ba cách để bắt đầu lập phiếu chi. Tất cả đều dẫn đến cùng một bút toán.

| Tình huống | Làm như sau |
|---|---|
| Một phiếu trả lương cho một nhân viên | Mở phiếu trả lương và bấm `Copy to` → `New Payment`. Dòng được điền sẵn `Employee clearing account`, nhân viên và tiền thực trả. Chọn tài khoản ngân hàng trong `Paid from` |
| Tất cả mọi người cùng lúc, vào ngày trả lương | Trên thẻ `Employees`, mở `Amount to pay` và bấm `New Payment`. Phiếu chi có một dòng cho mỗi nhân viên bạn đang nợ, kèm số tiền nợ. Trong `Payee`, nhập nội dung như “Trả lương” |
| Bằng tay | `Payments` → `New Payment`. `Paid from`: tài khoản ngân hàng của bạn. Dòng: `Account` `Employee clearing account`, rồi đến nhân viên. Số tiền: khoản bạn đang trả |

Nếu bạn nợ một nhân viên nhiều hơn một phiếu trả lương, hoặc nợ cả các khoản chi phí xin thanh toán, hãy trả toàn bộ số dư của họ trên một dòng. Bấm vào số dư trên thẻ `Employees` để xem nó gồm những gì.

Việc ghi nhận một phiếu chi không gửi đi đồng tiền nào. Bạn còn phải thực hiện chuyển khoản ngân hàng, viết séc hoặc bỏ tiền vào phong bì lương.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản thanh toán nhân viên (Maria) | 2,400.00 | |
| Tiền mặt và các khoản tương đương tiền | | 2,400.00 |

Số dư của Maria trở về không.

::: warning Đừng ghi nhận tiền lương đã trả là chi phí
Chi phí đã được phiếu trả lương ghi nhận. Nếu phiếu chi cũng ghi vào “Tiền lương”, chi phí tiền lương của bạn bị tính gấp đôi và `Employee clearing account` cứ tăng mãi. Các khoản chi trả cho nhân viên phải ghi vào `Employee clearing account`.
:::

## 5. Nộp các khoản đã khấu trừ

Khi bạn nộp tiền cho cơ quan thuế, hãy ghi nhận một phiếu chi vào “Thuế tiền lương phải nộp”. Khi bạn nộp tiền cho quỹ hưu trí, hãy ghi nhận một phiếu chi vào “Quỹ hưu trí phải nộp”. Các tài khoản đó phải trở về không sau mỗi lần nộp.

## Phiếu trả lương lặp lại

Với nhân viên hưởng lương tháng có phiếu trả lương giống nhau mỗi tháng, hãy thiết lập một phiếu trả lương định kỳ tại `Settings` → `Recurring Transactions`. Xem [Giao dịch định kỳ](/customize/recurring-transactions/).

## Gửi phiếu trả lương

Từ màn hình xem của một phiếu trả lương, hãy dùng `Print`, `PDF` hoặc `Email`. Để in cả một đợt trả lương cùng lúc, hãy dùng `Batch View` trên thẻ `Payslips`.

## Dự án và bộ phận

Các dòng thu nhập có thể mang `Project` và `Division`, nhờ đó chi phí tiền lương có thể được tính cho một công việc hoặc một bộ phận.

## Các câu hỏi thường gặp

**Một nhân viên được trả sai số tiền.** Hãy sửa phiếu trả lương. Số dư của họ thể hiện phần chênh lệch, và bạn thanh toán phần đó ở lần trả kế tiếp.

**Lương nghỉ phép, lương nghỉ ốm, phụ cấp.** Hãy tạo một khoản mục thu nhập cho mỗi loại mà bạn muốn thấy riêng trên phiếu trả lương và trong `Payslip Summary`.

**Phúc lợi chịu thuế nhưng không trả bằng tiền.** Hãy thêm chúng như một khoản mục thu nhập và trừ đi cùng số tiền bằng một khoản mục khấu trừ, để tiền thực trả không đổi trong khi các số tổng tính thuế vẫn đúng.

**Nhà thầu.** Một nhà thầu xuất hóa đơn cho bạn là nhà cung cấp, không phải nhân viên.
