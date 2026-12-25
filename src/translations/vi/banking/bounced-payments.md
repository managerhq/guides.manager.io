---
title: "Khoản thanh toán bị trả lại và bị hủy"
navTitle: "Thanh toán bị trả lại"
description: "Cần làm gì khi séc của khách hàng bị trả lại do không được thanh toán, hoặc ngân hàng thu hồi một khoản tiền gửi mà bạn đã ghi nhận."
sourceHash: "15e4fd83a520"
---
Bạn đã ghi một phiếu thu từ khách hàng. Sau đó séc bị trả lại do không được thanh toán, hoặc ngân hàng hủy khoản tiền đã ghi có. Khách hàng vẫn còn nợ bạn, và sổ sách của bạn phải thể hiện điều đó.

Dùng cách nào trong ba cách xử lý tùy thuộc vào một câu hỏi: **số tiền đó đã từng xuất hiện trên sao kê ngân hàng của bạn chưa?**

| Điều đã xảy ra ở ngân hàng | Cần làm gì trong Manager |
|---|---|
| Chưa có gì. Séc sẽ được xuất trình lại | Để phiếu thu ở trạng thái chờ xử lý |
| Không có gì. Séc không có giá trị và chưa hề lên sao kê của bạn | Xóa phiếu thu |
| Khoản tiền gửi đã xuất hiện trên sao kê rồi bị thu hồi | Ghi nhận khoản bị hủy thành một phiếu chi |

## Để ở trạng thái chờ xử lý

Dùng cách này khi vấn đề chỉ là tạm thời và ngân hàng sẽ chấp nhận lại tờ séc.

Chỉnh sửa phiếu thu, đặt `Cleared` thành `On a later date` và để trống ngày. Phiếu thu lúc này ở trạng thái `Pending`. Khi séc cuối cùng được thanh toán, hãy nhập ngày.

Cách này chỉ dùng được với tài khoản ngân hàng đã đánh dấu `Can have pending transactions`. Xem [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/).

## Xóa phiếu thu

Một tờ séc không bao giờ được thanh toán thì cũng giống như chưa hề có khoản thanh toán nào. Nếu nó chưa từng xuất hiện trên sao kê ngân hàng của bạn, hãy xóa phiếu thu. Hóa đơn trở lại trạng thái chưa thanh toán.

::: warning Không dùng cho bán hàng thu tiền ngay
Nếu phiếu thu là một lần bán hàng thu tiền ngay, không có hóa đơn bán hàng đi kèm, thì phiếu thu là ghi nhận duy nhất về lần bán đó và về hàng tồn kho đã xuất đi. Xóa phiếu thu là xóa luôn lần bán hàng. Thay vào đó, hãy ghi đảo lại như mô tả bên dưới.
:::

## Ghi nhận khoản bị hủy

Nếu ngân hàng đã ghi nhận khoản tiền gửi rồi sau đó thu hồi, sao kê của bạn có hai dòng: tiền vào và tiền ra. Sổ sách của bạn cần cả hai, nếu không tài khoản sẽ không [đối chiếu khớp](/banking/reconciliation/) được.

Giữ nguyên phiếu thu ban đầu. Ghi một phiếu chi cho số tiền đã đi ra:

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày ngân hàng hủy khoản tiền gửi |
| `Paid from` | Tài khoản ngân hàng |
| `Payee` | `Customer`, rồi chọn khách hàng |
| `Account` | `Accounts receivable`, rồi khách hàng, rồi chính hóa đơn mà phiếu thu đã được áp dụng |
| Số tiền | Số tiền của tờ séc |
| `Description` | Ví dụ “Séc 1234 bị trả lại do không được thanh toán” |

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu (khách hàng) | 550.00 | |
| Tiền mặt và các khoản tương đương tiền (tài khoản ngân hàng) | | 550.00 |

Hóa đơn lại ở trạng thái chưa thanh toán và hiển thị là quá hạn nếu ngày đến hạn đã qua.

Nếu bạn nhập sao kê ngân hàng, khoản bị hủy tự đến dưới dạng một phiếu chi chưa phân loại. Hãy phân loại nó theo cùng cách trên.

### Nếu không có hóa đơn

Với bán hàng thu tiền ngay, không có hóa đơn nào để mở lại và có thể cũng chưa có hồ sơ khách hàng. Hãy tạo khách hàng, rồi ghi phiếu chi vào `Accounts receivable` và khách hàng đó, không chọn hóa đơn. Lần bán hàng và biến động hàng tồn kho vẫn giữ nguyên, và khách hàng giờ đang nợ bạn số tiền đó.

Khi họ thanh toán đàng hoàng, hãy ghi một phiếu thu vào `Accounts receivable` và khách hàng đó. Nếu họ không bao giờ trả, hãy xóa sổ số dư đó như một khoản nợ khó đòi: xem [Bút toán nhật ký](/accountants/journal-entries/#write-off-a-bad-debt).

## Phí của ngân hàng

Khoản phí ngân hàng thu của bạn vì tờ séc bị trả lại là một phiếu chi riêng: `Payee` là ngân hàng, tài khoản là tài khoản chi phí phí ngân hàng của bạn.

Nếu bạn tính lại khoản phí đó cho khách hàng, hãy lập một hóa đơn bán hàng riêng cho nó. Đừng cộng nó vào khoản bị hủy.
