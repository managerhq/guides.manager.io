---
title: "Phí thanh toán chậm và chiết khấu thanh toán sớm"
description: "Tính phí những khách hàng trả chậm và thưởng cho những khách hàng trả sớm."
sourceHash: "6f0ed76f5a3a"
---
## Phí thanh toán chậm

Phí thanh toán chậm là khoản tính thêm trên một hóa đơn quá hạn. Trong Manager, đó là một chứng từ nhỏ riêng biệt, cộng thêm vào số tiền khách hàng nợ trên hóa đơn đó.

### Thiết lập

1. Bật thẻ `Late Payment Fees` bằng `Customize`.
2. Trên mỗi hóa đơn cần tính phí, hãy đánh dấu `Late payment fees` và nhập tỷ lệ phần trăm hằng tháng. Để tùy chọn này có sẵn trên mọi hóa đơn mới, hãy đặt nó trong `Form Defaults` của hóa đơn bán hàng.

### Tính phí

Manager không âm thầm cộng phí. Nó tính ra những khoản phí nào đã đến hạn rồi hỏi bạn.

1. Mở thẻ `Late Payment Fees`. Nếu có phí đến hạn, Manager hiển thị một thông báo kèm số khoản đang chờ.
2. Mở danh sách đang chờ. Mỗi dòng là một hóa đơn quá hạn cùng khoản phí Manager đã tính.
3. Đánh dấu những khoản bạn muốn tính và bấm `New Late Payment Fee`.

Cách tính phí:

- Khoản phí đầu tiên đến hạn vào ngày liền sau ngày đến hạn của hóa đơn.
- Mỗi khoản phí tiếp theo đến hạn sau khoản trước đó một tháng.
- Số tiền bằng số còn nợ của hóa đơn tại thời điểm đó nhân với tỷ lệ phần trăm hằng tháng.

::: example Phí được tính gộp
Một hóa đơn 100.00 tính phí 1.5% mỗi tháng. Vào ngày liền sau ngày đến hạn, Manager đề xuất khoản phí 1.50 và số còn nợ thành 101.50. Một tháng sau hóa đơn vẫn chưa được thanh toán, nên khoản phí tiếp theo là 1.5% của 101.50, tức 1.52. Mỗi khoản phí được tính trên số tiền đang nợ, bao gồm cả các khoản phí trước đó.
:::

Những chi tiết đáng biết:

- **Mỗi lần một khoản phí cho mỗi hóa đơn.** Nếu một hóa đơn đã trễ nhiều tháng, danh sách đang chờ chỉ hiển thị khoản phí kế tiếp của nó. Tạo khoản phí đó thì danh sách hiển thị khoản tiếp theo. Lặp lại cho đến khi không còn gì đang chờ. Cần làm vậy vì mỗi khoản phí phụ thuộc vào khoản trước nó.
- **Tháng thiếu ngày.** “Một tháng sau” được tính theo lịch. Sau khoản phí ghi ngày 31 tháng 10 là ngày 30 tháng 11, rồi ngày 30 tháng 12.
- **Thời gian được tính từ khoản phí gần nhất trên hóa đơn**, kể cả khoản bạn nhập thủ công. Một khoản phí thủ công ghi ngày hôm nay sẽ đẩy khoản phí tự động kế tiếp sang một tháng sau kể từ hôm nay.
- **Hóa đơn đã thanh toán không phát sinh thêm gì.** Phí dừng lại khi số còn nợ về không.
- Hóa đơn được đánh dấu `Closed invoice` không còn phát sinh phí nữa.

::: tip Thỏa thuận nhận ít hơn
Nếu bạn đồng ý một mức phí thấp hơn để thu được tiền của một hóa đơn cũ, hãy xóa các khoản phí đã tính trên thẻ `Late Payment Fees`, nhập thủ công số tiền đã thỏa thuận thành một khoản phí, và bỏ dấu `Late payment fees` trên hóa đơn để không còn khoản nào được đề xuất nữa.
:::

Bạn cũng có thể nhập phí thủ công: `New Late Payment Fee`, rồi `Date`, `Customer`, `Sales Invoice` và `Amount`.

### Tác dụng của khoản phí

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu (khách hàng, trên hóa đơn đó) | 15.00 | |
| Phí thanh toán chậm (thu nhập) | | 15.00 |

Số còn nợ của hóa đơn tăng thêm đúng bằng khoản phí. Tài khoản thu nhập `Late payment fees` được Manager thêm vào sơ đồ tài khoản của bạn. Bạn có thể đổi tên hoặc chuyển nó sang nhóm khác trong `Settings` → `Chart of Accounts`.

## Chiết khấu thanh toán sớm

Chiết khấu thanh toán sớm là một lời đề nghị: trả trong vòng bấy nhiêu ngày thì được trả ít hơn.

### Đưa ra đề nghị

Trên hóa đơn, đánh dấu `Early payment discount`. Nhập chiết khấu dưới dạng tỷ lệ phần trăm hoặc số tiền, và số ngày trong `If paid within`.

Đề nghị này được in trên hóa đơn. Sổ sách của bạn chưa có gì thay đổi, vì bạn chưa biết khách hàng có nhận chiết khấu hay không.

Số ngày được tính từ ngày phát hành hóa đơn. Tỷ lệ phần trăm được tính trên tổng hóa đơn, đã bao gồm thuế.

Đây không giống cột `Discount` trên các dòng. Chiết khấu trên dòng hạ giá cho mọi khách hàng, ngay lập tức. Chiết khấu thanh toán sớm có điều kiện và áp dụng cho toàn bộ hóa đơn.

### Khi khách hàng nhận chiết khấu

Khách hàng trả số tiền đã giảm đúng hạn. Hãy ghi phiếu thu theo số tiền bạn thực nhận.

Hóa đơn lúc này còn lại một số dư nhỏ: chính là khoản chiết khấu. Manager nhận thấy hóa đơn đã được thanh toán trong thời hạn chiết khấu và liệt kê nó là một khoản chiết khấu đang chờ trên thẻ `Credit Notes`. Mở danh sách đang chờ, đánh dấu hóa đơn và bấm `New Credit Note`. Giấy báo có xóa số dư còn lại và giảm thu nhập của bạn đúng bằng khoản chiết khấu.

Để đủ điều kiện, khách hàng phải trả toàn bộ, trừ phần chiết khấu, trước thời hạn. Một khoản trả một phần nhỏ hơn thế thì không được hưởng chiết khấu.

::: example
Một hóa đơn 300.00 cộng thuế 10% có tổng là 330.00 và đề nghị chiết khấu 5% nếu thanh toán trong vòng 10 ngày. Khoản chiết khấu là 16.50.

Khách hàng trả 313.50 vào ngày thứ 8. Bạn ghi phiếu thu 313.50 cho hóa đơn, còn lại 16.50 phải trả. Manager liệt kê hóa đơn là một khoản chiết khấu đang chờ. `New Credit Note` tạo ra bút toán này:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Bán hàng | 15.00 | |
| Thuế phải nộp | 1.50 | |
| Tài khoản phải thu (khách hàng, trên hóa đơn đó) | | 16.50 |

Hóa đơn giờ có tình trạng `Paid in full`.
:::

Giấy báo có mang ngày bạn tạo nó. Nó dùng cùng tài khoản và mã thuế như các dòng của hóa đơn và phân bổ khoản chiết khấu cho các dòng theo tỷ lệ, nên cả thu nhập lẫn thuế đều giảm.

::: warning Thuế trên khoản chiết khấu
Ở hầu hết các nơi, chiết khấu thanh toán sớm làm giảm giá tính thuế, và giấy báo có làm đúng như vậy. Ở một số nơi, thuế vẫn phải nộp trên giá đầy đủ. Nếu trường hợp đó áp dụng cho bạn, hãy chỉnh sửa giấy báo có và xóa mã thuế khỏi các dòng của nó, để toàn bộ khoản chiết khấu được trừ vào thu nhập. Hãy hỏi kế toán của bạn xem quy định nào được áp dụng.
:::

### Khi khách hàng trả chậm

Họ nợ toàn bộ số tiền. Nếu họ vẫn chỉ trả số tiền đã giảm, hóa đơn vẫn còn một phần chưa thanh toán. Hãy đôn đốc thu phần chênh lệch hoặc phát hành thủ công một giấy báo có cho phần đó.
