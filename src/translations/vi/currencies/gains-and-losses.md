---
title: "Lãi và lỗ chênh lệch tỷ giá"
description: "Con số trong Lãi (lỗ) tỷ giá hoán đổi từ đâu ra, đã thực hiện khác chưa thực hiện thế nào, và cách kiểm tra nó."
sourceHash: "4ab156596423"
---
Nếu bạn có các số dư ngoại tệ, báo cáo thu nhập của bạn có một dòng tên là `Foreign exchange gains (losses)`. Bạn không bao giờ ghi sổ vào đó. Trang này giải thích Manager tính ra con số ấy như thế nào.

## Cách tính

Mỗi khi một báo cáo được lập cho một ngày, Manager làm như sau với từng tài khoản ngân hàng, khách hàng, nhà cung cấp, nhân viên và tài khoản đặc biệt dùng ngoại tệ:

1. Cộng số dư theo **ngoại tệ** tính đến ngày báo cáo.
2. Cộng giá trị mà số dư đó đang được ghi nhận theo **loại tiền tệ mặc định**, dùng tỷ giá tại thời điểm từng giao dịch được nhập.
3. Quy đổi số dư ngoại tệ theo **tỷ giá cuối kỳ**: tỷ giá hối đoái gần nhất vào hoặc trước ngày báo cáo.
4. Chênh lệch giữa bước 3 và bước 2 là khoản lãi hoặc lỗ.

Bảng cân đối kế toán thể hiện số dư theo giá trị tính bằng tỷ giá cuối kỳ. Khoản lãi hoặc lỗ được ghi vào `Foreign exchange gains (losses)`.

Với một kỳ, báo cáo thu nhập thể hiện **mức thay đổi** của con số đó giữa ngày trước khi kỳ bắt đầu và ngày kỳ kết thúc.

::: example
Một tài khoản ngân hàng bằng euro có 5,000 EUR. Số euro này về khi tỷ giá là 1.08, nên sổ sách ghi nhận chúng ở mức 5,400 USD.

| Ngày báo cáo | Tỷ giá cuối kỳ | Giá trị trên bảng cân đối kế toán | Lãi (lỗ) lũy kế đến ngày |
|---|--:|--:|--:|
| 31 tháng 3 | 1.10 | 5,500 | 100 |
| 30 tháng 4 | 1.07 | 5,350 | (50) |

Báo cáo thu nhập tháng 4 thể hiện khoản lỗ 150: mức biến động từ +100 xuống −50.
:::

## Đã thực hiện và chưa thực hiện

| | Ý nghĩa |
|---|---|
| **Chưa thực hiện** | Số dư vẫn còn mở. Khoản lãi mới chỉ tồn tại trên giấy và sẽ thay đổi theo tỷ giá kế tiếp |
| **Đã thực hiện** | Số dư đã được thanh toán hoặc đã được quy đổi. Khoản lãi là cuối cùng |

Báo cáo thu nhập **không** tách riêng hai loại này. `Foreign exchange gains (losses)` là tổng số.

Để xem phần đã thực hiện, dùng `Reports` → `Realized Currency Gains and Losses`. Báo cáo này liệt kê các lần thanh toán kèm `Acquisition cost`, `Settlement amount` và `Realized Gain` của chúng. Phần chưa thực hiện bằng con số trên báo cáo thu nhập trừ đi tổng số của báo cáo này.

::: accountant
Báo cáo lãi lỗ đã thực hiện gộp chung tất cả số dư **theo từng loại tiền tệ**, không theo từng tài khoản, và tính giá vốn cho mỗi lần giảm của khối gộp theo tỷ giá bình quân của khối đó. Do vậy, một lần chuyển tiền giữa hai tài khoản cùng một ngoại tệ không phải là một lần thực hiện lãi lỗ. Nếu quy định thuế của bạn đòi hỏi một phương pháp khác, chẳng hạn nhập trước, xuất trước theo từng hóa đơn, hãy tính bên ngoài Manager.
:::

## Tỷ giá quan trọng nhất: tỷ giá cuối kỳ

Giá trị trên bảng cân đối kế toán của mọi số dư ngoại tệ phụ thuộc vào tỷ giá hối đoái gần nhất vào hoặc trước ngày báo cáo. Nếu tỷ giá euro gần nhất của bạn là từ tháng 1 mà bạn lập bảng cân đối kế toán tháng 6, euro sẽ được định giá theo tỷ giá tháng 1.

Trước khi lập các báo cáo cuối kỳ, hãy nhập tỷ giá cho ngày cuối kỳ. Xem [Thiết lập tiền tệ](/currencies/setup/).

Nếu hoàn toàn không có tỷ giá nào, Manager dùng tỷ giá đầu kỳ, và nếu cũng không có tỷ giá đó thì dùng 1.

## Vì sao con số thay đổi khi tôi không thay đổi gì

Vì nó được tính lại mỗi lần. Thêm một tỷ giá mới làm thay đổi tỷ giá cuối kỳ của mọi báo cáo có ngày vào hoặc sau ngày của tỷ giá đó. Điều này là có chủ ý: nhờ vậy các số dư luôn được thể hiện theo giá trị hiện hành.

Báo cáo của một kỳ đã qua không thay đổi, trừ khi bạn thêm hoặc sửa một tỷ giá có ngày nằm trong hoặc trước kỳ đó, hoặc sửa các giao dịch trong kỳ. Hãy dùng [ngày khóa sổ](/accountants/lock-date/) để ngăn việc đó.

## Kiểm tra một số dư

1. Trên `Summary`, bấm vào tài khoản kiểm soát, ví dụ `Accounts receivable`.
2. Bấm vào số dư của khách hàng dùng ngoại tệ.
3. Danh sách giao dịch hiển thị từng số tiền theo loại tiền tệ của khách hàng và theo loại tiền tệ mặc định, và khoản đánh giá lại trên một dòng riêng.

Số dư ngoại tệ bằng không trong khi số dư theo loại tiền tệ mặc định khác không là bình thường: số tiền theo loại tiền tệ mặc định đó chính là lãi hoặc lỗ đã thực hiện trên các giao dịch đã thanh toán.

## Các vấn đề thường gặp

| Triệu chứng | Nguyên nhân có thể |
|---|---|
| Một khoản lãi hoặc lỗ rất lớn | Loại tiền tệ không có tỷ giá hối đoái (nên 1 đã được dùng), một tỷ giá bị nhập ngược chiều, hoặc một chứng từ được lưu với tỷ giá sai |
| Hóa đơn đã thanh toán đủ vẫn còn một số dư nhỏ | Phiếu thu không có số tiền nguyên tệ, nên tỷ giá trong bảng đã được dùng. Chỉnh sửa phiếu thu và nhập số tiền ngoại tệ |
| Số dư của một tài khoản ngân hàng ngoại tệ trong Manager khác với số dư của ngân hàng | Hãy so sánh theo **ngoại tệ**. Giá trị theo loại tiền tệ mặc định sẽ không bao giờ khớp với bất kỳ con số nào ngân hàng hiển thị |
| Lãi xuất hiện trên một tài khoản mà bạn nghĩ là dùng loại tiền tệ mặc định | Trường `Currency` của nó đã được đặt. Hãy kiểm tra bản ghi |

## Tôi có bao giờ phải ghi bút toán đánh giá lại không?

Không. Và đừng ghi một bút toán “cho chắc”: Manager vẫn sẽ áp dụng phần đánh giá lại của riêng nó và khoản lãi sẽ bị tính hai lần.
