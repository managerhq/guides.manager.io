---
title: "Hóa đơn mua hàng"
description: "Nhập các hóa đơn nhà cung cấp gửi cho bạn, để chi phí được tính đúng ngày và bạn biết mình đang nợ bao nhiêu."
sourceHash: "508da6b0f6c5"
---
Hóa đơn mua hàng là hóa đơn của nhà cung cấp mà bạn sẽ thanh toán sau. Bạn không tạo ra nó: nhà cung cấp mới là người lập. Bạn nhập nó vào Manager để sổ sách của bạn thể hiện khoản chi phí và khoản nợ.

::: note Trả tiền ngay? Bạn không cần hóa đơn mua hàng
Nếu bạn trả tiền ngay lúc mua, không có khoản nợ nào để ghi nhận. Hãy nhập một phiếu chi thay cho hóa đơn và chọn tài khoản chi phí hoặc mặt hàng trên dòng của phiếu: xem [Chọn tài khoản](/banking/receipts-and-payments/#choosing-the-account). Ngoại lệ là giao dịch mua hàng có thuế khấu trừ tại nguồn, vốn phải là hóa đơn ngay cả khi được trả tiền ngay.
:::

Bật `Suppliers` và `Purchase Invoices` bằng `Customize`.

## Nhập hóa đơn mua hàng

Mở `Purchase Invoices` và bấm `New Purchase Invoice`.

| Trường | Nhập gì |
|---|---|
| `Issue date` | Ngày in trên hóa đơn của nhà cung cấp |
| `Due date` | `Immediate`, `Net` kèm một số ngày, hoặc `By` kèm một ngày cụ thể |
| `Reference` | Số hóa đơn của nhà cung cấp |
| `Supplier` | Hóa đơn do ai gửi |
| `Purchase Quote`, `Purchase Order` | Liên kết, không bắt buộc |
| `Description` | Không bắt buộc |

Các dòng:

| Cột | Nhập gì |
|---|---|
| `Item` | Một mặt hàng tồn kho hoặc mặt hàng không tồn kho, nếu bạn có dùng. Mặt hàng không tồn kho cũng dùng được cho việc mua hàng: với thứ bạn mua thường xuyên, hãy đặt cho mặt hàng đó một tài khoản mua và giá mua trong `Settings` → `Non-inventory Items`, và khi chọn mặt hàng đó thì dòng sẽ được điền sẵn |
| `Account` | Khoản mua này là gì: một tài khoản chi phí, hoặc một tài sản như `Fixed assets, at cost` |
| `Description` | Chi tiết thêm, không bắt buộc |
| `Qty`, `Unit price` | Số lượng và giá của mỗi đơn vị |
| `Discount` | Nếu cột chiết khấu đang bật |
| `Tax Code` | Thuế trên dòng, nếu bạn được khấu trừ |
| `Project`, `Division` | Nếu bạn có dùng |

Các tùy chọn bên dưới các dòng:

| Tùy chọn | Tác dụng |
|---|---|
| `Amounts are tax inclusive` | Các mức giá bạn nhập đã gồm thuế |
| `Freight-in` | Cộng phí vận chuyển và các chi phí tương tự vào giá vốn của các mặt hàng tồn kho trên hóa đơn. Xem [Tính giá hàng tồn kho](/inventory/costing/). Nếu phí vận chuyển do một bên khác, không phải nhà cung cấp hàng, lập hóa đơn thì xem [Cước vận chuyển do bên khác lập hóa đơn](/inventory/costing/#freight-billed-by-someone-else) |
| `Withholding tax` | Nếu bạn phải khấu trừ thuế khi thanh toán cho nhà cung cấp này |
| `Also acts as goods receipt` | Dành cho mặt hàng tồn kho: hàng về cùng với hóa đơn này. Xem [Các loại số lượng Manager theo dõi](/inventory/quantities/) |
| `Closed invoice` | Ẩn hóa đơn khỏi các danh sách nơi bạn chọn hóa đơn |

Bấm `Create`.

::: warning Số của nhà cung cấp hoặc số của riêng bạn, không dùng cả hai
`Reference` có thể chứa số hóa đơn của nhà cung cấp, hoặc bạn có thể đánh dấu `Automatic reference` để Manager tự đánh số hóa đơn. Việc đánh số tự động lấy số lớn nhất đã dùng rồi cộng thêm một, nên chỉ cần một số hóa đơn của nhà cung cấp như 884213 là số tự động kế tiếp sẽ thành 884214. Hãy chọn một cách và giữ nguyên cách đó.
:::

Với một hóa đơn giống hóa đơn bạn đã nhập trước đây, hãy mở hóa đơn cũ và bấm `Clone`. Nếu bạn đã lập đơn đặt hàng, hãy mở đơn đó và dùng `Copy to` → `New Purchase Invoice`. Xem [Báo giá mua hàng, đơn đặt hàng và phiếu biên nhận](/purchases/purchase-orders/).

::: tip Đính kèm bản gốc
Sau khi lưu, từ màn hình xem, hãy đính kèm bản quét hoặc ảnh chụp hóa đơn của nhà cung cấp. Bạn sẽ luôn tìm lại được nó, và kế toán của bạn có thể xem mà không cần hỏi.
:::

## Hóa đơn tác động thế nào đến các tài khoản của bạn

Một hóa đơn sửa chữa 500 cộng thuế 10%:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Sửa chữa và bảo trì | 500.00 | |
| Thuế phải nộp | 50.00 | |
| Tài khoản phải trả (nhà cung cấp) | | 550.00 |

Số thuế bạn đã trả làm giảm số bạn nợ cơ quan thuế, vì thế nó được ghi Nợ vào `Tax payable`.

Nếu một dòng có mặt hàng tồn kho, số tiền được ghi vào `Inventory on hand` thay vì vào chi phí. Nó trở thành chi phí khi hàng được bán.

## Chọn tài khoản nào

| Hóa đơn là cho | Tài khoản |
|---|---|
| Chi phí hoạt động thường xuyên: tiền thuê, điện, điện thoại, sửa chữa | Tài khoản chi phí |
| Hàng mua để bán lại mà bạn theo dõi như hàng tồn kho | Chọn mặt hàng tồn kho trên dòng |
| Thiết bị, xe cộ, đồ nội thất | `Fixed assets, at cost`, rồi chọn tài sản. Hãy tạo tài sản trước trên thẻ `Fixed Assets` |
| Thứ bạn sẽ tính lại cho khách hàng | `Billable expenses`, rồi chọn khách hàng. Xem [Thời gian tính phí và chi phí chi hộ](/sales/billable-time/) |
| Chi phí cho các tháng sắp tới, chẳng hạn bảo hiểm cả năm | Một tài khoản tài sản “Chi phí trả trước”, được phân bổ dần từng tháng bằng một [bút toán nhật ký](/accountants/journal-entries/) |

## Các tình trạng

Giống như với hóa đơn bán hàng, nhưng nhìn từ phía bạn:

| Tình trạng | Ý nghĩa |
|---|---|
| `Coming due` | Chưa thanh toán, chưa đến hạn |
| `Overdue` | Chưa thanh toán, đã quá ngày đáo hạn |
| `Paid in full` | Không còn gì phải trả |
| `Overpaid` | Bạn đã trả nhiều hơn tổng tiền hóa đơn |

Việc thanh toán được trình bày trong [Thanh toán cho nhà cung cấp](/purchases/paying-suppliers/).

### Hóa đơn hiện Nộp thừa

`Overpaid` trên một hóa đơn nghĩa là số tiền được ghi trừ vào nó nhiều hơn tổng tiền của nó. Hãy bấm vào `Balance due` của hóa đơn để xem mọi giao dịch đã được áp vào hóa đơn đó. Nguyên nhân thường là một trong các trường hợp sau:

| Nguyên nhân | Cách sửa |
|---|---|
| Phiếu chi bị nhập sai số tiền | Sửa phiếu chi |
| Phiếu chi bị áp vào nhầm hóa đơn | Sửa phiếu chi và chọn đúng hóa đơn |
| Bạn thật sự đã trả thừa | Sửa phiếu chi và tách thành hai dòng: một dòng bằng tổng tiền hóa đơn, có chọn hóa đơn, và một dòng cho phần thừa với `Invoice` để ở `Automatic`. Phần thừa sẽ chuyển sang các hóa đơn chưa thanh toán khác của nhà cung cấp, hóa đơn đáo hạn sớm nhất trước, hoặc nằm chờ dưới dạng khoản ghi có cho hóa đơn tiếp theo |
| Phiếu ghi nợ đến sau khi hóa đơn đã được thanh toán | Hoặc nhận tiền hoàn và ghi phiếu thu vào hóa đơn đó, hoặc sửa phiếu ghi nợ và xóa trắng trường `Purchase Invoice` để khoản ghi có được giữ lại cho hóa đơn tiếp theo |

Hãy cho nhà cung cấp biết bạn muốn cách nào: hoàn tiền, hay giữ khoản ghi có trên tài khoản của bạn.

## Khi tổng tiền của bạn lệch với của nhà cung cấp một xu

Manager tính chiết khấu và thuế theo từng dòng và làm tròn từng dòng. Một số nhà cung cấp cộng các dòng trước rồi mới áp chiết khấu hoặc thuế một lần. Hai cách có thể lệch nhau một hai xu.

::: example
Hai dòng 11.55 và 24.59 với chiết khấu 3%.

- Theo từng dòng: 11.20 + 23.85 = **35.05**
- Trên tổng: 36.14 × 0.97 = 35.0558, làm tròn thành **35.06**
:::

Hóa đơn của bạn phải khớp với hóa đơn của nhà cung cấp, nếu không bản kê công nợ của họ và `Accounts payable` của bạn sẽ không bao giờ khớp nhau. Trong trường hợp này đừng dùng chiết khấu theo phần trăm. Hãy chọn một trong hai cách:

- nhập giá đã chiết khấu vào `Unit price` và cộng một xu còn thiếu vào một trong các giá đó, hoặc
- chuyển cột `Discount` sang `Exact amount` và nhập các khoản chiết khấu có tổng bằng con số của nhà cung cấp.

Dòng nào nhận thêm một xu đó không quan trọng.

Nếu chênh lệch là do thuế, hãy đánh dấu `Amounts are tax inclusive` và nhập các mức giá đã gồm thuế theo hóa đơn của nhà cung cấp.

## Hóa đơn lặp lại

Tiền thuê, phí thuê bao và các khoản thuê tài sản có thể được thiết lập thành hóa đơn mua hàng định kỳ trong `Settings` → `Recurring Transactions`. Xem [Giao dịch định kỳ](/customize/recurring-transactions/).

## Nhập nhanh nhiều hóa đơn

`Batch Create` trên thẻ `Purchase Invoices` cho phép bạn dán các dòng từ bảng tính. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).
