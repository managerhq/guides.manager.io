---
title: "Giao dịch định kỳ"
description: "Thiết lập các hóa đơn bán hàng, hóa đơn mua hàng, phiếu trả lương và bút toán nhật ký lặp lại, rồi tạo chúng mỗi kỳ chỉ bằng vài cú bấm."
sourceHash: "1a0ba54e5fab"
---
Có những giao dịch tháng nào cũng giống nhau: tiền thuê, hóa đơn phí dịch vụ cố định, tiền lương, khoản trả nợ vay. Giao dịch định kỳ là một mẫu có kèm lịch. Khi đến hạn, Manager nhắc bạn và tạo chứng từ cho bạn.

## Những gì có thể lặp lại

Báo giá, đơn đặt hàng bán, hóa đơn bán hàng, đơn đặt hàng mua, hóa đơn mua hàng, phiếu thu, phiếu chi, chuyển tiền nội bộ, phiếu trả lương và bút toán nhật ký. Mỗi loại dùng được khi thẻ của nó đã được bật.

## Tạo một giao dịch định kỳ

**Từ một chứng từ có sẵn** (dễ nhất): mở chứng từ bằng `View`, bấm `Copy to`, rồi chọn `New Recurring Sales Invoice` hoặc mục tương ứng. Manager sao chép nội dung; bạn thêm lịch.

**Từ đầu:** vào `Settings` → `Recurring Transactions`, chọn loại, rồi bấm nút `New Recurring …`.

### Lịch

| Trường | Ý nghĩa |
|---|---|
| Ngày phát hành tiếp | Chứng từ tiếp theo sẽ mang ngày nào |
| `Every` | Tần suất: một số tháng, tuần hoặc ngày. Nếu là hằng năm, hãy dùng 12 tháng |
| Ngày trong tháng | Với lịch hằng tháng: cùng một ngày mỗi tháng, hoặc ngày cuối tháng |
| Kết thúc | `Until further notice`, hoặc vào một ngày cụ thể |

Phần còn lại của biểu mẫu giống như chứng từ thông thường: khách hàng hoặc nhà cung cấp, các dòng, số tiền, mã thuế. Hóa đơn bán hàng định kỳ còn có thời hạn thanh toán tính bằng ngày.

## Chúng được tạo như thế nào

Giao dịch định kỳ **không được tạo một cách âm thầm**. Manager chờ bạn xác nhận, để không có gì được ghi vào sổ sách hoặc gửi cho khách hàng mà bạn không biết.

1. Khi đến ngày tiếp theo của một mẫu, một con số xuất hiện bên cạnh thẻ liên quan, và thẻ hiển thị thông báo rằng có giao dịch định kỳ đang chờ.
2. Bấm vào thông báo để xem danh sách đang chờ.
3. Đánh dấu những giao dịch cần tạo rồi bấm `Batch Create`.

Mỗi chứng từ:

- mang ngày theo lịch của nó,
- được cấp số tham chiếu tự động kế tiếp, và
- từ đó trở đi là một chứng từ thông thường. Chỉnh sửa nó không làm thay đổi mẫu.

Sau đó, ngày tiếp theo của mẫu được dời tới thêm một chu kỳ.

::: tip Bắt kịp tiến độ
Nếu bạn không mở Manager trong ba tháng, một mẫu hằng tháng sẽ chậm ba kỳ. Mỗi lần `Batch Create` tạo một kỳ, nên hãy lặp lại cho đến khi không còn gì đang chờ.
:::

## Thay đổi hoặc dừng

Vào `Settings` → `Recurring Transactions`, mở mẫu và chỉnh sửa. Các thay đổi áp dụng cho những chứng từ được tạo từ đó trở đi. Để dừng mẫu, hãy đặt ngày kết thúc hoặc xóa mẫu. Những chứng từ đã tạo không bị ảnh hưởng.

Để bỏ qua một kỳ, ví dụ khi khách hàng tạm ngưng thuê bao một tháng, hãy chỉnh sửa mẫu và dời ngày phát hành tiếp đến ngày kế tiếp mà bạn thực sự muốn có chứng từ.

Để thay đổi riêng một chứng từ, hãy tạo nó trước rồi chỉnh sửa chứng từ đó.

## Những khoản thay đổi đôi chút

Nếu số tiền mỗi lần một khác, chẳng hạn hóa đơn tiền điện, giao dịch định kỳ vẫn giúp bạn đỡ việc: tạo chứng từ từ danh sách đang chờ, rồi sửa số tiền trên chứng từ.

## Gợi ý

| Định kỳ | Dùng cho |
|---|---|
| Hóa đơn bán hàng | Tiền thuê tính cho người thuê, phí dịch vụ cố định, thuê bao, hợp đồng bảo trì |
| Hóa đơn mua hàng | Tiền thuê, hợp đồng thuê tài sản, các kỳ phí bảo hiểm, thuê bao phần mềm |
| Phiếu chi | Trả nợ vay, lệnh chi định kỳ |
| Phiếu trả lương | Nhân viên hưởng lương cố định |
| Bút toán nhật ký | Phân bổ dần một khoản trả trước theo từng tháng, một khoản trích trước hằng tháng |
| Chuyển tiền nội bộ | Khoản chuyển đều đặn sang tài khoản tiết kiệm hoặc tài khoản dự phòng thuế |
