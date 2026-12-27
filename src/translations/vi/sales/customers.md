---
title: "Khách hàng"
description: "Thêm những cá nhân và doanh nghiệp mà bạn bán chịu, xem mỗi khách hàng đang nợ bao nhiêu và gửi bản kê công nợ."
sourceHash: "810b109ce1fd"
---
Trong Manager, khách hàng là người mà bạn gửi hóa đơn và họ thanh toán sau. Bạn không cần tạo hồ sơ khách hàng cho người trả tiền ngay: chỉ cần ghi một [phiếu thu](/banking/receipts-and-payments/) và gõ tên của họ.

Bật thẻ `Customers` bằng `Customize`.

## Thêm khách hàng

Mở `Customers`, bấm `New Customer`, điền biểu mẫu rồi bấm `Create`.

| Trường | Tác dụng |
|---|---|
| `Name` | Tên khách hàng, được in trên các chứng từ |
| `Code` | Không bắt buộc. Khi chọn khách hàng, bạn có thể gõ mã thay cho tên |
| `Credit limit` | Số tiền tối đa bạn chấp nhận cho khách hàng nợ. Manager cho biết hạn mức còn lại bao nhiêu. Manager không ngăn bạn lập hóa đơn vượt hạn mức |
| `Currency` | Hiển thị nếu bạn có ngoại tệ. Khi đó mọi báo giá, đơn đặt hàng, hóa đơn và giấy báo có của khách hàng này đều dùng loại tiền đó |
| `Billing address` | Được điền tự động vào báo giá, đơn đặt hàng, hóa đơn và giấy báo có |
| `Delivery address` | Được điền vào phiếu giao hàng. Hiển thị nếu bạn dùng thẻ `Delivery Notes` |
| `Email` | Được dùng khi bạn gửi chứng từ cho khách hàng qua email |
| `Division` | Hiển thị nếu bạn dùng bộ phận |
| `Control account` | Hiển thị nếu bạn đã tạo tài khoản kiểm soát tùy chỉnh cho khách hàng |
| `Autofill` → `Sales Invoice` → `Due date` | Điều khoản thanh toán bạn áp dụng cho khách hàng này, ví dụ `Net` 30 `Days`. Hóa đơn mới của khách hàng sẽ bắt đầu với điều khoản này |
| `Autofill` → `Billable Time` → `Hourly rate` | Hiển thị nếu bạn dùng thời gian tính phí |
| `Inactive` | Ẩn khách hàng khỏi các danh sách. Lịch sử vẫn được giữ lại |

::: tip Mã dùng để làm gì
`Code` giúp phân biệt hai khách hàng trùng tên. Nó cũng cho phép bạn tạo mỗi phòng ban hoặc chi nhánh của một khách hàng lớn thành một khách hàng riêng, có hóa đơn và số dư riêng.
:::

Với bất kỳ thông tin nào khác bạn muốn lưu về khách hàng, chẳng hạn tuyến giao hàng hay khu vực bán hàng, hãy thêm một [trường tùy chỉnh](/customize/custom-fields/).

Khách hàng mới không nợ gì cả. Nếu một khách hàng đã nợ bạn tiền từ trước khi bạn bắt đầu dùng Manager, hãy nhập các hóa đơn chưa thanh toán của họ: xem [Số dư đầu kỳ](/accountants/starting-balances/).

## Xóa khách hàng

Bạn chỉ xóa được một khách hàng khi chưa có gì tham chiếu đến họ: `Edit`, rồi `Delete`. Khi khách hàng đã có hóa đơn hoặc giao dịch khác, Manager sẽ từ chối và liệt kê những gì đang tham chiếu đến họ. Thay vào đó, hãy đánh dấu `Inactive`. Bỏ dấu này nếu khách hàng quay lại.

## Đọc danh sách

Dùng `Edit columns` để chọn cột. Những cột hữu ích nhất:

| Cột | Ý nghĩa |
|---|---|
| `Accounts receivable` | Số tiền khách hàng đang nợ bạn, tính bằng loại tiền của họ. Bấm vào để xem các giao dịch tạo nên con số đó |
| `Status` | `Paid` khi số dư bằng không, `Unpaid` khi họ nợ bạn, `Overpaid` khi bạn nợ họ |
| `Available credit` | `Credit limit` trừ `Accounts receivable`. Để trống nếu chưa đặt hạn mức |
| `Uninvoiced` | Thời gian tính phí và chi phí chi hộ cho khách hàng mà bạn chưa lập hóa đơn. Bấm vào để lập hóa đơn |
| `Qty to deliver` | Hàng bạn đã lập hóa đơn cho khách hàng nhưng chưa giao |
| `Qty to invoice` | Hàng bạn đã giao cho khách hàng nhưng chưa lập hóa đơn |
| `Withholding tax receivable` | Thuế mà khách hàng đã khấu trừ khi thanh toán và bạn đang chờ chứng từ khấu trừ |
| `Sales Invoices`, `Sales Orders`, `Sales Quotes`, `Credit Notes`, `Delivery Notes`, `Receipts` | Khách hàng có bao nhiêu chứng từ mỗi loại. Bấm vào một con số để xem chúng |

Tổng của cột `Accounts receivable` chính là dòng `Accounts receivable` trên bảng cân đối kế toán của bạn.

## Khách hàng có số dư có

`Overpaid` và `Accounts receivable` âm nghĩa là bạn đang nợ khách hàng. Điều này xảy ra khi:

- họ đặt cọc trước khi bạn lập hóa đơn,
- họ trả hai lần hoặc trả thừa, hoặc
- bạn phát hành giấy báo có sau khi họ đã thanh toán.

Khoản dư này sẽ tự động được trừ vào hóa đơn tiếp theo của họ. Nếu muốn trả lại tiền, xem [Giấy báo có và hoàn tiền](/sales/credit-notes/).

## Bản kê công nợ

Bản kê công nợ là bản tóm tắt bạn gửi cho khách hàng để nhắc họ đang nợ bao nhiêu. Có hai loại, đều nằm trong `Reports`:

| Báo cáo | Hiển thị | Dùng để |
|---|---|---|
| `Customer Statements (Unpaid Invoices)` | Từng hóa đơn chưa thanh toán kèm ngày đến hạn và số còn nợ | Đôn đốc thanh toán |
| `Customer Statements (Transactions)` | Mọi hóa đơn, giấy báo có và khoản thanh toán trong một kỳ, kèm số dư lũy kế | Khi khách hàng muốn đối chiếu sổ sách của họ với của bạn |

Bấm vào báo cáo, rồi `New Report`, chọn khách hàng và ngày, rồi `Create`. Từ bản kê, bạn có thể `Print`, tạo `PDF` hoặc `Email` nó.

Bản kê không ảnh hưởng gì đến sổ sách của bạn. Trên bản kê giao dịch, hóa đơn là bên Nợ (khách hàng nợ nhiều hơn) và khoản thanh toán là bên Có (khách hàng nợ ít đi).

::: note Bán hàng thu tiền ngay không có trên bản kê
Bản kê thể hiện những gì đã đi qua số dư `Accounts receivable` của khách hàng. Một khoản bán hàng chỉ được ghi bằng phiếu thu vào tài khoản thu nhập chưa hề chạm đến số dư đó, nên nó không xuất hiện, kể cả khi bạn đã chọn khách hàng trong `Paid by`.
:::

## Ai nợ bạn, và trễ bao lâu

`Reports` → `Aged Receivables` liệt kê các hóa đơn chưa thanh toán theo mức độ quá hạn. Hãy xem báo cáo này hằng tuần. Xem [Tất cả báo cáo](/reports/all-reports/).

## Cổng thông tin khách hàng

Ở phiên bản máy chủ và phiên bản đám mây, bạn có thể cho khách hàng xem chứng từ của chính họ qua mạng.

### Thiết lập

Vào `Settings` → `Customer Portals`, bấm `New Customer Portal`, chọn khách hàng và đánh dấu những gì họ được xem: báo giá, đơn đặt hàng, hóa đơn bán hàng, giấy báo có, phiếu giao hàng.

### Cấp quyền truy cập cho khách hàng

Không có tên đăng nhập hay mật khẩu. Cổng thông tin là một địa chỉ web chứa một mã định danh ngẫu nhiên dài, và ai có địa chỉ đó đều mở được.

1. Trong `Settings` → `Customer Portals`, bấm `View` ở cổng thông tin.
2. Trường `Customer Portal` hiển thị một liên kết, `Go to Customer Portal`. Sao chép địa chỉ của liên kết.
3. Gửi địa chỉ đó cho khách hàng.

### Khách hàng thấy gì

- Trang `Summary` với tên, địa chỉ thanh toán, địa chỉ giao hàng và email của họ như bạn đang lưu.
- Một danh sách cho mỗi loại chứng từ bạn đã đánh dấu. Danh sách hóa đơn cho biết tổng tiền, số còn nợ của từng hóa đơn và hóa đơn đã được thanh toán hay chưa.
- Mỗi chứng từ đều có thể mở ra và in.

Cổng thông tin chỉ cho xem. Khách hàng không thay đổi được gì, và không thấy phiếu thu, bản kê hay báo cáo. Cổng đọc dữ liệu hiện hành của bạn, nên hóa đơn mới hoặc vừa sửa sẽ hiện ra ở lần xem tiếp theo của họ.

### Những điều cần biết

- Trình duyệt của khách hàng phải kết nối được tới Manager của bạn. Ở phiên bản đám mây thì luôn được. Ở phiên bản máy chủ, máy chủ của bạn phải truy cập được từ internet. Ở phiên bản dành cho máy tính để bàn, liên kết chỉ mở được trên chính máy tính của bạn.
- Để thay đổi những gì khách hàng thấy, hãy chỉnh sửa cổng thông tin rồi đánh dấu hoặc bỏ dấu các loại chứng từ.
- Để đóng cổng thông tin, hãy chỉnh sửa nó và bấm `Delete`. Địa chỉ ngừng hoạt động ngay lập tức.

::: warning Hãy coi liên kết như một chiếc chìa khóa
Bất kỳ ai có được địa chỉ đều thấy cùng những chứng từ đó, kèm giá bán của bạn. Không ai đoán được địa chỉ này, nhưng nó có thể bị chuyển tiếp. Chỉ đánh dấu những loại chứng từ khách hàng cần, và xóa cổng thông tin nếu địa chỉ rơi vào tay người không nên có.
:::

## Nhà cung cấp đồng thời là khách hàng

Hãy tạo họ một lần trên mỗi thẻ. Từ màn hình `View` của khách hàng, `Copy to` → `New Supplier` sẽ sao chép thông tin sang. Hai số dư của họ được theo dõi riêng. Để bù trừ số dư này với số dư kia, xem [Thanh toán cho nhà cung cấp](/purchases/paying-suppliers/).
