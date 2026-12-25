---
title: "Tài khoản đặc biệt"
description: "Một nơi linh hoạt cho các khoản vay, tiền cọc, tiền giữ lại bảo hành và bất cứ thứ gì khác mà bạn cần nhiều số dư riêng biệt."
sourceHash: "d98f10bb54f2"
---
Đôi khi bạn cần nhiều tài khoản cùng loại, mỗi tài khoản có số dư riêng, mà chúng không phải là khách hàng, nhà cung cấp, nhân viên hay tài khoản ngân hàng. Tạo cho mỗi cái một tài khoản riêng trong sơ đồ tài khoản sẽ làm bảng cân đối kế toán của bạn rối rắm. Tài khoản đặc biệt giải quyết việc này.

Một tài khoản đặc biệt hoạt động giống như một khách hàng hay nhà cung cấp: nó có số dư riêng, và mọi tài khoản đặc biệt cùng loại được cộng lại thành một dòng trên bảng cân đối kế toán.

## Chúng dùng tốt cho việc gì

| Mục đích | Mỗi tài khoản đặc biệt là | Tài khoản kiểm soát thuộc |
|---|---|---|
| Các khoản bạn đi vay | Một khoản vay | Nợ phải trả |
| Các khoản bạn cho vay | Một người vay | Tài sản |
| Tiền cọc bảo đảm bạn giữ của khách hàng hoặc người thuê | Một khách hàng hoặc người thuê | Nợ phải trả |
| Tiền cọc bạn đã trả | Một chủ nhà hoặc nhà cung cấp | Tài sản |
| Tiền giữ lại bảo hành trên các hợp đồng | Một hợp đồng | Tài sản hoặc nợ phải trả |
| Tiền giữ hộ khách hàng theo ủy thác | Một khách hàng | Nợ phải trả |
| Tài khoản vay của giám đốc hoặc cổ đông | Một người | Nợ phải trả hoặc tài sản |
| Thẻ quà tặng và số dư mua hàng của khách | Một thẻ hoặc một khách hàng | Nợ phải trả |

Tài khoản đặc biệt chỉ là tài khoản trên bảng cân đối kế toán. Không thể dùng chúng cho thu nhập hay chi phí.

## Thiết lập

1. Bật `Special Accounts` bằng `Customize`.
2. Quyết định chúng nằm ở đâu trên bảng cân đối kế toán. Theo mặc định, mọi tài khoản đặc biệt được gộp vào một dòng có tên `Special Accounts` trong phần tài sản. Với nợ phải trả, hoặc để tách các loại khác nhau, hãy tạo tài khoản kiểm soát tùy chỉnh: `Settings` → `Control Accounts`, dành cho tài khoản đặc biệt, `New Control Account`, với một tên như “Các khoản vay phải trả” và đúng nhóm trên bảng cân đối kế toán. Xem [Tài khoản kiểm soát](/accountants/control-accounts/).
3. Bấm `New Special Account`.

| Trường | Nhập gì |
|---|---|
| `Name` | Ví dụ “Khoản vay mua thiết bị, First Bank” |
| `Code` | Không bắt buộc |
| `Currency` | Nếu số dư được theo dõi bằng ngoại tệ |
| `Tax Code` | Mã thuế mặc định cho các giao dịch trên tài khoản, nếu có |
| `Division` | Nếu bạn có dùng bộ phận |
| `Control account` | Tài khoản kiểm soát mà nó được gộp vào |

## Sử dụng

Trên bất kỳ dòng nào của phiếu thu, phiếu chi, hóa đơn hay bút toán nhật ký, hãy chọn tài khoản kiểm soát (ví dụ “Các khoản vay phải trả”) rồi chọn tài khoản đặc biệt.

::: example Một khoản vay
1. Tài khoản kiểm soát “Các khoản vay phải trả” thuộc nợ phải trả. Trong đó có tài khoản đặc biệt “Khoản vay mua thiết bị, First Bank”.
2. Tiền vay về: phiếu thu 30,000 ghi vào “Các khoản vay phải trả” → “Khoản vay mua thiết bị, First Bank”.
3. Mỗi tháng bạn trả 900, trong đó 200 là tiền lãi: phiếu chi có hai dòng, 700 ghi vào tài khoản đặc biệt và 200 ghi vào một tài khoản “Chi phí lãi vay”.

Thẻ `Special Accounts` cho thấy số dư còn nợ.
:::

::: example Tiền cọc bảo đảm của khách hàng
1. Tài khoản kiểm soát “Tiền cọc của khách hàng đang giữ” thuộc nợ phải trả. Mỗi khách hàng một tài khoản đặc biệt.
2. Nhận tiền cọc: phiếu thu ghi vào tài khoản đặc biệt.
3. Trả lại tiền cọc: phiếu chi ghi vào tài khoản đặc biệt.
:::

::: example Tiền giữ hộ theo ủy thác
Một người quản lý bất động sản thu tiền thuê thay cho chủ của các tòa nhà mà cô trông nom. Cô tạo một tài khoản kiểm soát “Tiền giữ hộ phải trả” thuộc nợ phải trả và một tài khoản đặc biệt cho mỗi bất động sản. Tiền thuê thu được ghi vào tài khoản đặc biệt của bất động sản đó. Tiền chuyển tiếp cho chủ nhà, hoặc chi cho bất động sản, được lấy ra từ đó. Bảng cân đối kế toán chỉ có một dòng dù cô quản lý bao nhiêu bất động sản, còn thẻ `Special Accounts` cho thấy số tiền đang giữ cho từng nơi.
:::

::: example Số dư mua hàng của khách
1. Tài khoản kiểm soát “Số dư mua hàng của khách” thuộc nợ phải trả. Mỗi thẻ quà tặng hoặc mỗi khách hàng một tài khoản đặc biệt.
2. Một thẻ quà tặng được bán với giá 400: phiếu thu ghi vào tài khoản đặc biệt.
3. Khách mua một món hàng giá 500 và dùng thẻ: một phiếu thu có hai dòng, 500 ghi vào tài khoản doanh thu bán hàng của bạn và −400 ghi vào tài khoản đặc biệt. Khách trả 100 còn lại.

Tài khoản đặc biệt trở về không, nên cùng một số dư không thể bị dùng hai lần. Bạn có thể tra số dư của khách trên thẻ `Special Accounts` kể cả khi họ quên mang thẻ.
:::

Khi một tài khoản đặc biệt không còn dùng nữa, chẳng hạn một khoản vay đã trả xong, hãy sửa nó và đánh dấu `Inactive`. Không thể xóa nó khi còn giao dịch tham chiếu đến.

## Tài khoản đặc biệt hay thứ khác?

| Bạn cần | Dùng |
|---|---|
| Một hai khoản vay | Một tài khoản nợ phải trả thông thường trong sơ đồ tài khoản là đủ |
| Nhiều số dư cùng loại | Tài khoản đặc biệt |
| Một số dư cho mỗi chủ sở hữu | [Tài khoản vốn](/assets/capital-accounts/) |
| Một số dư cho mỗi khách hàng về hàng hóa và dịch vụ | [Khách hàng](/sales/customers/) |
| Khoản khách hàng trả trước cho một hóa đơn | Tài khoản của chính khách hàng đó: xem [Thu tiền khách hàng](/sales/getting-paid/) |
