---
title: "Báo cáo tùy chỉnh và truy vấn nâng cao"
navTitle: "Báo cáo tùy chỉnh"
description: "Tự xây dựng báo cáo từ sổ cái, hoặc chế độ xem riêng cho bất kỳ danh sách nào, bằng cách chọn cột, bộ lọc, cách sắp xếp và cách nhóm."
sourceHash: "1ab2f21e90d6"
---
Khi không có báo cáo có sẵn nào trả lời được câu hỏi của bạn, Manager có hai công cụ cho phép bạn tự thiết kế. Cả hai dùng chung bốn khối cơ bản:

| Khối | Quyết định |
|---|---|
| `Select` | Hiển thị những cột nào |
| `Where` | Đưa vào những dòng nào |
| `Order by` | Sắp xếp thế nào |
| `Group by` | Tính tổng theo cái gì |

`Select` luôn có sẵn. Ba khối còn lại là các ô đánh dấu: đánh dấu một hộp để thêm các dòng của nó.

| | Báo cáo tùy chỉnh | Truy vấn nâng cao |
|---|---|---|
| Làm việc trên | Các giao dịch sổ cái: mọi bút toán trong doanh nghiệp | Các dòng của một thẻ, chẳng hạn hóa đơn bán hàng hoặc khách hàng |
| Tìm ở đâu | `Reports` → `Custom Reports` | Danh sách thả xuống bên cạnh `Search` trên bất kỳ danh sách nào |
| Phù hợp cho | “Chi phí theo nhà cung cấp”, “doanh thu theo dự án và theo tháng” | “Hóa đơn chưa thanh toán trên 1,000”, “khách hàng ở một thành phố” |

## Truy vấn nâng cao

Truy vấn nâng cao là một chế độ xem danh sách được lưu lại.

### Tạo truy vấn

1. Mở thẻ, ví dụ `Sales Invoices`.
2. Mở danh sách thả xuống bên cạnh ô `Search` và bấm `New Advanced Query`.
3. Đặt cho nó một `Name`.
4. Trong `Select`, chọn các cột.
5. Nếu muốn, thêm điều kiện, cách sắp xếp và cách nhóm.
6. Bấm `Create`.

Truy vấn được lưu cho thẻ đó. Hãy chọn nó từ chính danh sách thả xuống ấy mỗi khi bạn cần.

### Điều kiện

Mỗi điều kiện so sánh một cột với một giá trị: bằng, chứa, lớn hơn, để trống, v.v. Tất cả các điều kiện phải đúng thì một dòng mới được hiển thị.

### Nhóm

Nhóm theo một cột để có một dòng cho mỗi giá trị. Các cột số được cộng tổng.

### Ví dụ

| Thẻ | Truy vấn | Cách thiết lập |
|---|---|---|
| `Sales Invoices` | Hóa đơn quá hạn theo khách hàng | Điều kiện: `Status` là `Overdue`. Nhóm theo `Customer`. Chọn các cột `Customer`, `Balance due` |
| `Sales Invoices` | Hóa đơn của tháng này | Điều kiện: `Issue date` nằm trong tháng. Sắp xếp theo `Issue date` |
| `Payments` | Các phiếu chi cho một người nhận | Điều kiện: `Payee` chứa tên đó |
| `Inventory Items` | Các mặt hàng cần đặt thêm | Điều kiện: `Qty to order` lớn hơn 0. Chọn các cột `Item name`, `Qty to be available`, `Qty desired`, `Qty to order` |
| `Customers` | Khách hàng vượt hạn mức | Điều kiện: `Available credit` nhỏ hơn 0 |

Các trường tùy chỉnh có thể được dùng làm cột, điều kiện và nhóm. Đó là lý do chính để thêm chúng: xem [Trường tùy chỉnh](/customize/custom-fields/).

Dùng `Copy to clipboard` để đưa kết quả sang bảng tính.

## Báo cáo tùy chỉnh

Báo cáo tùy chỉnh truy vấn sổ cái: mọi khoản ghi Nợ và ghi Có mà Manager suy ra từ các chứng từ của bạn.

### Tạo báo cáo

1. `Reports` → `Custom Reports` → `New Custom Report`.
2. Nhập `Name` và kỳ báo cáo trong `From` và `To`.
3. Chọn `Accounting method`.
4. Xây dựng truy vấn bằng `Select`, và nếu muốn thì thêm điều kiện, cách sắp xếp và cách nhóm.
5. Bấm `Create`.

Mỗi dòng `Select` trở thành một cột. Nếu tên trường dài, hãy gõ một tiêu đề ngắn hơn cho nó trong `Alias`. Khi `Group by` được đánh dấu, bạn còn có thể đánh dấu `Groups to collapse`, khi đó mỗi nhóm được hiển thị thành một dòng tổng duy nhất.

### Bạn có thể hỏi những gì

Mỗi bút toán sổ cái biết ngày, tài khoản, số tiền, chứng từ gốc của nó, và khi có liên quan thì cả khách hàng, nhà cung cấp, mặt hàng tồn kho, dự án, bộ phận và mã thuế. Vì vậy bạn có thể hỏi những điều như:

| Câu hỏi | Nhóm theo | Điều kiện |
|---|---|---|
| Chi phí theo nhà cung cấp | Nhà cung cấp | Tài khoản thuộc các nhóm chi phí của bạn |
| Doanh thu theo dự án | Dự án | Tài khoản là tài khoản doanh thu của bạn |
| Chi tiêu theo bộ phận và tài khoản | Bộ phận, tài khoản | – |

Hãy bắt đầu với ít cột và một kỳ ngắn, xem kết quả, rồi tinh chỉnh dần.

Có hai điều hay khiến mọi người nhầm lẫn:

- **Mỗi dòng là một bút toán, không phải một chứng từ.** Một hóa đơn bán hàng cho một mặt hàng tồn kho hạch toán vào phải thu, doanh thu, thuế, hàng tồn kho và giá vốn hàng bán, nên nếu không có điều kiện thì nó xuất hiện nhiều lần. Hãy thêm một điều kiện `Where` trên tài khoản để chỉ giữ lại những bút toán bạn muốn.
- **Các điều kiện được nối với nhau bằng “và”.** Một bút toán phải thỏa mãn tất cả các điều kiện. Không có “hoặc”: để có “cái này hoặc cái kia”, hãy loại trừ mọi thứ còn lại.

Để tạo một biến thể của báo cáo, hãy mở nó bằng `View`, bấm `Clone` và sửa bản sao.

## Khi nào dùng công cụ nào

| Bạn muốn | Hãy dùng |
|---|---|
| Một bộ cột khác trên một danh sách | `Edit columns`: xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/) |
| Một danh sách chứng từ được lọc hoặc được tính tổng | Một truy vấn nâng cao |
| Tổng biến động của các tài khoản theo một chiều phân tích nào đó | Một báo cáo tùy chỉnh |
| Các báo cáo chuẩn | Các [báo cáo có sẵn](/reports/all-reports/) |
