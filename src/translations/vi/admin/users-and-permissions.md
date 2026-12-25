---
title: "Người dùng và phân quyền"
description: "Trên phiên bản máy chủ và phiên bản đám mây, hãy cấp cho mỗi người một tài khoản đăng nhập riêng và quyết định họ được xem gì, làm gì."
sourceHash: "51271923cc98"
---
Phiên bản máy tính để bàn có một người dùng duy nhất, người này làm được mọi việc và không cần đăng nhập. Ở đó, thẻ `Users` chỉ cho bạn biết rằng muốn nhiều người cùng truy cập thì cần phiên bản máy chủ hoặc phiên bản đám mây.

Trên **phiên bản máy chủ và phiên bản đám mây**, mỗi người có tên đăng nhập và mật khẩu riêng, và bạn quyết định từng người được xem những gì.

## Hai vai trò

| Vai trò | Có thể |
|---|---|
| `Administrator` | Xem mọi doanh nghiệp. Thêm và gỡ bỏ doanh nghiệp. Thêm, sửa và xóa người dùng |
| `Restricted user` | Chỉ xem các doanh nghiệp bạn giao, và trong mỗi doanh nghiệp chỉ xem những gì bạn cho phép |

Hãy giữ số quản trị viên ở mức ít.

Người dùng có tên đăng nhập “administrator” được tạo sẵn. Người dùng này luôn tồn tại và luôn là quản trị viên. Các quản trị viên khác, do bạn tự thêm, có cùng quyền hạn.

::: warning Quản trị viên thấy mọi doanh nghiệp
Nếu bạn giữ sổ sách của nhiều khách hàng không liên quan đến nhau trên cùng một máy chủ hoặc một tài khoản đám mây, đừng cho nhân viên của khách hàng làm quản trị viên: họ sẽ thấy các khách hàng khác của bạn. Hãy đặt người phụ trách một doanh nghiệp làm `Restricted user`, chỉ giao đúng doanh nghiệp đó và cấp `Full access` cho doanh nghiệp ấy.
:::

## Thêm người dùng

1. Bấm `Users` trên thanh trên cùng.
2. Bấm `New User`.

| Trường | Nhập gì |
|---|---|
| `Name` | Tên của người đó |
| `Email address` | Cần để đặt lại mật khẩu qua email |
| `Username` | Thứ họ gõ để đăng nhập. Nó được lưu bằng chữ thường |
| `Password` | Mật khẩu đầu tiên của họ. Họ có thể đổi mật khẩu |
| `Role` | `Administrator` hoặc `Restricted user` |
| `Businesses` | Với người dùng bị hạn chế: những doanh nghiệp họ được mở |
| `Enforce multi-factor authentication` | Yêu cầu nhập mã từ ứng dụng xác thực khi đăng nhập |

3. Bấm `Create`.

Người dùng bị hạn chế đã được giao một doanh nghiệp thì mở được doanh nghiệp đó, nhưng không thấy gì bên trong cho đến khi bạn thiết lập quyền cho họ.

Một người dùng không nhất thiết phải là một người. Một nhóm cùng chia sẻ công việc có thể dùng chung một tài khoản đăng nhập, nhưng khi đó `History` không thể cho bạn biết ai trong nhóm đã thực hiện thay đổi.

## Thiết lập quyền

Trên màn hình `Users`, bấm vào một doanh nghiệp bên dưới tên người dùng. Hoặc, bên trong doanh nghiệp, vào `Settings` → `User Permissions`.

Chọn `Access type`:

| Loại truy cập | Cho phép |
|---|---|
| `Full access` | Mọi thứ trong doanh nghiệp đó, kể cả `Backup`, `History`, `Rename` và `Customize` |
| `Custom access` | Chỉ những gì bạn đánh dấu |

Với `Custom access`, bạn đánh dấu từng **thẻ**, từng **báo cáo** và từng **cài đặt**. Với mỗi thẻ, bạn chọn một mức:

| Mức | Người dùng có thể |
|---|---|
| `View` | Xem |
| `View, Create` | Xem và thêm |
| `View, Create, Update` | Xem, thêm và sửa |
| `View, Create, Update, Delete` | Mọi việc trên thẻ đó |

Nếu bạn cấp quyền truy cập `Bank and Cash Accounts`, bạn còn có thể giới hạn người dùng trong một số tài khoản nhất định.

### Ai được thiết lập quyền

Quản trị viên, và mọi người dùng bị hạn chế có `Full access` vào doanh nghiệp. Người dùng như vậy quản lý trọn vẹn doanh nghiệp, kể cả quyền của những người dùng khác trong doanh nghiệp đó, tại `Settings` → `User Permissions`: bấm `New User Permissions` rồi gõ chính xác `Username` của người kia. Điều họ không làm được là tạo người dùng hoặc giao doanh nghiệp cho người dùng. Chỉ quản trị viên mới làm được.

Quyền được lưu bên trong doanh nghiệp, gắn với tên đăng nhập. Bạn có thể chuẩn bị quyền trước khi người dùng được giao doanh nghiệp. Chúng có hiệu lực khi quản trị viên giao doanh nghiệp đó.

Người dùng có `Custom access` không mở được `User Permissions`. Nếu một người dùng có quyền truy cập đầy đủ tự đổi quyền truy cập của mình thành `Custom access`, họ không thể tự đổi lại. Phải nhờ đến quản trị viên.

### Ví dụ

| Người | Quyền |
|---|---|
| Nhân viên bán hàng lập hóa đơn | `Customers`: Xem, Tạo, Cập nhật. `Sales Invoices` và `Sales Quotes`: Xem, Tạo, Cập nhật. Ngoài ra không có gì khác |
| Nhân viên kho | `Inventory Items`: Xem. `Delivery Notes`, `Goods Receipts`, `Inventory Transfers`: Xem, Tạo |
| Quản lý sản xuất | `Inventory Items`: Xem. `Production Orders`: Xem, Tạo |
| Nhân viên kiểm soát công nợ, chuyên đôn đốc thu tiền | `Customers` và `Sales Invoices`: Xem. `Receipts`: Xem, Tạo. `Credit Notes` và `Late Payment Fees`: Xem, Tạo, Cập nhật. Báo cáo tuổi nợ phải thu (trên màn hình Manager gọi là “Khoản phải thu dài hạn”). Không có `Summary` |
| Người quản lý hồ sơ nhân sự | Chỉ `Employees` |
| Nhân viên kế toán | Hầu hết các thẻ với Xem, Tạo, Cập nhật, Xóa. Các báo cáo. Không có `Settings` → `Lock Date` |
| Kế toán viên của bạn | `Full access` |
| Chủ doanh nghiệp chỉ muốn xem | `Summary` và các báo cáo: Xem |

`View, Create` không kèm `Update` phù hợp với những bản ghi không nên bị sửa sau khi đã nhập, chẳng hạn phiếu thu: người đó thêm được phiếu nhưng phải nhờ người khác sửa. Những thẻ nhạy cảm, như `Capital Accounts` và `Payslips`, có thể để dành cho các chủ sở hữu.

Người không có quyền truy cập một thẻ thì không nhìn thấy thẻ đó. Người không có quyền truy cập `Summary` và các báo cáo thì không thấy được lợi nhuận của bạn.

## Kiểm tra người dùng thấy gì

Trên màn hình `Users`, nút `Impersonate` đăng nhập bạn vào với tư cách người dùng đó, để bạn thấy chính xác những gì họ thấy. Đăng xuất để quay về tài khoản của chính bạn.

## Đăng nhập

Người dùng truy cập địa chỉ máy chủ hoặc tài khoản đám mây của bạn, nhập tên đăng nhập, bấm `Next`, rồi nhập mật khẩu và bấm `Login`.

### Xác thực đa yếu tố

Khi `Enforce multi-factor authentication` được đánh dấu, ở lần đăng nhập kế tiếp người dùng sẽ thấy một mã QR. Họ quét mã bằng ứng dụng xác thực trên điện thoại. Từ đó trở đi, mỗi lần đăng nhập còn cần thêm mã sáu chữ số từ ứng dụng.

Ít nhất hãy bật tính năng này cho các quản trị viên.

### Mật khẩu

- Người dùng tự đổi mật khẩu của mình bằng cách bấm vào tên mình trên thanh trên cùng.
- Quản trị viên có thể đặt mật khẩu mới cho bất kỳ ai trên màn hình `Users`.
- Trên phiên bản máy chủ, liên kết `Forgot password?` xuất hiện trên màn hình đăng nhập nếu máy chủ đã được thiết lập để gửi email. Xem [Phiên bản máy chủ](/admin/server-edition/).

## Khi có người nghỉ việc

Hãy xóa người dùng của họ trên màn hình `Users`, hoặc đổi mật khẩu của họ. Những gì họ đã nhập vẫn còn nguyên, và `History` vẫn hiển thị tên họ bên cạnh các thay đổi đó.

## Ai đã làm gì

`History`, ở góc trên bên phải của mỗi doanh nghiệp, ghi lại mọi lần tạo, sửa và xóa kèm tên người dùng và thời điểm. Xem [Lịch sử, cập nhật và bảo trì](/admin/history-and-updates/).

## Logo của bạn trên màn hình đăng nhập

Trên màn hình `Users`, nút hình ảnh bên cạnh `New User` cho phép bạn tải lên một logo để hiển thị trên trang đăng nhập. Tệp phải là PNG và nhỏ hơn 1 MB.

Cả bản cài đặt chỉ có một logo đăng nhập. Mọi người dùng của mọi doanh nghiệp đều thấy nó, nên một công ty dịch vụ kế toán lưu trữ dữ liệu cho khách hàng có thể hiển thị logo của chính mình ở đó. Nó không liên quan gì đến logo in trên chứng từ của doanh nghiệp, vốn được thiết lập tại `Settings` → `Business Details`.

## Khách hàng xem hóa đơn của chính họ

Đó là một tính năng khác: cổng thông tin khách hàng. Xem [Khách hàng](/sales/customers/).
