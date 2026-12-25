---
title: "Thu tiền khách hàng"
description: "Ghi nhận khoản thanh toán của khách hàng cho một hóa đơn. Thanh toán một phần, một khoản thanh toán cho nhiều hóa đơn, tiền cọc, và cách Manager tự khớp các khoản thanh toán."
sourceHash: "1d26f8855b38"
---
Khi khách hàng thanh toán một hóa đơn, bạn ghi một phiếu thu. Phiếu thu được ghi vào `Accounts receivable`, không phải vào tài khoản bán hàng: khoản bán hàng đã được tính khi bạn phát hành hóa đơn. Ghi nó là bán hàng thêm lần nữa sẽ thành tính hai lần.

## Cách nhanh

1. Mở hóa đơn bằng `View`.
2. Bấm `Copy to` → `New Receipt`.
3. Manager điền sẵn khách hàng, tài khoản, hóa đơn và số còn nợ. Hãy đặt `Date`, chọn tài khoản trong `Received in`, và đổi số tiền nếu đó là thanh toán một phần.
4. Bấm `Create`.

## Cách đầy đủ

Trên một phiếu thu mới:

1. `Paid by`: `Customer`, rồi chọn khách hàng.
2. Trên dòng, `Account`: `Accounts receivable`.
3. Hai trường nữa xuất hiện. `Customer`: chọn khách hàng. `Invoice`: chọn hóa đơn, hoặc cứ để hiển thị `Automatic`.
4. Nhập số tiền.

## Ảnh hưởng đến sổ sách của bạn

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tiền mặt và các khoản tương đương tiền (tài khoản ngân hàng) | 1,100.00 | |
| Tài khoản phải thu (khách hàng) | | 1,100.00 |

Lợi nhuận không bị ảnh hưởng.

## Thanh toán một phần

Nhập số tiền thực nhận. Hóa đơn vẫn ở trạng thái `Coming due` hoặc `Overdue` với `Balance due` nhỏ hơn. Ghi khoản thanh toán tiếp theo theo cùng cách đó.

## Một khoản thanh toán cho nhiều hóa đơn

Chọn một trong hai cách:

- thêm một dòng cho mỗi hóa đơn, mỗi dòng có `Accounts receivable`, khách hàng, hóa đơn và số tiền dành cho hóa đơn đó; hoặc
- dùng một dòng, để `Invoice` ở `Automatic`, và để Manager phân bổ số tiền.

Từ báo cáo `Customer Statements (Unpaid Invoices)`, `Copy to` → `New Receipt` tạo một phiếu thu có một dòng cho mỗi hóa đơn chưa thanh toán.

## Khớp tự động

Khi tiền được ghi Có cho một khách hàng mà không chỉ rõ hóa đơn, Manager tự áp số tiền đó giúp bạn:

1. Nó lấy các hóa đơn chưa thanh toán của khách hàng theo thứ tự **ngày đến hạn**, sớm nhất trước. Các hóa đơn đến hạn cùng ngày được xếp theo số tham chiếu.
2. Nó thanh toán hết hóa đơn đầu tiên, rồi chuyển phần còn lại sang hóa đơn kế tiếp.
3. Phần còn thừa sau khi mọi hóa đơn đã được thanh toán nằm lại trên tài khoản của khách hàng dưới dạng khoản dư có, và được hóa đơn tiếp theo của họ sử dụng.

Chỉ rõ một hóa đơn trên dòng sẽ thay thế cách khớp này đối với số tiền đó.

Hãy thử. Khách hàng dưới đây có ba hóa đơn chưa thanh toán. Nhập một số tiền nhận được và xem nó đi đâu. Sau đó dùng nút “+ Thêm” ở phía trên để chỉ rõ một hóa đơn trên dòng phiếu thu.

<div data-widget="allocation"></div>

Cách khớp tương tự cũng áp dụng cho giấy báo có không chọn hóa đơn, và ở phía mua hàng là cho các khoản bạn thanh toán cho nhà cung cấp.

::: tip Khi nào nên chỉ rõ hóa đơn
Cứ để tự động khi khách hàng chỉ đơn giản trả những gì họ nợ, cũ nhất trước. Hãy chỉ rõ hóa đơn khi khách hàng cho bạn biết họ đang trả hóa đơn nào, nhất là khi họ đang khiếu nại một hóa đơn cũ hơn.
:::

## Tiền cọc và thanh toán trước

Khách hàng trả tiền trước khi bạn lập hóa đơn.

1. Ghi phiếu thu vào `Accounts receivable` → khách hàng. Không có hóa đơn nào để chọn.
2. `Status` của khách hàng chuyển thành `Overpaid` và số dư của họ âm: bạn nợ họ hàng hóa hoặc phải trả lại tiền cho họ.
3. Khi bạn phát hành hóa đơn, tiền cọc tự động được áp vào hóa đơn đó.

Cho đến lúc đó, số tiền này chưa phải là thu nhập. Nó nằm trong tài khoản ngân hàng của bạn, nhưng bạn đang nợ khách hàng khoản đó.

Những điều cần lưu ý:

- **Đừng chọn `Item`** trên dòng tiền cọc, kể cả khi tiền cọc là cho hàng hóa. Chọn mặt hàng sẽ ghi nhận một khoản bán hàng. Khoản bán hàng sẽ được ghi nhận sau, bằng hóa đơn.
- **Thuế.** Tiền cọc thường không mang `Tax Code`, vì chưa có gì được cung cấp. Một số cơ quan thuế lại đánh thuế tiền cọc ngay khi nhận. Hãy kiểm tra quy định ở nơi bạn hoạt động.
- **Người khác trả tiền cọc.** Đặt `Paid by` thành `Other` và gõ tên người trả. Khi đó trên dòng `Accounts receivable` bạn có thể chọn bất kỳ khách hàng nào.
- **Tiền cọc chỉ được sử dụng bởi hóa đơn.** Nếu về sau bạn ghi khoản bán hàng bằng một phiếu thu thông thường vào tài khoản thu nhập, tiền cọc vẫn nằm nguyên trên tài khoản của khách hàng. Hãy phát hành hóa đơn cho khoản bán hàng, rồi ghi phiếu thu cho hóa đơn đó đối với phần mà tiền cọc chưa trang trải.
- **Khách hàng có các hóa đơn cũ chưa thanh toán.** Tiền cọc ghi theo cách này được áp vào các hóa đơn đó trước, ngày đến hạn sớm nhất trước, và điều đó có thể không đúng với thỏa thuận của bạn. Để tránh điều này, hãy giữ tiền cọc ngoài `Accounts receivable` như mô tả tiếp theo.

### Giữ riêng tiền cọc

Nếu một khoản tiền cọc không được phép bị các hóa đơn khác nuốt mất, hoặc bạn muốn tiền cọc hiện thành một con số riêng trên bảng cân đối kế toán, hãy giữ nó trong một [tài khoản đặc biệt](/assets/special-accounts/).

1. Tạo một tài khoản đặc biệt cho tiền cọc của khách hàng, trong một tài khoản kiểm soát thuộc nợ phải trả, chẳng hạn “Tiền cọc của khách hàng đang giữ”.
2. Ghi phiếu thu vào tài khoản đặc biệt đó thay vì `Accounts receivable`. Các hóa đơn của khách hàng vẫn chưa thanh toán và tài khoản đặc biệt cho biết số tiền bạn đang giữ.
3. Khi lập hóa đơn cho công việc, hãy thêm vào hóa đơn một dòng cho chính tài khoản đặc biệt đó với tiền cọc là số âm. Tổng hóa đơn là số khách hàng còn phải trả, và tài khoản đặc biệt trở về không.

::: example
Một khách hàng có hai hóa đơn chưa thanh toán trả 5,000 tiền cọc cho một đơn hàng mới. Nếu ghi vào `Accounts receivable`, 5,000 đó sẽ thanh toán hết hai hóa đơn cũ. Nếu ghi vào tài khoản đặc biệt, các hóa đơn cũ vẫn phải trả. Về sau đơn hàng được lập hóa đơn 12,000 với dòng thứ hai là −5,000 ghi vào tài khoản đặc biệt, nên hóa đơn yêu cầu trả 7,000.
:::

Việc này là tùy chọn. Với hầu hết doanh nghiệp, cách đơn giản ở trên là đủ.

## Trả thừa

Nếu khách hàng trả nhiều hơn số họ nợ, hãy ghi đúng số bạn nhận được. Phần thừa nằm lại trên tài khoản của họ dưới dạng khoản dư có. Bạn có thể để dành cho hóa đơn tiếp theo hoặc [hoàn lại](/sales/credit-notes/).

## Khi việc khớp làm bạn bất ngờ

### Hóa đơn mới đã được thanh toán một phần

Bạn tạo một hóa đơn và `Balance due` của nó thấp hơn tổng ngay lập tức. Khách hàng có khoản dư có trên tài khoản, và Manager đã dùng nó. Thường thì như vậy là đúng: bạn không nên đòi khách hàng số tiền mà bạn đang giữ sẵn.

Nếu bạn không ngờ là có khoản dư có, hãy tìm xem nó từ đâu ra:

1. Bấm vào `Balance due` của hóa đơn. Danh sách cho biết phiếu thu hoặc giấy báo có nào đã được áp vào.
2. Để thấy toàn cảnh, bấm vào con số `Accounts receivable` của khách hàng trên thẻ `Customers`, hoặc tạo báo cáo `Customer Statements (Transactions)` cho họ.

Những nguyên nhân thường gặp:

| Nguyên nhân | Cách xử lý |
|---|---|
| Khách hàng thực sự đã trả thừa hoặc trả trước | Không cần làm gì. Như vậy là đúng |
| Một phiếu thu bị ghi cho nhầm khách hàng | Chỉnh sửa phiếu thu và chọn đúng khách hàng |
| Một phiếu thu hoặc giấy báo có dành cho một hóa đơn cụ thể bị để ở `Automatic`, mà hóa đơn đó không phải là cũ nhất | Chỉnh sửa nó và chọn hóa đơn |

### Một hóa đơn hiển thị `Overpaid`

Số tiền được áp vào hóa đơn nhiều hơn tổng của nó, nên `Balance due` của nó âm. Bấm vào `Balance due` để xem mọi thứ đã được áp vào, rồi chỉnh sửa giao dịch bị sai.

| Nguyên nhân | Cách xử lý |
|---|---|
| Khách hàng trả nhiều hơn hóa đơn | Chỉnh sửa phiếu thu và tách thành hai dòng: số tiền của hóa đơn với hóa đơn được chọn, và phần còn lại với `Invoice` để ở `Automatic`. Phần còn lại được áp vào các hóa đơn chưa thanh toán khác của họ hoặc nằm lại dưới dạng khoản dư có |
| Một phiếu thu chỉ nhầm hóa đơn | Chỉnh sửa phiếu thu và chọn đúng hóa đơn |
| Một giấy báo có chỉ định một hóa đơn đã được thanh toán | Số dư của khách hàng không có gì sai. Để khoản ghi giảm chuyển được sang các hóa đơn khác, hãy chỉnh sửa giấy báo có và xóa `Sales Invoice` |
| Bạn chỉ định một hóa đơn trên phiếu thu trong khi khách hàng muốn trả hóa đơn khác | Xem ví dụ |

::: example Chỉ nhầm hóa đơn
Một khách hàng có hai hóa đơn chưa thanh toán: một hóa đơn cũ hơn 5,000 và một hóa đơn mới hơn 150.

1. Họ trả 150 mà không nói trả cho khoản nào. Bạn ghi nó cho hóa đơn cũ hơn, giờ hóa đơn này hiển thị còn nợ 4,850.
2. Họ trả 5,000 và nói đó là cho hóa đơn cũ hơn. Bạn ghi đúng như vậy.

Hóa đơn cũ hơn giờ ở trạng thái `Overpaid` với số thừa 150 và hóa đơn mới hơn vẫn hiển thị còn nợ 150, dù khách hàng không nợ gì. Sai sót nằm ở phiếu thu đầu tiên. Hãy chỉnh sửa nó và xóa trường `Invoice`. Manager chuyển 150 sang hóa đơn còn cần đến nó, và cả hai đều hiển thị `Paid in full`.
:::

Một hóa đơn `Overpaid` không có nghĩa là tổng số của khách hàng bị sai. `Accounts receivable` của khách hàng vẫn như nhau trong cả hai trường hợp. Nó có nghĩa là tiền đang nằm ở nhầm chứng từ. Hãy xử lý dứt điểm những trường hợp này trước khi gửi bản kê công nợ.

## Thanh toán bằng thứ khác ngoài tiền

| Tình huống | Cách ghi nhận |
|---|---|
| Khách hàng trả lại hàng hoặc bạn đồng ý giảm giá | Một [giấy báo có](/sales/credit-notes/) |
| Khách hàng khấu trừ thuế từ khoản thanh toán | [Thuế khấu trừ tại nguồn](/tax/withholding-tax/) |
| Bạn nợ tiền chính đối tác đó với tư cách nhà cung cấp và hai bên đồng ý bù trừ | Một bút toán nhật ký: ghi Nợ `Accounts payable` → nhà cung cấp, ghi Có `Accounts receivable` → khách hàng |
| Khoản nợ sẽ không bao giờ được trả | Xóa sổ khoản nợ: xem [Bút toán nhật ký](/accountants/journal-entries/) |
| Ngân hàng trừ một khoản phí vào khoản thanh toán | Hai dòng trên phiếu thu: `Accounts receivable` cho toàn bộ số tiền hóa đơn, và một dòng âm ghi khoản phí đó vào một tài khoản chi phí dành cho phí ngân hàng |

## Khoản thanh toán đến qua sao kê ngân hàng nhập vào

Khi bạn nhập sao kê ngân hàng, khoản thanh toán của khách hàng xuất hiện dưới dạng một phiếu thu chưa phân loại. Hãy phân loại nó vào `Accounts receivable` → khách hàng. Một [quy tắc ngân hàng](/banking/bank-rules/) có thể làm việc này cho những khách hàng thanh toán đều đặn.

## Kiểm tra ai đã thanh toán

- Thẻ `Sales Invoices`: sắp xếp theo `Status` hoặc `Days overdue`.
- Thẻ `Customers`: cột `Accounts receivable`.
- `Reports` → `Aged Receivables`.
