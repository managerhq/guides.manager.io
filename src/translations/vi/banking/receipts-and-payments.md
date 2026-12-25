---
title: "Phiếu thu và phiếu chi"
description: "Ghi nhận tiền vào và tiền ra. Giải thích từng trường trên biểu mẫu, kèm cách xử lý các trường hợp thường gặp."
sourceHash: "1afc8d0c0824"
---
**Phiếu thu** ghi nhận tiền vào một tài khoản ngân hàng hoặc tiền mặt. **Phiếu chi** ghi nhận tiền ra khỏi tài khoản đó. Hai loại chứng từ này bao quát phần lớn những gì một doanh nghiệp nhỏ cần ghi sổ.

Hai biểu mẫu đối xứng nhau, nên hướng dẫn này mô tả phiếu thu và nêu rõ những chỗ phiếu chi khác đi.

## Ghi một phiếu thu

Mở `Receipts` và bấm `New Receipt`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày nhận được tiền |
| `Reference` | Không bắt buộc: số phiếu thu, hoặc số tham chiếu trên sao kê ngân hàng |
| `Paid by` | Ai trả tiền: `Customer`, `Supplier` hoặc `Other`. Với `Other`, bạn có thể gõ bất kỳ tên nào |
| `Received in` | Tài khoản ngân hàng hoặc tiền mặt mà tiền được nộp vào |
| `Cleared` | Chỉ có ở những tài khoản có thể có giao dịch đang chờ xử lý. Xem [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/) |
| `Description` | Tóm tắt cho cả phiếu thu, không bắt buộc |

Tiếp theo là các dòng. Mỗi dòng cho biết một phần số tiền là để làm gì.

| Cột | Nhập gì |
|---|---|
| `Item` | Không bắt buộc. Một mặt hàng tồn kho hoặc mặt hàng không tồn kho. Khi chọn, phần còn lại của dòng được điền sẵn |
| `Account` | Số tiền này là cho việc gì |
| `Description` | Chi tiết thêm, không bắt buộc |
| `Qty`, `Unit price` | Hiện ra nếu bạn bật các cột này. Nếu không, chỉ có một cột `Amount` |
| `Tax Code` | Hiện ra khi bạn đã có mã thuế |
| `Project`, `Division` | Hiện ra nếu bạn dùng chúng và tài khoản cho phép |

Bấm `Add line` để chia một phiếu thu cho nhiều tài khoản. Bấm `Create` khi xong.

Trên **phiếu chi**, `Paid by` trở thành `Payee` và `Received in` trở thành `Paid from`. Mọi thứ khác đều giống nhau.

## Chọn tài khoản

Tài khoản trả lời câu hỏi “số tiền này là cho việc gì?”.

| Tình huống | Tài khoản cần chọn |
|---|---|
| Bán hàng thu tiền ngay | Tài khoản doanh thu bán hàng của bạn, hoặc chọn mặt hàng tồn kho |
| Khách hàng thanh toán hóa đơn | `Accounts receivable`, rồi khách hàng, rồi hóa đơn |
| Thanh toán hóa đơn của nhà cung cấp | `Accounts payable`, rồi nhà cung cấp, rồi hóa đơn |
| Trả một khoản mà bạn chưa hề nhập thành hóa đơn | Tài khoản chi phí: tiền thuê nhà, tiền điện, nhiên liệu |
| Chủ sở hữu góp tiền vào hoặc rút tiền ra | `Capital Accounts`, rồi chủ sở hữu |
| Trả lương cho nhân viên | `Employee clearing account`, rồi nhân viên |
| Mua thiết bị | `Fixed assets, at cost`, rồi tài sản |
| Nộp thuế cho nhà nước | `Tax payable` |
| Nhận hoặc trả một khoản vay | Tài khoản khoản vay |
| Nhận lãi ngân hàng, trả phí ngân hàng | Một tài khoản thu nhập, một tài khoản chi phí |

Nếu bạn không chắc một khoản nào đó có phải là thu nhập hay chi phí hay không, hãy đọc [Những khoản không phải thu nhập hay chi phí](/concepts/not-income-not-expense/).

Nếu bạn để trống `Account`, số tiền sẽ nằm ở `Suspense` cho đến khi bạn quay lại và chọn tài khoản.

## Thuế trên phiếu thu và phiếu chi

Số tiền trên phiếu thu và phiếu chi được coi là **đã bao gồm** thuế, trừ khi bạn chỉ định khác. Nếu bạn nhận 110 và mã thuế là 10%, hãy nhập 110 và Manager tính ra 100 là thu nhập và 10 là thuế.

Đánh dấu `Amounts are tax exclusive` nếu số tiền bạn đang nhập là số chưa có thuế.

Điều này ngược với hóa đơn, nơi số tiền chưa bao gồm thuế trừ khi bạn đánh dấu `Amounts are tax inclusive`. Xem [Thuế trên giao dịch](/tax/tax-on-transactions/).

## Các tùy chọn bên dưới các dòng

| Tùy chọn | Tác dụng |
|---|---|
| `Column` → `Line number`, `Description`, `Qty`, `Unit price`, `Discount` | Thêm các cột đó vào các dòng |
| `Amounts are tax exclusive` | Thuế được cộng thêm vào số tiền |
| `Fixed total` | Bạn nhập tổng số tiền thực tế đã biến động ở ngân hàng. Nếu tổng các dòng ra một con số khác, phần chênh lệch được đưa vào `Suspense`. Hữu ích khi bạn biết tổng số nhưng chưa tính xong cách chia |
| `Custom title` | Đổi tiêu đề trên chứng từ in ra |
| `Footers` | Thêm nội dung ở cuối chứng từ in ra |

## Ví dụ minh họa

### Bán hàng thu tiền ngay

Một khách hàng mua hàng trị giá 55.00 đã bao gồm thuế 10% và trả bằng tiền mặt.

- `Received in`: Két cửa hàng. `Paid by`: `Other`.
- Dòng: `Account` Bán hàng, `Tax Code` 10%, số tiền 55.00.

Manager ghi nhận 50.00 doanh thu bán hàng và 5.00 thuế phải nộp.

Bán hàng thu tiền ngay không nhất thiết phải được trả bằng tiền giấy và tiền xu. Đó là bất kỳ lần bán nào mà khách hàng trả tiền ngay tại chỗ, nên không cần hóa đơn. Một cửa hàng có nhiều lần bán nhỏ có thể nhập một phiếu thu cho toàn bộ tiền bán hàng trong ngày thay vì mỗi lần bán một phiếu.

::: note Những gì bán hàng thu tiền ngay không ghi nhận
Một phiếu thu đi thẳng vào tài khoản thu nhập hoặc một mặt hàng thì không hề đi qua `Accounts receivable`. Vì vậy nó không dùng đến khoản tiền khách hàng đang dư có ở chỗ bạn, và nó không xuất hiện trên bản kê giao dịch của khách hàng, ngay cả khi bạn chọn khách hàng ở `Paid by`. Nếu bạn cần một trong hai điều đó, hãy lập hóa đơn bán hàng và ghi phiếu thu cho hóa đơn đó. Điều tương tự cũng đúng khi mua hàng của nhà cung cấp bằng một phiếu chi đơn thuần.
:::

### Khách hàng thanh toán hóa đơn

Cách nhanh: mở hóa đơn, bấm `Copy to` → `New Receipt`, chọn tài khoản ngân hàng, bấm `Create`. Xem [Thu tiền khách hàng](/sales/getting-paid/).

### Một phiếu chi cho nhiều khoản

Bạn trả 1,340 cho một cửa hàng vật liệu: 900 tiền vật tư cho một công trình, 240 tiền dụng cụ và 200 tiền đồ vệ sinh.

- Ba dòng, mỗi dòng có tài khoản và số tiền riêng.

Sao kê ngân hàng thể hiện một lần rút 1,340 và Manager cũng vậy, trong khi chi phí của bạn được chia đúng.

### Nhà cung cấp hoàn tiền

- `Paid by`: `Supplier`, chọn nhà cung cấp.
- Dòng: chính tài khoản chi phí mà lần mua ban đầu đã ghi vào. Khoản hoàn tiền làm giảm chi phí đó.

Nếu lần mua ban đầu là một hóa đơn mua hàng có phiếu ghi nợ, hãy dùng `Accounts payable` và nhà cung cấp. Xem [Phiếu ghi nợ](/purchases/debit-notes/).

### Khoản thanh toán bị trả lại

Séc của khách hàng bị trả lại do không được thanh toán, hoặc ngân hàng thu hồi một khoản tiền đã ghi có. Xem [Khoản thanh toán bị trả lại và bị hủy](/banking/bounced-payments/).

## Các danh sách

Danh sách `Receipts` và `Payments` hiển thị ngày, thời điểm ngân hàng xử lý giao dịch, số tham chiếu, người trả hoặc người nhận tiền, tài khoản ngân hàng, mô tả, các tài khoản đã dùng và số tiền. Dùng `Search` để tìm giao dịch theo số tiền, tên hoặc số tham chiếu.

Các giao dịch chuyển tiền nội bộ không nằm trong những danh sách này. Chúng có thẻ riêng. Cả ba loại xuất hiện cùng nhau khi bạn bấm vào số dư của một tài khoản trên thẻ `Bank and Cash Accounts`.

## Chuyển nhiều dòng sang tài khoản khác

`Find & recode`, ở cuối thẻ `Receipts` và thẻ `Payments`, thay đổi tài khoản hoặc mã thuế trên nhiều dòng cùng một lúc.

1. Bấm `Find & recode`. Manager liệt kê các dòng của phiếu thu (hoặc phiếu chi), mỗi dòng một hàng, nên có thể đổi một dòng của giao dịch đã chia mà không ảnh hưởng đến các dòng còn lại.
2. Gõ vào ô tìm kiếm để thu hẹp danh sách. Ô này tìm theo ngày, tài khoản ngân hàng, mô tả, tài khoản và mã thuế.
3. Đánh dấu những dòng cần đổi.
4. Ở phía dưới, chọn `Account` mới, mã thuế mới, hoặc cả hai. Những gì bạn để trống sẽ được giữ nguyên.
5. Bấm `Bulk Update`.

Những dòng có mục không được liệt kê, vì mục quyết định tài khoản của chúng.

::: example Tách một tài khoản thu nhập thành ba
Một người làm dịch vụ nấu tiệc đã ghi mọi khoản bán hàng vào một tài khoản “Bán hàng”. Giờ chị muốn xem riêng tiệc cưới và tiệc riêng tư. Chị đổi tên “Bán hàng” thành “Tiệc doanh nghiệp”, thêm hai tài khoản thu nhập, tìm các phiếu thu tiệc cưới trong `Find & recode`, đánh dấu chúng và chuyển sang “Tiệc cưới”. Sau đó chị làm tương tự với tiệc riêng tư.
:::

Đây cũng là cách sửa nhanh khi một [quy tắc ngân hàng](/banking/bank-rules/) đã đưa các dòng nhập từ sao kê vào sai tài khoản, hoặc khi kế toán của bạn quyết định vào cuối năm rằng cả một nhóm phiếu chi phải thuộc về một tài khoản chi phí khác.

## Phiếu thu và phiếu chi bạn không phải tự gõ

- **Sao kê ngân hàng đã nhập** tạo phiếu thu và phiếu chi cho bạn. Xem [Nhập sao kê ngân hàng](/banking/import-bank-statements/).
- Phiếu thu và phiếu chi **định kỳ**, chẳng hạn tiền thuê nhà, có thể được thiết lập một lần. Xem [Giao dịch định kỳ](/customize/recurring-transactions/).
- **Sao chép vào** từ một hóa đơn sẽ điền sẵn phiếu thu hoặc phiếu chi cho hóa đơn đó.
