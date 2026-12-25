---
title: "Thanh toán cho nhà cung cấp"
description: "Ghi nhận việc thanh toán hóa đơn của nhà cung cấp, thanh toán một phần, trả trước và bù trừ công nợ."
sourceHash: "f6985db32757"
---
Khi trả tiền cho hóa đơn của nhà cung cấp, bạn ghi một phiếu chi vào `Accounts payable`. Chi phí đã được tính khi bạn nhập hóa đơn mua hàng, vì vậy phiếu chi không được ghi vào tài khoản chi phí thêm lần nữa.

## Cách nhanh

1. Mở hóa đơn mua hàng bằng `View`.
2. Bấm `Copy to` → `New Payment`.
3. Manager điền sẵn nhà cung cấp, tài khoản, hóa đơn và số tiền còn phải trả. Đặt `Date` và chọn tài khoản trong `Paid from`.
4. Bấm `Create`.

## Cách dài

Trên một phiếu chi mới:

1. `Payee`: `Supplier`, rồi chọn nhà cung cấp.
2. Trên dòng, `Account`: `Accounts payable`. Sau đó chọn `Supplier`, rồi chọn `Invoice` hoặc để nguyên `Automatic`.
3. Nhập số tiền.

## Phiếu chi làm gì

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải trả (nhà cung cấp) | 550.00 | |
| Tiền mặt và các khoản tương đương tiền (tài khoản ngân hàng) | | 550.00 |

## Nhiều hóa đơn trong một phiếu chi

Thêm mỗi hóa đơn một dòng, hoặc dùng một dòng duy nhất với `Invoice` để ở `Automatic`. Việc tự động khớp hoạt động giống như với khách hàng: tiền được phân bổ cho các hóa đơn chưa thanh toán của nhà cung cấp theo thứ tự ngày đáo hạn. Xem [Thu tiền khách hàng](/sales/getting-paid/) để biết quy tắc và một ví dụ bạn có thể thử.

Để trả hết mọi khoản bạn nợ một nhà cung cấp mà vẫn nêu rõ từng hóa đơn: mở `Reports` → `Supplier Statements (Unpaid Invoices)`, xem bản kê công nợ của nhà cung cấp đó và bấm `Copy to` → `New Payment`. Phiếu chi có sẵn một dòng cho mỗi hóa đơn chưa thanh toán. Xóa những dòng bạn chưa trả, chọn tài khoản trong `Paid from` và bấm `Create`.

## Thanh toán một phần

Nhập số tiền bạn đã trả. Hóa đơn vẫn giữ một khoản `Balance due` cho phần còn lại.

## Trả trước

Một số nhà cung cấp muốn nhận tiền cọc trước khi giao hàng.

1. Ghi một phiếu chi vào `Accounts payable` → nhà cung cấp, không chọn hóa đơn.
2. Tình trạng của nhà cung cấp chuyển thành `Overpaid`: họ nợ bạn hàng hoặc tiền.
3. Khi hóa đơn của họ đến và bạn nhập vào, khoản tiền cọc tự động được trừ vào hóa đơn đó.

Trên khoản tiền cọc:

- Đừng chọn `Item`, kể cả khi tiền cọc là để mua hàng tồn kho. Chưa có gì được mua cả. Hàng hóa sẽ được ghi nhận bằng hóa đơn mua hàng.
- Để trống `Tax Code`, trừ khi quy định thuế của bạn coi chính khoản tiền cọc là chịu thuế. Hãy hỏi kế toán của bạn nếu bạn không chắc.

Cách xử lý này cũng phù hợp với tiền cọc khách sạn, khoản trả trước cho công ty điện nước, hoặc tiền cọc thuê nhà trả cho chủ nhà, miễn là nhà cung cấp sẽ xuất hóa đơn cho bạn sau đó. Khoản tiền cọc chỉ được dùng hết bởi một hóa đơn mua hàng. Một phiếu chi thông thường ghi vào tài khoản chi phí sẽ để khoản cọc nằm nguyên ở đó.

## Chiết khấu thanh toán sớm

Một nhà cung cấp giảm 5% nếu bạn thanh toán trong vòng 10 ngày. Bạn nhận ưu đãi đó. Khoản chiết khấu là một khoản giảm giá, và bạn cần cho Manager biết về nó, nếu không hóa đơn sẽ mãi còn 5% chưa thanh toán.

Một hóa đơn 300.00 cộng thuế 10% là 330.00. Bạn trả 313.50. Khoản chiết khấu là 16.50.

**Dùng phiếu ghi nợ.** Nhập một [phiếu ghi nợ](/purchases/debit-notes/) cho nhà cung cấp, với hóa đơn được chọn trong `Purchase Invoice`:

- Dòng: cùng tài khoản chi phí như trên hóa đơn, hoặc một tài khoản riêng như “Chiết khấu được hưởng” nếu bạn muốn thấy mình tiết kiệm được bao nhiêu. `Unit price` 16.50, cùng `Tax Code`, và đánh dấu `Amounts are tax inclusive`.

Số dư của hóa đơn giảm còn 313.50. Hãy trả số tiền đó.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải trả (nhà cung cấp) | 16.50 | |
| Tài khoản chi phí | | 15.00 |
| Thuế phải nộp | | 1.50 |

**Không dùng phiếu ghi nợ.** Đưa khoản chiết khấu vào ngay phiếu chi, thành dòng thứ hai với số tiền âm:

| Dòng | Tài khoản | Mã số thuế | Số tiền |
|---|---|---|--:|
| 1 | `Accounts payable` → nhà cung cấp → hóa đơn | | 330.00 |
| 2 | Tài khoản chi phí | 10% | −16.50 |

Phiếu chi có tổng là 313.50, hóa đơn được thanh toán đủ, và các bút toán giống hệt như trên.

Nếu hóa đơn có các dòng chịu thuế suất khác nhau, hãy dùng một dòng chiết khấu cho mỗi mức thuế suất.

::: warning Chiết khấu có làm giảm thuế không?
Ở hầu hết các nơi, chiết khấu thanh toán sớm làm giảm giá mua, nên cũng làm giảm số thuế bạn được khấu trừ, như ví dụ trên. Ở một số nơi thì không. Khi đó đừng chọn mã thuế trên dòng chiết khấu. Hãy kiểm tra quy định tại nơi bạn hoạt động.
:::

## Nhà cung cấp ghi có cho bạn

Nếu nhà cung cấp giảm số tiền bạn nợ, hãy nhập một [phiếu ghi nợ](/purchases/debit-notes/). Nếu họ gửi trả tiền, hãy ghi một phiếu thu từ nhà cung cấp vào `Accounts payable`.

## Bù trừ với số dư của khách hàng

Khi cùng một bên vừa là khách hàng vừa là nhà cung cấp và hai bên đồng ý bù trừ hai số dư, hãy dùng một bút toán nhật ký:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải trả → nhà cung cấp | 300.00 | |
| Tài khoản phải thu → khách hàng | | 300.00 |

## Lên kế hoạch thanh toán

`Reports` → `Aged Payables` cho thấy các hóa đơn chưa thanh toán theo tuổi nợ. Trên thẻ `Purchase Invoices`, hãy sắp xếp theo `Due date` hoặc `Days overdue`.

## Các khoản chi đến từ dữ liệu ngân hàng nhập vào

Nếu bạn trả tiền qua ngân hàng trực tuyến rồi nhập sao kê vào, khoản chi sẽ xuất hiện ở trạng thái chưa phân loại. Hãy phân loại nó vào `Accounts payable` → nhà cung cấp. Một [quy tắc ngân hàng](/banking/bank-rules/) có thể làm việc này cho những nhà cung cấp bạn trả tiền thường xuyên.
