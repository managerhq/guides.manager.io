---
title: "Phiếu giao hàng"
description: "Ghi nhận hàng rời khỏi cơ sở của bạn tách riêng với việc lập hóa đơn cho số hàng đó."
sourceHash: "e7ca13e9f2eb"
---
Phiếu giao hàng liệt kê hàng hóa đã bàn giao cho khách hàng. Trên phiếu có số lượng và không có giá. Phiếu đi kèm với hàng, và khách hàng ký vào đó.

Trong Manager, phiếu giao hàng chỉ thay đổi số lượng tồn kho. Nó không bao giờ đụng đến các tài khoản của bạn.

## Tôi có cần phiếu giao hàng không?

| Tình huống của bạn | Có dùng phiếu giao hàng không? |
|---|---|
| Bạn bán dịch vụ | Không |
| Hàng xuất đi đúng lúc bạn lập hóa đơn, hoặc gần như vậy | Không. Thay vào đó, hãy đánh dấu `Also acts as delivery note` trên hóa đơn |
| Bạn giao hàng trước hoặc sau khi lập hóa đơn, và cần biết còn phải giao những gì | Có |
| Bạn có nhiều kho và cần ghi nhận hàng xuất từ kho nào | Có |

::: warning Nếu bạn bán mặt hàng tồn kho, hãy chọn một trong hai cách
Trong Manager, hóa đơn cho mặt hàng tồn kho tự nó không lấy hàng ra khỏi kệ của bạn. Nó ghi nhận rằng bạn còn nợ khách hàng số hàng đó (`Qty to deliver`). Hàng rời khỏi `Qty on hand` khi bạn nhập phiếu giao hàng, hoặc khi hóa đơn được đánh dấu `Also acts as delivery note`.

Nếu bạn không làm cách nào trong hai cách này, `Qty on hand` sẽ không bao giờ giảm. Nếu không muốn dùng phiếu giao hàng, hãy đánh dấu `Also acts as delivery note` trong `Form Defaults` của hóa đơn bán hàng để tùy chọn này được bật cho mọi hóa đơn mới.
:::

## Tạo phiếu giao hàng

Bật `Delivery Notes`. Cách thông thường là đi từ hóa đơn hoặc đơn đặt hàng: mở chứng từ đó rồi `Copy to` → `New Delivery Note`.

| Trường | Nhập gì |
|---|---|
| `Delivery date` | Ngày hàng xuất đi |
| `Reference` | Số phiếu giao hàng |
| `From` | Vị trí tồn kho nơi hàng xuất đi |
| `To` | Khách hàng |
| `Order number`, `Invoice number` | Liên kết đến đơn đặt hàng và hóa đơn bán hàng |
| `Delivery address` | Lấy từ hồ sơ khách hàng |
| Các dòng | `Item`, `Description`, `Qty` |

Những điều cần biết về biểu mẫu:

- `Delivery address` chỉ được điền nếu hồ sơ khách hàng có `Delivery address`. Manager không tự lấy địa chỉ thanh toán để thay thế, nên hãy gõ địa chỉ nếu trường này trống.
- Một phiếu giao hàng lấy hàng từ một vị trí tồn kho. Hàng xuất từ hai vị trí thì cần hai phiếu giao hàng.
- Liên kết đến đơn đặt hàng là thứ giúp Manager giải phóng `Qty reserved` của đơn và xác định `Status` của đơn. `Copy to` điền sẵn các liên kết cho bạn. Nếu bạn gõ phiếu giao hàng từ đầu, hãy tự chọn đơn đặt hàng và hóa đơn.
- `Custom title` đổi tên chứng từ, ví dụ thành “Phiếu đóng gói”.
- Hàng khách trả về: nhập một phiếu giao hàng có `Qty` âm đi kèm với [giấy báo có](/sales/credit-notes/), trừ khi giấy báo có đã được đánh dấu `Also acts as delivery note`.

## Tác dụng của phiếu giao hàng

Với mỗi mặt hàng tồn kho trên phiếu:

- `Qty on hand` giảm.
- `Qty to deliver` giảm, nếu khách hàng đã được lập hóa đơn cho số hàng đó.
- `Qty to invoice` tăng, nếu chưa. Số này giảm trở lại khi bạn lập hóa đơn cho họ.

`Qty owned` không thay đổi: quyền sở hữu chuyển sang khách hàng cùng với hóa đơn, không phải cùng với việc giao hàng. Điều này được giải thích kèm một ví dụ để bạn tự thử trong [Các loại số lượng Manager theo dõi](/inventory/quantities/).

## Xem còn phải giao những gì

- Thẻ `Customers`, cột `Qty to deliver`: bấm vào một con số để xem các mặt hàng.
- Thẻ `Inventory Items`, cột `Qty to deliver`: bấm vào một con số để xem các khách hàng.
- Thẻ `Sales Orders`, cột `Qty reserved`: hàng trên các đơn đặt hàng chưa được lập hóa đơn và cũng chưa giao.

## Xem còn phải lập hóa đơn cho những gì

Hàng bạn đã giao trước khi lập hóa đơn rất dễ bị quên. Manager giữ chúng trong tầm mắt:

- Thẻ `Customers`, cột `Qty to invoice`: bấm vào một con số để xem các mặt hàng.
- Thẻ `Inventory Items`, cột `Qty to invoice`: bấm vào một con số để xem các khách hàng.
