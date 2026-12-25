---
title: "Ngày khóa sổ"
description: "Ngăn việc thêm, thay đổi hoặc xóa giao dịch trong một kỳ đã hoàn tất."
sourceHash: "39a4e0c0ca23"
---
Vì Manager tính các báo cáo từ chứng từ của bạn, thay đổi một chứng từ cũ sẽ làm thay đổi các báo cáo cũ. Điều đó hữu ích khi kỳ còn mở và nguy hiểm khi kỳ đã được báo cáo. Ngày khóa sổ bảo vệ các kỳ đã hoàn tất.

## Đặt ngày khóa sổ

1. Vào `Settings` → `Lock Date`.
2. Đánh dấu chọn `Lock accounting periods`.
3. Nhập ngày cuối cùng của kỳ bạn muốn bảo vệ vào `Until`.
4. Bấm `Update`.

Một biểu tượng ổ khóa xuất hiện ở phía trên cùng của doanh nghiệp khi ngày khóa sổ đang được đặt. Di chuột lên đó để xem ngày. Bấm vào đó để đi thẳng đến biểu mẫu `Lock Date`.

## Những gì bị chặn

Giao dịch có ngày **vào hoặc trước** ngày khóa sổ không thể:

- được tạo,
- bị xóa, hoặc
- được chỉnh sửa theo cách làm thay đổi số liệu kế toán.

Trên một giao dịch đã khóa, bạn vẫn có thể sửa những thứ không ảnh hưởng đến số liệu, chẳng hạn phần mô tả.

Ngày khóa sổ cũng chặn:

- tỷ giá hối đoái và chi phí đơn vị hàng tồn kho có ngày nằm trong kỳ đã khóa,
- `Batch Delete` đối với các giao dịch đã khóa,
- các dòng sao kê ngân hàng nhập vào có ngày vào hoặc trước ngày khóa sổ, những dòng này bị bỏ qua.

`Inventory Cost Correction` chỉ tính lại cho những ngày sau ngày khóa sổ.

## Khi nào nên dời ngày khóa sổ

| Khi | Đặt ngày khóa sổ là |
|---|---|
| Bạn đã nộp tờ khai thuế cho một kỳ | Ngày cuối cùng của kỳ đó |
| Kế toán của bạn đã hoàn tất báo cáo tài chính năm | Ngày kết thúc năm tài chính |
| Bạn đã làm xong và kiểm tra một tháng | Ngày cuối cùng của tháng đó, nếu bạn muốn kiểm soát theo từng tháng |

## Thay đổi một kỳ đã khóa

Nếu bạn buộc phải sửa một điều gì đó trong kỳ đã khóa:

1. Vào `Settings` → `Lock Date` và lùi ngày lại, hoặc bỏ đánh dấu ô đó.
2. Thực hiện thay đổi.
3. Đặt lại ngày khóa sổ.

Khi khóa đang tắt, ổ khóa được hiển thị ở trạng thái mở, để nhắc bạn bật khóa lại.

Ngày khóa sổ là biện pháp phòng ngừa sơ suất, không phải hàng rào bảo mật: bất kỳ ai mở được thiết lập `Lock Date` đều có thể thay đổi nó. Trên phiên bản máy chủ và phiên bản đám mây, chỉ cấp quyền đó cho những người cần có. Xem [Người dùng và phân quyền](/admin/users-and-permissions/).

::: warning Cân nhắc trước khi mở khóa
Nếu số liệu của kỳ đã được gửi cho cơ quan thuế, ngân hàng hoặc cổ đông, một thay đổi sẽ khiến sổ sách không còn khớp với những gì đã báo cáo. Thường thì tốt hơn là thực hiện điều chỉnh trong kỳ hiện tại và ghi chú lý do.
:::
