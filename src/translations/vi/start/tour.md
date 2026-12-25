---
title: "Làm quen với giao diện"
description: "Các phần của màn hình, và những nút hoạt động giống nhau trên mọi thẻ."
sourceHash: "026399421cb0"
---
Manager trông giống nhau trên mọi màn hình. Một khi đã biết một thẻ hoạt động thế nào, bạn biết hết các thẻ còn lại.

## Màn hình Doanh nghiệp

Đây là màn hình đầu tiên. Nó liệt kê các doanh nghiệp của bạn. Bấm vào một tên để mở doanh nghiệp đó.

Dọc theo phía trên cùng:

| Mục | Dùng để làm gì |
|---|---|
| `Businesses` | Quay lại danh sách doanh nghiệp |
| `Users` | Những người có thể đăng nhập (phiên bản máy chủ và đám mây) |
| `Extensions` | Các tiện ích bổ sung, gồm cả bộ thiết lập thuế riêng cho từng quốc gia |
| `Support` | Nơi nhận trợ giúp |

Thanh trên cùng còn có nút chuyển ngôn ngữ và nút chuyển chế độ tối. Ở phiên bản máy chủ và đám mây, thanh này hiển thị tên của bạn và `Logout`.

## Bên trong một doanh nghiệp

| Phần của màn hình | Chứa gì |
|---|---|
| Trên cùng bên trái | Tên doanh nghiệp, kèm `Rename` |
| Trên cùng bên phải | `Backup`, `History`, `Emails`, và `Attachments` khi bạn đã có tệp đính kèm |
| Bên trái | Các thẻ. Con số bên cạnh một thẻ là số bản ghi thẻ đó chứa |
| Bên dưới các thẻ | `Customize`, dùng để bật và tắt thẻ |
| Bên phải | Thẻ bạn đang làm việc |
| Cuối mọi màn hình | Phiên bản Manager bạn đang chạy, in màu xám |

Có hai biểu tượng nhỏ nằm trên dòng phía trên thẻ bạn đang làm việc:

| Biểu tượng | Tác dụng |
|---|---|
| Ba gạch ngang | Thu các thẻ bên trái thành biểu tượng, để dành thêm chỗ trên màn hình nhỏ. Trỏ chuột vào một biểu tượng để xem tên thẻ. Bấm lại vào ba gạch để hiện lại tên |
| Mặt nạ | Làm mờ các con số trên `Summary` và trong các danh sách, dùng khi có người nhìn thấy màn hình của bạn: một khách hàng tại quầy, một vị khách bên bàn làm việc. Một dải thông báo ghi `Obscure mode is on. Financial figures are concealed.` Trỏ chuột vào một con số để đọc riêng con số đó. Biểu mẫu, màn hình xem và báo cáo không bị làm mờ |

Cả hai lựa chọn này được trình duyệt của bạn ghi nhớ, không lưu trong doanh nghiệp.

## Một thẻ là một danh sách

Bấm vào một thẻ, chẳng hạn `Customers`, và bạn nhận được một danh sách. Mọi danh sách đều hoạt động theo cùng một cách.

| Thành phần điều khiển | Ở đâu | Tác dụng |
|---|---|---|
| `New Customer`, `New Receipt`, … | Trên cùng bên phải, màu xanh dương | Mở một biểu mẫu trống để thêm bản ghi |
| `Search` | Trên cùng bên phải | Ẩn các dòng không chứa nội dung bạn gõ |
| `Edit` | Ở đầu mỗi dòng | Mở biểu mẫu để sửa bản ghi |
| `View` | Ở đầu mỗi dòng | Hiển thị chứng từ hoàn chỉnh, sẵn sàng để in hoặc gửi email |
| Tiêu đề cột | Đầu danh sách | Bấm để sắp xếp |
| Các con số màu xanh dương | Bên trong danh sách | Bấm để xem chúng gồm những gì |
| `Edit columns` | Dưới cùng bên phải | Chọn danh sách hiển thị những cột nào và theo thứ tự nào |
| `Form Defaults` | Dưới cùng bên phải | Đặt các giá trị mà bản ghi mới có sẵn khi bắt đầu |
| `Batch Operations` | Dưới cùng bên phải | Tạo, sửa hoặc xóa nhiều bản ghi cùng lúc |
| `Copy to clipboard` | Dưới cùng bên phải | Sao chép danh sách để bạn dán vào bảng tính |

Bốn mục cuối được trình bày trong [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

## Biểu mẫu tạo hoặc sửa một bản ghi

Biểu mẫu có các trường xếp từ trên xuống dưới và các nút ở dưới cùng.

| Nút | Tác dụng |
|---|---|
| `Create` | Lưu một bản ghi mới |
| `Create & add another` | Lưu bản ghi và mở một biểu mẫu trống cho bản ghi tiếp theo |
| `Update` | Lưu các thay đổi của một bản ghi đã có |
| `Delete` | Xóa bản ghi. Manager sẽ hỏi `Are you sure?` trước |

Những điều cần biết về biểu mẫu:

- **Ô đánh dấu làm hiện thêm trường.** Nhiều tính năng tùy chọn là một ô đánh dấu. Đánh dấu chọn nó và các trường của tính năng đó sẽ xuất hiện. Nếu bạn không tìm thấy một trường được mô tả trong bài hướng dẫn, hãy tìm ô đánh dấu mang tên đó.
- **Các trường chỉ xuất hiện khi dùng được.** `Tax Code` chỉ hiện sau khi bạn đã tạo một mã thuế. `Currency` chỉ hiện sau khi bạn đã thêm một ngoại tệ. `Division` chỉ hiện sau khi bạn đã tạo một bộ phận, tức thứ mà Manager gọi là mục theo dõi.
- **Dòng chi tiết.** Các chứng từ như hóa đơn có các dòng chi tiết. Bấm `Add line` để thêm một dòng nữa.
- **Bạn không thể xóa thứ đang được sử dụng.** Nếu bạn thử xóa một khách hàng đã có hóa đơn, Manager sẽ từ chối và liệt kê các hóa đơn đó.

## Màn hình xem hiển thị chứng từ hoàn chỉnh

Bấm `View` trên một dòng để xem chứng từ đúng như khách hàng của bạn sẽ thấy. Các nút dọc theo phía trên cùng:

| Nút | Tác dụng |
|---|---|
| `Edit` | Quay lại biểu mẫu |
| `Clone` | Bắt đầu một chứng từ mới cùng loại với cùng nội dung |
| `Copy to` | Bắt đầu một chứng từ loại khác từ chứng từ này. Ví dụ, một báo giá trở thành đơn đặt hàng, rồi thành hóa đơn bán hàng |
| `Print` | In chứng từ |
| `PDF` | Tải chứng từ về dưới dạng tệp PDF |
| `Email` | Gửi chứng từ qua email dưới dạng PDF. Nút này hiện ra sau khi bạn thiết lập [email](/customize/email/) |

Manager giữ cho chứng từ đơn giản đúng như những gì bạn đã nhập. Cột nào không có dòng nào dùng đến thì được bỏ đi: một hóa đơn mà các dòng không có `Qty` sẽ được in không có cột số lượng và cột đơn giá.

Bạn có thể đính kèm tệp, chẳng hạn bản quét hóa đơn của nhà cung cấp, vào bất kỳ bản ghi nào từ màn hình xem của nó. Nút `History` nhỏ ở cuối màn hình xem liệt kê mọi thay đổi đã thực hiện trên bản ghi đó. Xem [Lịch sử](/admin/history-and-updates/).

## Các con số màu xanh dương là liên kết

Gần như mọi số tổng trong Manager đều bấm vào được. Trên thẻ `Summary`, bấm vào một số dư để xem các giao dịch trong đó. Trên thẻ `Customers`, bấm vào con số `Accounts receivable` của một khách hàng để xem các hóa đơn và khoản thanh toán của họ. Thao tác này gọi là truy sâu vào chi tiết, và đó là cách nhanh nhất để trả lời câu hỏi “con số này từ đâu ra?”.

## Cài đặt

Thẻ `Settings` là một tập hợp các ô xếp theo thứ tự bảng chữ cái. Những ô bạn đã dùng nằm ở trên cùng. Những ô bạn chưa dùng thì bị làm mờ, nằm dưới một đường kẻ. Một số ô chỉ xuất hiện sau khi bạn bật thẻ mà chúng thuộc về: ví dụ `Inventory Kits` cần thẻ `Inventory Items`. Toàn bộ danh sách có trong [Mọi thiết lập](/reference/settings/).

## Nhận trợ giúp

- Tìm kiếm trong các bài hướng dẫn này bằng ô ở đầu trang này.
- Hỏi trên [diễn đàn](https://forum.manager.io).
