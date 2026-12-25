---
title: "Tài khoản “Đang đợi” (tài khoản tạm treo)"
description: "Tài khoản “Đang đợi” là gì, những gì đưa số tiền vào đó và cách xử lý hết số dư của nó."
sourceHash: "a7119c5a9774"
---
`Suspense` là nơi Manager đặt một số tiền khi không biết số tiền đó thuộc về đâu. Trong kế toán, đây là tài khoản tạm treo. Nó cho phép bạn lưu công việc còn dang dở mà sổ sách không bị mất cân đối.

Tài khoản này xuất hiện trên thẻ `Summary`, dưới `Equity`, chỉ khi có số dư. **Một bộ sổ đã hoàn chỉnh không có dòng “Đang đợi”.**

Bạn không thể tạo, đổi tên, di chuyển hay xóa `Suspense`, và nó không được liệt kê trong sơ đồ tài khoản. Ở bất kỳ biểu mẫu nào hiển thị `Suspense` bằng chữ màu xám trong một trường tài khoản còn trống, đó là nơi số tiền sẽ được đưa vào cho đến khi bạn chọn một tài khoản.

## Những gì đưa số tiền vào tài khoản “Đang đợi”

| Nguyên nhân | Cách sửa |
|---|---|
| Một dòng trên phiếu thu, phiếu chi hoặc hóa đơn không có `Account` và không có `Item` | Mở chứng từ và chọn tài khoản |
| Giao dịch ngân hàng nhập vào mà chưa được phân loại | Phân loại chúng: xem [Nhập sao kê ngân hàng](/banking/import-bank-statements/) |
| Một dòng dùng tài khoản kiểm soát nhưng thiếu tài khoản chi tiết, ví dụ `Accounts receivable` không có khách hàng hoặc `Fixed assets, at cost` không có tài sản | Chọn khách hàng, nhà cung cấp, tài sản, nhân viên hoặc tài khoản chi tiết khác |
| Một bút toán nhật ký có tổng Nợ và tổng Có khác nhau | Sửa bút toán |
| Một phiếu thu hoặc phiếu chi có đánh dấu chọn `Fixed total`, trong đó các dòng cộng lại không bằng tổng số | Sửa các dòng hoặc tổng số |
| Một phiếu thu hoặc phiếu chi không chọn tài khoản ngân hàng | Chọn tài khoản |
| Một mục ngoài hàng tồn kho chưa được đặt tài khoản | Đặt tài khoản cho mục đó trong `Settings` → `Non-inventory Items` |
| Một khoản mục lương chưa được đặt tài khoản | Đặt tài khoản trong `Settings` → `Payslip Items` |
| Một chi phí xin thanh toán không chọn gì trong `Paid by` | Mở chi phí xin thanh toán đó và chọn người đã trả |

## Xử lý hết số dư

1. Trên thẻ `Summary`, bấm vào số dư của `Suspense`.
2. Manager liệt kê mọi giao dịch góp phần tạo nên số dư đó.
3. Mở từng giao dịch bằng `Edit` và hoàn thiện nó.

Khi giao dịch cuối cùng được sửa xong, dòng này biến mất.

::: warning Đừng xóa số dư “Đang đợi” bằng bút toán nhật ký
Một bút toán nhật ký chuyển số dư sang nơi khác sẽ làm dòng này biến mất nhưng để nguyên mọi giao dịch bị lỗi. Khi đó cả bảng cân đối kế toán lẫn báo cáo thu nhập đều sai, và các vấn đề khó tìm hơn nhiều. Hãy sửa chính các giao dịch đó.
:::

::: tip Nhiều giao dịch cùng lúc
Nếu hàng chục giao dịch nằm trong tài khoản “Đang đợi” vì cùng một lý do, ví dụ hàng trăm dòng ngân hàng nhập vào, đừng sửa từng cái một. Hãy dùng [quy tắc ngân hàng](/banking/bank-rules/) cho các dòng nhập vào, hoặc `Batch Update` cho những trường hợp khác. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).
:::

## Có khi nào tôi nên chủ động ghi vào tài khoản “Đang đợi” không?

Đôi khi, trong thời gian ngắn. Nếu tiền về mà bạn chưa biết khoản đó là gì, ghi nhận nó mà không chọn tài khoản vẫn tốt hơn là đoán: nó sẽ nằm trong `Suspense`, nơi bạn không thể quên. Hãy quay lại sửa khi bạn đã biết.

Đừng dùng tài khoản này làm nơi chứa lâu dài cho bất cứ thứ gì, và hãy xử lý hết số dư của nó trước khi lập báo cáo để khai thuế hoặc gửi cho kế toán của bạn.
