---
title: "Giao dịch bằng ngoại tệ"
description: "Hóa đơn, phiếu thu, phiếu chi và chuyển tiền có liên quan đến ngoại tệ, kể cả việc thanh toán một hóa đơn ngoại tệ từ tài khoản ngân hàng dùng loại tiền tệ mặc định."
sourceHash: "0b6732fe6993"
---
Nhập một giao dịch bằng ngoại tệ cũng giống như nhập bất kỳ giao dịch nào khác, chỉ có thêm một hoặc hai trường. Những trường nào xuất hiện tùy thuộc vào loại tiền tệ của các đối tượng liên quan.

## Cùng loại tiền tệ ở cả hai bên

Một khách hàng dùng euro trả tiền vào tài khoản ngân hàng bằng euro của bạn. Một nhà cung cấp dùng euro được thanh toán từ tài khoản đó.

Chứng từ được lập bằng euro. Một trường `Exchange rate` xuất hiện ở phía trên.

- Để trống thì Manager điền tỷ giá gần nhất trong bảng `Exchange Rates` của bạn vào hoặc trước ngày chứng từ.
- Hoặc gõ tỷ giá thực tế.

Tỷ giá được lưu trên chứng từ và đi cùng chứng từ đó. Thay đổi bảng tỷ giá về sau không làm thay đổi các chứng từ đã lưu.

Điều tương tự áp dụng cho hóa đơn: hóa đơn bán hàng cho một khách hàng dùng euro được lập bằng euro và có trường `Exchange rate`.

## Khác loại tiền tệ: trường số tiền nguyên tệ

Thường thì hai bên dùng hai loại tiền tệ khác nhau. Một khách hàng dùng euro thanh toán, và tiền về tài khoản ngân hàng bằng đô la của bạn dưới dạng đô la.

Khi tài khoản của một dòng thuộc về một đối tượng có loại tiền tệ khác với loại tiền tệ của chứng từ, trên dòng đó xuất hiện thêm một trường, có nhãn là mã của loại tiền tệ kia. Hãy gọi nó là **số tiền nguyên tệ**.

Khi đó bạn nhập cả hai số tiền, đúng là những thông tin có trên sao kê ngân hàng và trên hóa đơn:

| Trường | Nhập |
|---|---|
| Số tiền của dòng | Số tiền đã biến động trên tài khoản ngân hàng, theo loại tiền tệ của tài khoản ngân hàng |
| Số tiền nguyên tệ | Số tiền mà khoản đó thanh toán, theo loại tiền tệ của khách hàng hoặc nhà cung cấp |

Tỷ giá được suy ra từ hai số tiền đó. Bạn không bao giờ phải tự tính.

Trường này xuất hiện trên các dòng ghi vào `Accounts receivable`, `Accounts payable`, `Employee clearing account`, tài khoản đặc biệt và tài khoản ngân hàng.

### Ví dụ: hóa đơn bằng euro được thanh toán vào tài khoản đô la

Bạn đã lập hóa đơn 1,000 EUR cho một khách hàng dùng euro. Ngân hàng ghi có cho bạn 1,150 USD.

Trên phiếu thu:

- `Received in`: tài khoản ngân hàng USD.
- Dòng: `Accounts receivable` → khách hàng → hóa đơn.
- Số tiền: 1,150.00.
- Số tiền nguyên tệ (EUR): 1,000.00.

Hóa đơn được thanh toán đủ, bằng euro. Tài khoản ngân hàng của bạn tăng 1,150 đô la.

### Ví dụ: thanh toán cho nhà cung cấp dùng euro từ tài khoản đô la

Hóa đơn của nhà cung cấp là 2,000 EUR. Ngân hàng ghi nợ tài khoản của bạn 2,240 USD.

Trên phiếu chi:

- `Paid from`: tài khoản ngân hàng USD.
- Dòng: `Accounts payable` → nhà cung cấp → hóa đơn.
- Số tiền: 2,240.00.
- Số tiền nguyên tệ (EUR): 2,000.00.

### Ví dụ: khách hàng dùng loại tiền tệ mặc định trả tiền vào tài khoản ngoại tệ

Một khách hàng dùng đô la trả 500 USD cho hóa đơn của họ vào tài khoản euro của bạn, và tài khoản được ghi có 455 EUR.

- `Received in`: tài khoản ngân hàng EUR. Số tiền: 455.00.
- Số tiền nguyên tệ (USD): 500.00.

### Nếu bạn để trống số tiền nguyên tệ

Manager quy đổi theo bảng `Exchange Rates` tại ngày chứng từ. Kết quả hiếm khi khớp chính xác với hóa đơn, nên để lại một số dư nhỏ trên hóa đơn. Hãy nhập số tiền nguyên tệ bất cứ khi nào bạn biết nó.

## Chuyển tiền giữa các tài khoản của chính bạn

Trên một giao dịch [chuyển tiền nội bộ](/banking/transfers/) giữa các tài khoản khác loại tiền tệ, một trường `Amount` thứ hai xuất hiện bên cạnh `Received in`. Nhập số tiền đã rời tài khoản này và số tiền đã đến tài khoản kia.

| Các tài khoản | Bạn nhập |
|---|---|
| Loại tiền tệ mặc định ↔ ngoại tệ | Cả hai số tiền. Tỷ giá được suy ra |
| Ngoại tệ ↔ một ngoại tệ khác | Cả hai số tiền, cộng thêm `Exchange rate` cho loại tiền tệ của tài khoản chuyển đi, để lần chuyển tiền có thể được quy đổi sang loại tiền tệ mặc định |

## Phí ngân hàng và phần chênh lệch tỷ giá của ngân hàng

Tỷ giá của ngân hàng thường kém hơn tỷ giá thị trường, và ngân hàng có thể thu thêm phí. Hãy ghi đúng những gì thực sự đã xảy ra: số tiền thực tế đã đến hoặc đã rời tài khoản của bạn. Phần chênh lệch tỷ giá ngân hàng hưởng tự rơi vào `Foreign exchange gains (losses)` mà bạn không phải làm gì thêm. Một khoản phí thể hiện riêng trên sao kê là một phiếu chi riêng, hoặc một dòng thứ hai trên cùng phiếu chi, ghi vào một tài khoản phí ngân hàng.

## Bút toán nhật ký và chi phí xin thanh toán

Hai loại chứng từ này có trường `Currency` riêng. Chọn một ngoại tệ thì mọi số tiền trên chứng từ đều bằng ngoại tệ đó và được quy đổi theo `Exchange rate` của chứng từ.

## Hàng tồn kho và tài sản cố định mua bằng ngoại tệ

Hàng tồn kho và tài sản cố định luôn được ghi nhận theo loại tiền tệ mặc định. Một hóa đơn mua hàng bằng ngoại tệ được quy đổi theo tỷ giá riêng của nó, và giá trị theo loại tiền tệ mặc định đó trở thành giá gốc của mặt hàng. Giá trị này không được đánh giá lại về sau. Hãy bảo đảm tỷ giá trên hóa đơn như vậy là đúng, vì nó quyết định giá gốc của bạn.

## In hóa đơn ngoại tệ kèm tổng số theo loại tiền tệ mặc định

Trên hóa đơn bán hàng cho khách hàng nước ngoài, đánh dấu `Total amount in base currency` để in thêm tổng số tiền theo đồng tiền của chính bạn. Một số cơ quan thuế yêu cầu điều này.
