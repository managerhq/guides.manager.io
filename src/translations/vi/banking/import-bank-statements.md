---
title: "Nhập sao kê ngân hàng"
description: "Tải tệp sao kê từ ngân hàng, nhập vào Manager, rồi biến các dòng thành phiếu thu và phiếu chi đã phân loại."
sourceHash: "620e975c6a2b"
---
Thay vì gõ từng phiếu thu và phiếu chi, bạn có thể tải một tệp từ ngân hàng về và để Manager tạo chúng. Sau đó bạn cho Manager biết mỗi khoản là cho việc gì.

## 1. Tải tệp từ ngân hàng

Trong ngân hàng trực tuyến của bạn, tìm mục “xuất” hoặc “tải giao dịch”. Chọn một trong các định dạng sau nếu có:

| Định dạng | Phần mở rộng tệp | Ghi chú |
|---|---|---|
| OFX, QFX, QBO | `.ofx`, `.qfx`, `.qbo` | Đáng tin cậy |
| QIF | `.qif` | Đáng tin cậy |
| MT940 | `.sta`, `.swi`, `.940` | Đáng tin cậy |
| CAMT.052, CAMT.053 | `.camt052`, `.camt053`, `.xml` | Đáng tin cậy |
| IIF | `.iif` | Đáng tin cậy |
| CSV | `.csv` | Dùng được nếu tệp có hàng tiêu đề. Xem bên dưới |

Không thể nhập sao kê dạng PDF.

### Nếu bạn dùng CSV

Tệp CSV là một bảng đơn giản, và mỗi ngân hàng bố trí bảng của mình một kiểu. Manager cần:

- Hàng đầu tiên là tiêu đề các cột.
- Một cột ngày, có tiêu đề ví dụ ``Date`` hoặc ``Transaction Date``.
- Một cột số tiền, có tiêu đề ví dụ ``Amount``. Hoặc hai cột, ``Debit`` và ``Credit``.
- Có thể có thêm ``Description``, ``Payee`` và ``Reference``.

Nếu tệp của ngân hàng có tiêu đề khác, hãy mở nó trong một bảng tính, đổi tên các tiêu đề rồi lưu lại dưới dạng CSV.

Tệp CSV không cho biết 03/04 là ngày 3 tháng 4 hay ngày 4 tháng 3. Manager suy ra điều đó từ tất cả các ngày trong tệp. Một tệp chỉ gồm mười hai ngày đầu của một tháng không cho Manager căn cứ nào để suy đoán, nên hãy kiểm tra các ngày sau khi nhập một tệp như vậy. Chỉ dùng CSV nếu ngân hàng của bạn không cung cấp định dạng nào khác trong số trên.

## 2. Nhập

1. Mở `Bank and Cash Accounts`.
2. Bấm `Import bank statement`.
3. Chọn tài khoản ngân hàng và tệp. Bấm `Next`.
4. Manager hiển thị bản tóm tắt: số dư trước và sau, số giao dịch sẽ được nhập, và số giao dịch nó nhận ra là đã được nhập rồi.
5. Bấm `Import`.

Bạn cũng có thể bắt đầu từ bên trong một tài khoản: bấm vào `Cleared balance` của tài khoản, rồi `Import bank statement`. Khi đó tài khoản đã được chọn sẵn.

Tiền vào trở thành phiếu thu. Tiền ra trở thành phiếu chi. Mỗi phiếu được tạo mà không có tài khoản, nên nó **chưa phân loại**.

Mỗi phiếu mang ngày, mô tả và số tham chiếu từ sao kê, và được coi là ngân hàng đã xử lý vào đúng ngày của nó. Người trả tiền, hoặc người nhận tiền, được để trống, vì sao kê không cho biết một cái tên là khách hàng, nhà cung cấp hay không phải cả hai. Hãy đặt `Paid by` hoặc `Payee` bằng quy tắc ngân hàng, hoặc bằng cách chỉnh sửa giao dịch.

### Sao kê trùng kỳ vẫn an toàn

Nếu một dòng trong tệp có cùng ngày và số tiền với một giao dịch đã được ngân hàng xử lý đang có trong tài khoản ngân hàng đó, Manager coi dòng đó là đã nhập rồi và bỏ qua. Vì vậy bạn có thể tải “30 ngày gần nhất” mỗi tuần mà không tạo ra giao dịch trùng.

Trong trường hợp hiếm gặp, cũng phép kiểm tra đó có thể bỏ qua một dòng không phải là dòng trùng. Nếu hai giao dịch khác nhau có cùng số tiền được ngân hàng xử lý trong cùng một ngày và bạn đã tự nhập tay một trong hai, Manager không thể biết các dòng trong tệp là giao dịch nào trong hai giao dịch đó. Hãy kiểm tra số giao dịch được nhận ra là đã nhập rồi trước khi bấm `Import`, và sau đó so `Cleared balance` với sao kê.

### Ngày khóa sổ

Những dòng có ngày vào hoặc trước [ngày khóa sổ](/accountants/lock-date/) sẽ bị bỏ qua.

## 3. Phân loại

Sau khi nhập, thẻ `Bank and Cash Accounts` hiển thị số lượng dưới `Uncategorized Receipts` và `Uncategorized Payments`. Cho đến khi bạn xử lý, số tiền của chúng nằm ở tài khoản `Suspense`.

Bấm vào một con số. Manager liệt kê các giao dịch chưa phân loại của tài khoản đó.

Với mỗi dòng có ba khả năng:

| Tình huống | Cần làm gì |
|---|---|
| Có quy tắc ngân hàng khớp | Manager hiển thị tài khoản mà quy tắc đề xuất. Đánh dấu dòng đó |
| Không có quy tắc nào khớp và loại giao dịch này sẽ còn lặp lại | Tạo quy tắc từ dòng đó. Quy tắc được điền sẵn mô tả của dòng. Xem [Quy tắc ngân hàng](/banking/bank-rules/) |
| Khoản chỉ phát sinh một lần | Mở giao dịch bằng `Edit` và chọn tài khoản |

Khi đã đánh dấu những dòng có đề xuất đúng, bấm `Batch Update`. Manager áp dụng các tài khoản được đề xuất cho tất cả những dòng đó cùng một lúc.

Lặp lại với phiếu chi.

## 4. Xử lý các dòng đặc biệt

Một số dòng không đơn thuần là thu nhập hay chi phí.

| Dòng trên sao kê | Cách phân loại |
|---|---|
| Khách hàng thanh toán hóa đơn | `Accounts receivable` → khách hàng. Để hóa đơn ở chế độ tự động, hoặc chọn hóa đơn |
| Bạn thanh toán hóa đơn của nhà cung cấp | `Accounts payable` → nhà cung cấp |
| Chuyển tiền đến hoặc đi từ một tài khoản khác của bạn | `Inter Account Transfers`. Xem [Chuyển tiền giữa các tài khoản](/banking/transfers/) |
| Tiền lương đã trả | `Employee clearing account` → nhân viên |
| Chủ sở hữu rút vốn hoặc góp vốn | `Capital Accounts` → chủ sở hữu |
| Một khoản tiền gửi thanh toán cho nhiều hóa đơn | Chỉnh sửa phiếu thu và thêm mỗi hóa đơn một dòng |

::: warning Đừng ghi hai lần
Nếu bạn đã tự nhập tay một phiếu thu cho khoản thanh toán của khách hàng, rồi chính khoản thanh toán đó lại đến trong một lần nhập sao kê với ngày khác, bạn sẽ có nó hai lần. Với mỗi tài khoản, hoặc nhập tay các khoản thanh toán hoặc dựa vào việc nhập sao kê. Nếu bạn làm cả hai, hãy bảo đảm ngày ngân hàng xử lý và số tiền của giao dịch nhập tay khớp với sao kê, để Manager nhận ra dòng đó là đã nhập rồi.
:::

::: tip Nhập sao kê giúp bớt gõ, không bớt kiểm tra
Hãy đọc lại những gì đã được nhập và chúng được phân loại ra sao. Một quy tắc có thể khớp với một giao dịch mà bạn không nghĩ tới khi viết quy tắc đó.
:::

## 5. Kiểm tra số dư

Sau khi phân loại, so `Cleared balance` của tài khoản với số dư cuối kỳ trên sao kê ngân hàng. Hai số phải bằng nhau. Sau đó ghi nhận chính thức bằng một lần [đối chiếu ngân hàng](/banking/reconciliation/).

## Hoàn tác một lần nhập

Nếu bạn đã nhập sai tệp hoặc nhập vào sai tài khoản, mở `History` ở góc trên bên phải của doanh nghiệp và hoàn tác lần nhập từ đó. Hoặc dùng `Batch Delete` trên thẻ `Receipts` và thẻ `Payments` để xóa các giao dịch mà lần nhập đã tạo ra.
