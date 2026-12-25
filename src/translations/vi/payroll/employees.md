---
title: "Nhân viên"
description: "Thêm những người bạn trả lương, và hiểu số dư mà Manager theo dõi cho từng người."
sourceHash: "8b2e4ff1237c"
---
Thẻ `Employees` chứa những người trong bảng lương của bạn. Với mỗi người, Manager theo dõi một số dư lũy kế: doanh nghiệp đang nợ họ bao nhiêu, hoặc họ đang nợ doanh nghiệp bao nhiêu.

Bật thẻ `Employees` bằng `Customize`.

## Bạn có cần thẻ này không?

::: note Ai được coi là nhân viên
Điều này do pháp luật sở tại quyết định. Một người được trả tiền đều đặn vẫn có thể là thành viên góp vốn hoặc chủ doanh nghiệp tư nhân, mà khoản tiền họ nhận là [rút vốn](/assets/capital-accounts/), hoặc là nhà thầu phụ, tức là một [nhà cung cấp](/purchases/suppliers/). Hãy nhập một người làm nhân viên khi khoản bạn trả cho họ là tiền lương.
:::

Nếu một dịch vụ tính lương hoặc kế toán viên của bạn tính lương và lưu hồ sơ của từng người, có thể bạn hoàn toàn không cần đến `Employees` hay `Payslips`. Thay vào đó, hãy ghi nhận mỗi đợt trả lương bằng vài khoản tổng, dựa trên số liệu mà dịch vụ đó cung cấp: tiền lương đã trả, cùng với thuế và các khoản khác đã nộp. Đây là lựa chọn đơn giản hơn ở những nơi quy định về tiền lương phức tạp hoặc thay đổi thường xuyên.

Hãy dùng các thẻ này khi bạn muốn Manager lập phiếu trả lương và theo dõi số dư cho từng người.

## Thêm một nhân viên

Mở `Employees`, bấm `New Employee`, điền vào biểu mẫu rồi bấm `Create`.

| Trường | Tác dụng |
|---|---|
| `Name` | Được in trên phiếu trả lương |
| `Code` | Không bắt buộc: mã số nhân viên |
| `Address` | Được in trên phiếu trả lương |
| `Email` | Được dùng khi bạn gửi phiếu trả lương qua email |
| `Currency` | Nếu nhân viên được trả lương bằng ngoại tệ |
| `Division` | Nếu bạn dùng bộ phận |
| `Control account` | Nếu bạn đã tạo tài khoản kiểm soát tùy chỉnh cho nhân viên |
| `Inactive` | Ẩn người đã nghỉ việc. Lịch sử của họ vẫn được giữ lại. Bỏ đánh dấu nếu họ quay lại |

Nếu vào ngày bạn bắt đầu dùng Manager, bạn đang nợ lương một nhân viên, hoặc họ đang nợ bạn tiền, hãy nhập khoản đó tại `Settings` → `Starting Balances` → `Employees`. Xem [Số dư đầu kỳ](/accountants/starting-balances/).

## Số dư của nhân viên

Số dư của mỗi nhân viên nằm trong một tài khoản tên là `Employee clearing account`, tài khoản này xuất hiện trên bảng cân đối kế toán của bạn trong phần nợ phải trả.

| Điều xảy ra | Ảnh hưởng đến số dư |
|---|---|
| Bạn lập một phiếu trả lương | Tăng thêm bằng tiền thực trả: bạn nợ họ |
| Bạn trả lương cho họ | Giảm xuống |
| Họ xin thanh toán các chi phí đã tự bỏ tiền ra trả | Tăng lên |
| Bạn tạm ứng cho họ | Giảm xuống, có thể xuống dưới không: họ nợ bạn |

Danh sách hiển thị số dư và một trạng thái:

| `Status` | Ý nghĩa |
|---|---|
| `Paid` | Số dư bằng không |
| `Unpaid` | Bạn đang nợ nhân viên |
| `Paid in advance` | Nhân viên đang nợ bạn, hoặc đã được trả trước khi có phiếu trả lương |

Bấm vào một số dư để xem các phiếu trả lương và phiếu chi tạo nên nó.

Nút `Amount to pay` liệt kê mọi nhân viên mà bạn đang nợ tiền, rất tiện vào ngày trả lương.

## Quy trình thông thường

1. **Tạo một phiếu trả lương** cho mỗi nhân viên cho kỳ trả lương. Việc này ghi nhận chi phí tiền lương và khoản bạn nợ. Xem [Phiếu trả lương](/payroll/payslips/).
2. **Trả lương** cho từng nhân viên. Ghi nhận một phiếu chi với `Employee clearing account` và nhân viên đó trên dòng.
3. **Nộp cho cơ quan thuế** và các quỹ hưu trí những khoản bạn đã khấu trừ.

## Tạm ứng và cho nhân viên vay

Để tạm ứng, hãy ghi nhận một phiếu chi vào `Employee clearing account` → nhân viên đó. Trạng thái của họ trở thành `Paid in advance`. Phiếu trả lương kế tiếp sẽ làm giảm khoản này.

Với một khoản vay dài hơn, được trả dần trong nhiều tháng, bạn có thể muốn dùng một tài khoản kiểm soát tùy chỉnh riêng cho nhân viên, đặt tên chẳng hạn là “Cho nhân viên vay”, để các khoản cho vay không lẫn với tiền lương còn nợ. Xem [Tài khoản kiểm soát](/accountants/control-accounts/).

Một cách khác là để khoản vay nằm ngoài số dư của nhân viên và trừ các khoản trả nợ vào lương của họ:

1. Tạo một tài khoản tài sản trong sơ đồ tài khoản, chẳng hạn “Cho nhân viên vay”.
2. Khi bạn giao tiền cho vay, hãy ghi nhận một phiếu chi vào tài khoản đó.
3. Tạo một [khoản mục lương](/payroll/payslips/) thuộc loại khấu trừ, chẳng hạn “Trả nợ vay”, với “Cho nhân viên vay” là tài khoản của nó.
4. Thêm khoản khấu trừ này vào mỗi phiếu trả lương cho đến khi khoản vay được trả hết.

Khi đó mỗi phiếu trả lương làm giảm khoản vay và tiền thực trả của nhân viên cùng một số tiền. Một tài khoản thông thường chỉ giữ một số tổng cho toàn bộ nhân viên, nên cách này phù hợp với doanh nghiệp chỉ có vài khoản cho vay cần theo dõi.

## Báo cáo

| Báo cáo | Thể hiện |
|---|---|
| `Employee Summary` | Tổng các phiếu trả lương của từng nhân viên trong một kỳ |
| `Employee Statements (Transactions)` | Mọi phiếu trả lương và phiếu chi của một nhân viên |
| `Payslip Summary` | Tổng của từng khoản mục lương trong một kỳ |
| `Payslip Totals per Item and Employee` | Như trên nhưng chi tiết theo nhân viên |
