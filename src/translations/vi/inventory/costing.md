---
title: "Tính giá hàng tồn kho"
description: "Cách Manager xác định giá vốn của hàng bạn đã bán. Chi phí trung bình, chi phí đơn vị, và thao tác Điều chỉnh chi phí tồn kho mà bạn cần chạy."
sourceHash: "88594c6d35e8"
---
Khi bạn bán một mặt hàng, Manager cần biết mặt hàng đó đã tốn của bạn bao nhiêu để có thể hiển thị lợi nhuận. Nếu bạn đã mua cùng một mặt hàng với nhiều mức giá khác nhau theo thời gian, thì áp dụng mức giá nào?

## Chi phí trung bình

Manager dùng phương pháp **bình quân gia quyền di động**. Tất cả các đơn vị của một mặt hàng được coi là một khối chung. Mỗi lần mua cộng thêm số lượng và giá vốn của nó vào khối này. Giá vốn của một đơn vị bằng tổng giá vốn của khối chia cho số lượng của khối. Mỗi lần bán lấy các đơn vị ra theo mức trung bình đó.

::: example
Bạn mua 10 đơn vị với giá 5.00, rồi 10 đơn vị với giá 7.00. Bạn đang giữ 20 đơn vị có giá vốn 120.00, nên mức trung bình là 6.00. Bạn bán 8 đơn vị: giá vốn của chúng là 48.00. Bạn vẫn còn giữ 12 đơn vị với giá 6.00, trị giá 72.00.
:::

Hãy thử xem. Mua với các mức giá khác nhau rồi bán, và quan sát mức trung bình.

<div data-widget="average-cost"></div>

Những điều cần lưu ý:

- Một lần mua với giá mới làm thay đổi mức trung bình của toàn bộ hàng trong kho.
- Một lần bán không làm thay đổi mức trung bình.
- Giá bán không liên quan gì đến giá vốn.

## Nơi Manager lưu giá vốn: chi phí đơn vị

Manager lưu giá vốn trên mỗi đơn vị của từng mặt hàng dưới dạng một danh sách có ngày tháng, tại `Settings` → `Inventory Unit Costs`. Mỗi dòng có `Date`, `Inventory Item` và `Unit cost` tính bằng loại tiền tệ mặc định của bạn.

Khi bạn bán một mặt hàng, ghi giảm nó hoặc dùng nó trong sản xuất, Manager tra chi phí đơn vị của mặt hàng **vào đúng hoặc trước ngày giao dịch** và dùng mức gần nhất. Một dòng có hiệu lực cho đến khi có một dòng mang ngày muộn hơn thay thế.

| Nếu | Thì |
|---|---|
| Mặt hàng có chi phí đơn vị vào đúng hoặc trước ngày bán | Giá vốn của lần bán = số lượng × chi phí đơn vị đó |
| Mặt hàng hoàn toàn không có chi phí đơn vị | Giá vốn của lần bán = không. Số lượng vẫn thay đổi. Lợi nhuận của bạn bị phản ánh cao hơn thực tế cho đến khi bạn sửa |

## Điều chỉnh chi phí tồn kho

Chi phí đơn vị **không** được tự động cập nhật mỗi lần bạn mua hàng. Bạn cập nhật chúng bằng cách chạy `Inventory Cost Correction`.

Thao tác này đọc qua mọi lần mua, bán, ghi giảm và lệnh sản xuất của từng mặt hàng theo thứ tự ngày, tính mức bình quân di động tại từng thời điểm, rồi so sánh kết quả với các chi phí đơn vị bạn đang có. Sau đó nó cho bạn thấy những thay đổi mà nó đề xuất.

### Cách chạy

1. Vào `Settings` → `Inventory Unit Costs` và bấm `Inventory Cost Correction`. Hoặc trên thẻ `Inventory Items`, bấm `Recalculate` phía trên cột `Total cost`.
2. Manager liệt kê các chi phí đơn vị mà nó sẽ tạo, cập nhật hoặc xóa, theo từng mặt hàng.
3. Giữ dấu chọn ở những dòng bạn chấp nhận và bấm `Apply Changes`.

Các báo cáo của bạn thay đổi ngay lập tức: giá vốn hàng bán, lợi nhuận và giá trị hàng tồn kho đều dùng chi phí đơn vị mới.

### Khi nào nên chạy

- Trước khi bạn xem lợi nhuận của một kỳ: ít nhất mỗi tháng một lần.
- Sau khi nhập hoặc sửa các lần mua hàng có ngày trong quá khứ.
- Sau khi nhập lệnh sản xuất.
- Vào cuối năm, trước khi khóa sổ kỳ kế toán.

### Vì sao không tự động

Thay đổi một lần mua hàng có thể làm thay đổi giá vốn của mọi lần bán mặt hàng đó về sau, và của mọi thứ được sản xuất từ nó. Nếu việc đó diễn ra âm thầm mỗi khi bạn lưu một chứng từ, các số liệu trong quá khứ sẽ thay đổi mà không hề báo trước. Tự mình chạy thao tác này giúp bạn làm chủ thời điểm các con số thay đổi.

Thao tác này tôn trọng [ngày khóa sổ](/accountants/lock-date/): chi phí đơn vị trong kỳ đã khóa được giữ nguyên.

### Bạn cũng có thể đặt chi phí đơn vị bằng tay

`Settings` → `Inventory Unit Costs` → `New Inventory Unit Cost`. Hữu ích khi tính giá theo giá thành định mức, hoặc để gán giá vốn đầu tiên cho một mặt hàng vào ngày bạn bắt đầu.

## Cùng ví dụ đó, có thêm ngày tháng

| Ngày | Chứng từ | Số lượng | Giá trị | SL hiện có | Tổng tiền | Trung bình |
|---|---|--:|--:|--:|--:|--:|
| 1 tháng 3 | Hóa đơn mua hàng, 10 đơn vị giá 5.00 | +10 | +50.00 | 10 | 50.00 | 5.00 |
| 8 tháng 3 | Hóa đơn mua hàng, 10 đơn vị giá 7.00 | +10 | +70.00 | 20 | 120.00 | 6.00 |
| 15 tháng 3 | Hóa đơn bán hàng, 8 đơn vị giá 12.00 | −8 | −48.00 | 12 | 72.00 | 6.00 |

`Inventory Cost Correction` tạo một chi phí đơn vị cho mặt hàng: ngày 15 tháng 3, 6.00. Khi đó lần bán ngày 15 tháng 3 được ghi sổ như sau:

| Tài khoản | Nợ | Có |
|---|--:|--:|
| Tài khoản phải thu | 96.00 | |
| Kho - giá bán | | 96.00 |
| Kho - giá nhập | 48.00 | |
| Hàng tồn kho hiện có | | 48.00 |

Cho đến khi bạn chạy thao tác này, mặt hàng chưa có chi phí đơn vị và hai dòng cuối bằng không.

## Những gì được tính vào giá vốn

| Chứng từ | Ảnh hưởng đến giá vốn |
|---|---|
| Hóa đơn mua hàng, phiếu chi hoặc chi phí xin thanh toán có mặt hàng | Cộng số tiền của dòng, được quy đổi sang loại tiền tệ mặc định theo tỷ giá hối đoái của chứng từ, vào `Inventory on hand` |
| `Freight-in` trên hóa đơn mua hàng | Cộng phí vận chuyển, thuế nhập khẩu và các chi phí tương tự vào các mặt hàng tồn kho trên hóa đơn đó, phân bổ theo tỷ lệ giá trị của từng dòng |
| Một dòng mua hàng có mặt hàng và ô `Qty` để trống | Cộng số tiền vào giá trị của mặt hàng mà không thay đổi số lượng. Xem [Phí vận chuyển do bên khác tính](#freight-billed-by-someone-else) |
| Phiếu ghi nợ | Trừ đi số tiền của hàng trả lại |
| Lệnh sản xuất | Giá vốn của thành phẩm bằng nguyên vật liệu đã dùng cộng với mọi chi phí khác bạn thêm vào. Xem [Bộ tồn kho và lệnh sản xuất](/inventory/kits-and-production/) |
| Số dư đầu kỳ | Số lượng sở hữu × chi phí trung bình bạn nhập |

Thuế mà bạn được khấu trừ hoặc hoàn lại không nằm trong giá vốn.

### Ví dụ về chi phí vận chuyển mua hàng

Một hóa đơn mua hàng có hai dòng: mặt hàng A giá 600 và mặt hàng B giá 400. Phí vận chuyển là 100. Đánh dấu `Freight-in` và thêm một dòng 100.

- Giá vốn của mặt hàng A trở thành 600 + 60 = 660.
- Giá vốn của mặt hàng B trở thành 400 + 40 = 440.

### Phí vận chuyển do bên khác tính

`Freight-in` chỉ có tác dụng khi phí vận chuyển nằm trên cùng hóa đơn mua hàng với hàng hóa. Thường thì không như vậy: công ty vận tải, đại lý hải quan hoặc cơ quan hải quan xuất hóa đơn riêng cho bạn, hoặc bạn trả tiền cho họ ngay tại chỗ.

Hãy tự cộng các chi phí đó vào mặt hàng. Trên hóa đơn mua hàng hoặc phiếu chi cho khoản phí vận chuyển:

1. Thêm một dòng và chọn mặt hàng tồn kho mà chi phí này thuộc về.
2. Xóa ô `Qty` để nó trống.
3. Nhập chi phí vào ô số tiền và ghi rõ đó là khoản gì trong phần mô tả.

Số tiền được cộng vào giá trị của mặt hàng trong `Inventory on hand`. Số lượng không thay đổi, nên chi phí trung bình của mặt hàng tăng lên. Thêm một dòng cho mỗi mặt hàng cùng gánh chi phí này.

::: example
Bạn mua 100 đơn vị với giá 4.00 từ một nhà cung cấp. Một hãng chuyển phát tính bạn 20.00 để giao số hàng đó. Trên hóa đơn của hãng chuyển phát, hãy thêm một dòng có mặt hàng, không có số lượng và số tiền 20.00. Lúc này mặt hàng gồm 100 đơn vị có giá vốn 420.00: trung bình 4.20.
:::

Loại dòng này cũng dùng được trên chính hóa đơn của nhà cung cấp, thay cho `Freight-in`, khi chi phí không nên được phân bổ theo tỷ lệ giá trị. Một mặt hàng nặng mà rẻ có thể đáng chịu phần phí vận chuyển nhiều hơn một mặt hàng nhẹ mà đắt. Bạn là người quyết định cách chia.

Hai chứng từ có thể mang ngày khác nhau. Chi phí cộng thêm được tính từ ngày của chứng từ vận chuyển. Sau đó hãy chạy `Inventory Cost Correction`.

## Khi nào giá vốn được ghi nhận

Giá vốn hàng bán được ghi nhận vào **ngày hóa đơn** (hoặc ngày phiếu thu, nếu bán thu tiền ngay), chứ không phải vào ngày giao hàng. Thu nhập và giá vốn của nó rơi vào cùng một kỳ.

## Số dư đầu kỳ cũng cần có chi phí đơn vị

Số dư đầu kỳ xác lập số lượng và giá trị bạn có lúc bắt đầu. Nó không tạo ra chi phí đơn vị. Sau khi nhập số dư đầu kỳ, bạn hoặc chạy `Inventory Cost Correction` khi đã có một số giao dịch, hoặc thêm cho mỗi mặt hàng một chi phí đơn vị mang ngày bắt đầu của bạn, bằng với chi phí trung bình đầu kỳ của nó.

## Trường Phương pháp định giá

Mỗi mặt hàng có trường `Valuation method` với các lựa chọn `First in, first out`, `Weighted average cost` và `Manual`. Trường này ghi lại phương pháp bạn dùng cho mặt hàng và có thể hiển thị thành một cột. `Inventory Cost Correction` thì tính theo bình quân gia quyền di động.

Báo cáo `Inventory Costing Calculation Worksheet` có thể định giá hàng tồn kho cuối kỳ của bạn tại một ngày theo phương pháp nhập trước, xuất trước hoặc bình quân gia quyền. Đây là công cụ hỗ trợ tính toán và không làm thay đổi sổ sách của bạn.

## Dành cho kế toán viên

::: accountant
- Hệ thống hạch toán theo phương pháp kê khai thường xuyên. Hàng mua được vốn hóa vào tài khoản kiểm soát hàng tồn kho; giá vốn hàng bán được kết chuyển vào ngày bán theo chi phí đơn vị có hiệu lực tại ngày đó.
- Chi phí đơn vị là một chuỗi thời gian thuộc dữ liệu gốc, không phải một lớp giá gắn với từng giao dịch. Việc sửa hoặc xóa một bản ghi chi phí đơn vị sẽ tính lại giá vốn cho mọi lần xuất kho trong khoảng thời gian hiệu lực của nó.
- Thao tác điều chỉnh duyệt từng mặt hàng theo trình tự thời gian, giữ số lượng và giá trị lũy kế, đặt chi phí đơn vị của mỗi ngày có xuất kho bằng giá trị ÷ số lượng, và gộp các mức chi phí liên tiếp bằng nhau. Nó lặp lại nhiều vòng để các chuỗi lệnh sản xuất hội tụ.
- Những lần xuất kho làm số lượng xuống dưới không được tính giá vốn khi các lần nhập kho về sau đưa số lượng trở lại mức không âm.
- Tại thời điểm lập báo cáo, bất kỳ mặt hàng nào có số lượng sở hữu bằng không hoặc âm mà vẫn còn giá trị dư thì giá trị đó được chuyển sang `Negative inventory clearing`. Xem [Các vấn đề về hàng tồn kho](/inventory/troubleshooting/).
- `Inventory Value Summary` phải khớp với các tài khoản kiểm soát hàng tồn kho trên bảng cân đối kế toán.
:::
