---
title: "Hóa đơn bán hàng"
description: "Tạo hóa đơn, hiểu mọi tùy chọn trên biểu mẫu và đọc các trạng thái của hóa đơn."
sourceHash: "dc61139d94e2"
---
Hóa đơn bán hàng cho khách hàng biết họ nợ bạn bao nhiêu và phải trả trước ngày nào. Trong sổ sách của bạn, vào ngày phát hành, nó làm hai việc: ghi nhận thu nhập, và ghi nhận rằng khách hàng nợ bạn.

::: note Trả tiền ngay? Bạn không cần hóa đơn
Hóa đơn dành cho khách hàng trả tiền sau. Nếu khách hàng trả tiền ngay lúc bán, hãy ghi một phiếu thu thay cho hóa đơn và chọn tài khoản bán hàng của bạn hoặc mặt hàng trên dòng của phiếu: xem [Bán hàng thu tiền ngay](/banking/receipts-and-payments/#a-cash-sale). Ngoại lệ là giao dịch bán hàng có thuế khấu trừ tại nguồn, vốn phải là hóa đơn ngay cả khi được trả tiền ngay.
:::

Bật `Customers` và `Sales Invoices` bằng `Customize`.

## Tạo hóa đơn

Mở `Sales Invoices` và bấm `New Sales Invoice`.

### Phần đầu biểu mẫu

| Trường | Nhập gì |
|---|---|
| `Issue date` | Ngày của hóa đơn. Thu nhập được tính từ ngày này |
| `Due date` | `Immediate`, `Net` một số ngày sau ngày phát hành, hoặc `By` một ngày cố định |
| `Reference` | Số hóa đơn. Đánh dấu `Automatic reference` thì Manager dùng số kế tiếp sau số cao nhất đã dùng. Manager chỉ đọc phần chữ số của các số tham chiếu hiện có, nên hãy tránh các tiền tố như INV- khi đánh số tự động: xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/#reference-numbers) |
| `Customer` | Khách hàng bạn lập hóa đơn. Điều khoản thanh toán và địa chỉ thanh toán của họ được điền sẵn |
| `Sales Quote`, `Sales Order` | Liên kết không bắt buộc đến báo giá hoặc đơn đặt hàng mà hóa đơn này bắt nguồn. Hiển thị sau khi bạn chọn khách hàng |
| `Billing address` | Lấy từ khách hàng. Bạn có thể thay đổi cho riêng hóa đơn này |
| `Exchange rate` | Chỉ dành cho khách hàng dùng ngoại tệ |
| `Description` | Tiêu đề không bắt buộc cho cả hóa đơn |

### Các dòng

| Cột | Nhập gì |
|---|---|
| `Item` | Một mặt hàng tồn kho, mặt hàng không tồn kho hoặc bộ tồn kho. Chọn một mặt hàng sẽ điền sẵn mô tả, giá, tài khoản và mã thuế |
| `Account` | Tài khoản thu nhập của dòng. Được điền sẵn nếu bạn đã chọn mặt hàng |
| `Description` | Bạn tính tiền cho cái gì |
| `Qty` | Số lượng |
| `Unit price` | Giá của một đơn vị |
| `Discount` | Hiển thị nếu bạn bật cột chiết khấu. Một tỷ lệ phần trăm hoặc một số tiền |
| `Tax Code` | Hiển thị khi bạn đã có mã thuế |
| `Project`, `Division` | Hiển thị nếu bạn dùng chúng |

Tổng của dòng = `Qty` × `Unit price` − `Discount`. Bấm `Add line` để thêm dòng.

Chiết khấu nhập ở cột `Discount` không được ghi vào một tài khoản riêng. Nó làm dòng nhỏ đi, nên thu nhập được ghi nhận ít hơn, hệt như khi bạn gõ một mức giá thấp hơn. Nếu muốn thấy chiết khấu đã cho thành một con số trong sổ sách, hãy thêm một dòng riêng: chọn một tài khoản chẳng hạn “Chiết khấu bán hàng”, mô tả khoản chiết khấu và nhập nó vào `Unit price` dưới dạng số âm.

Bạn không bắt buộc phải dùng mặt hàng. Với một doanh nghiệp đơn giản, hãy gõ mô tả, chọn tài khoản bán hàng và nhập giá. Mặt hàng giúp bạn đỡ phải gõ khi bán lặp lại cùng những thứ đó: xem [Mặt hàng không tồn kho](#non-inventory-items) bên dưới.

### Các tùy chọn

Bên dưới các dòng là một danh sách ô đánh dấu. Mỗi ô bật một tính năng cho hóa đơn này.

| Tùy chọn | Tác dụng |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Hiển thị các cột đó |
| `Amounts are tax inclusive` | Giá bạn gõ đã bao gồm thuế. Nếu bỏ dấu, thuế được cộng thêm vào |
| `Rounding` | Làm tròn tổng hóa đơn. Phần chênh lệch được ghi vào `Rounding expense` |
| `Withholding tax` | Dành cho khách hàng phải khấu trừ thuế khi thanh toán cho bạn. Xem [Thuế khấu trừ tại nguồn](/tax/withholding-tax/) |
| `Early payment discount` | Đề nghị chiết khấu nếu thanh toán trong một số ngày nhất định |
| `Late payment fees` | Tính một tỷ lệ phần trăm hằng tháng nếu thanh toán chậm. Xem [Phí thanh toán chậm và chiết khấu thanh toán sớm](/sales/late-fees-and-discounts/) |
| `Total amount in base currency` | Với hóa đơn bằng ngoại tệ, in thêm tổng số tiền bằng loại tiền của chính bạn |
| `Custom title` | Thay chữ “Hóa Đơn” ở đầu chứng từ, ví dụ bằng “Hóa đơn thuế” |
| `Custom theme` | Dùng một bố cục khác. Xem [Chủ đề và chân trang](/customize/themes-and-footers/) |
| `Hide` → `Due date`, `Balance due` | Không in các mục đó trên hóa đơn |
| `Show item images`, `Show tax amount column` | Thêm chúng vào hóa đơn in ra |
| `Also acts as delivery note` | Dành cho hóa đơn có mặt hàng tồn kho: hàng rời khỏi kho của bạn bằng chính hóa đơn này. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/) |
| `Footers` | Văn bản ở cuối trang, chẳng hạn thông tin ngân hàng |
| `Closed invoice` | Có trên hóa đơn đã tồn tại. Ẩn hóa đơn khỏi các danh sách nơi bạn chọn hóa đơn |

Bấm `Create`. Bạn sẽ thấy hóa đơn hoàn chỉnh.

::: tip Thiết lập một lần
Nếu bạn đánh dấu cùng những tùy chọn đó trên mọi hóa đơn, hãy đặt chúng làm mặc định. Trên danh sách `Sales Invoices`, bấm `Form Defaults`, điền biểu mẫu theo cách một hóa đơn mới nên bắt đầu, rồi bấm `Update`. Đánh số tự động, điều khoản thanh toán và chân trang là những mục thường được đặt. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).
:::

## Bắt đầu từ một chứng từ có sẵn

Hiếm khi bạn phải gõ một hóa đơn từ đầu.

| Điểm bắt đầu | Cách làm |
|---|---|
| Một hóa đơn trước đó cho cùng nội dung | Mở nó và bấm `Clone` |
| Một báo giá, đơn đặt hàng hoặc phiếu giao hàng | Mở nó, `Copy to` → `New Sales Invoice`. Xem [Báo giá và đơn đặt hàng](/sales/quotes-and-orders/) |
| Một hóa đơn mua cho hàng bạn bán lại | Mở nó, `Copy to` → `New Sales Invoice`. Các dòng được chuyển sang với giá bán của bạn. Hãy chọn khách hàng |
| Thời gian tính phí và chi phí chi hộ | Từ cột `Uninvoiced` trên thẻ `Customers`. Xem [Thời gian tính phí và chi phí chi hộ](/sales/billable-time/) |

::: tip Cập nhật một mức giá cũ
Hóa đơn được nhân bản hoặc sao chép mang theo giá của chứng từ gốc. Nếu từ đó đến nay bạn đã đổi giá của một mặt hàng, hãy xóa trường `Item` trên dòng rồi chọn lại chính mặt hàng đó. Manager điền giá hiện tại của mặt hàng, cùng với mô tả, số lượng và mã thuế thường dùng của nó, nên hãy kiểm tra lại những thông tin này sau đó. Cách này dùng được trên mọi biểu mẫu có mặt hàng.
:::

## Gửi hóa đơn

Từ màn hình xem của hóa đơn:

- `Print` in hóa đơn.
- `PDF` tải hóa đơn xuống.
- `Email` gửi hóa đơn dưới dạng tệp PDF đính kèm, sau khi [email](/customize/email/) đã được thiết lập.

## Ảnh hưởng của hóa đơn đến sổ sách của bạn

Một hóa đơn 1,000 cộng thuế 10%:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu (khách hàng) | 1,100.00 | |
| Bán hàng | | 1,000.00 |
| Thuế phải nộp | | 100.00 |

Nếu các dòng có mặt hàng tồn kho, giá vốn của số hàng đó chuyển từ `Inventory on hand` sang `Inventory - cost` vào cùng ngày. Xem [Tính giá hàng tồn kho](/inventory/costing/).

## Các trạng thái

Cột `Status` cho bạn biết tình hình của từng hóa đơn.

| Trạng thái | Ý nghĩa |
|---|---|
| `Coming due` | Chưa thanh toán, và chưa qua ngày đến hạn |
| `Overdue` | Chưa thanh toán, và đã qua ngày đến hạn |
| `Paid in full` | Không còn gì phải trả |
| `Overpaid` | Số tiền nhận được cho hóa đơn nhiều hơn tổng của nó |

`Balance due` cho biết số tiền còn chưa thanh toán. Bấm vào đó để xem các khoản thanh toán và khoản ghi giảm đã được áp vào hóa đơn. `Days to Due Date` và `Days overdue` giúp bạn sắp xếp theo mức độ khẩn cấp.

Việc ghi nhận thanh toán được trình bày trong [Thu tiền khách hàng](/sales/getting-paid/).

## Sửa hoặc hủy hóa đơn

- **Có sai sót, trước khi khách hàng làm gì với hóa đơn:** `Edit` hóa đơn và sửa lại.
- **Khách hàng đã nhận hóa đơn:** giữ nguyên hóa đơn và phát hành một [giấy báo có](/sales/credit-notes/), để sổ sách của bạn và của họ thể hiện cùng những chứng từ.
- **Tạo nhầm:** `Edit`, rồi `Delete`. Hóa đơn đã có khoản thanh toán thì không xóa được cho đến khi khoản thanh toán đó được sửa.

Nếu hóa đơn có ngày nằm trong kỳ đã khóa, xem [Ngày khóa sổ](/accountants/lock-date/).

## Mặt hàng không tồn kho

Nếu bạn tính tiền lặp lại cùng những dịch vụ đó, hãy tạo chúng một lần trong `Settings` → `Non-inventory Items`. Mỗi mặt hàng có tên, mô tả mặc định, giá bán, tài khoản thu nhập và mã thuế. Chọn mặt hàng trên một dòng sẽ điền sẵn tất cả những thông tin đó.

Mặt hàng không tồn kho không có số lượng tồn và không có giá vốn. Với hàng hóa bạn lưu kho, hãy dùng [mặt hàng tồn kho](/inventory/basics/).

## Hóa đơn lặp lại

Với khách hàng mà tháng nào bạn cũng tính cùng một số tiền, hãy thiết lập một hóa đơn bán hàng định kỳ trong `Settings` → `Recurring Transactions`, hoặc mở một hóa đơn có sẵn và dùng `Copy to` → `New Recurring Sales Invoice`. Xem [Giao dịch định kỳ](/customize/recurring-transactions/).

## Các báo cáo hữu ích

| Báo cáo | Hiển thị |
|---|---|
| `Aged Receivables` | Hóa đơn chưa thanh toán theo tuổi nợ |
| `Sales Invoice Totals by Customer` | Bạn bán nhiều nhất cho ai trong một kỳ |
| `Sales Invoice Totals by Item` | Bạn bán được nhiều nhất thứ gì |
| `Sales Invoice Totals by Custom Field` | Doanh số nhóm theo một trường của riêng bạn, chẳng hạn nhân viên bán hàng |

Ba báo cáo tổng số này chỉ tính hóa đơn bán hàng. Khoản bán hàng được ghi bằng phiếu thu, không có hóa đơn, không nằm trong đó, nên tổng của chúng có thể thấp hơn các tài khoản bán hàng của bạn.

`Sales Invoice Totals by Custom Field` có thể nhóm theo một trường tùy chỉnh trên hóa đơn, trên dòng hóa đơn, trên khách hàng, trên mặt hàng tồn kho hoặc trên mặt hàng không tồn kho. Như vậy là đáp ứng hầu hết các câu hỏi: doanh số theo nhân viên bán hàng (một trường trên hóa đơn), theo quốc gia (một trường trên khách hàng), theo thương hiệu (một trường trên mặt hàng). Những khoản bán hàng mà trường đó để trống bị loại khỏi báo cáo. Xem [Trường tùy chỉnh](/customize/custom-fields/).
