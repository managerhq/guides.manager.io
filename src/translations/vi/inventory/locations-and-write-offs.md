---
title: "Vị trí kho, chuyển kho và ghi giảm"
description: "Theo dõi hàng tồn kho ở nhiều nơi, di chuyển hàng giữa các nơi đó, và ghi nhận hàng bị mất, hư hỏng hoặc đã đem dùng."
sourceHash: "83c1ffe0bb75"
---
## Vị trí tồn kho

Nếu bạn để hàng ở nhiều nơi, chẳng hạn một nhà kho và một cửa hàng, hoặc hai nhà kho, hoặc một chiếc xe tải, Manager có thể theo dõi số lượng thực có tại từng nơi.

### Thiết lập vị trí

Vào `Settings` → `Inventory Locations`. Luôn có sẵn một vị trí do hệ thống tạo, là vị trí mặc định, và bạn có thể đổi tên nó. Bấm `New Inventory Location` để thêm các vị trí khác. Mỗi vị trí có `Name` và `Code` không bắt buộc.

Khi bạn thêm những vị trí đầu tiên, mọi thứ bạn đang giữ đều nằm ở vị trí mặc định. Hãy kiểm đếm xem hàng nào ở đâu, rồi di chuyển chúng bằng [chuyển tồn kho](#inventory-transfers).

Khi bạn thôi dùng một vị trí, hãy sửa nó và đánh dấu `Inactive`. Nó biến mất khỏi các danh sách còn lịch sử của nó vẫn được giữ lại.

### Sử dụng vị trí

Khi bạn có nhiều hơn một vị trí, các chứng từ làm hàng di chuyển thực tế sẽ hỏi vị trí:

| Chứng từ | Trường |
|---|---|
| Phiếu biên nhận | `To` |
| Phiếu giao hàng | `From` |
| Hóa đơn bán hàng có `Also acts as delivery note` | `Inventory Location` |
| Hóa đơn mua hàng có `Also acts as goods receipt` | `Inventory Location` |
| Phiếu thu, phiếu chi hoặc chi phí xin thanh toán có mặt hàng tồn kho | `Inventory Location` |
| Ghi giảm hàng tồn kho, lệnh sản xuất | `Inventory Location` |

Nếu bạn để trống, vị trí mặc định sẽ được dùng.

### Xem số lượng theo vị trí

- Bấm vào `Qty on hand` của một mặt hàng trên thẻ `Inventory Items`.
- `Reports` → `Inventory Quantity by Location`.

Vị trí chỉ áp dụng cho `Qty on hand`. Quyền sở hữu và giá vốn được theo dõi cho cả mặt hàng: chi phí trung bình là như nhau dù mặt hàng nằm ở đâu.

## Chuyển tồn kho

Một lần chuyển kho đưa hàng từ vị trí này sang vị trí khác. Nó không làm thay đổi số lượng bạn sở hữu hay giá trị của số hàng đó, và không đụng đến các tài khoản của bạn.

Bật thẻ `Inventory Transfers` bằng `Customize`. Bấm `New Inventory Transfer`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày hàng được di chuyển |
| `Reference` | Không bắt buộc |
| `From` | Vị trí hàng rời đi |
| `To` | Vị trí hàng chuyển đến |
| Các dòng | `Item`, `Qty` |

`Qty on hand` giảm ở vị trí này và tăng ở vị trí kia. Tổng số không đổi.

Một lần chuyển kho di chuyển bất cứ thứ gì thực tế đang ở đó, dù bạn vẫn còn sở hữu hay đã xuất hóa đơn cho khách hàng.

## Ghi giảm hàng tồn kho

Một lần ghi giảm loại bỏ số hàng không còn nữa vì một lý do khác với việc bán:

- hàng bị hư hỏng, hết hạn hoặc bị mất cắp,
- thiếu hụt phát hiện khi kiểm kê,
- hàng được chính doanh nghiệp sử dụng, hoặc đem tặng làm hàng mẫu.

Bật thẻ `Inventory Write-offs`. Bấm `New Write-off`.

| Trường | Nhập gì |
|---|---|
| `Date` | Ngày tổn thất xảy ra hoặc được phát hiện |
| `Reference` | Không bắt buộc |
| `Inventory Location` | Nơi để số hàng đó |
| `Description` | Lý do |
| Các dòng | `Inventory Item`, `Qty` |
| `Account` | Tài khoản chi phí gánh giá vốn. Giữ nguyên tài khoản mặc định cho các tổn thất thông thường |
| `Tax Code` | Nếu quy định thuế của bạn yêu cầu tính thuế trên hàng lấy ra để tự dùng |
| `Project`, `Division` | Nếu bạn dùng chúng |

### Tác dụng của nó

`Qty on hand` và `Qty owned` giảm xuống. Giá vốn của các mặt hàng, theo chi phí đơn vị của chúng vào ngày đó, được chuyển ra khỏi `Inventory on hand`.

Ghi giảm 3 đơn vị có chi phí đơn vị 6.00:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Ghi giảm hàng tồn kho | 18.00 | |
| Hàng tồn kho hiện có | | 18.00 |

### Chọn một tài khoản khác

| Tình huống | Tài khoản |
|---|---|
| Hàng mẫu đem tặng | Một tài khoản chi phí tiếp thị |
| Hàng dùng trong văn phòng | Tài khoản chi phí tương ứng |
| Hàng tồn kho chuyển thành thiết bị của doanh nghiệp | `Fixed assets, at cost`, rồi chọn tài sản |
| Hàng do chủ sở hữu lấy đi | `Capital Accounts` → chủ sở hữu, ghi là rút vốn |

## Hàng phát hiện thừa: ghi tăng

Đôi khi bạn có nhiều hơn số ghi trong sổ sách: kiểm kê thấy thừa một số đơn vị, nhà cung cấp giao nhiều hơn số họ xuất hóa đơn, hoặc hàng bạn đã ghi giảm lại xuất hiện. Không có thẻ ghi tăng nào. Hãy dùng bút toán nhật ký.

1. `Journal Entries` → `New Journal Entry`.
2. Đánh dấu `Column` → `Item` và `Column` → `Qty`.
3. Trên dòng đầu tiên, chọn mặt hàng tồn kho. Tài khoản trở thành `Inventory on hand`. Nhập `Qty` phát hiện thừa và, ở cột `Debit`, giá trị của các đơn vị đó.
4. Trên dòng thứ hai, ghi Có cùng số tiền đó vào tài khoản bạn dùng cho các điều chỉnh hàng tồn kho. Tài khoản nhận các khoản ghi giảm của bạn là lựa chọn thông thường, để lãi và lỗ từ kiểm kê bù trừ cho nhau ở cùng một chỗ.

Manager không tính giá trị thay bạn. Bạn là người chọn:

| Tình huống | Giá trị nên dùng |
|---|---|
| Số đơn vị thừa phát hiện khi kiểm kê | Số lượng × `Average cost` hiện tại của mặt hàng. Mức trung bình giữ nguyên |
| Hàng đã ghi giảm trước đây nay lại xuất hiện | Số tiền của lần ghi giảm ban đầu, để nó được ghi đảo chính xác |
| Một mặt hàng đã lâu không mua | Số lượng × giá hiện hành của nhà cung cấp, nếu quy định kế toán của bạn cho phép |

Ghi tăng 2 chiếc đèn với chi phí trung bình 196.06:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Hàng tồn kho hiện có (Đèn bàn, Số lượng 2) | 392.12 | |
| Ghi giảm hàng tồn kho | | 392.12 |

Một bút toán nhật ký có thể ghi tăng nhiều mặt hàng: thêm một dòng ghi Nợ cho mỗi mặt hàng và một dòng ghi Có cho tổng số.

## Kiểm kê hàng tồn kho

Hãy kiểm kê hàng tồn kho thường xuyên: ít nhất là vào cuối năm.

1. Thêm cột `Qty on hand` vào danh sách `Inventory Items`, rồi bấm `Copy to clipboard` để dán nó vào một bảng tính làm phiếu kiểm kê.
2. Kiểm đếm.
3. Với mỗi mặt hàng có số kiểm đếm **thấp hơn** số liệu của Manager, hãy nhập một lần ghi giảm cho phần chênh lệch.
4. Với mỗi mặt hàng có số kiểm đếm **cao hơn**, trước tiên hãy tìm hiểu nguyên nhân. Thường là một lần mua hàng hoặc một phiếu biên nhận chưa được nhập, hoặc một lần bán hàng bị nhập hai lần. Hãy sửa lỗi đó. Nếu không tìm ra nguyên nhân, hãy ghi tăng phần thừa. Xem [Hàng phát hiện thừa: ghi tăng](#stock-you-find-writing-on).
5. Chạy `Inventory Cost Correction`.

Để nhập nhiều dòng ghi giảm cùng lúc, hãy dùng `Batch Create`. Xem [Danh sách và công cụ xử lý hàng loạt](/customize/lists-and-bulk-tools/).
