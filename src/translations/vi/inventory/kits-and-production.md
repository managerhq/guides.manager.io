---
title: "Bộ tồn kho và lệnh sản xuất"
description: "Bán nhiều mặt hàng thành một gói, và biến nguyên vật liệu thành thành phẩm."
sourceHash: "874ed90b192b"
---
Có hai tính năng xử lý các mặt hàng được tạo thành từ những mặt hàng khác. Chúng khác nhau ở một điểm: bản thân **bộ tồn kho** không bao giờ nằm trong kho, còn **lệnh sản xuất** (trên màn hình, Manager gọi là “Đơn đặt hàng”) tạo ra một mặt hàng mới có nằm trong kho.

| | Bộ tồn kho | Lệnh sản xuất |
|---|---|---|
| Đó là gì | Một gói hàng được bán trên một dòng | Một bản ghi về việc làm ra thứ gì đó |
| Có số lượng tồn kho riêng | Không | Có: chính là thành phẩm |
| Khi nào các thành phần rời kho | Vào lúc bán | Vào lúc sản xuất |
| Phù hợp với | Bộ quà tặng, gói khởi đầu, các gói hàng được ghép lại khi bán | Sản xuất, lắp ráp để nhập kho, đóng gói lại |

## Bộ tồn kho

### Tạo một bộ

Vào `Settings` → `Inventory Kits`, bấm `New Inventory Kit`.

| Trường | Nhập gì |
|---|---|
| `Item code`, `Item name` | Cách bộ này xuất hiện trên chứng từ |
| `Unit Name` | Không bắt buộc |
| `Bill of materials` | Các mặt hàng tồn kho có trong một bộ và số lượng của từng mục |
| Các trường `Autofill` | Mô tả, giá bán và mã thuế mặc định |
| `Custom income account` | Nếu doanh thu bán bộ này cần ghi vào nơi khác với `Inventory - sales` |

### Bán một bộ

Chọn bộ trong ô `Item` trên hóa đơn bán hàng, đơn đặt hàng hoặc báo giá. Khách hàng thấy một dòng với một mức giá.

Ở phía sau, số lượng của mỗi thành phần giảm đi một lượng bằng số lượng của nó trong một bộ nhân với số bộ đã bán, và giá vốn của mỗi thành phần được đưa vào giá vốn hàng bán.

::: example
Một “Bộ khởi đầu pha cà phê” gồm 1 máy xay và 2 túi cà phê hạt, bán với giá 90. Bạn bán 3 bộ.

- Thu nhập: 270.
- Tồn kho: máy xay giảm 3, túi cà phê hạt giảm 6.
- Giá vốn hàng bán: 3 × chi phí đơn vị của máy xay + 6 × chi phí đơn vị của cà phê hạt.
:::

Không có bước lắp ráp nào, và bản thân bộ thì không có gì để kiểm đếm.

## Lệnh sản xuất

Một lệnh sản xuất nói rằng: “vào ngày này chúng tôi đã dùng những nguyên vật liệu này và làm ra từng này đơn vị của mặt hàng kia”.

### Thiết lập

1. Tạo các mặt hàng tồn kho cho nguyên vật liệu và cho thành phẩm.
2. Bật thẻ `Production Orders` bằng `Customize`.

### Ghi nhận việc sản xuất

Bấm `New Production Order`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày hoàn thành sản xuất |
| `Reference` | Không bắt buộc |
| `Inventory Location` | Nơi diễn ra việc sản xuất. Nguyên vật liệu được lấy từ vị trí này và thành phẩm được nhập vào vị trí này |
| `Description` | Không bắt buộc |
| `Finished item`, `Qty` | Bạn đã làm ra gì và bao nhiêu |
| `Bill of materials` | Từng nguyên vật liệu và **tổng** số lượng đã dùng cho cả lô, không phải cho mỗi đơn vị |
| `Add non-inventory cost into production` | Đánh dấu để thêm các chi phí không phải nguyên vật liệu. Mỗi dòng có `Account` và `Amount` |

### Tác dụng của nó

- Số lượng của mỗi nguyên vật liệu giảm xuống.
- Số lượng của thành phẩm tăng lên.
- Giá vốn của nguyên vật liệu, theo chi phí đơn vị của chúng vào ngày đó, cộng với mọi chi phí bạn thêm vào, trở thành giá vốn của thành phẩm.

::: example
Bạn làm 100 lọ mứt từ 40 kg trái cây (chi phí đơn vị 2.00), 30 kg đường (chi phí đơn vị 1.00) và 100 chiếc lọ (chi phí đơn vị 0.50). Bạn thêm 60 chi phí nhân công.

| | Số lượng | Chi phí đơn vị | Giá vốn |
|---|--:|--:|--:|
| Trái cây | 40 | 2.00 | 80.00 |
| Đường | 30 | 1.00 | 30.00 |
| Lọ | 100 | 0.50 | 50.00 |
| Nhân công (chi phí thêm vào) | | | 60.00 |
| **100 lọ mứt** | | | **220.00** |

Mỗi lọ mứt có giá vốn 2.20.
:::

### Thêm chi phí nhân công và chi phí chung

`Add non-inventory cost into production` chuyển một số tiền ra khỏi một tài khoản khác và đưa vào giá vốn của thành phẩm. Trong ví dụ trên, 60 được ghi Có vào tài khoản bạn chọn, thường là tài khoản chi phí tiền lương của bạn, và trở thành một phần của `Inventory on hand`. Khoản chi phí lương đó sau này đi vào báo cáo thu nhập dưới dạng giá vốn hàng bán khi mứt được bán, chứ không phải dưới dạng tiền lương vào lúc trả lương.

### Chạy Điều chỉnh chi phí tồn kho sau đó

Giá vốn của một thành phẩm phụ thuộc vào chi phí đơn vị của nguyên vật liệu làm ra nó, còn chi phí đơn vị của chính thành phẩm thì do `Inventory Cost Correction` đặt. Hãy chạy thao tác này sau khi nhập lệnh sản xuất. Nó xử lý được các chuỗi, trong đó sản phẩm của lệnh sản xuất này là nguyên vật liệu của lệnh sản xuất khác. Xem [Tính giá hàng tồn kho](/inventory/costing/).

### Sửa chữa và nâng cấp một mặt hàng đang có trong kho

Lệnh sản xuất cũng có thể cộng thêm giá vốn vào một mặt hàng bạn đang giữ mà không làm ra thêm đơn vị nào. Nhập mặt hàng đó vào ô `Finished item` với `Qty` bằng 0. Liệt kê các phụ tùng đã dùng trong `Bill of materials` và thêm chi phí nhân công bằng `Add non-inventory cost into production`.

Các phụ tùng rời kho. Giá vốn của chúng, cùng với chi phí nhân công, được cộng vào giá trị của thành phẩm. Số lượng của nó giữ nguyên, nên chi phí trung bình của nó tăng lên.

::: example
Một đại lý ô tô theo dõi mỗi chiếc xe chờ bán như một mặt hàng tồn kho, và phụ tùng cũng là các mặt hàng tồn kho. Trước khi bán một chiếc xe cũ, xưởng lắp hai chiếc lốp mới lấy từ kho và tốn 80 chi phí nhân công. Lệnh sản xuất có chiếc xe là thành phẩm với số lượng 0, hai chiếc lốp trong danh sách nguyên vật liệu và 80 chi phí thêm vào. Hai chiếc lốp rời kho, và giá vốn của chiếc xe tăng thêm bằng giá vốn của hai chiếc lốp cộng 80. Khi chiếc xe được bán, toàn bộ giá vốn đó trở thành giá vốn hàng bán.
:::

### Những điều cần biết

- Việc sản xuất được ghi nhận trong một bước. Không có giai đoạn “sản phẩm dở dang” riêng: hãy nhập lệnh sản xuất khi hàng đã hoàn thành.
- Nếu nguyên vật liệu thực tế sử dụng khác với công thức, hãy nhập đúng những gì đã thực sự dùng.
- Để đóng gói lại, chẳng hạn chia một bao 25 kg thành các túi 1 kg, hãy dùng lệnh sản xuất: nguyên vật liệu là 1 bao và thành phẩm là 25 túi.

## Tôi nên dùng cái nào?

- Bạn giữ thành phẩm trên kệ và muốn biết có bao nhiêu: lệnh sản xuất.
- Bạn chỉ ghép gói hàng lại khi có đơn đặt: bộ tồn kho.
