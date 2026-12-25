---
title: "Các vấn đề về hàng tồn kho và cách khắc phục"
navTitle: "Các vấn đề về hàng tồn kho"
description: "Số lượng âm, giá vốn hàng bán bằng không, số dư trong Xóa hàng tồn kho âm, và những số lượng không bao giờ giảm."
sourceHash: "2d39c5898243"
---
Phần lớn các vấn đề về hàng tồn kho bắt nguồn từ một trong ba nguyên nhân: chứng từ được nhập sai thứ tự, ô đánh dấu “cũng đóng vai trò như”, hoặc chi phí đơn vị chưa được cập nhật. Trang này liệt kê các triệu chứng và cách khắc phục cho từng trường hợp.

## SL tồn không bao giờ giảm (hoặc không bao giờ tăng)

**Triệu chứng.** Bạn đã bán hàng nhiều tháng mà `Qty on hand` vẫn không đổi. `Qty to deliver` rất lớn.

**Nguyên nhân.** Các hóa đơn bán hàng của bạn không được đánh dấu `Also acts as delivery note`, và bạn cũng không nhập phiếu giao hàng. Trường hợp tương tự ở phía mua hàng: `Qty to receive` rất lớn vì các hóa đơn mua hàng không được đánh dấu `Also acts as goods receipt`.

**Cách khắc phục.**

1. Cho các hóa đơn về sau, hãy đánh dấu ô này trong `Form Defaults` trên các thẻ `Sales Invoices` và `Purchase Invoices`.
2. Với các hóa đơn đã có, hãy dùng `Batch Update` trên các thẻ đó để đánh dấu ô này cho tất cả cùng một lúc. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).

Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

## Giá vốn hàng bán bằng không, hoặc lợi nhuận có vẻ quá cao

**Triệu chứng.** `Inventory - cost` bằng không hoặc thấp quá mức. `Inventory Profit Margin` cho thấy tỷ suất lợi nhuận gần 100%.

**Nguyên nhân.** Các mặt hàng không có chi phí đơn vị, hoặc chi phí đơn vị chưa được cập nhật.

**Cách khắc phục.** Chạy `Inventory Cost Correction`: `Settings` → `Inventory Unit Costs` → `Inventory Cost Correction`, rồi `Apply Changes`. Xem [Tính giá hàng tồn kho](/inventory/costing/).

## SL hiện có hoặc SL tồn bị âm

**Triệu chứng.** Một số lượng nằm dưới không, hiển thị bằng màu đỏ.

**Nguyên nhân.** Theo sổ sách của bạn, bạn đã bán hoặc giao nhiều hơn số bạn từng mua hoặc nhận. Manager cho phép điều này xảy ra, vì trong thực tế lần bán thường được nhập trước lần mua. Các lý do thường gặp:

| Lý do | Cách khắc phục |
|---|---|
| Lần mua hàng chưa được nhập | Nhập nó |
| Lần mua hàng mang ngày sau lần bán | Sửa lại ngày |
| Lần mua hàng được nhập cho một mặt hàng khác | Sửa lần mua hàng và chọn đúng mặt hàng |
| Một lần bán hàng bị nhập hai lần | Xóa bản trùng |
| Đã có hàng tồn kho trước khi bạn bắt đầu dùng Manager | Nhập số dư đầu kỳ cho mặt hàng |
| Đơn vị tính không khớp: mua theo hộp, bán lẻ từng chiếc | Dùng thống nhất một đơn vị tính, hoặc quy đổi bằng lệnh sản xuất |

Bấm vào số lượng để xem các giao dịch theo thứ tự ngày và tìm ra nơi nó bắt đầu âm.

::: note Bán thu tiền ngay những hàng bạn chưa có
Phiếu thu luôn lấy hàng khỏi kệ ngay lập tức. Nếu bạn nhận tiền cho một thứ đã hết hàng, mặt hàng sẽ bị âm, và không có gì xuất hiện trong `Qty to deliver` để nhắc bạn rằng khách hàng vẫn đang chờ. Hãy tự ghi chú lại những gì bạn còn nợ khách. Hoặc ghi nhận lần bán bằng một hóa đơn bán hàng không có `Also acts as delivery note`, cùng một phiếu thu cho hóa đơn đó: khi ấy hàng hiển thị trong `Qty to deliver` cho đến khi bạn giao.
:::

## Có số dư trong Xóa hàng tồn kho âm

**Triệu chứng.** Một tài khoản tên là `Negative inventory clearing` có số dư trên thẻ `Summary`.

**Đó là gì.** Khi số lượng sở hữu của một mặt hàng bằng không hoặc âm, trên kệ không có gì để `Inventory on hand` định giá. Mọi khoản giá vốn còn gắn với mặt hàng sẽ được hiển thị trong `Negative inventory clearing`, để `Inventory on hand` luôn chỉ thể hiện giá trị của số hàng bạn thực sự sở hữu.

Có số dư ở đó nghĩa là: các mặt hàng này có số lượng bằng không hoặc nhỏ hơn, và giá vốn của chúng chưa được tất toán.

**Cách khắc phục.**

1. Bấm vào số dư. Manager liệt kê các mặt hàng liên quan.
2. Xử lý nguyên nhân: thường là một lần mua hàng bị thiếu hoặc nhập muộn, như trong bảng ở trên.
3. Bấm `Recalculate` để chạy `Inventory Cost Correction`.

Khi mặt hàng có hàng trở lại và giá vốn của nó được tính lại, số dư sẽ tự hết.

Nếu vẫn còn một khoản nhỏ của một mặt hàng bạn không còn kinh doanh, trên cùng màn hình đó có nút `New Journal Entry`. Nút này lập sẵn một bút toán chuyển các số dư được chọn sang `Inventory - cost`.

## Tổng tiền trên thẻ Hàng tồn kho không khớp với bảng cân đối kế toán

**Kiểm tra.**

- `Negative inventory clearing`: các khoản ở đó không nằm trong `Inventory on hand`.
- Tài khoản kiểm soát tùy chỉnh: các mặt hàng được gán cho một tài khoản kiểm soát khác nằm trên một dòng khác của bảng cân đối kế toán.
- Ngày tháng: thẻ này thể hiện tình hình của hôm nay; bảng cân đối kế toán của bạn có thể được lập cho một ngày khác.

`Reports` → `Inventory Value Summary` đối chiếu giá trị đầu kỳ, các biến động và giá trị cuối kỳ của từng mặt hàng.

## Chi phí trung bình của một mặt hàng có vẻ sai

Bấm vào `Total cost` hoặc `Qty owned` của mặt hàng để liệt kê mọi giao dịch kèm số tiền.

| Điều bạn thấy | Ý nghĩa |
|---|---|
| Một lần mua hàng có số lượng mà không có số tiền, hoặc có số tiền mà không có số lượng | Một dòng bị nhập sai. Hãy sửa chứng từ |
| Một lần mua hàng bằng ngoại tệ có giá trị bất thường | Tỷ giá hối đoái trên hóa đơn đó bị sai |
| Một hóa đơn mua hàng có giá đã gồm thuế mà không có mã thuế | Thuế đã bị tính vào giá vốn |
| Các lần bán hàng được tính giá vốn theo những mức chi phí đơn vị rất khác nhau vào các ngày gần nhau | Chi phí đơn vị đã được nhập bằng tay, hoặc đã quá hạn chạy điều chỉnh. Hãy chạy `Inventory Cost Correction` |

## Tôi đã sửa một lần mua hàng cũ mà giá vốn hàng bán không thay đổi gì

Chi phí đơn vị chỉ được cập nhật khi bạn chạy `Inventory Cost Correction`. Hãy chạy nó.

Nếu kỳ kế toán đã bị khóa, chi phí đơn vị trong kỳ đó sẽ không bị thay đổi. Xem [Ngày khóa sổ](/accountants/lock-date/).

## Tôi không thể xóa một mặt hàng tồn kho

Nó đang được dùng trên ít nhất một chứng từ. Manager liệt kê các chứng từ đó. Thay vào đó, hãy đánh dấu `Inactive` trên mặt hàng: nó biến mất khỏi các danh sách còn lịch sử của nó vẫn được giữ lại.
