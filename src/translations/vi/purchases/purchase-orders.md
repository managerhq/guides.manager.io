---
title: "Báo giá mua hàng, đơn đặt hàng và phiếu biên nhận"
navTitle: "Đơn đặt hàng và phiếu biên nhận"
description: "Hỏi giá nhà cung cấp, đặt hàng và ghi nhận hàng về tách riêng với hóa đơn."
sourceHash: "5aa6aea78fda"
---
Ba loại chứng từ này xoay quanh hóa đơn mua hàng. Không chứng từ nào trong số đó ảnh hưởng đến các tài khoản của bạn.

| Chứng từ | Nội dung | Ảnh hưởng đến tài khoản | Ảnh hưởng đến số lượng tồn kho |
|---|---|---|---|
| Báo giá mua hàng | “Thứ này giá bao nhiêu?” hoặc “Đây là mức nhà cung cấp chào” | Không | Không |
| Đơn đặt hàng | “Chúng tôi đặt mua thứ này” | Không | `Qty on order` |
| Hóa đơn mua hàng | “Chúng tôi nợ nhà cung cấp” | Có | Có |
| Phiếu biên nhận | “Hàng đã về” | Không | Có |

Chỉ dùng những gì bạn cần. Một doanh nghiệp mua hàng trả tiền ngay tại quầy thì không cần chứng từ nào trong số này.

## Chuỗi chứng từ

Mỗi chứng từ có thể được sao chép sang chứng từ kế tiếp bằng `Copy to`:

1. Báo giá mua hàng → `New Purchase Order`
2. Đơn đặt hàng → `New Goods Receipt` khi hàng về
3. Đơn đặt hàng → `New Purchase Invoice` khi hóa đơn về

Chứng từ mới được liên kết với chứng từ gốc của nó.

`Copy to` cũng nối từ bán hàng sang mua hàng. Nếu bạn chỉ mua hàng sau khi khách đã đặt, hãy mở báo giá bán hàng, đơn đặt hàng bán hoặc hóa đơn bán hàng rồi dùng `Copy to` → `New Purchase Order`. Các dòng được chuyển sang và bạn chọn nhà cung cấp. Khi các dòng đến từ nhiều nhà cung cấp, hãy sao chép một lần cho mỗi nhà cung cấp và xóa những dòng không liên quan.

## Báo giá mua hàng

Bật `Purchase Quotes`. Dùng chúng để ghi lại các chào giá của nhà cung cấp, hoặc để gửi yêu cầu báo giá.

Đánh dấu `Request for quotation` để tạo một chứng từ liệt kê những gì bạn cần mà không có giá, dùng để gửi cho nhà cung cấp.

Khi nhà cung cấp trả lời, bạn có thể sửa yêu cầu, bỏ đánh dấu `Request for quotation` và điền giá của họ, hoặc để nguyên yêu cầu và nhập chào giá của họ thành một báo giá mua hàng thứ hai. Cách thứ hai giữ lại được cả hai chứng từ.

| Tình trạng | Khi nào |
|---|---|
| `Active` | Đang mở |
| `Accepted` | Đã có đơn đặt hàng hoặc hóa đơn mua hàng được tạo từ báo giá này |
| `Cancelled` | Bạn đã đánh dấu `Cancelled` |

## Đơn đặt hàng

Bật `Purchase Orders`. Bấm `New Purchase Order`, nhập nhà cung cấp và các dòng, rồi gửi cho nhà cung cấp bằng `Email`, `PDF` hoặc `Print`.

| Cột | Ý nghĩa |
|---|---|
| `Order Amount` | Giá trị của đơn đặt hàng |
| `Invoice Amount` | Tổng các hóa đơn mua hàng được liên kết với đơn |
| `Invoice Status` | `Uninvoiced`, `Partially Invoiced` hoặc `Invoiced` |
| `Qty on order` | Với mặt hàng tồn kho: số lượng chưa được xuất hóa đơn và cũng chưa nhận |
| `Status` | `Pending`, `Completed` hoặc `Cancelled` |

Một đơn đặt hàng cho các mặt hàng tồn kho làm tăng `Qty on order` của những mặt hàng đó, nhờ vậy bạn biết hàng đang về và không đặt lại do nhầm lẫn.

`Status` cho bạn biết đơn đặt hàng có còn cần chú ý hay không:

- `Pending` khi còn mặt hàng tồn kho nào trên đơn chưa được xuất hóa đơn và cũng chưa nhận.
- `Completed` khi mọi mặt hàng tồn kho trên đơn đã được xuất hóa đơn hoặc đã nhận, tùy việc nào đến trước.
- `Cancelled` nếu bạn đã đánh dấu `Cancelled`.

Chỉ cần một trong hai là đủ, vì từ lúc đó Manager theo dõi hàng theo nhà cung cấp, không theo đơn đặt hàng. Hàng đã được xuất hóa đơn nhưng chưa nhận hiển thị trong `Qty to receive`. Hàng đã nhận nhưng chưa được xuất hóa đơn hiển thị trong `Qty awaiting invoice`. Cả hai đều là cột trên các thẻ `Suppliers` và `Inventory Items`. Vì vậy một đơn đặt hàng `Completed` vẫn có thể còn hàng hoặc hóa đơn chưa đến, và đó là nơi để tìm chúng. Về lý do đằng sau điều này, xem [Vì sao lại vận hành như vậy](/inventory/quantities/#why-it-works-this-way).

Một đơn đặt hàng không có mặt hàng tồn kho là `Completed` khi các hóa đơn liên kết với nó cộng lại bằng `Order Amount`. Nếu một đơn đặt hàng có cả mặt hàng tồn kho lẫn các dòng khác, `Status` chỉ đi theo các mặt hàng tồn kho, nên hãy kiểm tra cả `Invoice Status`.

Các dòng của đơn đặt hàng có thể gắn với một `Project`. Thẻ [Dự án](/accountants/divisions-and-projects/) hiển thị các đơn đặt hàng chưa có hóa đơn như những chi phí đã cam kết.

Đánh dấu `Cancelled` trên đơn đặt hàng sẽ không được thực hiện.

## Phiếu biên nhận

Phiếu biên nhận ghi nhận rằng hàng đã thực sự về đến nơi. Nó có số lượng nhưng không có giá.

### Tôi có cần phiếu biên nhận không?

| Tình huống của bạn | Có dùng phiếu biên nhận không? |
|---|---|
| Bạn không giữ hàng tồn kho | Không |
| Hàng và hóa đơn về cùng lúc, hoặc gần như cùng lúc | Không. Đánh dấu `Also acts as goods receipt` trên hóa đơn mua hàng |
| Hàng về trước hoặc sau hóa đơn, và bạn cần biết những gì chưa về | Có |
| Bạn có nhiều vị trí tồn kho và cần ghi nhận hàng được đưa vào đâu | Có |

::: warning Nếu bạn mua mặt hàng tồn kho, hãy chọn một trong hai cách
Một hóa đơn mua hàng cho mặt hàng tồn kho làm cho hàng thuộc về bạn trong Manager nhưng chưa đưa hàng lên kệ của bạn. Hàng nằm chờ trong `Qty to receive` cho đến khi một phiếu biên nhận được nhập, hoặc hóa đơn được đánh dấu `Also acts as goods receipt`.

Nếu bạn không muốn dùng phiếu biên nhận, hãy đánh dấu `Also acts as goods receipt` trong `Form Defaults` của hóa đơn mua hàng.
:::

### Tạo phiếu biên nhận

Bật `Goods Receipts`. Sao chép từ đơn đặt hàng hoặc hóa đơn mua hàng, hoặc bấm `New Goods Receipt`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày hàng về |
| `Reference` | Số của bạn, hoặc số phiếu giao hàng của nhà cung cấp |
| `From` | Nhà cung cấp |
| `To` | Vị trí tồn kho nơi hàng được đưa vào |
| Liên kết đến đơn hàng và hóa đơn | Đơn đặt hàng và hóa đơn mua hàng |
| Các dòng | `Item`, `Qty` |

Phiếu này làm tăng `Qty on hand`. Nếu nhà cung cấp đã xuất hóa đơn cho số hàng đó, phiếu làm giảm `Qty to receive`. Nếu chưa, phiếu làm tăng `Qty awaiting invoice`, và số này giảm trở lại khi bạn nhập hóa đơn mua hàng. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

## Giao thiếu hàng

Nhà cung cấp gửi 80 trong số 100 đơn vị đã đặt.

1. Lập phiếu biên nhận cho 80. `Qty on hand` tăng thêm 80, và `Qty awaiting invoice` hiện 80 cho đến khi hóa đơn được nhập.
2. Nếu họ xuất hóa đơn cho cả 100, `Qty to receive` hiện 20 cho đến khi phần còn lại về.
3. Nếu họ chỉ xuất hóa đơn cho 80, đơn đặt hàng hiện `Partially Invoiced` và `Qty on order` hiện 20.
