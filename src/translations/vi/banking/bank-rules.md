---
title: "Quy tắc ngân hàng"
description: "Dạy Manager tự phân loại các giao dịch ngân hàng đã nhập bằng cách so khớp các từ trong phần mô tả của chúng."
sourceHash: "aab639849be3"
---
Một quy tắc ngân hàng nói rằng: “khi một giao dịch nhập từ sao kê trông như thế này thì phân loại nó như thế kia”. Sau vài tháng xây dựng quy tắc, phần lớn mỗi lần nhập sẽ tự được phân loại.

Quy tắc chỉ áp dụng cho các giao dịch đã nhập từ sao kê và chưa phân loại. Chúng không bao giờ thay đổi những giao dịch bạn tự nhập tay hoặc đã phân loại.

## Tạo quy tắc

Cách dễ nhất là tạo từ danh sách chưa phân loại: bên cạnh một giao dịch chưa có quy tắc nào khớp, dùng nút để tạo quy tắc. Manager điền sẵn phần mô tả cho bạn.

Bạn cũng có thể vào `Settings` → `Bank Rules`. Ở đó có hai danh sách: `Receipt Rules` cho tiền vào và `Payment Rules` cho tiền ra. Bấm `New Receipt Rule` hoặc `New Payment Rule`.

### Các điều kiện

Mọi điều kiện đều phải đúng thì quy tắc mới khớp.

| Điều kiện | Ý nghĩa |
|---|---|
| `If bank account is:` | Quy tắc chỉ áp dụng cho tài khoản này. Để trống nếu áp dụng cho mọi tài khoản |
| `... and amount is` | `Any amount`, `Exactly`, `More than` hoặc `Less than` một con số |
| `... and description contains` | Một hoặc nhiều từ hay cụm từ. Mô tả của giao dịch phải chứa tất cả các từ đó. Không phân biệt chữ hoa, chữ thường |

Một quy tắc cần ít nhất một từ mô tả. Quy tắc không có từ nào sẽ không bao giờ khớp.

### Kết quả

| Trường | Ý nghĩa |
|---|---|
| `Paid by` hoặc `Payee` | Khách hàng, nhà cung cấp hoặc tên khác cần ghi trên giao dịch |
| Các dòng | Một hoặc nhiều dòng, mỗi dòng có một `Account` hoặc `Item`, và có thể có thêm `Description`, `Tax Code` và `Division` |

Để tách một giao dịch, hãy thêm nhiều hơn một dòng. Mỗi dòng nhận một `Exact amount` hoặc một `Percentage`. Tỷ lệ phần trăm được tính trên phần còn lại sau khi đã trừ các số tiền chính xác.

## Ví dụ

**Tiền thuê nhà trả cho chủ nhà**

- Mô tả chứa: `ACME PROPERTY`
- Dòng: tài khoản `Rent`

**Phí ngân hàng, luôn là những khoản nhỏ**

- Mô tả chứa: `FEE`
- Số tiền là: `Less than` 50
- Dòng: tài khoản `Bank charges`

**Hóa đơn điện thoại có 30% dùng cho việc riêng**

- Mô tả chứa: `TELCO MOBILE`
- Dòng 1: tài khoản `Telephone`, `Percentage` 70
- Dòng 2: tài khoản `Capital Accounts` → chủ sở hữu → rút vốn, `Percentage` 30

**Khách hàng quen thanh toán bằng chuyển khoản**

- Mô tả chứa: `BLUE HARBOUR CAFE`
- Được trả bởi: khách hàng Blue Harbour Café
- Dòng: tài khoản `Accounts receivable` → Blue Harbour Café

Sau đó Manager dùng số tiền này để thanh toán cho hóa đơn chưa trả cũ nhất của khách hàng đó. Xem [Thu tiền khách hàng](/sales/getting-paid/).

## Khi có nhiều quy tắc cùng khớp

Manager dùng quy tắc cụ thể nhất: quy tắc có tổng độ dài các từ mô tả lớn nhất. Vì vậy quy tắc cho `FUEL STATION MAIN ST` được ưu tiên hơn quy tắc cho `FUEL`.

## Áp dụng quy tắc

1. Trên `Bank and Cash Accounts`, bấm vào con số dưới `Uncategorized Receipts` hoặc `Uncategorized Payments`.
2. Những dòng có quy tắc khớp sẽ hiển thị tài khoản được đề xuất.
3. Nếu đề xuất sai vì quy tắc sai, bấm `Edit Bank Rule` trên dòng đó và sửa quy tắc.
4. Đánh dấu những dòng bạn đồng ý, hoặc đánh dấu tất cả.
5. Bấm `Batch Update`.

Những giao dịch bạn tự phân loại bằng `Edit` sẽ rời khỏi danh sách ngay, nên thông thường những gì bạn đánh dấu chỉ là những dòng mà quy tắc đã khớp.

## Mẹo để có quy tắc tốt

- **Dùng đoạn chữ ngắn nhất mà vẫn là duy nhất.** Mô tả của ngân hàng thường chứa ngày tháng và số tham chiếu thay đổi theo từng lần. Hãy so khớp `NETFLIX`, đừng so khớp `NETFLIX.COM 0412 REF 88213`.
- **Dùng điều kiện số tiền để phân biệt** hai khoản từ cùng một người nhận tiền, chẳng hạn một gói đăng ký theo tháng và một gói theo năm.
- **Đưa tên vào quy tắc.** Giao dịch nhập từ sao kê không kèm khách hàng hay nhà cung cấp. Quy tắc là cách dễ nhất để điền `Paid by` hoặc `Payee`.
- **Bỏ qua các khoản chỉ phát sinh một lần.** Một giao dịch sẽ không lặp lại thì phân loại bằng `Edit` nhanh hơn là tạo một quy tắc bạn sẽ không bao giờ dùng đến lần thứ hai.
- **Xem lại các đề xuất trước khi áp dụng.** Quy tắc khớp với `SHELL` cũng sẽ khớp với “SHELLEY CONSULTING”.
- **Dọn dẹp.** Đánh dấu ngừng hoạt động những quy tắc dành cho nhà cung cấp bạn không còn giao dịch.
