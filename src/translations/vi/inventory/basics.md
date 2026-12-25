---
title: "Hàng tồn kho: những điều cơ bản"
description: "Mặt hàng tồn kho là gì, cách tạo một mặt hàng, và điều gì xảy ra khi bạn mua và bán nó."
sourceHash: "8b1343ea0c40"
---
Mặt hàng tồn kho là một thứ hữu hình mà bạn mua hoặc làm ra, lưu giữ rồi bán. Manager theo dõi hai điều về nó: bạn đang có **bao nhiêu**, và chúng **tốn của bạn bao nhiêu tiền**.

Hãy dùng mặt hàng tồn kho khi bạn cần biết số lượng hoặc lợi nhuận của từng sản phẩm. Nếu bạn chỉ bán dịch vụ, hoặc mua hàng về rồi dùng ngay, bạn không cần đến chúng. Với các dịch vụ và khoản phí mà bạn lập hóa đơn lặp đi lặp lại, hãy dùng mục ngoài tồn kho: xem [Hóa đơn bán hàng](/sales/sales-invoices/).

## Ý tưởng gói gọn trong một đoạn

Mua hàng về kho không phải là chi phí. Đó là đổi tiền lấy hàng, và số hàng này nằm trên bảng cân đối kế toán của bạn ở tài khoản `Inventory on hand`. Khi bạn bán một mặt hàng, có hai việc xảy ra: giá bán là thu nhập (`Inventory - sales`), và giá vốn của mặt hàng đó chuyển từ `Inventory on hand` sang chi phí (`Inventory - cost`). Phần chênh lệch là lợi nhuận gộp của lần bán hàng.

## Tạo một mặt hàng

Bật thẻ `Inventory Items` bằng `Customize`. Mở thẻ đó và bấm `New Inventory Item`.

| Trường | Tác dụng |
|---|---|
| `Item code` | Không bắt buộc. Mã hàng hoặc mã SKU. Hiển thị dưới dạng “mã - tên”. Đừng dùng số sê-ri: mỗi đơn vị hàng sẽ trở thành một mặt hàng riêng |
| `Item name` | Tên của mặt hàng trên các chứng từ |
| `Unit Name` | Không bắt buộc: cái, hộp, kg, mét. Được in sau số lượng. Mỗi mặt hàng chỉ có một đơn vị tính, vì vậy hãy mua, bán và kiểm đếm theo đơn vị đó |
| `Valuation method` | Một nhãn ghi lại phương pháp bạn sử dụng. Xem [Tính giá hàng tồn kho](/inventory/costing/) để biết Manager tính giá vốn như thế nào |
| `Division` | Nếu bạn dùng bộ phận |
| `Control account` | Nếu bạn đã tạo tài khoản kiểm soát tùy chỉnh cho hàng tồn kho |
| `Reorder point` | Đánh dấu để đặt `Qty desired`: mức tồn kho bạn muốn duy trì. Khi đó Manager cho bạn biết cần đặt mua bao nhiêu |
| `Custom income account` | Đánh dấu để ghi doanh thu bán mặt hàng này vào một tài khoản khác với `Inventory - sales` |
| `Custom expense account` | Đánh dấu để ghi giá vốn hàng bán của nó vào một tài khoản khác với `Inventory - cost` |
| `Autofill` → `Line description` | Nội dung được điền vào dòng khi mặt hàng được chọn |
| `Autofill` → `Purchases` → `Unit price` | Giá mua thông thường của bạn |
| `Autofill` → `Sales` → `Unit price` | Giá bán thông thường của bạn |
| `Autofill` → `Tax Code` | Mã thuế được điền vào dòng |
| `Hide item name on printed documents` | Chỉ in mã hàng |
| `Inactive` | Ẩn mặt hàng bạn không còn bán nữa |

Việc thay đổi giá hoặc nội dung điền tự động của một mặt hàng về sau chỉ ảnh hưởng đến các chứng từ mới. Các chứng từ bạn đã nhập vẫn giữ nguyên số liệu.

Mặt hàng mới chưa có số lượng. Với hàng bạn đang có sẵn, hãy nhập số dư đầu kỳ: xem [Số dư đầu kỳ](/accountants/starting-balances/).

Khi bạn thêm mặt hàng đầu tiên, bốn tài khoản xuất hiện trong sơ đồ tài khoản của bạn:

| Tài khoản | Loại | Chứa gì |
|---|---|---|
| `Inventory on hand` | Tài sản | Giá vốn của hàng tồn kho thuộc sở hữu của bạn |
| `Inventory - sales` | Thu nhập | Doanh thu bán các mặt hàng tồn kho |
| `Inventory - cost` | Chi phí | Giá vốn của các mặt hàng bạn đã bán |
| `Negative inventory clearing` | Tài sản | Thường để trống. Xem [Các vấn đề về hàng tồn kho](/inventory/troubleshooting/) |

## Mua hàng nhập kho

Chọn mặt hàng trên dòng của hóa đơn mua hàng (hoặc của phiếu chi, nếu bạn trả tiền ngay). Nhập số lượng và giá bạn đã trả.

Mua 10 đơn vị với giá 5.00:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Hàng tồn kho hiện có | 50.00 | |
| Tài khoản phải trả | | 50.00 |

Chưa có chi phí nào cả.

## Bán hàng tồn kho

Chọn mặt hàng trên dòng của hóa đơn bán hàng (hoặc của phiếu thu, nếu bán thu tiền ngay). Nhập số lượng và giá bán.

Bán 4 đơn vị với giá 12.00, giá vốn mỗi đơn vị là 5.00:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu | 48.00 | |
| Kho - giá bán | | 48.00 |
| Kho - giá nhập | 20.00 | |
| Hàng tồn kho hiện có | | 20.00 |

Lợi nhuận gộp: 28.00. Bạn không bao giờ phải tự nhập cặp dòng thứ hai. Manager tự thêm chúng, dựa trên chi phí đơn vị của mặt hàng vào ngày bán.

::: warning Hai việc bạn phải làm để điều này vận hành đúng
**1. Cho Manager biết khi nào hàng thực sự về và thực sự đi.** Hóa đơn làm thay đổi người sở hữu hàng. Nó không đưa hàng lên kệ hay lấy hàng khỏi kệ của bạn, trừ khi bạn đánh dấu `Also acts as goods receipt` (hóa đơn mua hàng) hoặc `Also acts as delivery note` (hóa đơn bán hàng), hoặc nhập riêng phiếu biên nhận và phiếu giao hàng. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/).

**2. Luôn cập nhật chi phí đơn vị.** Giá vốn của một lần bán hàng lấy từ chi phí đơn vị của mặt hàng, và chi phí đơn vị được cập nhật khi bạn chạy `Inventory Cost Correction`. Nếu một mặt hàng không có chi phí đơn vị, các lần bán nó được ghi nhận với giá vốn bằng không. Xem [Tính giá hàng tồn kho](/inventory/costing/).
:::

## Trả hàng và đổi hàng

Hàng do khách hàng mà bạn đã xuất hóa đơn trả lại được ghi nhận bằng [giấy báo có](/sales/credit-notes/). Hàng bạn trả lại cho nhà cung cấp đã xuất hóa đơn cho bạn được ghi nhận bằng [phiếu ghi nợ](/purchases/debit-notes/).

Khi không có hóa đơn nào, vì hàng đã được trả tiền ngay, bạn có thể ghi nhận việc đổi hàng trong một chứng từ duy nhất. Nhập mỗi mặt hàng trên một dòng riêng, và nhập số lượng **âm** cho mặt hàng bị trả lại.

| Ai | Chứng từ | Số lượng dương | Số lượng âm |
|---|---|---|---|
| Khách hàng đổi một mặt hàng | Phiếu thu | Mặt hàng khách mang về | Mặt hàng khách đem trả |
| Bạn đổi một mặt hàng với nhà cung cấp | Phiếu chi | Mặt hàng bạn nhận | Mặt hàng bạn gửi trả |

Với mặt hàng bị trả lại, hãy dùng đúng giá và mã thuế của lần bán hoặc lần mua ban đầu. Tổng cộng là phần chênh lệch giá. Tổng cộng âm có nghĩa là tiền đi theo chiều ngược lại: trên phiếu thu, bạn đang hoàn tiền cho khách hàng.

::: example
Một khách hàng đã trả 195 tiền mặt cho một chiếc đèn nay đem trả lại và lấy một bộ đèn có giá 87. Hãy nhập một phiếu thu gồm hai dòng: bộ đèn, số lượng 1, giá 87, và đèn, số lượng −1, giá 195. Tổng cộng là −108, số tiền bạn trả lại cho khách. Số đèn tăng thêm một và số bộ đèn giảm đi một.
:::

Hãy dùng phiếu thu cho khách hàng và phiếu chi cho nhà cung cấp, chứ không làm ngược lại. Phiếu thu coi các dòng của nó là bán hàng, nên mặt hàng bị trả lại sẽ ghi đảo thu nhập và giá vốn hàng bán. Phiếu chi coi các dòng của nó là mua hàng, nên mặt hàng bị trả lại được rút khỏi `Inventory on hand` theo giá bạn nhập.

## Đọc thẻ Hàng tồn kho

Danh sách bắt đầu với các cột sau:

| Cột | Ý nghĩa |
|---|---|
| `Item name` | |
| `Qty owned` | Số lượng thuộc sở hữu của bạn |
| `Average cost` | `Total cost` ÷ `Qty owned` |
| `Total cost` | Giá vốn của số hàng bạn sở hữu. Tổng của cột này chính là `Inventory on hand` của bạn |

Còn nhiều cột số lượng khác nữa. Hãy thêm chúng bằng `Edit columns`. Tất cả được giải thích trong [Các loại số lượng Manager theo dõi](/inventory/quantities/).

Bấm vào bất kỳ con số nào để xem các giao dịch tạo nên nó.

## Một cách thiết lập đơn giản mà hiệu quả

Dành cho cửa hàng nhỏ hoặc người buôn bán không cần phiếu giao hàng hay phiếu biên nhận:

1. Bật `Inventory Items`, `Suppliers`, `Purchase Invoices`, cùng với `Customers` và `Sales Invoices` nếu bạn bán chịu.
2. Trong `Form Defaults` của hóa đơn mua hàng, đánh dấu `Also acts as goods receipt`. Trong `Form Defaults` của hóa đơn bán hàng, đánh dấu `Also acts as delivery note`.
3. Tạo các mặt hàng kèm giá bán.
4. Nhập các lần mua và bán ngay khi chúng phát sinh.
5. Mỗi tháng một lần, hoặc trước khi xem lợi nhuận, hãy chạy `Inventory Cost Correction`.
6. Thỉnh thoảng kiểm kê hàng tồn kho và ghi giảm phần chênh lệch. Xem [Vị trí kho, chuyển kho và ghi giảm](/inventory/locations-and-write-offs/).

## Báo cáo

| Báo cáo | Thể hiện |
|---|---|
| `Inventory Value Summary` | Cho từng mặt hàng trong một kỳ: giá trị đầu kỳ, mua vào, sản xuất, điều chỉnh, giá vốn hàng bán, giá trị cuối kỳ |
| `Inventory Quantity Summary` | Như trên nhưng tính theo đơn vị hàng |
| `Inventory Profit Margin` | Doanh thu, giá vốn hàng bán, lợi nhuận và tỷ suất lợi nhuận của từng mặt hàng |
| `Inventory Price List` | Giá bán của bạn |
| `Inventory Quantity by Location` | Số lượng thực có tại từng vị trí kho |
