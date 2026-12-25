---
title: "Tài sản vô hình và khấu hao tài sản vô hình"
navTitle: "Tài sản vô hình"
description: "Phần mềm, giấy phép, bằng sáng chế và lợi thế thương mại. Cùng ý tưởng như tài sản cố định, nhưng dành cho những thứ bạn không sờ thấy được."
sourceHash: "d767ff305c8a"
---
Tài sản vô hình là thứ có giá trị, không có hình thái vật chất và tồn tại hơn một năm: phần mềm mua về, một giấy phép, một bằng sáng chế, một nhãn hiệu, phí nhượng quyền thương mại, lợi thế thương mại khi mua lại một doanh nghiệp.

Giống như tài sản cố định, giá mua của nó được phân bổ suốt thời gian sử dụng hữu ích. Với tài sản vô hình, việc phân bổ đó có tên riêng là **khấu hao tài sản vô hình** (amortization), phân biệt với khấu hao tài sản cố định (depreciation). Mọi thứ khác hoạt động giống hệt nhau.

| Tài sản cố định | Tài sản vô hình |
|---|---|
| Thẻ `Fixed Assets` | Thẻ `Intangible Assets` |
| Thẻ `Depreciation Entries` | Thẻ `Amortization Entries` |
| `Fixed assets, at cost` | `Intangible assets, at cost` |
| `Fixed assets, accumulated depreciation` | `Intangible assets, accumulated amortization` |
| `Fixed assets - depreciation` | `Intangible assets - amortization` |
| `Fixed assets - loss on disposal` | `Intangible assets - loss on disposal` |
| `Depreciation rate` | `Amortization rate` |
| `Depreciation Calculation Worksheet` | `Amortization Calculation Worksheet` |
| `Fixed Asset Summary` | `Intangible Asset Summary` |

## Các bước

1. Bật `Intangible Assets` và `Amortization Entries` bằng `Customize`.
2. Tạo tài sản: `New Intangible Asset`, với `Item name` và `Amortization rate`.
3. Ghi nhận việc mua bằng một phiếu chi hoặc hóa đơn mua hàng. Trên dòng, chọn `Intangible assets, at cost` rồi chọn tài sản.
4. Cuối mỗi kỳ, ghi nhận khấu hao bằng `New Amortization Entry`, hoặc để `Reports` → `Amortization Calculation Worksheet` tính giúp rồi bấm `New Amortization Entry` trên báo cáo.
5. Khi tài sản được bán hoặc không còn giá trị gì nữa, hãy sửa nó, đánh dấu `Disposed intangible asset` và nhập ngày. Nếu bạn bán tài sản, trước tiên hãy ghi phiếu thu vào `Intangible assets, at cost` → tài sản, hệt như với tài sản cố định.

Để biết chi tiết từng bước, hãy đọc [Tài sản cố định và khấu hao](/assets/fixed-assets/) và thay các tên gọi theo bảng trên.

Nếu bạn đã nắm giữ tài sản từ trước khi bắt đầu dùng Manager, hãy nhập nguyên giá và khấu hao đến thời điểm đó của nó trong `Settings` → `Starting Balances` → `Intangible Assets`.

::: note Tài sản không hình thành từ một giao dịch mua
Không phải tài sản vô hình nào cũng được mua trong một giao dịch duy nhất. Một phần giá mua của doanh nghiệp bạn mua lại có thể là lợi thế thương mại hoặc danh sách khách hàng. Chi phí phát triển mà ban đầu bạn ghi vào chi phí về sau có thể phải được ghi nhận thành tài sản, chẳng hạn một bằng sáng chế. Trong những trường hợp đó, một [bút toán nhật ký](/accountants/journal-entries/) sẽ chuyển số tiền: ghi Nợ `Intangible assets, at cost` → tài sản, ghi Có tài khoản đang chứa khoản chi phí đó. Chuẩn mực kế toán bạn áp dụng quyết định khi nào việc này được phép.
:::

## Những gì được tính

| Thường là tài sản vô hình | Thường là chi phí |
|---|---|
| Phần mềm mua đứt với giấy phép nhiều năm | Phí thuê bao phần mềm hằng tháng |
| Bằng sáng chế hoặc nhãn hiệu bạn trả tiền để có được | Phí gia hạn |
| Phí nhượng quyền hoặc phí giấy phép cho nhiều năm | Phí giấy phép hằng năm |
| Lợi thế thương mại đã trả khi mua lại một doanh nghiệp | Quảng cáo, đào tạo |

Quy định kế toán và thuế đối với tài sản vô hình mỗi nơi một khác. Hãy hỏi kế toán của bạn xem khoản chi nào của bạn đủ điều kiện.
