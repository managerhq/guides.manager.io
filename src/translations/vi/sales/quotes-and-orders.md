---
title: "Báo giá và đơn đặt hàng"
navTitle: "Báo giá và đơn đặt hàng"
description: "Gửi báo giá, chuyển nó thành đơn đặt hàng rồi thành hóa đơn. Mỗi chứng từ dùng để làm gì và trạng thái của nó có ý nghĩa gì."
sourceHash: "543675053929"
---
Báo giá và đơn đặt hàng đi trước hóa đơn. Cả hai đều không ảnh hưởng đến sổ sách của bạn: chúng ghi nhận ý định, không phải doanh thu.

| Chứng từ | Ý nghĩa | Ảnh hưởng đến tài khoản | Ảnh hưởng đến số lượng tồn kho |
|---|---|---|---|
| Báo giá | “Giá sẽ là thế này” | Không | Không |
| Đơn đặt hàng | “Khách hàng đã đồng ý mua” | Không | Giữ chỗ hàng tồn kho |
| Hóa đơn bán hàng | “Khách hàng nợ chúng ta” | Có | Có |
| Phiếu giao hàng | “Hàng đã được bàn giao” | Không | Có |

Chỉ dùng những chứng từ bạn cần. Nhiều doanh nghiệp lập thẳng hóa đơn.

## Chuỗi chứng từ

Mỗi chứng từ có thể được chuyển thành chứng từ kế tiếp bằng `Copy to` trên màn hình xem của nó. Manager sao chép khách hàng cùng các dòng, và liên kết chứng từ mới với chứng từ cũ.

1. Tạo báo giá. Gửi đi.
2. Khách hàng chấp nhận: mở báo giá, `Copy to` → `New Sales Order`.
3. Bạn sẵn sàng tính tiền: mở đơn đặt hàng, `Copy to` → `New Sales Invoice`.
4. Bạn giao hàng: mở hóa đơn hoặc đơn đặt hàng, `Copy to` → `New Delivery Note`.

Ngày và số tham chiếu không được sao chép, nên mỗi chứng từ có ngày và số riêng. Bạn cũng có thể bỏ qua các bước: báo giá có thể được sao chép thẳng thành hóa đơn.

## Báo giá

Bật `Sales Quotes`. Bấm `New Sales Quote`.

Biểu mẫu giống như hóa đơn, với những điểm khác sau:

| Trường | Ý nghĩa |
|---|---|
| `Valid for` … `Days` | Lời chào giá có hiệu lực trong bao lâu. Sau thời gian đó báo giá hiển thị là đã hết hạn |
| `Cancelled` | Đánh dấu để ghi nhận báo giá bị khách hàng từ chối hoặc do bạn rút lại |
| `Hide total amount` | Dành cho báo giá liệt kê đơn giá mà không có tổng cộng |

Những cách dùng khác ngoài một lời chào giá thông thường:

- **Báo giá cho người chưa phải là khách hàng.** Để trống `Customer` và gõ tên cùng địa chỉ vào `Billing address`. Chúng được in ở vị trí thường lệ. Nếu báo giá dẫn đến giao dịch, lúc đó hãy tạo khách hàng. Chừng nào bạn chưa tạo, tên đó không được mang theo khi bạn sao chép báo giá thành đơn đặt hàng hoặc hóa đơn.
- **Nhiều phương án để lựa chọn.** Liệt kê mỗi phương án trên một dòng riêng và đánh dấu `Hide total amount`, để báo giá không cộng dồn các phương án mà khách hàng chỉ chọn một.
- **Hóa đơn chiếu lệ, bản đề xuất hoặc bảng giá.** Đánh dấu `Custom title` và gõ tên mà chứng từ cần mang.
- **Cập nhật giá cho một đơn hàng lặp lại.** Mở hóa đơn trước đó rồi `Copy to` → `New Sales Quote`.

### Trạng thái báo giá

Manager tự xác định trạng thái. Bạn không đặt nó.

| Trạng thái | Khi nào |
|---|---|
| `Active` | Báo giá đang mở và còn hiệu lực |
| `Accepted` | Đã có đơn đặt hàng hoặc hóa đơn bán hàng được tạo từ báo giá |
| `Expired` | Thời hạn hiệu lực đã qua mà không có đơn đặt hàng hay hóa đơn |
| `Cancelled` | Bạn đã đánh dấu `Cancelled` |

Báo giá chỉ chuyển thành `Accepted` thông qua liên kết với một đơn đặt hàng hoặc hóa đơn. `Copy to` tạo ra liên kết đó. Nếu bạn tự gõ đơn đặt hàng hoặc hóa đơn, hãy chọn báo giá trong trường `Sales Quote` của chứng từ đó.

Các báo giá `Active` và `Expired` là những báo giá đang chờ quyết định. Hãy giữ cho danh sách phản ánh đúng thực tế: khi khách hàng từ chối, hãy đánh dấu `Cancelled` thay vì xóa báo giá, để bạn còn lưu lại những gì mình đã chào.

## Đơn đặt hàng

Bật `Sales Orders`. Bấm `New Sales Order`, hoặc sao chép từ một báo giá.

Đơn đặt hàng ghi nhận rằng khách hàng đã cam kết mua. Nó hữu ích nhất khi có khoảng cách giữa lúc đặt hàng và lúc lập hóa đơn: hàng phải sản xuất hoặc mua về, hoặc giao hàng theo từng đợt.

### Các cột của đơn đặt hàng

| Cột | Ý nghĩa |
|---|---|
| `Order Amount` | Giá trị của đơn đặt hàng |
| `Invoice Amount` | Tổng các hóa đơn được liên kết với đơn |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` hoặc `Invoiced` |
| `Qty reserved` | Với mặt hàng tồn kho: số lượng chưa được lập hóa đơn và cũng chưa giao |
| `Status` | `Pending`, `Completed` hoặc `Cancelled` |

`Status` cho bạn biết đơn đặt hàng có còn cần chú ý hay không:

- `Pending` khi còn mặt hàng tồn kho nào trên đơn chưa được lập hóa đơn và cũng chưa giao.
- `Completed` khi mọi mặt hàng tồn kho trên đơn đã được lập hóa đơn hoặc đã giao, tùy việc nào đến trước.
- `Cancelled` nếu bạn đã đánh dấu `Cancelled`.

Chỉ cần một trong hai là đủ, vì từ lúc đó Manager theo dõi hàng theo khách hàng, không theo đơn đặt hàng. Hàng đã lập hóa đơn nhưng chưa giao hiển thị trong `Qty to deliver`. Hàng đã giao nhưng chưa lập hóa đơn hiển thị trong `Qty to invoice`. Cả hai đều là cột trên các thẻ `Customers` và `Inventory Items`. Vì vậy một đơn đặt hàng `Completed` vẫn có thể còn một lần giao hàng hoặc một hóa đơn chưa đến, và đó là nơi để tìm chúng. Về lý do đằng sau điều này, xem [Vì sao lại vận hành như vậy](/inventory/quantities/#why-it-works-this-way).

Một đơn đặt hàng không có mặt hàng tồn kho là `Completed` khi các hóa đơn liên kết với nó cộng lại bằng `Order Amount`. Nếu một đơn đặt hàng có cả mặt hàng tồn kho lẫn các dòng khác, `Status` chỉ đi theo các mặt hàng tồn kho, nên hãy kiểm tra cả `Invoice Status`.

Trạng thái của đơn đặt hàng không nói gì về việc thanh toán: việc đó được theo dõi trên hóa đơn.

Với đơn đặt hàng sẽ không được thực hiện, hãy đánh dấu `Cancelled`.

### Đơn đặt hàng và hàng tồn kho

Đơn đặt hàng cho mặt hàng tồn kho sẽ giữ chỗ số hàng đó. `Qty reserved` của mặt hàng tăng lên và `Qty available` giảm xuống, nhờ vậy bạn thấy được hàng trên kệ đã được hứa bán. Khi bạn lập hóa đơn hoặc giao hàng theo đơn, phần giữ chỗ được giải phóng, và hàng chuyển sang `Qty to deliver` hoặc `Qty to invoice`. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

### Lập hóa đơn cho một phần đơn đặt hàng

Sao chép đơn đặt hàng thành hóa đơn rồi xóa hoặc giảm bớt những dòng bạn chưa tính tiền. Đơn đặt hàng hiển thị `Partially Invoiced`. Sau này lặp lại cho phần còn lại. Mỗi hóa đơn phải giữ liên kết với đơn đặt hàng: trường `Sales Order` trên hóa đơn.

`Invoice Status` so sánh số tiền, không so sánh từng dòng. Đơn đặt hàng ở trạng thái `Invoiced` khi các hóa đơn liên kết với nó cộng lại ít nhất bằng `Order Amount`. Nếu rốt cuộc bạn lập hóa đơn ít hơn số ghi trên đơn, ví dụ sau khi đổi giá, đơn đặt hàng vẫn ở trạng thái `Partially Invoiced` cho đến khi bạn chỉnh sửa đơn cho khớp. Hóa đơn gõ từ đầu và không liên kết với đơn đặt hàng thì hoàn toàn không được tính.

### Giao hàng theo từng đợt

Sao chép đơn đặt hàng thành phiếu giao hàng cho số hàng bạn giao lúc này. Sau đó sao chép từng phiếu giao hàng thành hóa đơn, hoặc lập hóa đơn cho cả đơn đặt hàng vào cuối cùng. Cho đến lúc đó, những gì bạn đã giao hiển thị trong `Qty to invoice` của khách hàng.

## Mẹo

- Hãy cho báo giá, đơn đặt hàng và hóa đơn dãy số riêng. Bật `Automatic reference` trong `Form Defaults` trên từng thẻ.
- Báo giá bạn muốn sửa lại: `Clone` nó, thay đổi bản sao, rồi đánh dấu `Cancelled` trên bản gốc.
- Báo giá và đơn đặt hàng có thể lặp lại định kỳ. Xem [Giao dịch định kỳ](/customize/recurring-transactions/).
