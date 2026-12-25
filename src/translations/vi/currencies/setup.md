---
title: "Thiết lập tiền tệ"
description: "Đặt loại tiền tệ mặc định, thêm ngoại tệ và nhập tỷ giá hối đoái."
sourceHash: "679d68fe80f9"
---
Phần thiết lập tiền tệ nằm ở `Settings` → `Currencies`. Có ba phần: `Base Currency`, `Foreign Currencies` và `Exchange Rates`.

## Loại tiền tệ mặc định

Là loại tiền tệ dùng để ghi sổ và lập báo cáo của bạn. Thường là tiền tệ của quốc gia nơi bạn hoạt động và nộp thuế.

Mở `Base Currency` và điền:

| Trường | Ví dụ |
|---|---|
| `Code` | USD |
| `Name` | Đô la Mỹ |
| Ký hiệu đứng trước số tiền | $ |
| Ký hiệu đứng sau số tiền | (để trống) |
| Số chữ số thập phân | 2 |

::: warning Chỉ đặt một lần
Hãy chọn loại tiền tệ mặc định trước khi nhập giao dịch và đừng thay đổi sau đó. Việc đổi mã hoặc số chữ số thập phân về sau không quy đổi bất kỳ số tiền nào.
:::

## Ngoại tệ

Mở `Foreign Currencies` và bấm `New Foreign Currency` cho từng loại tiền tệ bạn giao dịch. Các trường giống như của loại tiền tệ mặc định.

Đánh dấu một loại tiền tệ là `Inactive` khi bạn ngừng dùng nó.

Khi bạn thêm ngoại tệ đầu tiên, Manager tạo tài khoản `Foreign exchange gains (losses)` và làm xuất hiện trường tiền tệ trên tài khoản ngân hàng, khách hàng, nhà cung cấp, nhân viên và tài khoản đặc biệt.

## Tỷ giá hối đoái

Mở `Exchange Rates` và bấm `New Exchange Rate`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày tỷ giá bắt đầu được áp dụng |
| `Currency` | Ngoại tệ |
| `Exchange rate` | Một đơn vị ngoại tệ bằng bao nhiêu đơn vị loại tiền tệ mặc định |

Biểu mẫu hiển thị, ví dụ, `1 EUR = [ ] USD`. Nếu bạn có tỷ giá theo chiều ngược lại, dùng nút bên cạnh trường để đảo chiều, để biểu mẫu hiển thị `1 USD = [ ] EUR`.

### Tỷ giá được sử dụng như thế nào

- Một tỷ giá được áp dụng **từ ngày của nó cho đến tỷ giá kế tiếp** mà bạn nhập cho loại tiền tệ đó. Bạn không cần tỷ giá cho từng ngày.
- Khi một chứng từ cần tỷ giá, Manager lấy tỷ giá gần nhất vào hoặc trước ngày của chứng từ.
- Khi một báo cáo định giá một số dư ngoại tệ, nó lấy tỷ giá gần nhất vào hoặc trước ngày báo cáo.

### Bao lâu nhập tỷ giá một lần

| Tình huống của bạn | Nhập tỷ giá |
|---|---|
| Một vài giao dịch ngoại tệ mỗi năm | Vào ngày của từng giao dịch, và vào cuối năm |
| Giao dịch ngoại thương thường xuyên | Ít nhất hằng tháng, vào cuối tháng |
| Số dư ngân hàng bằng ngoại tệ có ảnh hưởng đáng kể đến kết quả của bạn | Mỗi khi bạn lập báo cáo |

Luôn nhập tỷ giá cho **ngày kết thúc năm** của bạn, để bảng cân đối kế toán định giá các số dư ngoại tệ theo tỷ giá cuối kỳ.

::: warning Thiếu tỷ giá nghĩa là 1
Nếu Manager không tìm thấy tỷ giá nào cho một loại tiền tệ, nó dùng 1: một euro được tính bằng một đô la. Không có gì cảnh báo bạn. Nếu một số dư ngoại tệ trông sai lệch quá mức, hãy kiểm tra xem loại tiền tệ đó đã có tỷ giá hối đoái chưa.
:::

### Lấy tỷ giá tự động

Vào `Settings` → `Web Services` và bật dịch vụ tỷ giá hối đoái. Khi đó một nút làm mới xuất hiện bên cạnh các trường tỷ giá, dùng để lấy tỷ giá của ngày đó.

### Kiểm tra tỷ giá trên chứng từ

Mỗi chứng từ giữ lại tỷ giá đã dùng khi nó được lưu. Danh sách `Exchange Rates` có cột `Transactions` cho biết có bao nhiêu giao dịch rơi vào khoảng thời gian của mỗi tỷ giá. Bấm vào đó để so tỷ giá riêng của từng giao dịch với tỷ giá trong bảng, và để cập nhật hàng loạt nếu bạn đã nhập tỷ giá muộn.

## Đánh dấu đối tượng nào dùng ngoại tệ

Trên từng đối tượng sau, chọn loại tiền tệ ở trường `Currency`:

- [Tài khoản ngân hàng và tiền mặt](/banking/bank-accounts/)
- [Khách hàng](/sales/customers/)
- [Nhà cung cấp](/purchases/suppliers/)
- [Nhân viên](/payroll/employees/)
- [Tài khoản đặc biệt](/assets/special-accounts/)

Để trống nếu dùng loại tiền tệ mặc định.

::: warning Chọn loại tiền tệ trước giao dịch đầu tiên
Hãy đặt loại tiền tệ của khách hàng, nhà cung cấp hoặc tài khoản ngân hàng ngay khi bạn tạo. Đổi về sau sẽ khiến mọi số tiền hiện có của bản ghi đó được hiểu lại là số tiền bằng loại tiền tệ mới.
:::

Một khách hàng được lập hóa đơn bằng hai loại tiền tệ cần hai bản ghi khách hàng, mỗi loại tiền tệ một bản ghi.

## Số dư đầu kỳ

Nếu bạn bắt đầu với các số dư ngoại tệ, hãy nhập tỷ giá cho từng loại tiền tệ tại `Settings` → `Starting Balances` → `Exchange Rates`. Tỷ giá này dùng để quy đổi các số dư đầu kỳ bằng ngoại tệ và là tỷ giá được dùng cho đến khi bạn nhập một tỷ giá có ngày. Xem [Số dư đầu kỳ](/accountants/starting-balances/).
