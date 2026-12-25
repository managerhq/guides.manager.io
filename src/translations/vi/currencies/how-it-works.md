---
title: "Đa tiền tệ hoạt động như thế nào"
description: "Những ý tưởng đằng sau ngoại tệ trong Manager, kèm một hóa đơn bằng euro để bạn thử nghiệm."
sourceHash: "e65e509fb28f"
---
Nếu bạn chỉ giao dịch bằng một loại tiền tệ, hãy bỏ qua phần này. Nếu bạn có tài khoản ngân hàng bằng một loại tiền tệ khác, hoặc có khách hàng hay nhà cung cấp lập hóa đơn và thanh toán bằng một loại tiền tệ khác, hãy đọc tiếp.

## Ba ý tưởng

### 1. Một loại tiền tệ mặc định

Sổ sách của bạn được ghi bằng một loại tiền tệ, gọi là **loại tiền tệ mặc định** (kế toán thường gọi là đồng tiền hạch toán). Mọi báo cáo đều dùng đồng tiền này. Bất kỳ số tiền nào bằng loại tiền tệ khác đều được quy đổi sang loại tiền tệ mặc định để ghi sổ.

### 2. Những số dư tồn tại bằng ngoại tệ

Một số đối tượng có số dư thực sự bằng một loại tiền tệ khác: tài khoản ngân hàng bằng euro giữ euro, và khách hàng mà bạn lập hóa đơn bằng euro nợ bạn euro. Manager lưu **số tiền ngoại tệ** và **giá trị theo loại tiền tệ mặc định** của nó song song với nhau.

Những đối tượng sau có thể dùng ngoại tệ:

- tài khoản ngân hàng và tiền mặt
- khách hàng
- nhà cung cấp
- nhân viên
- tài khoản đặc biệt

Mọi thứ khác luôn dùng loại tiền tệ mặc định: các tài khoản thu nhập và chi phí, hàng tồn kho, tài sản cố định, tài khoản vốn và các tài khoản khác trên bảng cân đối kế toán.

### 3. Tỷ giá thay đổi nên giá trị thay đổi

Một euro người ta nợ bạn có giá trị bằng một số đô la khác nhau mỗi ngày. Vì vậy:

- Khi một giao dịch phát sinh, nó được quy đổi theo **tỷ giá của ngày hôm đó** và giá trị theo loại tiền tệ mặc định của nó được cố định.
- Khi bạn xem báo cáo, mọi số dư ngoại tệ còn mở được thể hiện theo **tỷ giá gần nhất vào hoặc trước ngày báo cáo**.
- Phần chênh lệch là **lãi hoặc lỗ chênh lệch tỷ giá**.

Manager tự thực hiện việc đánh giá lại đó, mỗi khi một báo cáo được mở. Bạn không bao giờ phải ghi sổ nó.

## Thử ngay

Sổ sách của bạn dùng đô la Mỹ. Bạn lập hóa đơn 1,000 euro cho một khách hàng. Ví dụ bắt đầu với hai tỷ giá: ngày bạn lập hóa đơn và ngày bạn được thanh toán. Hãy thay đổi chúng.

Sau đó dùng nút “+ Thêm” ở phía trên ví dụ để thêm một báo cáo cuối tháng vào giữa, và tiếp theo là một hóa đơn chưa được thanh toán.

<div data-widget="currency"></div>

Những điều nên thử:

- Đặt hai tỷ giá bằng nhau. Không có lãi hay lỗ.
- Tăng tỷ giá ngày thanh toán. Số euro đổi ra được nhiều đô la hơn số bạn đã ghi nhận là doanh thu: một khoản lãi.
- Khi đã thêm báo cáo cuối tháng, tăng tỷ giá cuối tháng 1. Khoản nợ có giá trị bằng nhiều đô la hơn: một khoản lãi xuất hiện trong tháng 1, dù chưa có gì được thanh toán. Đó là lãi **chưa thực hiện**.
- Thay đổi tỷ giá ngày thanh toán lần nữa. Khi khách hàng đã trả tiền, khoản lãi được cố định theo số tiền thực tế nhận về. Đó là lãi **đã thực hiện**.
- Khi đã thêm hóa đơn chưa thanh toán, bỏ đánh dấu `The customer pays in February`. Khoản nợ vẫn còn mở và tiếp tục được đánh giá lại.

## Cùng ví dụ đó bằng con số

| Ngày | Sự kiện | Tỷ giá (1 EUR =) | Trên sổ sách |
|---|---|--:|---|
| 10 tháng 1 | Hóa đơn 1,000 EUR | 1.10 USD | Khoản phải thu và doanh thu 1,100 USD |
| 31 tháng 1 | Cuối tháng | 1.12 USD | Khoản phải thu thể hiện ở mức 1,120 USD. Lãi tháng 1: 20 |
| 15 tháng 2 | Khách hàng thanh toán; ngân hàng của bạn quy đổi thành 1,150 USD | 1.15 USD | Ngân hàng tăng 1,150 USD. Khoản phải thu được tất toán. Lãi tháng 2: 30 |

Tổng lãi: 50, tức là 1,150 nhận về trừ 1,100 đã ghi nhận là doanh thu.

## Ai quyết định loại tiền tệ của một chứng từ

Trên phần lớn chứng từ, bạn không chọn loại tiền tệ. Nó được xác định theo đối tượng mà chứng từ được lập cho.

| Chứng từ | Loại tiền tệ của nó là loại tiền tệ của |
|---|---|
| Báo giá, đơn đặt hàng, hóa đơn bán hàng; giấy báo có | Khách hàng |
| Báo giá mua hàng, đơn đặt hàng mua, hóa đơn mua hàng; phiếu ghi nợ | Nhà cung cấp |
| Phiếu thu, phiếu chi | Tài khoản ngân hàng hoặc tiền mặt |
| Phiếu trả lương | Nhân viên |
| Bút toán nhật ký, chi phí xin thanh toán | Bạn chọn trên biểu mẫu |

Vì vậy, để lập hóa đơn cho ai đó bằng euro, hãy thiết lập họ là khách hàng dùng euro.

## Lãi và lỗ được ghi vào đâu

Vào một tài khoản trên báo cáo thu nhập: `Foreign exchange gains (losses)`. Manager thêm tài khoản này khi bạn tạo ngoại tệ đầu tiên.

## Bạn cần làm gì

1. Thiết lập loại tiền tệ mặc định và thêm các ngoại tệ. Xem [Thiết lập tiền tệ](/currencies/setup/).
2. Nhập tỷ giá hối đoái đều đặn: ít nhất vào mỗi cuối tháng và cuối năm.
3. Gán loại tiền tệ cho các tài khoản ngân hàng, khách hàng và nhà cung cấp.
4. Nhập giao dịch như bình thường. Xem [Giao dịch bằng ngoại tệ](/currencies/transactions/).

Cách hiểu các con số lãi và lỗ được trình bày trong [Lãi và lỗ chênh lệch tỷ giá](/currencies/gains-and-losses/).
