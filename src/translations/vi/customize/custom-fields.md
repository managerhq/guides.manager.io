---
title: "Trường tùy chỉnh"
description: "Thêm các trường của riêng bạn vào biểu mẫu: số đơn đặt hàng của khách trên hóa đơn, mã số người nộp thuế của khách hàng, số sê-ri trên từng dòng."
sourceHash: "5227818c96b7"
---
Các biểu mẫu của Manager có sẵn những trường mà doanh nghiệp nào cũng cần. Trường tùy chỉnh (trên màn hình, Manager còn gọi là “dữ liệu tùy biến”) cho phép bạn thêm những trường mà chỉ riêng doanh nghiệp bạn cần.

Ví dụ:

- “Số PO” trên hóa đơn bán hàng
- “Mã số người nộp thuế” của khách hàng và nhà cung cấp
- Danh sách thả xuống “Nhân viên bán hàng” trên hóa đơn bán hàng, để báo cáo doanh số theo từng người
- “Số sê-ri” trên từng dòng của hóa đơn
- Ngày “Hết hạn bảo hành” của tài sản cố định
- Ảnh sản phẩm của mặt hàng tồn kho

## Tạo trường tùy chỉnh

Vào `Settings` → `Custom Fields`. Các trường được sắp xếp theo loại:

| Loại | Chứa | Ví dụ |
|---|---|---|
| `Text Custom Fields` | Một dòng, một đoạn văn, hoặc một lựa chọn từ danh sách thả xuống | Số PO, ghi chú, nhân viên bán hàng |
| `Number Custom Fields` | Một con số | Trọng lượng, số giờ |
| `Date Custom Fields` | Một ngày | Hết hạn bảo hành |
| `Checkbox Custom Fields` | Có hoặc không | “Đã nhận hợp đồng có chữ ký” |
| `Multiple Value Custom Fields` | Nhiều lựa chọn từ một danh sách | Nhãn phân loại |
| `Image Custom Fields` | Một hình ảnh | Ảnh sản phẩm, chữ ký |

Mở loại bạn muốn rồi bấm `New Custom Field`.

| Thiết lập | Tác dụng |
|---|---|
| `Name` | Nhãn của trường trên biểu mẫu |
| `Placement` | Trường xuất hiện trên những biểu mẫu nào. Một trường có thể đặt trên nhiều biểu mẫu: trường “Mã số người nộp thuế” cho cả khách hàng lẫn nhà cung cấp |
| `Position` | Một con số. Trường có số nhỏ hơn đứng trước |
| `Description` | Dòng hướng dẫn hiển thị bên dưới trường |
| `Show custom field on printed documents` | In trường này trên chứng từ |
| `Show at the top of printed documents` | In ở gần đầu chứng từ thay vì ở cuối |
| `Exclude from copying or cloning` | Giá trị không được mang sang khi chứng từ được nhân bản hoặc sao chép sang loại khác |
| `Inactive` | Ẩn trường mà không làm mất các giá trị đã nhập |

Với trường văn bản, bạn còn chọn được kiểu (một dòng, đoạn văn, danh sách thả xuống) và, nếu là danh sách thả xuống, các lựa chọn, mỗi lựa chọn một dòng.

## Có thể đặt trường ở đâu

Trên thông tin doanh nghiệp; trên tài khoản ngân hàng, khách hàng, nhà cung cấp, nhân viên, mặt hàng tồn kho, mặt hàng không tồn kho, tài sản cố định và tài sản vô hình, tài khoản vốn và tài khoản đặc biệt, mã thuế và thư mục; và trên gần như mọi loại chứng từ.

Với báo giá, đơn đặt hàng, hóa đơn bán hàng, giấy báo có, phiếu giao hàng, phiếu ghi nợ, phiếu biên nhận và phiếu chuyển tồn kho, bạn có thể đặt trường trên toàn bộ chứng từ hoặc trên **từng dòng**.

## Bạn làm được gì với trường tùy chỉnh

| Mục đích | Cách làm |
|---|---|
| Hiển thị thành một cột trong danh sách | `Edit columns` trên thẻ |
| Tìm kiếm theo trường đó | Ô `Search` tìm cả trong trường này |
| Lọc và tính tổng theo trường đó | Dùng [truy vấn nâng cao](/reports/custom-reports/) |
| In trên chứng từ | `Show custom field on printed documents`, hoặc đưa vào [chân trang hay chủ đề](/customize/themes-and-footers/) |
| Đặt giá trị mặc định | `Form Defaults` trên thẻ |
| Báo cáo doanh số theo trường đó | `Reports` → `Sales Invoice Totals by Custom Field` |
| Điền cho nhiều bản ghi cùng lúc | `Batch Update`: xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/) |

## Trường tùy chỉnh của khách hàng đi theo chứng từ của họ

Một trường của khách hàng, chẳng hạn mã số người nộp thuế, có thể được in trên hóa đơn của họ thông qua chân trang hoặc chủ đề, nên bạn chỉ phải nhập một lần.

## Trường số trên các dòng

Trường tùy chỉnh kiểu số đặt trên các dòng sẽ có một dòng tổng ở cuối cột trên chứng từ in. Hãy đánh dấu `Hide total amount` trên trường nếu tổng không có ý nghĩa, chẳng hạn với trường “Chiều rộng”.

## Trường tùy chỉnh, dự án, bộ phận hay tài khoản?

| Bạn muốn | Hãy dùng |
|---|---|
| Ghi thêm thông tin, và có thể lọc theo thông tin đó | Trường tùy chỉnh |
| Xem lợi nhuận của một công việc | [Dự án](/accountants/divisions-and-projects/) |
| Xem báo cáo thu nhập và bảng cân đối kế toán của một chi nhánh | [Bộ phận](/accountants/divisions-and-projects/) (Manager gọi là “Mục theo dõi”) |
| Xem một số tổng trên báo cáo tài chính | Tài khoản |

## Doanh nghiệp tạo từ lâu

Những doanh nghiệp được tạo từ lâu có thể có các trường nằm trong `Settings` → `Obsolete Features` → `Classic Custom Fields`. Trường mới nên được tạo trong `Custom Fields`.
