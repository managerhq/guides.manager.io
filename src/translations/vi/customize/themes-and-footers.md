---
title: "Chủ đề và chân trang"
description: "Thay đổi hình thức của hóa đơn và các chứng từ khác, và thêm vào cuối chứng từ những nội dung như thông tin ngân hàng và điều khoản."
sourceHash: "6bffc3093548"
---
Có ba thứ quyết định hình thức của một chứng từ in:

| Thứ gì | Quyết định | Công sức |
|---|---|---|
| Thông tin doanh nghiệp | Tên, địa chỉ và logo của bạn ở đầu chứng từ | Một phút |
| Chân trang | Nội dung ở cuối: thông tin thanh toán, điều khoản, ghi chú | Vài phút |
| Chủ đề | Toàn bộ bố cục | Nhiều hơn. Cần biết HTML, hoặc có người giúp |

Hầu hết doanh nghiệp chỉ cần hai thứ đầu.

## Thông tin doanh nghiệp

`Settings` → `Business Details`. Nhập tên và địa chỉ của bạn, và thêm logo vào `Image`. Chúng xuất hiện trên mọi chứng từ.

## Chân trang

Chân trang là một khối văn bản được in ở cuối chứng từ. Những chân trang thường gặp:

- Thông tin tài khoản ngân hàng để thanh toán
- Điều khoản thanh toán và chính sách phí thanh toán chậm
- Lời cảm ơn
- Nội dung pháp lý mà nước bạn yêu cầu phải có trên hóa đơn

### Tạo chân trang

1. Vào `Settings` → `Footers`.
2. Chọn loại chứng từ: hóa đơn bán hàng, báo giá, đơn đặt hàng mua, phiếu trả lương, v.v. Mỗi loại có danh sách riêng.
3. Bấm `New Footer`.
4. Nhập `Name` để chính bạn dễ nhận biết, và nhập `Content`.

`Content` có thể là văn bản thuần hoặc HTML. Biểu mẫu liệt kê các thẻ trộn mà bạn có thể chèn: đó là những mã giữ chỗ được thay bằng giá trị lấy từ chứng từ khi in.

Văn bản thuần giữ nguyên các dấu xuống dòng. HTML cho bạn quyền kiểm soát hình thức:

| Bạn muốn | Nội dung |
|---|---|
| Điều khoản in chữ nhỏ màu xám | `<span style="font-size: 8px; color: #999999">Payment is due upon presentation of invoice.</span>` |
| Một ô trống để ký tên | `<div style="border: 1px solid #000; width: 200px; height: 40px"></div>` |

Hãy dùng chân trang cho nội dung giống nhau trên mọi chứng từ, như thông tin ngân hàng và điều khoản. Hãy dùng [trường tùy chỉnh](/customize/custom-fields/) cho những gì thay đổi từ chứng từ này sang chứng từ khác. Hãy đặt văn bản có định dạng vào chân trang, đừng đặt vào phần mô tả hay trường tùy chỉnh kiểu văn bản: những nơi đó được in đúng như đã gõ, nên HTML ở đó sẽ hiện ra dưới dạng mã.

### Dùng chân trang

Trên chứng từ, hãy chọn chân trang trong trường `Footers`. Bạn có thể chọn nhiều chân trang: chúng được in nối tiếp nhau.


Để mọi chứng từ mới thuộc loại đó đều có chân trang, hãy đặt nó trong `Form Defaults` trên thẻ: mở `Sales Invoices`, bấm `Form Defaults`, chọn chân trang, bấm `Update`.

### Hình ảnh trong chân trang

Để đưa vào một hình ảnh, chẳng hạn chữ ký hoặc mã QR thanh toán, hình ảnh đó phải được nhúng vào HTML của chân trang dưới dạng thẻ `<img>` Base64.

## Tiêu đề

Mỗi loại chứng từ đều có ô đánh dấu `Custom title`. Hãy đánh dấu ô này để thay tiêu đề mặc định: “Hóa đơn thuế” thay cho “Hóa đơn”, “Pro forma” cho một báo giá.

## Chủ đề

Chủ đề thay bố cục chuẩn của chứng từ bằng thiết kế của riêng bạn.

### Lấy một chủ đề làm sẵn

Mở `Extensions` trên thanh trên cùng và tìm phần mở rộng về chủ đề. Nó có sẵn những mẫu thiết kế mà bạn cài được không cần viết gì. Xem [Phần mở rộng](/customize/extensions/).

### Tự tạo chủ đề

1. Vào `Settings` → `Themes` rồi bấm `New Theme`.
2. Nhập `Name` cho chủ đề.
3. `Template` chứa thiết kế. Một chủ đề mới bắt đầu với một bộ khung chạy được.

Chủ đề là một trang HTML hoàn chỉnh, có định dạng và script riêng. Khi một chứng từ được hiển thị, trang này tải dữ liệu của chứng từ và dàn trang. Các chú thích trong bộ khung mô tả dữ liệu và gợi ý bạn giao bộ khung cho một trợ lý AI cùng với mô tả về thiết kế bạn muốn, đó là một cách thiết thực để có chủ đề mà không cần học HTML.

Chủ đề từ các phiên bản cũ, viết bằng ngôn ngữ mẫu Liquid (nhận ra qua các thẻ như `{{ business.name }}`), vẫn hoạt động, nhưng chủ đề mới nên dùng định dạng hiện tại.

### Áp dụng chủ đề

- Trên một chứng từ: đánh dấu `Custom theme` rồi chọn chủ đề.
- Trên mọi chứng từ mới của một loại: đặt chủ đề trong `Form Defaults` trên thẻ đó.

Chủ đề không có bản xem trước riêng. Hãy để mở một chứng từ dùng chủ đề đó trong một thẻ trình duyệt thứ hai và tải lại sau mỗi lần thay đổi.

## Những gì xuất hiện trên chứng từ

Nhiều thứ trên chứng từ in được quyết định bởi các ô đánh dấu trên chính chứng từ, không phải bởi chủ đề:

| Ô đánh dấu | Tác dụng |
|---|---|
| `Column` → `Line number`, `Description`, `Discount` | Hiển thị các cột đó |
| `Show tax amount column` | Hiển thị thuế của từng dòng |
| `Show item images` | Hiển thị hình ảnh của mặt hàng trên từng dòng |
| `Hide` → `Due date`, `Balance due` | Bỏ các mục đó đi |
| `Total amount in base currency` | Thêm số tổng tính bằng đồng tiền của bạn trên hóa đơn ngoại tệ |
| `Hide item name on printed documents` (trên mặt hàng) | Chỉ in mã mặt hàng |

Hãy đặt những ô bạn luôn muốn dùng trong `Form Defaults`.

Định dạng ngày và số lấy từ `Settings` → `Date & Number Format`.
