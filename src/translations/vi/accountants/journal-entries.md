---
title: "Bút toán nhật ký"
description: "Khi nào nên dùng bút toán nhật ký, khi nào không, cách điền biểu mẫu và các bút toán điều chỉnh thường gặp kèm ví dụ cụ thể."
sourceHash: "f523927e0799"
---
Bút toán nhật ký là nơi duy nhất trong Manager mà bạn tự nhập số Nợ và số Có. Nó dành cho những điều chỉnh mà không chứng từ nào khác đáp ứng được.

## Khi nào nên dùng, và khi nào không

Hãy dùng thẻ chuyên biệt bất cứ khi nào có. Thẻ đó cho bạn cách đánh số, trạng thái, bản kê và báo cáo mà bút toán nhật ký không có.

| Đừng dùng bút toán nhật ký cho | Hãy dùng |
|---|---|
| Tiền thu vào hoặc chi ra | `Receipts`, `Payments` |
| Chuyển tiền giữa các tài khoản của bạn | `Inter Account Transfers` |
| Bán hàng và mua hàng trả chậm | `Sales Invoices`, `Purchase Invoices` |
| Tiền lương | `Payslips` |
| Khấu hao | `Depreciation Entries` |
| Hao hụt hàng tồn kho | `Inventory Write-offs` |
| Số dư đầu kỳ | `Settings` → `Starting Balances` |

Hãy dùng bút toán nhật ký để:

- Ghi các khoản trích trước và trả trước vào cuối kỳ
- Sửa một số tiền đã ghi nhầm tài khoản, khi bạn không thể chỉnh sửa chứng từ gốc
- Phân chia lợi nhuận vào tài khoản vốn của các thành viên hợp danh
- Công bố chia cổ tức
- Ghi nhận lãi được cộng vào một khoản vay
- Xóa sổ một khoản nợ khó đòi
- Phân loại lại giữa các tài khoản bảng cân đối kế toán

## Điền biểu mẫu

Mở `Journal Entries` và bấm `New Journal Entry`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày mà bút toán điều chỉnh có hiệu lực |
| `Reference` | Một số hiệu. Đánh dấu chọn `Automatic reference` để Manager tự đánh số các bút toán cho bạn |
| `Narration` | Lý do lập bút toán. Hãy viết cho người sẽ đọc nó sau hai năm nữa |
| `Currency` | Chỉ khi bút toán bằng ngoại tệ |

Mỗi dòng có:

| Cột | Nhập gì |
|---|---|
| `Account` | Tài khoản. Tài khoản kiểm soát sẽ yêu cầu chọn khách hàng, nhà cung cấp, nhân viên, tài sản, v.v. |
| `Description` | Chi tiết tùy chọn cho dòng |
| `Debit` hoặc `Credit` | Số tiền, chỉ ở một bên |
| `Tax Code` | Chỉ khi dòng cần xuất hiện trong báo cáo thuế. Xem [Dòng có mã thuế](#lines-with-a-tax-code) |
| `Project`, `Division` | Nếu bạn dùng chúng và tài khoản cho phép |

Bấm `Add line` để thêm dòng. Một bút toán cần ít nhất hai dòng.

**Tổng Nợ phải bằng tổng Có.** Manager hiển thị phần chênh lệch là `Out of balance` trong khi bạn làm việc. Trong danh sách, cột `Status` hiển thị `Balanced` hoặc `Unbalanced`. Mọi chênh lệch trong một bút toán không cân được ghi vào `Suspense` để toàn bộ sổ sách vẫn cân đối.

Các tùy chọn bên dưới các dòng:

- `Column` → `Item`, `Description`, `Qty`: các cột bổ sung, dành cho bút toán làm thay đổi mặt hàng tồn kho, chẳng hạn [ghi tăng hàng tồn kho phát hiện thừa](/inventory/locations-and-write-offs/#stock-you-find-writing-on).
- `For tax purposes, this is`: các dòng có mã thuế được tính là bán hàng hay mua hàng trong báo cáo thuế.
- `Cash transaction for cash flow statement purposes`: đánh dấu chọn nếu bút toán thể hiện một khoản tiền thu hoặc chi.

### Dòng có mã thuế

Trên bút toán nhật ký, số tiền có mã thuế luôn là số tiền **đã bao gồm** thuế. Manager tách nó ra: phần chưa thuế vào tài khoản trên dòng và phần thuế vào tài khoản thuế, ở cùng một bên. Dòng không có mã thuế được ghi toàn bộ số tiền.

Khi có dòng nào mang mã thuế, `For tax purposes, this is` xuất hiện. Hãy chọn `sale or sale adjustment` hoặc `purchase or purchase adjustment` để thuế nằm đúng phía trên các báo cáo thuế của bạn.

::: example Chuyển một khoản chi phí có thuế vào tài sản cố định
Một giá chở hàng cho chiếc xe tải mới có giá 100.00 đã gồm 10% thuế và đã được ghi nhận là chi phí xe, có kê khai khấu trừ thuế. Kế toán của bạn quyết định toàn bộ 100.00, gồm cả thuế, thuộc về nguyên giá của chiếc xe tải và khoản thuế này không được khấu trừ.

| Tài khoản | Mã số thuế | Nợ | Có |
|---|---|--:|--:|
| Tài sản cố định, theo nguyên giá → chiếc xe tải | | 100.00 | |
| Chi phí xe | 10% | | 100.00 |

`For tax purposes, this is` → `purchase or purchase adjustment`. Nguyên giá của chiếc xe tải tăng 100.00. Chi phí giảm 90.91, đúng bằng số đã ghi vào đó ban đầu, và 9.09 tiền thuế đã kê khai khấu trừ được ghi đảo.
:::

## Ví dụ cụ thể

Các số tiền chỉ là ví dụ. Những tên tài khoản không phải tài khoản có sẵn của Manager là các tài khoản bạn tự tạo.

### Trích trước một khoản chi phí

Tiền điện dùng trong tháng 12, 400, sẽ được tính hóa đơn vào tháng 1.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Điện | 400.00 | |
| Chi phí phải trả | | 400.00 |

Ghi ngày 31 tháng 12. Khi hóa đơn về vào tháng 1, hãy nhập hóa đơn mua hàng vào “Chi phí phải trả” thay vì `Electricity`.

### Ghi nhận một khoản trả trước

Ngày 1 tháng 10, bạn đã trả 1,200 cho một năm bảo hiểm và ghi phiếu chi vào “Chi phí trả trước”. Tại ngày 31 tháng 12, ba tháng đã được sử dụng.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Bảo hiểm | 300.00 | |
| Chi phí trả trước | | 300.00 |

### Xóa sổ một khoản nợ khó đòi

Một khách hàng sẽ không bao giờ thanh toán hóa đơn 1042 trị giá 950.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Nợ khó đòi | 950.00 | |
| Tài khoản phải thu → khách hàng → hóa đơn 1042 | | 950.00 |

Sau đó hóa đơn hiển thị là đã thanh toán. Thu nhập vẫn nằm ở nơi nó được ghi nhận ban đầu, nên số liệu bán hàng của bạn vẫn thể hiện giao dịch bán, và khoản chi phí trong “Nợ khó đòi” triệt tiêu nó.

Xóa sổ là dành cho khoản tiền bạn không thể thu. Hàng bị trả lại, giảm giá và hoàn tiền bảo hành là [giấy báo có](/sales/credit-notes/), không phải nợ khó đòi.

**Nếu hóa đơn có thuế**, bút toán tùy thuộc vào quy định thuế của bạn. Hãy hỏi kế toán của bạn xem trường hợp nào áp dụng. Lấy ví dụ một hóa đơn 350.00 cộng 10% thuế, tổng cộng 385.00.

*Thuế vẫn phải nộp dù bạn không hề được thanh toán.* Xóa sổ toàn bộ 385.00 mà không dùng mã thuế. Khoản thuế 35.00 trở thành một phần khoản lỗ của bạn.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Nợ khó đòi | 385.00 | |
| Tài khoản phải thu → khách hàng → hóa đơn | | 385.00 |

*Thuế có thể được hoàn lại.* Nhập cùng các số tiền đó, đặt mã thuế của hóa đơn trên dòng “Nợ khó đòi” và đặt `For tax purposes, this is` là `sale or sale adjustment`. Manager ghi 350.00 vào “Nợ khó đòi” và giảm `Tax payable` đi 35.00.

| Tài khoản | Mã số thuế | Nợ | Có |
|---|---|--:|--:|
| Nợ khó đòi | 10% | 385.00 | |
| Tài khoản phải thu → khách hàng → hóa đơn | | | 385.00 |

**Nếu rốt cuộc khách hàng vẫn thanh toán**, đừng xóa bút toán xóa sổ. Hãy lập bút toán ngược lại vào ngày bạn biết tin: ghi Nợ `Accounts receivable` cho khách hàng và hóa đơn đó, ghi Có “Nợ khó đòi”, với cùng mã thuế nếu bạn đã dùng. Hóa đơn trở lại trạng thái chưa thanh toán và bạn ghi phiếu thu cho nó theo cách thông thường.

### Bù trừ khoản khách hàng nợ bạn với khoản bạn nợ họ

Một doanh nghiệp vừa là khách hàng vừa là nhà cung cấp của bạn. Họ nợ bạn 1,000 trên một hóa đơn bán hàng và bạn nợ họ 200 trên một hóa đơn mua hàng. Hai bên thống nhất bù trừ hai khoản này với nhau.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải trả → nhà cung cấp → hóa đơn mua hàng | 200.00 | |
| Tài khoản phải thu → khách hàng → hóa đơn bán hàng | | 200.00 |

Số tiền là số nhỏ hơn trong hai số dư. Hóa đơn mua hàng hiển thị là đã thanh toán và hóa đơn bán hàng còn 800 phải thu.

Nếu liên quan đến nhiều hóa đơn, hãy để `Invoice` là `Automatic` trên cả hai dòng. Manager áp số tiền vào các hóa đơn có ngày đến hạn sớm nhất trước.

Bút toán nhật ký là một ghi chép nội bộ, không có gì để gửi cho bên kia, vì vậy hãy thỏa thuận việc bù trừ với họ bằng văn bản. Nếu bạn muốn trao đổi chứng từ, hãy phát hành một [giấy báo có](/sales/credit-notes/) cho họ với tư cách khách hàng và nhập một [phiếu ghi nợ](/purchases/debit-notes/) cho họ với tư cách nhà cung cấp, mỗi chứng từ ghi số tiền được bù trừ.

### Cộng lãi vào một khoản vay

Ngân hàng đã cộng 85 tiền lãi vào số dư khoản vay của bạn.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Chi phí lãi vay | 85.00 | |
| Vay ngân hàng | | 85.00 |

### Chia lợi nhuận giữa các thành viên hợp danh

Lợi nhuận 60,000 của năm được chia đều cho hai thành viên hợp danh.

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Lợi nhuận giữ lại | 60,000.00 | |
| Tài khoản vốn → Thành viên A → Phân phối lợi nhuận | | 30,000.00 |
| Tài khoản vốn → Thành viên B → Phân phối lợi nhuận | | 30,000.00 |

Xem [Tài khoản vốn](/assets/capital-accounts/).

### Công bố chia cổ tức

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Lợi nhuận giữ lại | 10,000.00 | |
| Cổ tức phải trả | | 10,000.00 |

Việc trả cổ tức sau đó là một phiếu chi ghi vào “Cổ tức phải trả”.

## Bút toán nhật ký định kỳ

Với một bút toán bạn lập hàng tháng, chẳng hạn phân bổ dần một khoản trả trước, hãy thiết lập bút toán nhật ký định kỳ trong `Settings` → `Recurring Transactions`. Xem [Giao dịch định kỳ](/customize/recurring-transactions/).

## Đảo một bút toán

Manager không có nút “đảo bút toán”. Để đảo một khoản trích trước vào kỳ sau, hãy mở bút toán bằng `View`, bấm `Clone`, đổi ngày và hoán đổi số tiền bên Nợ với bên Có.
